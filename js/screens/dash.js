// 習熟度ダッシュボード：知識・能力ごとに 正答率/自信/時間/ヒント/説明/初見/応用/誤答/最終学習日/定着/推奨復習日
import { knowledge } from "../core/planner.js";
import { stats, pct, FORMULA } from "../core/mastery.js";
import { CAUSES } from "../ui/runner.js";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const d = t => t ? new Date(t).toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" }) : "—";
export default {
  title: "習熟度ダッシュボード",
  async render(el, arg) {
    const { NODES = [], UNITS = [] } = await knowledge();
    const leaves = NODES.filter(n => /^(k|s|c|a)-/.test(n.id));
    const rows = leaves.map(n => ({ n, m: stats(n.id) }));
    const measured = rows.filter(r => r.m.n);
    const mastered = rows.filter(r => r.m.mastered).length;
    const units = [...new Set(leaves.map(n => n.unit && (n.unit.middle || n.unit) || "その他"))];
    const filt = arg || "";
    const uname = u => (UNITS.find(x => x.id === u) || {}).title || u; // 単元IDではなく名前を出す
    el.innerHTML = `<div class="eyebrow">DASHBOARD</div><h1>習熟度ダッシュボード</h1>
      <div class="kpi"><div><b>${leaves.length}</b><span>知識・能力の数</span></div><div><b>${measured.length}</b><span>測定済み</span></div><div><b>${mastered}</b><span>習得（判定基準を満たす）</span></div><div><b>${leaves.length - measured.length}</b><span>未測定</span></div></div>
      <details class="panel" style="margin-top:12px"><summary>習熟度の計算方法</summary><pre style="white-space:pre-wrap;font-family:var(--font)">${FORMULA}</pre><p class="muted">未測定の値は推測で埋めず「未測定」と表示します。</p></details>
      <h2>単元ごと</h2><div class="list">${units.map(u => { const rs = rows.filter(r => (r.n.unit && (r.n.unit.middle || r.n.unit) || "その他") === u); const ms = rs.filter(r => r.m.mastery != null); const avg = ms.length ? ms.reduce((s, r) => s + r.m.mastery, 0) / ms.length : null;
        return `<a href="#/dash/${encodeURIComponent(u)}"><span class="grow"><b>${esc(uname(u))}</b><div class="meter" style="margin-top:4px"><i style="width:${avg == null ? 0 : avg * 100}%"></i></div></span><span class="tag">${ms.length}/${rs.length} 測定</span><span class="tag ${avg == null ? "" : avg >= .8 ? "ok" : avg < .5 ? "ng" : "warm"}">${pct(avg)}</span></a>`; }).join("")}</div>
      ${filt ? `<h2>${esc(uname(filt))}</h2><div style="overflow:auto"><table class="tbl">
        <thead><tr><th>知識・能力</th><th>習熟度</th><th>正答率</th><th>自信の確かさ</th><th>時間内</th><th>ヒント</th><th>根拠説明</th><th>初見</th><th>応用</th><th>誤答（原因）</th><th>最終学習</th><th>定着</th><th>次の復習</th></tr></thead>
        <tbody>${rows.filter(r => (r.n.unit && (r.n.unit.middle || r.n.unit) || "その他") === filt).map(({ n, m }) => `<tr><td><a href="#/practice/k/${n.id}">${esc(n.title || n.term)}</a></td><td>${pct(m.mastery)}${m.mastered ? " ✔" : ""}</td><td>${pct(m.acc)}</td><td>${pct(m.calib)}</td><td>${pct(m.speed)}</td><td>${m.n ? m.hints : "—"}</td><td>${pct(m.explain)}</td><td>${pct(m.fresh)}</td><td>${pct(m.apply)}</td><td>${m.wrong.length ? m.wrong.length + "回" + (m.wrong.filter(w => w.cause).length ? "（" + [...new Set(m.wrong.filter(w => w.cause).map(w => CAUSES[w.cause]))].join("・") + "）" : "") : "—"}</td><td>${d(m.last)}</td><td>${m.retention == null ? "未確認" : m.retention ? "定着" : "要再確認"}</td><td>${d(m.due)}</td></tr>`).join("")}</tbody></table></div>` : ""}`;
  },
};
