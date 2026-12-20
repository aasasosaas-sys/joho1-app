// コース（目標点 → レッスンの並び）。保存先 S.course = {target, created, examDate, known, ids:[...], done:{id:{t, score}}}
// レッスンの記録は S.lessonLog[id] = {t, score, n}（コースが無くても残す）。途中位置は S.lessonPos[id] = {i, t}。
import { get, save } from "./store.js";
import { allLessons, TIERS } from "../../data/lessons/index.js";
import { canon } from "./kcanon.js";

export const MIN_PER_Q = 1.5;
export const lessonMinutes = L => (L.minutes || 0) + (L.check || []).length * MIN_PER_Q;

/** 目標点で入れる段階（tier）の上限と、tier2 を重みで絞るか */
export function tiersFor(target) {
  if (target <= 60) return { max: 1, partial2: false };
  if (target <= 70) return { max: 2, partial2: true };
  if (target <= 80) return { max: 2, partial2: false };
  if (target <= 90) return { max: 3, partial2: false };
  return { max: 4, partial2: false };
}
/** 目標点ごとに「なぜこの段階を入れるか」の一行 */
export function tierReasons(target) {
  const { max, partial2 } = tiersFor(target);
  const out = [];
  for (let t = 1; t <= 4; t++) {
    const T = TIERS[t];
    if (t <= max) out.push({ t, on: true, text: t === 2 && partial2 ? `${T.why}。${target}点なら配点の大きいものから必要な分だけ` : T.why });
    else out.push({ t, on: false, text: `${T.score}点以上をねらうときに追加` });
  }
  return out;
}

let KW = null;
async function kWeights() {
  if (KW) return KW;
  try { const { NODES } = await import("../../data/knowledge.js"); KW = new Map(NODES.map(n => [n.id, +n.points_weight || 0])); }
  catch { KW = new Map(); }
  return KW;
}
const weightOf = (L, W) => [...new Set(L.k.map(canon))].reduce((a, k) => a + (W.get(k) || 0), 0);

/** そのレッスンの確認問題を、すでに「確信あり・正解」で解いているか（少し勉強した人の既習判定） */
export function knownByAttempts(L, S = get()) {
  if (!L.check.length) return false;
  const last = {}; S.attempts.forEach(a => { last[a.q] = a; });
  const seen = L.check.filter(id => last[id]);
  return seen.length > 0 && seen.length >= Math.ceil(L.check.length * 0.6) && seen.every(id => last[id].ok && last[id].conf === "sure");
}

/** レッスンの並びを作る（前提が先・同じ段階なら単元を交互に） */
export async function buildIds(target, lessons) {
  lessons = lessons || await allLessons();
  const W = await kWeights();
  const { max, partial2 } = tiersFor(target);
  const by = new Map(lessons.map(L => [L.id, L]));
  let pick = lessons.filter(L => L.tier <= Math.min(max, partial2 ? 1 : max));
  if (partial2) {
    const t2 = lessons.filter(L => L.tier === 2).map(L => ({ L, w: weightOf(L, W) })).sort((a, b) => b.w - a.w);
    const total = t2.reduce((a, x) => a + x.w, 0);
    let cum = 0; const chosen = [];
    for (const x of t2) {
      if (total > 0 ? cum >= total * 0.6 : chosen.length >= Math.ceil(t2.length / 2)) break;
      chosen.push(x.L); cum += x.w;
    }
    pick = pick.concat(chosen);
  }
  // 選んだレッスンの前提は（段階に関係なく）必ず入れる
  const set = new Set(pick.map(L => L.id));
  const stack = [...set];
  while (stack.length) { const L = by.get(stack.pop()); (L ? L.prereq : []).forEach(p => { if (by.has(p) && !set.has(p)) { set.add(p); stack.push(p); } }); }
  return topo([...set].map(id => by.get(id)), lessons);
}

function topo(list, lessons) {
  const ids = new Set(list.map(L => L.id)), orig = new Map(lessons.map((L, i) => [L.id, i]));
  const need = new Map(list.map(L => [L.id, new Set(L.prereq.filter(p => ids.has(p) && p !== L.id))]));
  const out = [], left = new Set(ids); let lastArea = "";
  const areaCount = {};
  // 同じ段階の中では、直前と違う単元・まだ少ない単元を優先して交互にする
  const score = L => L.tier * 1000 + (L.area === lastArea ? 300 : 0) + (areaCount[L.area] || 0) * 20 + orig.get(L.id) * 0.01;
  while (left.size) {
    let ready = [...left].filter(id => [...need.get(id)].every(p => !left.has(p)));
    if (!ready.length) { // 循環：未解決の前提が少ないものから崩す
      ready = [[...left].sort((a, b) => [...need.get(a)].filter(p => left.has(p)).length - [...need.get(b)].filter(p => left.has(p)).length)[0]];
      console.warn("lesson prereq cycle broken at", ready[0]);
    }
    const L = ready.map(id => list.find(x => x.id === id)).sort((a, b) => score(a) - score(b))[0];
    out.push(L.id); left.delete(L.id); lastArea = L.area; areaCount[L.area] = (areaCount[L.area] || 0) + 1;
  }
  return out;
}

