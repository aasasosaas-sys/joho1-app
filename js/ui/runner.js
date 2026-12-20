// 問題演習エンジン：解答 → 自信 → 正誤 → 根拠説明 → （誤答・自信なし）思考段階の追加診断 → 原因の確定 → 記録
import { addAttempt, get, save } from "../core/store.js";

export const CONF = [["sure", "確信あり"], ["maybe", "たぶん"], ["guess", "勘"]];
export const CAUSES = {
  know: "知識不足", mix: "知識の混同", apply: "知識の適用不足", misread: "問題文の読み違い", overlook: "条件の見落とし",
  material: "資料の読み取り不足", graph: "グラフの誤読", trace: "変数の追跡ミス", index: "配列の添字ミス", loop: "繰り返し回数の誤認",
  branch: "条件分岐の誤解", calc: "計算ミス", process: "思考過程の不足", leap: "論理の飛躍", basis: "根拠不足", time: "時間不足", luck: "勘による正答",
};
// 自己申告（どこで迷った？）→ 原因候補
const SELF = [
  ["用語や事実を知らなかった", ["know"]], ["似た用語と取り違えた", ["mix"]], ["知っていたが、この場面で使えなかった", ["apply"]],
  ["問題文・条件を読み違えた／見落とした", ["misread", "overlook"]], ["表・図・グラフの読み取りで迷った", ["material", "graph"]],
  ["プログラムの値の追跡で迷った", ["trace", "index", "loop", "branch"]], ["計算で間違えた", ["calc"]], ["途中から考えがつながらなかった", ["process", "leap"]],
  ["時間が足りず急いだ", ["time"]],
];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mark = i => "①②③④⑤⑥⑦⑧⑨⑩"[i] || String(i + 1);

/**
 * runSet(el, questions, {title, onDone, timed}) — 1問ずつ出題。返り値 Promise<results>
 * 問題の形式は docs/ARCHITECTURE.md（choice / number / order / multi）。material / stem は HTML 可（自作データのみ）。
 */
export function runSet(el, qs, opt = {}) {
  return new Promise(resolve => {
    let i = 0; const results = [];
    const next = async () => {
      if (i >= qs.length) { resolve(results); opt.onDone && opt.onDone(results); return; }
      const r = await runOne(el, qs[i], { idx: i, total: qs.length, title: opt.title, timed: opt.timed });
      results.push(r); i++; if (r.quit) { resolve(results); opt.onDone && opt.onDone(results); return; } next();
    };
    next();
  });
}

