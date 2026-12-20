// 苦手克服：#/weak（苦手な知識の一覧） #/weak/<知識id>（12段階の克服手順。進み具合は S.weak に保存）
// 発見→診断→基礎確認→アニメ→実験→苦手段階だけの演習→同程度の類題→別設定の類題→複合→共テ形式→時間制限→数日後の再確認
// 習得の判定は正答率だけでなく stats().mastered（説明・応用・日をあけた再確認を含む）で行う。
import { get, save } from "../core/store.js";
import { stats, pct } from "../core/mastery.js";
import { priority } from "../core/planner.js";
import { allQuestions } from "../../data/questions/index.js";
import { CAUSES } from "../ui/runner.js";
import { KN, esc, title, arr, DAY, fmtDate, unitOf, simsFor } from "../ui/kn.js";
import { cardsLearned } from "./cards.js";

function weakState() { const S = get(); if (!S.weak) S.weak = {}; return S.weak; }

/** 苦手な知識：習熟度0.6未満、または同じ原因の誤答を2回以上 */
export async function weakList() {
  const K = await KN(), S = get(), W = S.weak || {};
  const ids = new Set(); S.attempts.forEach(a => (a.k || []).concat(a.s || []).forEach(k => ids.add(k))); Object.keys(W).forEach(k => ids.add(k));
  const out = [];
  ids.forEach(id => {
    const n = K.byId.get(id) || { id, title: id };
    const m = stats(id);
    const causes = {}; m.wrong.forEach(w => { if (w.cause) causes[w.cause] = (causes[w.cause] || 0) + 1; });
    const rep = Object.entries(causes).filter(([, v]) => v >= 2).sort((a, b) => b[1] - a[1]);
    const why = [];
    if (m.mastery != null && m.mastery < 0.6) why.push(`習熟度 ${pct(m.mastery)}`);
    rep.forEach(([c, v]) => why.push(`${CAUSES[c]}で${v}回`));
    if (!why.length && !W[id]) return;
    out.push({ n, m, why, causes, prog: W[id] || null, known: K.byId.has(id) });
  });
  out.sort((a, b) => (!!b.prog - !!a.prog) || priority(b.n, b.m) - priority(a.n, a.m));
  return out;
}

export default {
  title: "苦手克服",
  async render(el, arg) {
    if (arg) return plan(el, arg);
    const list = await weakList();
    el.innerHTML = `<div class="eyebrow">WEAK POINTS</div><h1>苦手克服</h1>
      <p class="lead">苦手な知識を1つ選び、12の段階で順に克服します。正答率だけでは「克服」にしません。</p>
      ${list.length ? `<div class="list">${list.map(r => {
        const done = r.prog ? Object.keys(r.prog.done || {}).length : 0;
        return `<a href="#/weak/${encodeURIComponent(r.n.id)}"><span class="grow"><b>${esc(title(r.n))}</b>${r.known ? "" : ' <span class="tag">知識データ外</span>'}<br><span class="muted" style="font-size:13px">${r.why.map(esc).join("・") || "取り組み中"}</span></span>
          ${r.prog ? `<span class="tag ${r.m.mastered ? "ok" : "info"}">${r.m.mastered ? "習得" : `${done}/12 段階`}</span>` : ""}<span class="tag ${r.m.mastery == null ? "" : r.m.mastery < .6 ? "ng" : "warm"}">${pct(r.m.mastery)}</span></a>`;
      }).join("")}</div>` : `<div class="callout">今のところ苦手として見つかった知識はありません。<a href="#/practice">問題を解く</a>と、習熟度が低い知識やくり返し同じ原因で間違える知識がここに出ます。</div>`}
      <p class="muted" style="font-size:12.5px">苦手の基準：習熟度60%未満、または同じ原因の誤答が2回以上。未測定の知識は苦手と決めつけません。</p>`;
  },
};

