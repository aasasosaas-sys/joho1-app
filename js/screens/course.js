// コース：#/course（コースが無ければ作成画面） #/course/setup（目標点を変える）
// 目標点 → 段階（tier）を選ぶ → 前提順に並べる → レッスン＝解説スライド＋確認問題。
import { allLessons, TIERS } from "../../data/lessons/index.js";
import { ensureCSS } from "../ui/slides.js";
import { get } from "../core/store.js";
import { sfx } from "../core/sfx.js";
import { reducedMotion } from "../core/stage.js";
import { course, createCourse, resetCourse, buildIds, tierReasons, statusOf, nextId, progress, addable, lessonMinutes, fmtMin, knownByAttempts } from "../core/course.js";

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TARGETS = [40, 50, 60, 70, 80, 90, 100];
const go = h => { if (location.hash === h) dispatchEvent(new HashChangeEvent("hashchange")); else location.hash = h; };
const ST = { todo: ["", "未"], done: ["ok", "済"], review: ["warm", "復習推奨"], known: ["ok", "既習"] };

export default {
  title: "コース（解説スライド）",
  async render(el, arg) {
    await ensureCSS();
    el.innerHTML = `<p class="muted">読み込み中…</p>`;
    const lessons = await allLessons(), by = new Map(lessons.map(L => [L.id, L]));
    const c = course();
    if (!c || arg === "setup") return setup(el, lessons, c);
    return view(el, c, lessons, by);
  },
};

function setup(el, lessons, c) {
  const S = get();
  let target = c ? c.target : 70, exam = c ? c.examDate : "", known = c ? !!c.known : S.attempts.length > 0;
  el.innerHTML = `<div class="cr-set"><div class="eyebrow">COURSE</div><h1 style="margin-bottom:.2em">${c ? "目標点を変える" : "目標点からコースを作る"}</h1>
    <p class="lead" style="margin:0 0 6px">0からでも、目標点に必要なレッスンだけを「前提→応用」の順に並べます。1レッスン＝解説スライド→確認問題。</p>
    <section class="panel">
      <div class="cr-target"><b id="tv">${target}</b><span> 点</span></div>
      <div class="cr-seg" role="group" aria-label="目標点">${TARGETS.map(t => `<button data-t="${t}" aria-pressed="${t === target}">${t}</button>`).join("")}</div>
      <ul class="cr-tiers" id="tiers"></ul>
      <div class="cr-est" id="est">計算中…</div>
    </section>
    <section class="panel">
      <div class="eyebrow">今の状態</div>
      <div class="cr-opt" role="group" aria-label="今の状態">
        <button data-k="0" aria-pressed="${!known}">ゼロから<small>全部のレッスンを順に見る</small></button>
        <button data-k="1" aria-pressed="${known}">少し勉強した<small>確認問題を確信ありで正解済みのレッスンは飛ばす</small></button>
      </div>
      <label class="field" style="margin-top:10px">試験日（任意・1日あたりの目安を出します）<input type="date" id="exam" value="${esc(exam)}"></label>
    </section>
    <div class="cr-bar"><div class="in">${c ? `<a class="btn plain" href="#/course">やめる</a>` : ""}<button class="btn" id="go">${c ? "この目標で作り直す（済は残す）" : "コースを作る ▶"}</button></div></div></div>`;
  const $ = s => el.querySelector(s);
  let seq = 0;
  const upd = async () => {
    $("#tv").textContent = target;
    el.querySelectorAll("[data-t]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.t === target));
    el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", (b.dataset.k === "1") === known));
    $("#tiers").innerHTML = tierReasons(target).map(r => `<li class="${r.on ? "" : "off"}"><span class="tag tg ${r.on ? "info" : ""}">${TIERS[r.t].name}</span><span>${esc(r.text)}</span></li>`).join("");
    const my = ++seq, ids = await buildIds(target, lessons); if (my !== seq) return;
    const skip = known ? ids.filter(id => knownByAttempts(lessons.find(L => L.id === id))).length : 0;
    const min = ids.reduce((a, id) => a + lessonMinutes(lessons.find(L => L.id === id)), 0);
    const ex = $("#exam").value, days = ex ? Math.ceil((new Date(ex + "T00:00:00") - new Date(new Date().toDateString())) / 864e5) : null;
    $("#est").innerHTML = !lessons.length ? "レッスンはまだ準備中です。" : `<b>${ids.length}</b> レッスン・約 <b>${fmtMin(min)}</b>${skip ? `（うち既習 ${skip} は飛ばせます）` : ""}${days > 0 ? `<br>試験まで ${days}日 → 1日 約${fmtMin(Math.ceil(min / days))}` : days != null && days <= 0 ? "<br>試験日が過ぎています" : ""}`;
  };
  el.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { target = +b.dataset.t; sfx("click"); upd(); });
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { known = b.dataset.k === "1"; upd(); });
  $("#exam").onchange = upd;
  $("#go").onclick = async () => {
    if (!lessons.length) return;
    await createCourse({ target, examDate: $("#exam").value, known });
    sfx("start"); go("#/course");
  };
  upd();
}

function ring(p) {
  const r = 38, C = 2 * Math.PI * r;
  return `<svg class="cr-ring" viewBox="0 0 92 92" aria-label="進み具合 ${Math.round(p * 100)}%"><circle class="bg" cx="46" cy="46" r="${r}"/><circle class="fg" cx="46" cy="46" r="${r}" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-to="${C * (1 - p)}"/><text x="46" y="52" text-anchor="middle" font-size="19">${Math.round(p * 100)}%</text></svg>`;
}

