// 学習記録：日ごとの量、解答履歴、体験履歴、診断履歴
import { get } from "../core/store.js";
import { CAUSES } from "../ui/runner.js";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const CONF = { sure: "確信", maybe: "たぶん", guess: "勘" };
export default {
  title: "学習記録",
  render(el) {
    const S = get(), A = S.attempts;
    const days = []; for (let i = 27; i >= 0; i--) { const d = new Date(Date.now() - i * 864e5); d.setHours(0, 0, 0, 0); days.push(d); }
    const cnt = days.map(d => A.filter(a => a.t >= d.getTime() && a.t < d.getTime() + 864e5));
    const max = Math.max(1, ...cnt.map(c => c.length));
    const W = 560, H = 120, bw = W / 28;
    const causes = {}; S.diag.forEach(d => { if (d.cause) causes[d.cause] = (causes[d.cause] || 0) + 1; });
    el.innerHTML = `<div class="eyebrow">RECORDS</div><h1>学習記録</h1>
      <section class="panel"><h3 style="margin-top:0">直近4週間に解いた問題数</h3>
      <svg viewBox="0 0 ${W} ${H + 18}" role="img" aria-label="日ごとの解答数">${cnt.map((c, i) => { const h = c.length / max * H, ok = c.filter(a => a.ok).length / max * H; return `<rect x="${i * bw + 2}" y="${H - h}" width="${bw - 4}" height="${h}" fill="var(--ng-soft)"/><rect x="${i * bw + 2}" y="${H - ok}" width="${bw - 4}" height="${ok}" fill="var(--accent)"><title>${days[i].getMonth() + 1}/${days[i].getDate()} ${c.length}問（正解${c.filter(a => a.ok).length}）</title></rect>`; }).join("")}
      <text x="0" y="${H + 14}" font-size="11" fill="var(--ink2)">${days[0].getMonth() + 1}/${days[0].getDate()}</text><text x="${W}" y="${H + 14}" font-size="11" text-anchor="end" fill="var(--ink2)">今日</text></svg>
      <p class="muted" style="font-size:12.5px">緑＝正解、薄い赤＝不正解</p></section>
      <h2>誤答の原因（診断の累計）</h2>${Object.keys(causes).length ? `<div class="list">${Object.entries(causes).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<a href="#/diag/${k}"><span class="grow">${CAUSES[k]}</span><span class="tag warm">${v}回</span></a>`).join("")}</div>` : '<p class="muted">まだありません。</p>'}
      <h2>最近の解答（新しい順）</h2>${A.length ? `<div style="overflow:auto"><table class="tbl"><thead><tr><th>日時</th><th>問題</th><th>結果</th><th>自信</th><th>時間</th><th>根拠</th><th>原因</th></tr></thead><tbody>
        ${A.slice(-60).reverse().map(a => `<tr><td>${new Date(a.t).toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}</td><td><a href="#/practice/ids/${esc(a.q)}">${esc(a.q)}</a></td><td>${a.ok ? '<span class="tag ok">正解</span>' : '<span class="tag ng">不正解</span>'}</td><td>${CONF[a.conf] || "—"}</td><td>${Math.round(a.ms / 1000)}秒</td><td>${a.explainOk == null ? "—" : a.explainOk ? "○" : "×"}</td><td>${a.cause ? CAUSES[a.cause] : "—"}</td></tr>`).join("")}</tbody></table></div>` : '<p class="muted">まだありません。</p>'}
      <h2>体験の記録</h2>${Object.keys(S.sims).length ? `<div class="list">${Object.entries(S.sims).map(([id, r]) => `<a href="#/sim/${id}"><span class="grow" data-sim="${esc(id)}">${esc(id)}</span><span class="tag">${r.runs}回</span><span class="tag">予測 ${r.predicts.filter(p => p.ok).length}/${r.predicts.length}</span><span class="tag">説明 ${r.explains.filter(p => p.ok).length}/${r.explains.length}</span></a>`).join("")}</div>` : '<p class="muted">まだありません。</p>'}`;
    // 体験はIDではなく題名で出す
    import("../../data/sim_meta.js").then(({ SIM_META }) => el.querySelectorAll("[data-sim]").forEach(x => { const m = SIM_META[x.dataset.sim]; if (m) x.textContent = m.title; })).catch(() => {});
  },
};