export function runOne(el, q, ctx = {}) {
  // 1問を1画面で扱う：問題 → 自信 → 根拠 → 解説 → 診断 を「下に積む」のではなく画面を切り替える。
  // 操作ボタンは下の固定バー、上のタブで問題・解説・診断を行き来できる。
  return new Promise(resolve => {
    const t0 = Date.now(); let hints = 0, picked = null, conf = null, ok = null, ms = 0, trap = null, explainOk = null, cause = null, needDiag = false, done = false;
    el.innerHTML = `<div class="qx">
      <div class="qx-top"><span class="muted">${esc(ctx.title || "演習")}　${ctx.idx + 1} / ${ctx.total}</span>
        <span class="row" style="gap:6px"><span class="tag">${patternName(q.pattern)}</span><span class="tag" id="clock">0秒${q.time ? " / 目安" + q.time + "秒" : ""}</span><button class="btn sm plain" id="quit">終了</button></span></div>
      <div class="meter" style="margin:8px 0 10px"><i style="width:${ctx.idx / ctx.total * 100}%"></i></div>
      <div class="seg qx-tabs" id="tabs" hidden></div>
      <div class="qx-pane" data-p="q">
        <div id="result"></div>
        ${q.material ? `<div class="panel qx-mat">${q.material}</div>` : ""}
        <div class="qstem">${q.stem}</div>
        <div id="ans" style="margin-top:12px"></div>
        <div id="hintbox"></div>
      </div>
      <div class="qx-pane" data-p="why" hidden></div>
      <div class="qx-pane" data-p="ex" hidden></div>
      <div class="qx-pane" data-p="diag" hidden></div>
    </div>
    <div class="qx-bar"><div class="in" id="bar"></div></div>`;
    const $ = s => el.querySelector(s), ans = $("#ans"), bar = $("#bar"), tabs = $("#tabs");
    const pane = n => el.querySelector(`.qx-pane[data-p="${n}"]`);
    const NAMES = { q: "問題", why: "根拠", ex: "解説", diag: "診断" }, opened = new Set(["q"]);
    const show = n => {
      opened.add(n);
      el.querySelectorAll(".qx-pane").forEach(p => p.hidden = p.dataset.p !== n);
      tabs.hidden = opened.size < 2;
      tabs.innerHTML = ["q", "why", "ex", "diag"].filter(k => opened.has(k)).map(k => `<button data-t="${k}" class="${k === n ? "on" : ""}" aria-pressed="${k === n}">${NAMES[k]}</button>`).join("");
      tabs.querySelectorAll("[data-t]").forEach(b => b.onclick = () => show(b.dataset.t));
      const top = el.getBoundingClientRect().top + scrollY - 8; if (scrollY > top) scrollTo({ top, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
    };
    const setBar = (html, wire) => { bar.innerHTML = html; wire && wire(); };
    const clock = $("#clock"); const tick = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000); clock.textContent = s + "秒" + (q.time ? " / 目安" + q.time + "秒" : ""); if (q.time && s > q.time) clock.classList.add("warm"); }, 1000);
    $("#quit").onclick = () => { clearInterval(tick); if (ok !== null && !done) record(); resolve({ quit: true }); };
    const hasHint = q.hints && q.hints.length;
    const hintBtn = () => hasHint && hints < q.hints.length ? `<button class="btn ghost" id="hint">ヒント${q.hints.length > 1 ? `（${hints}/${q.hints.length}）` : ""}</button>` : "";
    const wireHint = () => { const h = $("#hint"); if (h) h.onclick = () => { $("#hintbox").insertAdjacentHTML("beforeend", `<div class="callout warm">ヒント${hints + 1}：${q.hints[hints]}</div>`); hints++; idleBar(); }; };
    const idleBar = () => setBar(hintBtn() + (q.format === "number" ? `<button class="btn" id="go2">決定</button>` : `<span class="qx-msg">答えを選んでください</span>`), () => { wireHint(); const g = $("#go2"); if (g) g.onclick = () => { const v = $("#num").value.trim(); if (v) choose(v); }; });

    // ---- 解答入力 ----
    if (q.format === "number") {
      ans.innerHTML = `<div class="row"><input type="text" inputmode="decimal" id="num" style="width:12em" aria-label="答え"> <span>${esc(q.unit || "")}</span></div>`;
      $("#num").addEventListener("keydown", e => { if (e.key === "Enter") { const v = e.target.value.trim(); if (v) choose(v); } });
    } else {
      ans.innerHTML = `<div class="choices">${q.choices.map((c, j) => `<button class="choice" data-j="${j}"><span class="no">${mark(j)}</span><span>${c}</span></button>`).join("")}</div>`;
      ans.querySelectorAll(".choice").forEach(b => b.onclick = () => choose(+b.dataset.j));
    }
    idleBar();

    function choose(v) {
      if (ok !== null) return; picked = v;
      if (q.format !== "number") ans.querySelectorAll(".choice").forEach(b => b.classList.toggle("sel", +b.dataset.j === v));
      setBar(`<span class="qx-msg">自信は？</span>${CONF.map(([k, t]) => `<button class="btn ${k === "sure" ? "" : "ghost"}" data-c="${k}">${t}</button>`).join("")}`,
        () => bar.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { conf = b.dataset.c; judge(); }));
    }
    function judge() {
      clearInterval(tick); ms = Date.now() - t0;
      ok = q.format === "number" ? Number(String(picked).replace(/,/g, "")) === Number(q.answer) : picked === q.answer;
      if (q.format === "number") $("#num").disabled = true;
      else ans.querySelectorAll(".choice").forEach(b => { const j = +b.dataset.j; b.disabled = true; if (j === q.answer) b.classList.add("ok"); else if (j === picked) b.classList.add("ng"); });
      trap = !ok && q.traps ? q.traps[q.format === "number" ? String(picked) : mark(picked)] || q.traps[String(picked)] : null;
      $("#result").innerHTML = `<div class="callout ${ok ? "ok" : "ng"} fade-in qx-res"><b>${ok ? "正解" : "不正解"}</b>${q.format === "number" ? `（正解 ${esc(q.answer)}${esc(q.unit || "")}）` : ""}${!ok && trap && trap.note ? `<div style="margin-top:4px">${trap.note}</div>` : ""}</div>`;
      needDiag = !ok || conf !== "sure";
      if (q.why && q.why.choices) setBar(`<button class="btn" id="tw">根拠を確かめる →</button>`, () => $("#tw").onclick = toWhy);
      else setBar(`<button class="btn" id="te">解説を見る →</button>`, () => $("#te").onclick = toEx);
    }
    async function toWhy() {
      show("why"); const w = pane("why"); w.innerHTML = `<div class="muted" style="font-size:13px;margin-bottom:6px">正解の根拠を説明できるか確かめます（正誤に関係なく）。</div>`;
      setBar(`<span class="qx-msg">根拠を選んでください</span>`);
      explainOk = await askWhy(w, q.why); if (explainOk === false) needDiag = true;
      setBar(`<button class="btn" id="te">解説を見る →</button>`, () => $("#te").onclick = toEx);
    }
    async function toEx() {
      const x = pane("ex");
      if (!x.innerHTML) { x.innerHTML = await explainHTML(q, picked, ok); if (q.steps && q.steps.length && !needDiag) x.insertAdjacentHTML("beforeend", stepsHTML(q, false)); }
      show("ex");
      if (needDiag && cause === null && !opened.has("diag")) setBar(`<button class="btn ghost" id="nx">次へ</button><button class="btn" id="td">つまずきを診断</button>`, () => { $("#td").onclick = toDiag; $("#nx").onclick = next; });
      else setBar(`<button class="btn" id="nx">次へ →</button>`, () => $("#nx").onclick = next);
    }
    async function toDiag() {
      show("diag"); const d = pane("diag");
      setBar(`<span class="qx-msg">いちばん近いものを選んでください</span><button class="btn ghost" id="nx">スキップ</button>`, () => $("#nx").onclick = next);
      cause = await diagnose(d, q, { ok, conf, explainOk, trap, ms });
      if (q.steps && q.steps.length) d.insertAdjacentHTML("beforeend", stepsHTML(q, true));
      setBar(`<button class="btn ghost" id="bx">解説に戻る</button><button class="btn" id="nx">次へ →</button>`, () => { $("#bx").onclick = () => show("ex"); $("#nx").onclick = next; });
    }
    let attempt = null;
    function record() { done = true; attempt = addAttempt({ q: q.id, k: q.k || [], s: q.skill || [], ok, conf, ms, limit: q.time || null, hints, explainOk, pattern: q.pattern || 0, cause, picked }); }
    function next() { if (!done) record(); resolve({ q: q.id, ok, conf, ms, cause, explainOk, attempt }); }
  });
}