async function plan(el, id) {
  const K = await KN(), all = await allQuestions(), S = get();
  const n = K.byId.get(id) || { id, title: id };
  const W = weakState();
  if (!W[id]) { W[id] = { step: 0, t: Date.now(), done: {} }; save(); }
  const P = W[id]; P.done = P.done || {};
  const m = stats(id);
  const qs = all.filter(q => (q.k || []).includes(id) || (q.skill || []).includes(id));
  const since = P.t;
  const tried = ids => S.attempts.filter(a => a.t >= since && ids.includes(a.q));
  const okIn = ids => tried(ids).some(a => a.ok);
  const prereqs = arr(n.prereq).map(p => K.byId.get(p)).filter(Boolean);
  const simList = await simsFor(n), sims = simList.map(s => s.id);
  const myDiag = S.diag.filter(d => { const q = all.find(x => x.id === d.q); return q && ((q.k || []).includes(id) || (q.skill || []).includes(id)); });
  const causeCnt = {}; myDiag.forEach(d => { if (d.cause) causeCnt[d.cause] = (causeCnt[d.cause] || 0) + 1; }); m.wrong.forEach(w => { if (w.cause) causeCnt[w.cause] = (causeCnt[w.cause] || 0) + 1; });
  const topCause = Object.entries(causeCnt).sort((a, b) => b[1] - a[1])[0];
  const lv = Math.round(qs.reduce((s, q) => s + (q.level || 2), 0) / Math.max(1, qs.length));
  const same = qs.filter(q => q.pattern && q.pattern <= 12 && q.pattern !== 11).map(q => q.id);
  const p11 = qs.filter(q => q.pattern === 11).map(q => q.id);
  const p13 = qs.filter(q => q.pattern === 13 || q.pattern === 14 || q.pattern === 15).map(q => q.id);
  const p16 = qs.filter(q => q.pattern === 16 || q.mock || q.group).map(q => q.id);
  const timed = qs.filter(q => q.time).map(q => q.id);
  const inTime = S.attempts.filter(a => a.t >= since && timed.includes(a.q) && a.ok && a.ms && a.limit && a.ms <= a.limit * 1000).length > 0;
  const simRun = sims.some(s => S.sims[s] && S.sims[s].last >= since && S.sims[s].runs > 0);
  const simExp = sims.some(s => S.sims[s] && ((S.sims[s].explains || []).some(e => e.t >= since) || (S.sims[s].predicts || []).some(e => e.t >= since)));
  const ids = l => l.slice(0, 10).map(encodeURIComponent).join(",");
  const none = "この知識の該当問題はまだありません（作成中）。";
  const steps = [
    { t: "発見", d: `この知識が苦手と分かった理由：${[m.mastery != null ? "習熟度 " + pct(m.mastery) : "", ...Object.entries(causeCnt).filter(([, v]) => v >= 2).map(([c, v]) => CAUSES[c] + v + "回")].filter(Boolean).join("・") || "自分で選んだ"}`, auto: true },
    { t: "診断", d: myDiag.length || topCause ? `診断の記録 ${myDiag.length}件・原因つきの誤答 ${m.wrong.filter(w => w.cause).length}回。多い原因：${Object.entries(causeCnt).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([c, v]) => `${CAUSES[c]}（${v}）`).join("、") || "まだ特定できていない"}` : "まだ診断の記録がありません。問題を解いて、間違えた所を段階ごとに確かめます。",
      link: qs.length ? [`#/practice/k/${encodeURIComponent(id)}`, "問題を解いて診断"] : null, auto: !!topCause, empty: !qs.length && !myDiag.length },
    { t: "基礎確認", d: prereqs.length ? `前提の知識：${prereqs.map(p => esc(title(p))).join("、")}。暗記カードで確認します。` : "前提の知識は登録されていません。この知識そのもののカードで確認します。",
      link: [`#/cards/k/${[...prereqs.map(p => p.id), id].map(encodeURIComponent).join(",")}`, "カードで確認"], auto: [...prereqs.map(p => p.id), id].filter(x => K.byId.has(x)).every(cardsLearned) && K.byId.has(id) },
    { t: "アニメで見る", d: sims.length ? `「${esc(simList[0].title)}」で、仕組みが動く様子を見て何が起きているかを追います。` : "この知識の体験はまだありません。", link: sims.length ? [`#/sim/${sims[0]}`, "体験を開く"] : null, auto: simRun, empty: !sims.length },
    { t: "実験する", d: sims.length ? "予測してから条件を変えて試し、理由を説明します（体験の予測・説明が記録されると完了）。" : "この知識の体験はまだありません。", link: sims.length ? [`#/sim/${sims[0]}`, "実験する"] : null, auto: simExp, empty: !sims.length },
    { t: "苦手な段階だけ練習", d: topCause ? `いちばん多い原因「${CAUSES[topCause[0]]}」の段階の小問だけを練習します。` : "原因がまだ特定できていません。先に「診断」をしてください。",
      link: topCause ? [`#/diag/${topCause[0]}/${encodeURIComponent(id)}`, "段階だけ練習"] : null, auto: topCause ? S.attempts.some(a => a.t >= since && a.step && a.ok && (a.k || []).includes(id)) : false, empty: !topCause },
    { t: "同じくらいの類題", d: same.length ? `難しさ${lv}前後の問題 ${same.length}問。` : none, link: same.length ? [`#/practice/ids/${ids(same)}`, "解く"] : null, auto: okIn(same), empty: !same.length },
    { t: "設定を変えた類題", d: p11.length ? `条件を変えた問題 ${p11.length}問。` : none, link: p11.length ? [`#/practice/ids/${ids(p11)}`, "解く"] : null, auto: okIn(p11), empty: !p11.length },
    { t: "組み合わせ・応用", d: p13.length ? `ほかの知識と組み合わせる問題 ${p13.length}問。` : none, link: p13.length ? [`#/practice/ids/${ids(p13)}`, "解く"] : null, auto: okIn(p13), empty: !p13.length },
    { t: "共テ形式", d: p16.length ? `資料を読み取る共テ形式 ${p16.length}問。` : none, link: p16.length ? [`#/practice/ids/${ids(p16)}`, "解く"] : null, auto: okIn(p16), empty: !p16.length },
    { t: "時間を計って", d: timed.length ? "目安時間の中で正解できるかを確かめます（時間は自動で記録）。" : none, link: timed.length ? [`#/practice/ids/${ids(timed)}`, "時間内に解く"] : null, auto: inTime, empty: !timed.length },
    { t: "数日後の再確認", d: P.recheck ? `再確認の予定日：${fmtDate(P.recheck)}${Date.now() < P.recheck ? "（まだ先です）" : "（今日できます）"}` : "前の段階が終わったら、2〜3日あけてもう一度解きます。",
      link: qs.length && P.recheck && Date.now() >= P.recheck ? [`#/practice/k/${encodeURIComponent(id)}`, "再確認する"] : null, auto: !!(P.recheck && m.retention === true && S.attempts.some(a => a.t >= P.recheck && a.ok && ((a.k || []).includes(id)))) },
  ];
  // 自動判定できた段階は記録
  let changed = false;
  steps.forEach((s, i) => { if (s.auto && !P.done[i]) { P.done[i] = Date.now(); changed = true; } });
  if (P.done[10] && !P.recheck) { P.recheck = Date.now() + 3 * DAY; changed = true; }
  const cur = steps.findIndex((s, i) => !P.done[i]);
  if (P.step !== cur) { P.step = cur < 0 ? 12 : cur; changed = true; }
  if (changed) save();
  const mastered = m.mastered;
  const lack = [];
  if (m.mastery == null || m.mastery < 0.8) lack.push(`習熟度80%以上（今 ${pct(m.mastery)}）`);
  if (m.explain == null || m.explain < 0.7) lack.push(`根拠説明70%以上（今 ${pct(m.explain)}）`);
  if (m.apply == null || m.apply < 0.7) lack.push(`応用70%以上（今 ${pct(m.apply)}）`);
  if (m.retention !== true) lack.push("2日以上あけた再確認で正解");
  el.innerHTML = `<a class="muted" href="#/weak">← 苦手克服</a>
    <div class="eyebrow" style="margin-top:6px">${esc(unitOf(n).middle)}</div><h1>${esc(title(n))}</h1>
    ${n.def ? `<p class="lead">${esc(n.def)}</p>` : ""}
    <div class="kpi"><div><b>${pct(m.mastery)}</b><span>習熟度</span></div><div><b>${pct(m.acc)}</b><span>正答率</span></div><div><b>${pct(m.explain)}</b><span>根拠説明</span></div><div><b>${pct(m.apply)}</b><span>応用</span></div><div><b>${Object.keys(P.done).length}/12</b><span>段階</span></div></div>
    <div class="callout ${mastered ? "ok" : "warm"}">${mastered ? "<b>習得の基準を満たしました。</b>" : `<b>まだ習得ではありません。</b>残りの条件：${lack.join("、")}`}</div>
    <ol class="steps12">${steps.map((s, i) => {
      const st = P.done[i] ? "done" : i === cur ? "now" : "";
      return `<li class="${st}"><div class="row" style="justify-content:space-between;align-items:flex-start"><div class="grow"><b>${i + 1}. ${s.t}</b>${P.done[i] ? ` <span class="tag ok">${P.skip && P.skip[i] ? "飛ばした" : "完了 " + fmtDate(P.done[i])}</span>` : ""}<div class="muted" style="font-size:13.5px">${s.d}</div></div>
        <div class="row">${s.link ? `<a class="btn sm ${st === "now" ? "" : "ghost"}" href="${s.link[0]}">${s.link[1]}</a>` : ""}${!P.done[i] && i > 0 ? `<button class="btn sm plain" data-mark="${i}">${s.empty ? "飛ばす" : "できた"}</button>` : ""}${P.done[i] && i > 0 ? `<button class="btn sm plain" data-undo="${i}" aria-label="${s.t}を未完了に戻す">戻す</button>` : ""}</div></div></li>`;
    }).join("")}</ol>
    <p class="muted" style="font-size:12.5px">記録から分かる段階は自動で完了にします。手動の「できた」は進み具合の目印で、習得の判定には使いません。</p>
    <div class="row"><a class="btn ghost" href="#/units/${encodeURIComponent(id)}">知識のページ</a><button class="btn plain" id="reset">最初からやり直す</button></div>`;
  el.querySelectorAll("[data-mark]").forEach(b => b.onclick = () => { const i = +b.dataset.mark; P.done[i] = Date.now(); if (steps[i].empty) { P.skip = P.skip || {}; P.skip[i] = 1; } if (i === 10 && !P.recheck) P.recheck = Date.now() + 3 * DAY; save(); plan(el, id); });
  el.querySelectorAll("[data-undo]").forEach(b => b.onclick = () => { const i = +b.dataset.undo; delete P.done[i]; if (P.skip) delete P.skip[i]; if (i === 10) delete P.recheck; save(); plan(el, id); });
  el.querySelector("#reset").onclick = () => { W[id] = { step: 0, t: Date.now(), done: {} }; save(); plan(el, id); };
}