async function view(el, c, lessons, by) {
  const P = progress(c, by), nx = nextId(c, by), NL = nx && by.get(nx);
  const ids = c.ids;
  const pos = new Map(ids.map((id, j) => [id, j + 1]));
  const tiers = [1, 2, 3, 4].filter(t => ids.some(id => by.has(id) && by.get(id).tier === t));
  let tab = NL ? NL.tier : tiers[0] || 1;
  const reasons = Object.fromEntries(tierReasons(c.target).map(r => [r.t, r.text]));
  const reviews = ids.filter(id => by.has(id) && statusOf(id) === "review");
  el.innerHTML = `<div class="cr-wrap"><div class="eyebrow">COURSE · 目標 ${c.target}点</div><h1 style="margin-bottom:.3em">あなたのコース</h1>
    <div class="cr-hero">${ring(P.n ? P.done / P.n : 0)}
      <div class="cr-stat"><b>${P.done} / ${P.n}</b> レッスン済<br><span class="muted" style="font-size:13.5px">残り 約${fmtMin(P.remainMin)}${P.days != null ? (P.days > 0 ? `・試験まで${P.days}日 → 1日 約${fmtMin(P.perDay)}（${P.lessonsPerDay}レッスン）` : "・試験日が過ぎています") : ""}</span></div></div>
    ${NL ? `<a class="cr-next" href="#/lesson/${encodeURIComponent(nx)}"><span class="pl" aria-hidden="true">▶</span><span class="tx"><small>次のレッスン（${pos.get(nx)}／${ids.length}・約${Math.round(lessonMinutes(NL))}分）</small><b>${esc(NL.title)}</b><small>${esc(NL.goal || NL.area)}</small></span></a>`
      : P.n ? `<div class="callout ok"><b>全レッスンを見終わりました。</b>${reviews.length ? `復習推奨が ${reviews.length} 個あります。` : "目標点を上げると次の段階に進めます。"}</div>` : `<div class="callout warm">このコースのレッスンはまだ準備中です。</div>`}
    ${reviews.length && NL ? `<p class="muted" style="font-size:13px;margin:-4px 0 8px">復習推奨（確認問題7割未満）：${reviews.slice(0, 3).map(id => `<a href="#/lesson/${encodeURIComponent(id)}">${esc(by.get(id).title)}</a>`).join("、")}${reviews.length > 3 ? " ほか" : ""}</p>` : ""}
    <div id="add"></div>
    <div class="cr-tabs" role="tablist" id="tabs"></div>
    <div class="cr-why" id="why"></div>
    <div class="cr-list" id="list"></div>
    ${P.missing ? `<p class="muted" style="font-size:12.5px">準備中で表示できないレッスン：${P.missing}</p>` : ""}
    <div class="cr-bar"><div class="in"><a class="btn ghost" href="#/course/setup">目標点を変える</a><button class="btn plain" id="reset">最初から作り直す</button></div></div></div>`;
  const $ = s => el.querySelector(s);
  const drawTab = () => {
    $("#tabs").innerHTML = tiers.map(t => { const xs = ids.filter(id => by.has(id) && by.get(id).tier === t); const d = xs.filter(id => statusOf(id) !== "todo").length;
      return `<button role="tab" data-t="${t}" aria-pressed="${t === tab}">${TIERS[t].name}<small>${d}/${xs.length}</small></button>`; }).join("");
    $("#tabs").querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = +b.dataset.t; drawTab(); });
    $("#why").textContent = `${TIERS[tab].name}：${reasons[tab] || ""}`;
    const xs = ids.filter(id => !by.has(id) || by.get(id).tier === tab);
    $("#list").innerHTML = xs.map(id => {
      const L = by.get(id);
      if (!L) return "";
      const s = statusOf(id), isN = id === nx, [cls, lab] = ST[s], d = (c.done || {})[id];
      return `<a href="#/lesson/${encodeURIComponent(id)}" class="st-${isN ? "next" : s}"><span class="no">${s === "done" || s === "known" ? "✓" : pos.get(id)}</span>
        <span class="nm"><b>${esc(L.title)}</b><small>${esc(L.area)}・約${Math.round(lessonMinutes(L))}分${d && d.score != null && !d.auto ? `・確認 ${Math.round(d.score * 100)}%` : ""}</small></span>
        ${isN ? `<span class="tag info">次</span>` : `<span class="tag ${cls}">${lab}</span>`}</a>`;
    }).join("") || `<p class="muted">この段階のレッスンはありません。</p>`;
  };
  drawTab();
  $("#reset").onclick = async () => {
    if (!confirm("コースを消して、目標点の入力からやり直しますか？（解いた記録は消えません）")) return;
    resetCourse(); go("#/course");
  };
  // リングを伸ばす
  const fg = el.querySelector(".cr-ring .fg");
  if (fg) { if (reducedMotion()) fg.style.transition = "none"; requestAnimationFrame(() => requestAnimationFrame(() => fg.setAttribute("stroke-dashoffset", fg.dataset.to))); }
  // あとから作られたレッスン
  const add = await addable(c, lessons);
  if (add.length) {
    $("#add").innerHTML = `<div class="callout"><b>新しいレッスンが ${add.length} 個できました。</b> 今の目標（${c.target}点）に必要なものです。<button class="btn sm" id="addb" style="margin-left:6px">コースに入れる</button></div>`;
    $("#addb").onclick = async () => { await createCourse({ target: c.target, examDate: c.examDate, known: c.known }); view(el, course(), lessons, by); };
  }
}
