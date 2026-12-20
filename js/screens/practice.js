// 実戦問題演習：#/practice（選択画面） #/practice/k/<知識id> #/practice/unit/<middle> #/practice/pattern/<n> #/practice/ids/<id,id>
import { allQuestions } from "../../data/questions/index.js";
import { runSet, PATTERNS } from "../ui/runner.js";
import { get } from "../core/store.js";
import { canon, hasK } from "../core/kcanon.js";

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// 未回答を先に、その後に間違えた・自信なしの問題
export function order(qs) {
  const S = get(), last = {}; S.attempts.forEach(a => { last[a.q] = a; });
  const rank = q => !last[q.id] ? 0 : (!last[q.id].ok || last[q.id].conf !== "sure") ? 1 : 2;
  return shuffle(qs.slice()).sort((a, b) => rank(a) - rank(b));
}

export default {
  title: "実戦問題演習",
  async render(el, arg) {
    const all = await allQuestions();
    let [mode, val] = (arg || "").split("/");
    if (mode === "k") val = canon(decodeURIComponent(val || ""));   // 体験の別名 id → 正式 id
    if (mode) {
      let qs = mode === "k" ? all.filter(q => hasK(q.k, val) || hasK(q.skill, val))
        : mode === "unit" ? all.filter(q => q.unit === val || (q.k || []).some(k => k.startsWith(val)))
        : mode === "pattern" ? all.filter(q => q.pattern === +val)
        : mode === "ids" ? val.split(",").map(id => all.find(q => q.id === id)).filter(Boolean)
        : all;
      if (!qs.length) { el.innerHTML = `<h1>実戦問題演習</h1><div class="callout warm">この条件の問題はまだありません（問題は作成中です）。</div><a href="#/practice">条件を選び直す</a>`; return; }
      qs = mode === "ids" ? qs : order(qs).slice(0, 10);
      const host = document.createElement("div"); el.appendChild(host);
      const res = await runSet(host, qs, { title: mode === "k" ? "知識別演習" : "演習" });
      const done = res.filter(r => !r.quit), ok = done.filter(r => r.ok).length;
      host.innerHTML = `<h1>結果</h1><div class="kpi"><div><b>${done.length}</b><span>解いた</span></div><div><b>${ok}</b><span>正解</span></div><div><b>${done.filter(r => r.ok && r.conf !== "sure").length}</b><span>自信なしの正解</span></div><div><b>${done.filter(r => r.cause).length}</b><span>原因を診断</span></div></div>
        <div class="row" style="margin-top:14px"><a class="btn" href="#/weak">苦手克服へ</a><a class="btn ghost" href="#/practice">別の演習</a></div>`;
      return;
    }
    const byPat = {}; all.forEach(q => { byPat[q.pattern] = (byPat[q.pattern] || 0) + 1; });
    el.innerHTML = `<div class="eyebrow">PRACTICE</div><h1>実戦問題演習</h1>
      <p class="lead">まだ解いていない問題から順に出します。答えたあと「自信」を選び、根拠を説明し、必要なら思考診断をします。</p>
      <div class="row"><a class="btn" href="#/practice/all/">おまかせ10問</a><a class="btn ghost" href="#/mock">共テ形式の模試モード</a></div>
      <h2>出題の方向から選ぶ</h2><div class="pgrid">${PATTERNS.map((p, i) => i && byPat[i] ? `<a href="#/practice/pattern/${i}"><b>${p}</b><span class="tag">${byPat[i]}問</span></a>` : "").join("") || '<p class="muted">問題を作成中です。</p>'}</div>
      <p class="muted" style="font-size:13px">問題数：${all.length}</p>`;
  },
};