// ---- 解答解説（正解・解説・詳しい解説・選択肢ごとの検討・関連知識） ----
let KN = null;
async function nodesOf(ids) {
  try {
    if (!KN) { const [{ NODES }, { canon }] = await Promise.all([import("../../data/knowledge.js"), import("../core/kcanon.js")]); const by = new Map(NODES.map(n => [n.id, n])); KN = { by, canon }; }
    return [...new Set((ids || []).map(KN.canon))].map(id => KN.by.get(id)).filter(n => n && n.def).slice(0, 3);
  } catch { return []; }
}
async function explainHTML(q, picked, ok) {
  const isNum = q.format === "number";
  const right = isNum ? `${esc(q.answer)}${esc(q.unit || "")}` : `${mark(q.answer)} ${q.choices[q.answer]}`;
  const yours = isNum ? `${esc(picked)}${esc(q.unit || "")}` : `${mark(picked)} ${q.choices[picked]}`;
  const note = j => (q.choiceNotes && q.choiceNotes[j]) || (q.traps && q.traps[mark(+j)] && q.traps[mark(+j)].note) || "";
  const choices = isNum ? "" : `<details class="ex-sec ex-fold"><summary class="ex-h">選択肢ごとの検討（${q.choices.length}つ）</summary><ul class="ex-choices">${q.choices.map((c, j) => {
    const n = note(j), r = j === q.answer;
    return `<li class="${r ? "ok" : j === picked ? "ng" : ""}"><span class="ex-mk">${r ? "○" : "×"}</span><div><b>${mark(j)}</b> ${c}${n ? `<div class="ex-note">${n}</div>` : r ? "" : ""}${j === picked && !r ? `<div class="ex-you">← あなたの答え</div>` : ""}</div></li>`;
  }).join("")}</ul></details>`;
  const ns = await nodesOf(q.k);
  const rel = ns.length ? `<details class="ex-sec ex-fold"><summary class="ex-h">関連する知識（${ns.length}）</summary>${ns.map(n => `<div class="ex-kn"><b>${esc(n.title)}</b>：${esc(n.def)}<div class="row" style="gap:6px;margin-top:4px"><a class="btn sm ghost" href="#/search/${encodeURIComponent(n.title)}">詳しく調べる</a><a class="btn sm plain" href="#/practice/k/${n.id}">この知識の問題</a></div></div>`).join("")}</details>` : "";
  return `<div class="panel ex">
    <div class="eyebrow">解答解説</div>
    <div class="ex-ans"><span class="tag ok">正解</span> ${right}${!ok ? `<div class="ex-you" style="margin-top:4px">あなたの答え：${yours}</div>` : ""}</div>
    <div class="ex-sec"><div class="ex-h">ポイント</div>${q.explain || ""}</div>
    ${q.detail ? `<div class="ex-sec"><div class="ex-h">くわしい解説</div><div class="ex-detail">${q.detail}</div></div>` : ""}
    ${choices}${rel}
    ${q.sim ? `<p style="margin:10px 0 0"><a class="btn sm ghost" href="#/sim/${q.sim}">体験で確かめる</a></p>` : ""}
  </div>`;
}
function stepsHTML(q, diagShown) {
  return `<details class="panel ex" ${diagShown ? "" : "open"}><summary><b>正解までの考え方（段階ごと）</b></summary><ol class="ex-steps">${q.steps.map(st => `<li><div>${st.q}</div><div class="ex-note">→ <b>${st.choices[st.answer]}</b>${st.why ? "。" + st.why : ""}</div>${st.fix ? `<div class="ex-note">コツ：${st.fix}</div>` : ""}</li>`).join("")}</ol></details>`;
}

