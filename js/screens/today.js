// 今日の学習
import { buildToday } from "../core/planner.js";
import { pct } from "../core/mastery.js";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const row = (r, why) => `<a href="#/practice/k/${r.n.id}"><span class="grow"><b>${esc(r.n.title || r.n.term)}</b><br><span class="muted" style="font-size:13px">${why(r)}</span></span><span class="tag">${pct(r.m.mastery)}</span></a>`;
export default {
  title: "今日の学習",
  async render(el) {
    const T = await buildToday();
    const { SIM_META = {} } = T.sims.length ? await import("../../data/sim_meta.js").catch(() => ({})) : {};
    const sec = (title, desc, list, why) => list.length ? `<h2>${title}</h2><p class="muted" style="margin-top:-.4em;font-size:13.5px">${desc}</p><div class="list">${list.map(r => row(r, why)).join("")}</div>` : "";
    el.innerHTML = `<div class="eyebrow">TODAY · ${T.date}</div><h1>今日の学習</h1>
      <p class="lead">学習記録から自動で組み立てています。上から順に進めると効率的です。</p>
      ${!T.nodes ? `<div class="callout warm">知識データを準備中です。準備ができると、ここに今日のメニューが出ます。</div>` : ""}
      ${sec("優先復習", "復習の予定日が来た知識", T.review, r => "予定日を過ぎています")}
      ${T.causes.length ? `<h2>苦手な考え方</h2><div class="list">${T.causes.map(c => `<a href="#/diag/${c.k}"><span class="grow"><b>${c.name}</b><br><span class="muted" style="font-size:13px">直近30日で${c.n}回。この考え方だけを集中して練習</span></span><span class="tag warm">練習</span></a>`).join("")}</div>` : ""}
      ${sec("苦手な知識", "習熟度が低く、出題頻度・配点・前提としての重要性が高い順", T.weak, r => `正答率 ${pct(r.m.acc)}・説明 ${pct(r.m.explain)}`)}
      ${sec("未学習", "まだ測定していない知識（前提がそろっているものから）", T.fresh, r => esc((r.n.def || "").slice(0, 60)))}
      ${sec("定着の確認", "習熟度は高いが、日をあけた再確認がまだ", T.retain, r => "2日以上あけて確認")}
      ${sec("応用演習", "基本は解けるが、応用問題が未測定または苦手", T.apply, r => `応用 ${pct(r.m.apply)}`)}
      ${T.sims.length ? `<h2>おすすめの体験</h2><div class="list">${T.sims.map(s => `<a href="#/sim/${s}"><span class="grow">${esc((SIM_META[s] || {}).title || s)}</span><span class="tag info">体験</span></a>`).join("")}</div>` : ""}
      ${T.mock ? `<h2>共通テスト形式</h2><div class="list"><a href="#/mock"><span class="grow"><b>時間を計って共テ形式の演習</b><br><span class="muted" style="font-size:13px">しばらく模試モードをやっていません</span></span><span class="tag">模試</span></a></div>` : ""}`;
  },
};
