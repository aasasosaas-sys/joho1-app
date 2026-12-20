// 思考診断：#/diag（原因の一覧・推移・関係する知識） #/diag/<原因>[/<知識id>]（その思考段階だけを集中練習）
import { allQuestions } from "../../data/questions/index.js";
import { get, save, addAttempt } from "../core/store.js";
import { CAUSES, CONF } from "../ui/runner.js";
import { KN, esc, mark, title, DAY } from "../ui/kn.js";

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plain = h => String(h || "").replace(/<[^>]+>/g, "");

/** 問題バンクから思考段階の小問を取り出す */
export async function stepItems() {
  const all = await allQuestions(), out = [];
  all.forEach(q => (q.steps || []).forEach((s, i) => { if (s && s.choices && s.answer != null) out.push({ id: `step:${q.id}:${i}`, q, i, s, cause: s.cause || null }); }));
  return out;
}

export default {
  title: "思考診断",
  async render(el, arg) {
    const [cause, nodeId] = (arg || "").split("/");
    if (cause) return drill(el, cause, nodeId);
    return overview(el);
  },
};

async function overview(el) {
  const S = get(), now = Date.now(), all = await allQuestions(), items = await stepItems(), K = await KN();
  const qk = new Map(all.map(q => [q.id, q.k || []]));
  const rows = Object.keys(CAUSES).map(c => {
    const D = S.diag.filter(d => d.cause === c);
    const recent = D.filter(d => now - d.t < 14 * DAY).length, prev = D.filter(d => now - d.t >= 14 * DAY && now - d.t < 28 * DAY).length;
    const cand = S.diag.filter(d => !d.cause && (d.candidates || []).includes(c)).length;
    const ks = {}; D.forEach(d => (qk.get(d.q) || []).forEach(k => { ks[k] = (ks[k] || 0) + 1; }));
    S.attempts.filter(a => a.cause === c && !String(a.q).startsWith("step:")).forEach(a => (a.k || []).forEach(k => { ks[k] = (ks[k] || 0) + 0; if (!ks[k]) ks[k] = 1; }));
    const drillA = S.attempts.filter(a => String(a.q).startsWith("step:") && items.find(x => x.id === a.q && x.cause === c));
    const drillRecent = drillA.filter(a => now - a.t < 14 * DAY);
    return { c, n: D.length, recent, prev, cand, ks: Object.entries(ks).sort((a, b) => b[1] - a[1]).slice(0, 4), avail: items.filter(x => x.cause === c).length,
      dr: drillRecent.length ? drillRecent.filter(a => a.ok).length / drillRecent.length : null, drn: drillRecent.length };
  });
  const any = rows.some(r => r.n || r.cand);
  const trend = r => r.n === 0 ? "" : r.recent > r.prev ? `<span class="tag ng">増えている</span>` : r.recent < r.prev ? `<span class="tag ok">減っている</span>` : `<span class="tag">横ばい</span>`;
  const sorted = rows.slice().sort((a, b) => (b.n - a.n) || (b.cand - a.cand) || (b.avail - a.avail));
  el.innerHTML = `<div class="eyebrow">DIAGNOSIS</div><h1>思考診断</h1>
    <p class="lead">間違えた・自信がなかった問題を、正解までの段階に分けて確かめた結果です。どの考え方で崩れやすいかが分かります。</p>
    <div class="callout">選んだ答えだけで原因を決めつけません。自己申告と「段階ごとの小問」の結果を合わせて判断し、決めきれないときは「候補」として残します。</div>
    ${any ? "" : `<p class="muted">まだ診断の記録がありません。<a href="#/practice">実戦問題演習</a>で間違えたり「たぶん」「勘」で答えたりすると、ここに記録されます。</p>`}
    <div style="overflow:auto"><table class="tbl diagtbl"><thead><tr><th>考え方</th><th>確定</th><th>候補</th><th>直近2週</th><th>推移</th><th>関係する知識</th><th>段階練習</th></tr></thead><tbody>
    ${sorted.map(r => `<tr><td><b>${CAUSES[r.c]}</b></td><td>${r.n || "—"}</td><td>${r.cand || "—"}</td><td>${r.n ? r.recent : "—"}</td><td>${trend(r) || "—"}</td>
      <td>${r.ks.length ? r.ks.map(([k, v]) => `<a href="#/units/${encodeURIComponent(k)}">${esc(title(K.byId.get(k)) || k)}</a>`).join("、") : "—"}</td>
      <td>${r.avail ? `<a class="btn sm ${r.n ? "" : "ghost"}" href="#/diag/${r.c}">${r.avail}問を練習</a>${r.drn ? ` <span class="muted" style="font-size:12px">直近正答 ${Math.round(r.dr * 100)}%</span>` : ""}` : '<span class="muted" style="font-size:12px">小問なし</span>'}</td></tr>`).join("")}
    </tbody></table></div>
    <p class="muted" style="font-size:12.5px">確定＝段階の小問か自己申告で特定できた回数。候補＝まだ絞り込めていない回数。推移は直近2週とその前の2週の比較。段階練習＝問題バンク内の、その考え方を確かめる小問の数（${items.length}問中）。</p>`;
}

