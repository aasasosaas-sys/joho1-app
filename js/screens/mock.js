// 模試モード：共テ形式の問題（pattern 16 / mock:true / group あり）を時間を計って通しで解く。終わるまで正誤は見せない。
// 結果：得点・問題ごとの時間・誤答（原因の診断は演習画面で）。記録は S.mock と attempts。
import { allQuestions } from "../../data/questions/index.js";
import { get, save, addAttempt } from "../core/store.js";
import { CONF, CAUSES, patternName } from "../ui/runner.js";
import { esc, mark } from "../ui/kn.js";

const FULL = { boxes: 40, min: 60 };   // 本番の目安（解答欄 約40・60分）
const isMock = q => q.pattern === 16 || q.mock === true || !!q.group;
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const plain = h => String(h || "").replace(/<[^>]+>/g, "");

export default {
  title: "模試モード",
  async render(el) {
    const all = await allQuestions();
    const pool = all.filter(isMock);
    let timer = null;
    const st = { min: null };
    // 大問セット（group）ごとにまとめる
    const groups = new Map();
    pool.forEach(q => { const g = q.group || q.id; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(q); });
    // 本番と同じ構成：第1問 小問集合／第2問 A・B（情報社会・メディア・ネットワーク等）／第3問 プログラム／第4問 データ分析。
    // まだ解いていない大問を優先して選ぶ。
    const used = new Map(); (get().mock || []).forEach(m => (m.set || []).forEach(id => { const q = pool.find(x => x.id === id); if (q && q.group) used.set(q.group, (used.get(q.group) || 0) + 1); }));
    const G = [...groups.keys()].filter(g => groups.get(g).length > 1);
    const pickFrom = (list, not = []) => { const c = list.filter(g => !not.includes(g)); if (!c.length) return null; c.sort((a, b) => (used.get(a) || 0) - (used.get(b) || 0) || Math.random() - .5); return c[0]; };
    const isSmall = g => /^sm-G0[12]$/.test(g);
    let plan = null;
    const compose = () => {
      const p1 = pickFrom(G.filter(isSmall));
      const ab = G.filter(g => /^(sm|cn)-G/.test(g) && !isSmall(g));
      const p2a = pickFrom(ab), p2b = pickFrom(ab, [p2a]);
      const p3 = pickFrom(G.filter(g => /^prog-G/.test(g))), p4 = pickFrom(G.filter(g => /^data-G/.test(g)));
      plan = [["第1問", p1], ["第2問A", p2a], ["第2問B", p2b], ["第3問", p3], ["第4問", p4]].filter(x => x[1]);
    };
    compose();
    const ordered = () => plan.flatMap(([, g]) => groups.get(g));
    const title = g => { const m = (groups.get(g)[0].material || groups.get(g)[0].stem || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); return m.slice(0, 34) + (m.length > 34 ? "…" : ""); };
    const suggested = () => plan.length >= 5 ? FULL.min : Math.max(5, Math.ceil(ordered().reduce((s, q) => s + (q.time || 90), 0) / 60));
    const setup = () => {
      const S = get(), hist = (S.mock || []).slice(-8).reverse();
      st.min = st.min || suggested();
      const enough = plan.length >= 5;
      el.innerHTML = `<div class="eyebrow">MOCK EXAM</div><h1>模試モード</h1>
        <p class="lead">共通テストと同じように、時間を計って通しで解きます。終わるまで正解は表示しません。</p>
        ${pool.length === 0 ? `<div class="callout warm">共テ形式の問題がまだありません（問題は作成中です）。今は<a href="#/practice">実戦問題演習</a>を使ってください。</div>` :
          enough ? "" : `<div class="callout warm">共テ形式の問題は今 <b>${pool.length}問</b> だけです。本番（解答欄 約${FULL.boxes}・${FULL.min}分）には足りないので、<b>短縮版</b>として実施します。得点は本番の点数の予想にはなりません。</div>`}
        ${pool.length ? `<section class="panel">
          <label class="field">制限時間（分）<input type="number" id="min" min="1" max="180" value="${st.min}" style="width:7em"></label>
          <p class="muted" style="font-size:13px">おすすめ：${suggested()}分（${enough ? "本番と同じ" : "各問の目安時間の合計"}）。今回の問題数：${ordered().length}問（共テ形式の問題は全部で${pool.length}問・${groups.size}セット）</p>
          <div class="list" style="margin:8px 0">${plan.map(([n, g]) => `<div><span class="tag">${n}</span><span class="grow">${esc(title(g))}</span><span class="muted">${groups.get(g).length}問</span></div>`).join("")}</div>
          <div class="row"><button class="btn" id="go">始める</button><button class="btn ghost" id="reroll">別の組み合わせ</button></div></section>` : ""}
        <h2>これまでの模試</h2>${hist.length ? `<div class="list">${hist.map(h => `<div><span class="grow">${new Date(h.t).toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}　${h.set.length}問・${Math.round(h.ms / 60000)}分</span><span class="tag ${h.score / h.max >= .9 ? "ok" : h.score / h.max >= .7 ? "warm" : "ng"}">${h.score} / ${h.max}点</span></div>`).join("")}</div>` : '<p class="muted">まだありません。</p>'}`;
      const go = el.querySelector("#go");
      const rr = el.querySelector("#reroll"); if (rr) rr.onclick = () => { st.min = null; [...groups.keys()].forEach(g => used.set(g, (used.get(g) || 0) + (plan.some(p => p[1] === g) ? 1 : 0))); compose(); setup(); };
      if (go) go.onclick = () => { st.min = Math.max(1, Math.min(180, +el.querySelector("#min").value || suggested())); exam(ordered()); };
    };

    const exam = qs => {
      const limit = st.min * 60, t0 = Date.now();
      const ans = qs.map(() => ({ v: null, conf: null, ms: 0, flag: false }));
      let cur = 0, shownAt = Date.now(), finished = false;
      const leave = () => { ans[cur].ms += Date.now() - shownAt; shownAt = Date.now(); };
      el.innerHTML = `<div class="mockbar"><b id="clk">${fmt(limit)}</b><span class="muted" id="cnt"></span><span class="grow"></span><button class="btn sm" id="submit">提出する</button></div>
        <nav class="mocknav" id="nav" aria-label="問題番号"></nav><div id="q"></div>
        <div class="row" style="margin-top:14px"><button class="btn plain" id="prev">← 前</button><button class="btn" id="next">次 →</button></div>`;
      const nav = el.querySelector("#nav"), qh = el.querySelector("#q");
      const drawNav = () => {
        nav.innerHTML = qs.map((q, i) => `<button data-i="${i}" class="${i === cur ? "cur" : ""} ${ans[i].v != null ? "ans" : ""} ${ans[i].flag ? "flag" : ""}" aria-label="${i + 1}問目${ans[i].v != null ? "（解答済み）" : ""}${ans[i].flag ? "（見直し）" : ""}">${i + 1}</button>`).join("");
        nav.querySelectorAll("button").forEach(b => b.onclick = () => go(+b.dataset.i));
        el.querySelector("#cnt").textContent = `解答 ${ans.filter(a => a.v != null).length} / ${qs.length}`;
      };
      const drawQ = () => {
        const q = qs[cur], a = ans[cur];
        const prevSame = cur > 0 && q.group && qs[cur - 1].group === q.group;
        const mat = q.material || (q.group ? (qs.find(x => x.group === q.group && x.material) || {}).material : "");
        qh.innerHTML = `<div class="row" style="justify-content:space-between;margin-top:10px"><span class="muted">第${cur + 1}問${q.points ? `（${q.points}点）` : ""}</span><label class="row" style="gap:4px;font-size:14px"><input type="checkbox" id="flag" ${a.flag ? "checked" : ""}> 見直す</label></div>
          ${mat ? `<${prevSame ? "details" : "div"} class="panel" style="margin:8px 0">${prevSame ? "<summary>資料（前の問題と共通）</summary>" : ""}${mat}</${prevSame ? "details" : "div"}>` : ""}
          <div class="qstem" style="font-size:1.06rem">${q.stem}</div><div id="ans" style="margin-top:12px"></div>
          <div class="row" style="margin-top:10px;font-size:14px">自信 <div class="seg" id="conf">${CONF.map(([k, t]) => `<button data-c="${k}" aria-pressed="${a.conf === k}">${t}</button>`).join("")}</div></div>`;
        const box = qh.querySelector("#ans");
        if (q.format === "number") {
          box.innerHTML = `<input type="text" inputmode="decimal" id="num" style="width:12em" aria-label="答え" value="${esc(a.v ?? "")}"> ${esc(q.unit || "")}`;
          box.querySelector("#num").oninput = e => { a.v = e.target.value.trim() || null; drawNav(); };
        } else {
          box.innerHTML = `<div class="choices">${(q.choices || []).map((c, j) => `<button class="choice ${a.v === j ? "sel" : ""}" data-j="${j}"><span class="no">${mark(j)}</span><span>${c}</span></button>`).join("")}</div>`;
          box.querySelectorAll(".choice").forEach(b => b.onclick = () => { a.v = +b.dataset.j; box.querySelectorAll(".choice").forEach(x => x.classList.toggle("sel", x === b)); drawNav(); });
        }
        qh.querySelector("#flag").onchange = e => { a.flag = e.target.checked; drawNav(); };
        qh.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { a.conf = b.dataset.c; qh.querySelectorAll("[data-c]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
        el.querySelector("#prev").disabled = cur === 0;
        el.querySelector("#next").textContent = cur === qs.length - 1 ? "最後の問題です" : "次 →";
        el.querySelector("#next").disabled = cur === qs.length - 1;
      };
      const go = i => { leave(); cur = Math.max(0, Math.min(qs.length - 1, i)); drawNav(); drawQ(); window.scrollTo(0, 0); };
      el.querySelector("#prev").onclick = () => go(cur - 1);
      el.querySelector("#next").onclick = () => go(cur + 1);
      const sub = el.querySelector("#submit");
      sub.onclick = () => {
        const left = ans.filter(a => a.v == null).length;
        if (left && !sub.dataset.sure) { sub.dataset.sure = 1; sub.textContent = `未解答${left}問。本当に提出`; return; }
        finish(false);
      };
      const clk = el.querySelector("#clk");
      timer = setInterval(() => {
        const rest = limit - (Date.now() - t0) / 1000;
        clk.textContent = fmt(Math.max(0, rest)); clk.classList.toggle("low", rest < 300);
        if (rest <= 0) finish(true);
      }, 500);
      drawNav(); drawQ();

      function finish(timeUp) {
        if (finished) return; finished = true; clearInterval(timer); timer = null; leave();
        const total = Date.now() - t0;
        const detail = qs.map((q, i) => {
          const a = ans[i];
          const ok = a.v != null && (q.format === "number" ? Number(String(a.v).replace(/,/g, "")) === Number(q.answer) : a.v === q.answer);
          return { q: q.id, ok, picked: a.v, conf: a.conf, ms: a.ms, pts: q.points || 1 };
        });
        const score = detail.reduce((s, d) => s + (d.ok ? d.pts : 0), 0), max = detail.reduce((s, d) => s + d.pts, 0);
        detail.forEach((d, i) => {
          const q = qs[i];
          if (d.picked == null) return;   // 未解答は記録しない（時間切れの扱いは結果に表示）
          addAttempt({ q: q.id, k: q.k || [], s: q.skill || [], ok: d.ok, conf: d.conf || "maybe", ms: d.ms, limit: q.time || null, hints: 0, explainOk: null, pattern: q.pattern || 16, cause: d.ok && d.conf === "guess" ? "luck" : null, mock: true });
        });
        const S = get(); S.mock = S.mock || [];
        S.mock.push({ t: Date.now(), set: qs.map(q => q.id), score, max, ms: total, limit: limit * 1000, timeUp, detail }); save();
        result(qs, detail, score, max, total, timeUp);
      }
    };

    const result = (qs, detail, score, max, total, timeUp) => {
      const wrong = detail.filter(d => !d.ok).map(d => d.q);
      const unsure = detail.filter(d => d.ok && d.conf && d.conf !== "sure").map(d => d.q);
      const maxMs = Math.max(1, ...detail.map(d => d.ms));
      const S = get();
      const causes = {}; S.attempts.filter(a => a.cause && wrong.includes(a.q)).forEach(a => { causes[a.cause] = (causes[a.cause] || 0) + 1; });
      el.innerHTML = `<div class="eyebrow">MOCK EXAM</div><h1>模試の結果</h1>
        ${timeUp ? `<div class="callout warm">時間切れで終了しました。</div>` : ""}
        <div class="kpi"><div><b>${score} / ${max}</b><span>得点</span></div><div><b>${detail.filter(d => d.ok).length} / ${detail.length}</b><span>正解した問題</span></div><div><b>${total < 60000 ? Math.round(total / 1000) + "秒" : Math.floor(total / 60000) + "分" + Math.round(total % 60000 / 1000) + "秒"}</b><span>かかった時間</span></div><div><b>${unsure.length}</b><span>自信なしの正解</span></div><div><b>${detail.filter(d => d.picked == null).length}</b><span>未解答</span></div></div>
        ${qs.length < FULL.boxes ? `<p class="muted" style="font-size:13px">短縮版（${qs.length}問）なので、本番の得点の予想には使えません。</p>` : ""}
        <h2>問題ごとの時間と正誤</h2>
        <div class="mockres">${qs.map((q, i) => { const d = detail[i]; return `<details><summary><span class="tag ${d.ok ? "ok" : d.picked == null ? "" : "ng"}">${d.ok ? "○" : d.picked == null ? "未" : "×"}</span><span class="grow">第${i + 1}問 <span class="muted" style="font-size:12.5px">${patternName(q.pattern)}${d.conf ? "・" + (CONF.find(c => c[0] === d.conf) || [])[1] : ""}</span></span>
          <span class="tbar"><i style="width:${d.ms / maxMs * 100}%" class="${q.time && d.ms > q.time * 1000 ? "over" : ""}"></i></span><span class="muted" style="font-size:12.5px;min-width:5.5em;text-align:right">${Math.round(d.ms / 1000)}秒${q.time ? "/" + q.time : ""}</span></summary>
          <div class="panel" style="margin:6px 0 10px"><div style="font-size:14px">${plain(q.stem).slice(0, 120)}</div><p style="margin:.4em 0">あなたの答え：${d.picked == null ? "未解答" : q.format === "number" ? esc(d.picked) : mark(d.picked)}　正解：${q.format === "number" ? esc(q.answer) : mark(q.answer)}</p><div class="muted" style="font-size:14px">${q.explain || ""}</div></div></details>`; }).join("")}</div>
        <p class="muted" style="font-size:12.5px">棒の長さ＝その問題に使った時間。赤い棒は目安時間を超えた問題。</p>
        <h2>原因の診断</h2>
        <p class="muted" style="font-size:13.5px">模試の中では原因を決めつけません。まちがえた問題・自信がなかった問題を演習でもう一度解き、どの段階で崩れたかを確かめます。</p>
        ${Object.keys(causes).length ? `<p>これまでの診断：${Object.entries(causes).map(([c, v]) => `<a href="#/diag/${c}">${CAUSES[c]}</a>（${v}）`).join("、")}</p>` : ""}
        <div class="row">${wrong.concat(unsure).length ? `<a class="btn" href="#/practice/ids/${wrong.concat(unsure).map(encodeURIComponent).join(",")}">まちがい・自信なしを診断する（${wrong.concat(unsure).length}問）</a>` : ""}<button class="btn ghost" id="back">模試モードへ</button></div>`;
      el.querySelector("#back").onclick = setup;
    };

    setup();
    return { destroy() { if (timer) clearInterval(timer); } };
  },
};