export function course() { return get().course || null; }
export function doneOf(id, S = get()) { return (S.course && S.course.done && S.course.done[id]) || (S.lessonLog && S.lessonLog[id]) || null; }
/** "todo" | "done" | "review"（確認問題 70% 未満） | "known"（既習スキップ） */
export function statusOf(id, S = get()) {
  const d = doneOf(id, S);
  if (!d) return "todo";
  if (d.auto) return "known";
  if (d.score != null && d.score < 0.7) return "review";
  return "done";
}

export async function createCourse({ target, examDate, known }) {
  const lessons = await allLessons();
  const S = get(), ids = await buildIds(target, lessons), prev = S.course;
  const done = {};
  if (prev && prev.done) ids.forEach(id => { if (prev.done[id]) done[id] = prev.done[id]; });
  if (S.lessonLog) ids.forEach(id => { if (!done[id] && S.lessonLog[id]) done[id] = S.lessonLog[id]; });
  if (known) lessons.forEach(L => { if (ids.includes(L.id) && !done[L.id] && knownByAttempts(L, S)) done[L.id] = { t: Date.now(), score: 1, auto: true }; });
  S.course = { target, created: Date.now(), examDate: examDate || "", known: !!known, ids, done };
  save(); return S.course;
}
export function resetCourse() { const S = get(); delete S.course; save(); }

export function markDone(id, score, n) {
  const S = get(), d = { t: Date.now(), score, n };
  S.lessonLog = S.lessonLog || {}; S.lessonLog[id] = d;
  if (S.course) { S.course.done = S.course.done || {}; S.course.done[id] = d; }
  if (S.lessonPos) delete S.lessonPos[id];
  save();
}
export function savePos(id, i) { const S = get(); S.lessonPos = S.lessonPos || {}; S.lessonPos[id] = { i, t: Date.now() }; save(); }
export function posOf(id) { const p = (get().lessonPos || {})[id]; return p ? p.i : 0; }

/** 次のレッスン（コース順で未着手→復習推奨は後回しにしない：未着手を先に） */
export function nextId(c, by, after) {
  if (!c) return null;
  const ids = c.ids.filter(id => by.has(id));
  const start = after ? ids.indexOf(after) + 1 : 0;
  const rot = ids.slice(start).concat(ids.slice(0, start));
  return rot.find(id => statusOf(id) === "todo") || null;
}

/** 進み具合と残り時間・ペース */
export function progress(c, by) {
  const ids = c.ids.filter(id => by.has(id));
  const done = ids.filter(id => statusOf(id) !== "todo");
  const remainMin = ids.filter(id => statusOf(id) === "todo").reduce((a, id) => a + lessonMinutes(by.get(id)), 0);
  const totalMin = ids.reduce((a, id) => a + lessonMinutes(by.get(id)), 0);
  let days = null, perDay = null, lessonsPerDay = null;
  if (c.examDate) {
    const d = Math.ceil((new Date(c.examDate + "T00:00:00") - new Date(new Date().toDateString())) / 864e5);
    days = d;
    if (d > 0) { perDay = Math.ceil(remainMin / d); lessonsPerDay = Math.round((ids.length - done.length) / d * 10) / 10; }
  }
  return { n: ids.length, done: done.length, remainMin, totalMin, days, perDay, lessonsPerDay, missing: c.ids.length - ids.length };
}
/** 新しく作られたレッスンで、今の目標ならコースに入るはずのもの */
export async function addable(c, lessons) {
  const ids = await buildIds(c.target, lessons);
  return ids.filter(id => !c.ids.includes(id));
}
export const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)}時間${Math.round(m % 60) ? Math.round(m % 60) + "分" : ""}` : `${Math.round(m)}分`;

/** 知識 id を扱うレッスン（単元別・検索から「解説スライドを見る」） */
export async function lessonsForK(kid) {
  const c = canon(kid), all = await allLessons();
  return all.filter(L => L.k.some(k => canon(k) === c));
}