async function drill(el, cause, nodeId) {
  if (!CAUSES[cause]) { el.innerHTML = `<h1>思考診断</h1><div class="callout warm">その考え方は見つかりません。</div><a href="#/diag">一覧へ</a>`; return; }
  const items = await stepItems(), S = get(), K = await KN();
  let pool = items.filter(x => x.cause === cause);
  let note = "";
  if (nodeId) {
    const narrowed = pool.filter(x => (x.q.k || []).includes(nodeId));
    if (narrowed.length) pool = narrowed; else note = `「${esc(title(K.byId.get(nodeId)) || nodeId)}」に限った小問はまだないので、同じ考え方の小問を全体から出します。`;
  }
  if (!pool.length) {
    el.innerHTML = `<div class="eyebrow">DIAGNOSIS</div><h1>${CAUSES[cause]}</h1><div class="callout warm">この考え方を確かめる段階の小問は、まだ問題バンクにありません（問題は作成中です）。</div><a href="#/diag">思考診断の一覧へ</a>`;
    return;
  }
  // 未回答 → 前回まちがい → その他
  const last = {}; S.attempts.forEach(a => { last[a.q] = a; });
  const rank = x => !last[x.id] ? 0 : !last[x.id].ok ? 1 : 2;
  const set = shuffle(pool.slice()).sort((a, b) => rank(a) - rank(b)).slice(0, 10);
  const res = [];
  let i = 0;
  const one = () => {
    if (i >= set.length) return done();
    const x = set[i], t0 = Date.now(); let picked = null;
    el.innerHTML = `<div class="row" style="justify-content:space-between"><span class="muted">${CAUSES[cause]}の練習　${i + 1} / ${set.length}</span><button class="btn sm plain" id="quit">終了</button></div>
      <div class="meter" style="margin:8px 0 14px"><i style="width:${i / set.length * 100}%"></i></div>
      ${note && i === 0 ? `<div class="callout">${note}</div>` : ""}
      <details class="panel"><summary>元の問題（この段階の前提）</summary>${x.q.material ? `<div style="margin:8px 0">${x.q.material}</div>` : ""}<div class="qstem" style="margin-top:6px">${x.q.stem}</div></details>
      <div style="margin-top:12px"><span class="tag info">段階${x.i + 1} / ${x.q.steps.length}</span></div>
      <div class="qstem" style="font-size:1.06rem;margin-top:6px">${x.s.q}</div>
      <div class="choices" style="margin-top:10px">${x.s.choices.map((c, j) => `<button class="choice" data-j="${j}"><span class="no">${mark(j)}</span><span>${c}</span></button>`).join("")}</div>
      <div id="after"></div>`;
    el.querySelector("#quit").onclick = done;
    const after = el.querySelector("#after");
    el.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      if (picked != null) return; picked = +b.dataset.j; b.classList.add("sel"); el.querySelectorAll(".choice").forEach(y => y.disabled = true);
      after.innerHTML = `<div class="panel fade-in" style="margin-top:10px"><b>自信は？</b> <div class="seg">${CONF.map(([k, t]) => `<button data-c="${k}">${t}</button>`).join("")}</div></div>`;
      after.querySelectorAll("[data-c]").forEach(cb => cb.onclick = () => {
        const conf = cb.dataset.c, ok = picked === x.s.answer, ms = Date.now() - t0;
        el.querySelectorAll(".choice").forEach(y => { const j = +y.dataset.j; if (j === x.s.answer) y.classList.add("ok"); else if (j === picked) y.classList.add("ng"); });
        addAttempt({ q: x.id, k: x.q.k || [], s: x.q.skill || [], ok, conf, ms, limit: null, hints: 0, explainOk: null, pattern: 0, cause: ok ? (conf === "guess" ? "luck" : null) : cause, step: true });
        if (!ok) { const S2 = get(); S2.diag.push({ t: Date.now(), q: x.q.id, step: x.i, cause, candidates: [cause], confirmed: true, drill: true }); save(); }
        res.push({ x, ok, conf, ms });
        after.innerHTML = `<div class="callout ${ok ? "ok" : "ng"} fade-in"><b>${ok ? "正解" : "不正解"}</b>${x.s.why ? "<br>" + x.s.why : ""}${!ok && x.s.fix ? "<br>" + x.s.fix : ""}</div>
          <div class="row"><button class="btn" id="nx">次へ</button>${x.q.sim ? `<a class="btn sm ghost" href="#/sim/${esc(x.q.sim)}">体験で確かめる</a>` : ""}</div>`;
        after.querySelector("#nx").onclick = () => { i++; one(); }; after.querySelector("#nx").focus();
      });
    });
  };
  const done = () => {
    const ok = res.filter(r => r.ok).length;
    const wrongQs = [...new Set(res.filter(r => !r.ok).map(r => r.x.q.id))];
    el.innerHTML = `<div class="eyebrow">DIAGNOSIS</div><h1>${CAUSES[cause]}：結果</h1>
      <div class="kpi"><div><b>${res.length}</b><span>解いた小問</span></div><div><b>${ok}</b><span>正解</span></div><div><b>${res.filter(r => r.ok && r.conf !== "sure").length}</b><span>自信なしの正解</span></div></div>
      ${res.length ? `<div class="list" style="margin-top:12px">${res.map(r => `<div><span class="tag ${r.ok ? "ok" : "ng"}">${r.ok ? "○" : "×"}</span><span class="grow" style="font-size:14px">${esc(plain(r.x.s.q).slice(0, 60))}</span><span class="muted" style="font-size:12px">${Math.round(r.ms / 1000)}秒</span></div>`).join("")}</div>` : ""}
      <p class="muted" style="font-size:13px">段階の小問の結果も、元の問題の知識の習熟度に記録しました。</p>
      <div class="row" style="margin-top:12px"><a class="btn" href="#/diag/${cause}${nodeId ? "/" + encodeURIComponent(nodeId) : ""}" id="again">もう一度</a>${wrongQs.length ? `<a class="btn ghost" href="#/practice/ids/${wrongQs.map(encodeURIComponent).join(",")}">元の問題を通しで解く</a>` : ""}<a class="btn plain" href="#/diag">一覧へ</a></div>`;
    el.querySelector("#again").onclick = e => { e.preventDefault(); drill(el, cause, nodeId); };
  };
  one();
}