function askWhy(host, why) {
  return new Promise(res => {
    const d = document.createElement("div"); d.className = "panel fade-in";
    d.innerHTML = `<div class="eyebrow">根拠を説明</div><p style="margin:.2em 0 .5em">${why.q || "正解の根拠として最も適切なものは？"}</p><div class="choices">${why.choices.map((c, j) => `<button class="choice" data-j="${j}"><span class="no">${mark(j)}</span><span>${c}</span></button>`).join("")}</div>`;
    host.appendChild(d);
    d.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      const j = +b.dataset.j, ok = j === why.answer;
      d.querySelectorAll(".choice").forEach(x => { x.disabled = true; const k = +x.dataset.j; if (k === why.answer) x.classList.add("ok"); else if (k === j) x.classList.add("ng"); });
      res(ok);
    });
  });
}

// 原因を1つに断定しない：自己申告＋思考段階の小問で絞り込む
async function diagnose(host, q, st) {
  const d = document.createElement("div"); d.className = "panel fade-in"; host.appendChild(d);
  d.innerHTML = `<div class="eyebrow">思考診断</div><p style="margin:.2em 0">${st.ok ? (st.conf === "guess" ? "勘で正解した問題も、理解を確かめておこう。" : "自信がなかった所を確かめよう。") : "どこで崩れたのかを、いっしょに特定しよう。"}</p>
    ${st.trap && st.trap.hypotheses ? `<p class="muted" style="font-size:13.5px">この選択肢を選ぶ原因として考えられるもの：${st.trap.hypotheses.map(esc).join(" ／ ")}（まだ決めつけません）</p>` : ""}
    <p style="margin:.6em 0 .3em"><b>自分ではどこで迷った？</b>（いちばん近いもの）</p><div class="choices" id="self"></div><div id="steps"></div><div id="res"></div>`;
  const pick = await new Promise(res => {
    const box = d.querySelector("#self");
    const opts = st.ok && st.conf === "guess" ? [["根拠なく選んだ", ["luck"]], ...SELF] : SELF;
    box.innerHTML = opts.map(([t], j) => `<button class="choice" data-j="${j}"><span class="no">${mark(j)}</span><span>${t}</span></button>`).join("") + `<button class="choice" data-j="-1"><span class="no">－</span><span>分からない</span></button>`;
    box.querySelectorAll(".choice").forEach(b => b.onclick = () => { box.querySelectorAll(".choice").forEach(x => x.disabled = true); b.classList.add("sel"); const j = +b.dataset.j; res(j < 0 ? [] : opts[j][1]); });
  });
  // 思考段階ごとの追加診断（ある場合）
  let broken = null;
  if (q.steps && q.steps.length) {
    const sb = d.querySelector("#steps"); sb.innerHTML = `<p style="margin:.8em 0 .3em"><b>正解までの段階を1つずつ確認</b></p>`;
    for (let s = 0; s < q.steps.length; s++) {
      const stp = q.steps[s];
      const ok = await new Promise(res => {
        const w = document.createElement("div"); w.className = "fade-in"; w.style.margin = "8px 0";
        w.innerHTML = `<div style="font-size:14px"><span class="tag info">段階${s + 1}</span> ${stp.q}</div><div class="choices" style="margin-top:6px">${stp.choices.map((c, j) => `<button class="choice" data-j="${j}"><span class="no">${mark(j)}</span><span>${c}</span></button>`).join("")}</div>`;
        sb.appendChild(w);
        w.querySelectorAll(".choice").forEach(b => b.onclick = () => { const j = +b.dataset.j; w.querySelectorAll(".choice").forEach(x => { x.disabled = true; const k = +x.dataset.j; if (k === stp.answer) x.classList.add("ok"); else if (k === j) x.classList.add("ng"); }); if (stp.why) w.insertAdjacentHTML("beforeend", `<div class="muted" style="font-size:13.5px;margin-top:4px">${stp.why}</div>`); res(j === stp.answer); });
      });
      if (!ok) { broken = s; break; }
    }
  }
  // 原因の決定：段階の失敗（cause が書いてあれば最優先）＞ 自己申告 ＞ 不明
  let cause = null, basis = "";
  if (broken != null && q.steps[broken].cause) { cause = q.steps[broken].cause; basis = `段階${broken + 1}「${q.steps[broken].q.replace(/<[^>]+>/g, "").slice(0, 30)}…」でつまずいた`; }
  else if (pick.length === 1) { cause = pick[0]; basis = "自己申告"; }
  else if (pick.length > 1 && broken != null) { cause = pick[0]; basis = `自己申告と段階${broken + 1}の結果`; }
  else if (pick.length > 1) { cause = null; basis = "候補：" + pick.map(c => CAUSES[c]).join("・") + "（次に同種の問題で絞り込みます）"; }
  if (st.ok && st.conf === "guess" && !cause) cause = "luck";
  if (!st.ok && st.ms && q.time && st.ms > q.time * 1000 * 1.5 && !cause) { cause = "time"; basis = "目安時間を大きく超えた"; }
  const S = get(); S.diag.push({ t: Date.now(), q: q.id, step: broken, cause, candidates: pick, confirmed: !!cause && broken != null }); save();
  d.querySelector("#res").innerHTML = `<div class="callout ${cause ? "warm" : ""}" style="margin-top:10px">診断：<b>${cause ? CAUSES[cause] : "まだ特定できません"}</b>${basis ? `（${basis}）` : ""}${broken != null && q.steps[broken].fix ? "<br>" + q.steps[broken].fix : ""}</div>`;
  return cause;
}

export const PATTERNS = ["", "用語→意味", "意味→用語", "特徴", "比較", "原因→結果", "結果→原因", "判断の根拠", "誤りの修正", "場面→知識", "図・グラフ", "条件変更", "実験→原理", "知識の組合せ", "未知への応用", "解決法の比較", "共テ形式"];
export const patternName = p => PATTERNS[p] || "問題";
