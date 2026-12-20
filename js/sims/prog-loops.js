// 繰り返しの回数・二重ループ。「この行は何回実行されるか」を予測し、カウンタとマス目で確かめる。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { parse, run, fmt } from "./_dncl.js";
import { codeView, memView, esc, seg, waitEnd, injectStyle, pad2, countsUpTo, hudProg } from "./_progui.js";
import { stat as hstat } from "../core/hud.js";
import { missionPanel } from "../ui/mission.js";
import { roundsGame, msStyle } from "./_progms.js";

export const meta = {
  id: "prog-loops", title: "繰り返しの回数と二重ループ", unit: { major: "プログラミング", middle: "繰り返し" },
  knowledge: ["k-prog-loop-count", "k-prog-loop-step", "k-prog-nested-loop", "k-prog-nested-triangle", "k-prog-while-loop"], level: 2, threeD: false,
  summary: "「この行は何回実行される？」を先に予測し、ジッコウが通るたびに増えるカウンタとマス目で確かめる。外側1回ごとに内側が全部回る二重ループの回数を、式で説明できるようにする。",
};

const PRESETS = [
  { name: "1重ループ", params: { n: [1, 12] }, grid: { col: "i" }, code: `n = 5
kaisu = 0
i を 1 から n まで 1 ずつ増やしながら繰り返す:
  kaisu = kaisu + 1
表示する(kaisu)`, formula: e => `i = 1, 2, …, ${e.n} の ${e.n} 回` },
  { name: "増やす幅を変える", params: { n: [0, 30], haba: [1, 6] }, grid: { col: "i" }, code: `n = 10, haba = 3
kaisu = 0
i を 0 から n まで haba ずつ増やしながら繰り返す:
  kaisu = kaisu + 1
表示する(kaisu)`, formula: e => `i = 0, ${e.haba}, ${2 * e.haba}, … と ${e.n} 以下の間：(${e.n} − 0) ÷ ${e.haba} + 1 = ${Math.floor(e.n / e.haba) + 1} 回（÷ は商）` },
  { name: "二重ループ（同じ回数）", params: { n: [1, 10] }, grid: { row: "i", col: "j" }, code: `n = 4
kaisu = 0
i を 1 から n まで 1 ずつ増やしながら繰り返す:
  j を 1 から n まで 1 ずつ増やしながら繰り返す:
    kaisu = kaisu + 1
表示する(kaisu)`, formula: e => `外側 ${e.n} 回 × 内側 ${e.n} 回 = ${e.n * e.n} 回` },
  { name: "二重ループ（外と内がちがう）", params: { m: [1, 8], n: [1, 8] }, grid: { row: "i", col: "j" }, code: `m = 3, n = 5
kaisu = 0
i を 1 から m まで 1 ずつ増やしながら繰り返す:
  j を 1 から n まで 1 ずつ増やしながら繰り返す:
    kaisu = kaisu + 1
表示する(kaisu)`, formula: e => `外側 ${e.m} 回 × 内側 ${e.n} 回 = ${e.m * e.n} 回` },
  { name: "二重ループ（内側が i から）", params: { n: [1, 10] }, grid: { row: "i", col: "j" }, code: `n = 4
kaisu = 0
i を 1 から n まで 1 ずつ増やしながら繰り返す:
  j を i から n まで 1 ずつ増やしながら繰り返す:
    kaisu = kaisu + 1
表示する(kaisu)`, formula: e => `${Array.from({ length: e.n }, (_, k) => e.n - k).join(" + ")} = ${e.n}×(${e.n}+1)÷2 = ${e.n * (e.n + 1) / 2} 回` },
  { name: "2倍にしていく（の間繰り返す）", params: { n: [1, 200] }, grid: { col: "x" }, code: `n = 20
x = 1
kaisu = 0
x < n の間繰り返す:
  x = x * 2
  kaisu = kaisu + 1
表示する(kaisu)`, formula: e => { let k = 0, x = 1; while (x < e.n) { x *= 2; k++; } return `x = 1 → 2 → 4 → … 2を${k}回かけると ${x} ≧ ${e.n} で終了：${k} 回（n が2倍になっても1回しか増えない）`; } },
];
const TARGET = /^kaisu = kaisu \+ 1$/;

export function mount(el, ctx = {}) {
  injectStyle(); style();
  const st = { preset: 2, vals: {}, prog: null, res: null, tline: -1, gran: 1, pred: null, judged: false };
  el.innerHTML = `<div class="eyebrow">体験 · プログラミング</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); left.className = right.className = "pv-col"; grid.append(left, right);

  const top = document.createElement("div"); left.appendChild(top);
  top.innerHTML = `<label class="field">プログラム<select data-k="preset" style="width:100%;min-height:40px">${PRESETS.map((p, i) => `<option value="${i}" ${i === st.preset ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>`;
  const codeHost = document.createElement("div"); left.appendChild(codeHost);
  const stageHost = document.createElement("div"); left.appendChild(stageHost);
  const ctr = document.createElement("div"); ctr.className = "panel"; left.appendChild(ctr);
  ctr.innerHTML = `<div class="row" style="justify-content:space-between"><div><div class="eyebrow">カウンタ</div><div style="font-size:14px">青い線の行 <span class="mono" data-o="tname"></span> を実行した回数</div></div><div class="lp-big mono" data-o="count">0</div></div>
    <div class="lp-grid" data-o="grid" aria-label="実行した組み合わせのマス目"></div><div data-o="formula"></div>`;
  const memHost = document.createElement("div"); left.appendChild(memHost);
  const mem = memView(memHost);
  const lg = legend(["runner"]); lg.querySelector("span").innerHTML = "<b>ジッコウ</b> … 今実行している行にいる。青い線の行を実行するたびに、マス目に1つ印を置く（右下の小さいジッコウ＝今置いた印）。"; left.appendChild(lg);
  note(left, "マス目の1つ＝青い線の行を1回実行したこと。行の右の「◯回」はその行を実行した回数です。繰り返しの行（〜繰り返す:）は「続けるかの判定」も1回と数えるので、最後の「終わり」の判定のぶん中身より多くなります（数え方は問題文の定義に従うこと）。");

  let code = null;
  const stage = createStage(stageHost, { reset() { render(-1, false); }, steps: [] });

  // 右
  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3><div data-o="params"></div>
    <div style="margin-top:8px"><span class="muted" style="font-size:13px">進み方</span><div data-o="gran"></div></div>
    <hr><h3>回数を予測してから実行</h3>
    <div class="row"><label class="field" style="margin:0">青い線の行は何回？<input type="number" min="0" data-k="pred" style="width:7em;min-height:40px"></label><button class="btn sm" data-a="pred">予測を記録</button></div>
    <div data-o="predfb"></div>`;
  const gseg = seg(["1行ずつ", "印を置くごと"], st.gran, i => { st.gran = i; build(); simEvent(meta.id, "operate", { gran: i }); }, "進み方");
  ctl.querySelector('[data-o="gran"]').appendChild(gseg);

  function codeText() {
    const P = PRESETS[st.preset]; let t = P.code;
    const first = t.split("\n")[0];
    const line = first.split(",").map(s => { const [k] = s.split("=").map(x => x.trim()); return `${k} = ${st.vals[k]}`; }).join(", ");
    return [line, ...t.split("\n").slice(1)].join("\n");
  }
  function drawParams() {
    const P = PRESETS[st.preset], box = ctl.querySelector('[data-o="params"]');
    box.innerHTML = Object.entries(P.params).map(([k, [a, b]]) => `<label class="field">${k} = <b data-o="v-${k}">${st.vals[k]}</b><input type="range" min="${a}" max="${b}" value="${st.vals[k]}" data-p="${k}" style="width:100%" aria-label="${k} の値"></label>`).join("");
  }
  ctl.addEventListener("input", e => { const k = e.target.dataset.p; if (!k) return; st.vals[k] = +e.target.value; ctl.querySelector(`[data-o="v-${k}"]`).textContent = st.vals[k]; });
  ctl.addEventListener("change", e => { if (!e.target.dataset.p) return; load(); simEvent(meta.id, "operate", { [e.target.dataset.p]: st.vals[e.target.dataset.p] }); if (cycIdx >= 5) cyc.set(Math.max(cycIdx, 5)); });
  top.querySelector("select").addEventListener("change", e => { setPreset(+e.target.value); simEvent(meta.id, "operate", { preset: st.preset }); });
  function setPreset(i) {
    st.preset = i; top.querySelector("select").value = i;
    const P = PRESETS[i]; st.vals = {};
    P.code.split("\n")[0].split(",").forEach(s => { const [k, v] = s.split("=").map(x => x.trim()); st.vals[k] = +v; });
    drawParams(); load();
  }
  function load() {
    st.prog = parse(codeText());
    st.res = run(st.prog, { maxEvents: 6000 });
    st.tline = st.prog.lines.findIndex(x => TARGET.test(x.code));
    codeHost.innerHTML = ""; code = codeView(codeHost, st.prog); code.setTarget([st.tline]);
    ctr.querySelector('[data-o="tname"]').textContent = `(${pad2(st.tline)}) kaisu = kaisu + 1`;
    st.pred = null; st.judged = false; ctl.querySelector('[data-o="predfb"]').innerHTML = ""; ctl.querySelector('[data-k="pred"]').value = "";
    build();
  }
  function build() {
    const ev = st.res.events, steps = [];
    let start = 0;
    ev.forEach((e, k) => {
      const key = st.gran === 0 || e.line === st.tline || e.kind === "end" || e.kind === "error";
      if (!key) return;
      const from = start; start = k + 1;
      steps.push({ label: e.kind === "end" ? "終了" : e.line === st.tline ? `印を置く（${countAt(k)}回目）` : `(${pad2(e.line)})行目`, run: async () => { for (let j = from; j <= k; j++) await render(j, true, j < k); }, snap: () => render(k, false) });
    });
    stage.setSteps(steps);
  }
  const countAt = k => { let c = 0; for (let i = 0; i <= k; i++) if (st.res.events[i].line === st.tline) c++; return c; };

  // マス目（行＝外側の変数、列＝内側の変数）
  function cellsUpTo(k) {
    const P = PRESETS[st.preset], out = [];
    for (let i = 0; i <= k && i < st.res.events.length; i++) { const e = st.res.events[i]; if (e.line === st.tline) out.push({ r: P.grid.row ? e.env[P.grid.row] : null, c: e.env[P.grid.col] }); }
    return out;
  }
  function drawGrid(k, fresh) {
    const P = PRESETS[st.preset], cells = cellsUpTo(k), g = ctr.querySelector('[data-o="grid"]');
    const rows = new Map(); cells.forEach(c => { if (!rows.has(c.r)) rows.set(c.r, []); rows.get(c.r).push(c); });
    if (P.grid.row) {
      // 列の位置＝内側の変数の値（三角形・長方形の形がそのまま見える）
      const all = cellsUpTo(st.res.events.length), cv = [...new Set(all.map(c => c.c))].sort((a, b) => a - b);
      g.style.gridTemplateColumns = `auto repeat(${cv.length}, minmax(40px, max-content))`;
      let ri = 0;
      g.innerHTML = [...rows].map(([r, cs]) => { ri++; return `<span class="lp-rl mono" style="grid-row:${ri};grid-column:1">${P.grid.row}=${fmt(r)}</span>` + cs.map(c => `<span class="lp-cell" style="grid-row:${ri};grid-column:${cv.indexOf(c.c) + 2}"><span class="mono">${P.grid.col}=${fmt(c.c)}</span></span>`).join(""); }).join("");
    } else {
      g.style.gridTemplateColumns = "";
      g.innerHTML = [...rows].map(([r, cs]) => `<div class="lp-row">${cs.map(c => `<span class="lp-cell"><span class="mono">${P.grid.col}=${fmt(c.c)}</span></span>`).join("")}</div>`).join("");
    }
    if (!cells.length) g.innerHTML = `<span class="muted" style="font-size:13px">（まだ印はありません）</span>`;
    const last = g.querySelectorAll(".lp-cell"); const lc = last[last.length - 1];
    if (lc && fresh) { lc.classList.add("new"); const c = char("runner", { size: 22, title: "ジッコウ（今置いた印）" }); c.classList.add("lp-who"); lc.appendChild(c); }
  }
  async function render(k, anim, quick) {
    if (!st.res || !code) return;
    hudProg(st.res.events, k); hstat("置いた印", (k < 0 ? 0 : countAt(k)) + " 個");
    if (k < 0) { code.setCur(-1); code.runnerTo(-1); code.setCounts(null); mem.render({}, null); ctr.querySelector('[data-o="count"]').textContent = 0; drawGrid(-1); ctr.querySelector('[data-o="formula"]').innerHTML = ""; return; }
    const e = st.res.events[k];
    code.setCur(e.line, e.text ? { cls: e.cond ? "t" : "f", html: `${e.text} → ${e.cond ? "真" : "偽"}` } : null);
    code.setCounts(countsUpTo(st.res.events, k, st.prog.lines.length));
    mem.render(e.env, e);
    ctr.querySelector('[data-o="count"]').textContent = countAt(k);
    drawGrid(k, e.line === st.tline);
    const fin = e.kind === "end";
    ctr.querySelector('[data-o="formula"]').innerHTML = fin ? `<div class="callout">合計 <b>${countAt(k)}</b> 回：${PRESETS[st.preset].formula(st.vals)}</div>` : "";
    if (fin) judge(countAt(k));
    if (e.kind === "error") ctr.querySelector('[data-o="formula"]').innerHTML = `<div class="callout ng">${esc(e.msg)}</div>`;
    await code.runnerTo(e.line, stage, anim && !quick);
    if (anim && quick) await tween(70, () => {}, stage);
  }

  ctl.addEventListener("click", e => {
    if (e.target.dataset.a !== "pred") return;
    const v = ctl.querySelector('[data-k="pred"]').value; if (v === "") return;
    st.pred = +v; st.judged = false; stage.restart();
    ctl.querySelector('[data-o="predfb"]').innerHTML = `<div class="callout">予測「${st.pred} 回」を記録。▶ で確かめよう。</div>`;
  });
  function judge(n) {
    if (st.pred == null || st.judged) return; st.judged = true;
    const ok = st.pred === n;
    ctl.querySelector('[data-o="predfb"]').innerHTML = `<div class="callout ${ok ? "ok" : "warm"}">${ok ? "予測どおり！" : `予測 ${st.pred} 回 → 実際は ${n} 回。`} ${ok ? "" : "マス目の形（何行×何列か）を見て、式を考え直そう。"}</div>`;
    simEvent(meta.id, "predict", { ok });
  }

  // ---- ミッション：実行する前に回数を見抜く（お題は毎回ランダム・答えは1回だけ） ----
  msStyle();
  const msHost = document.createElement("div"); msHost.hidden = true; right.insertBefore(msHost, ctl.nextSibling);
  const MS = missionPanel(msHost, meta.id, [
    { id: "small", title: "回数を見抜け", goal: "ランダムなプログラムで、青い線の行（kaisu = kaisu + 1）の回数を<b>実行せずに</b>答える。5問・1問20点。", stars: [60, 80, 100] },
    { id: "big", title: "式で見抜け（大きな n）", goal: "数えきれない大きさの n で回数を答える。マス目の形を式にできるかが勝負。4問・1問25点。", stars: [50, 75, 100] },
  ]);
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const codeWith = (pi, vals) => { const P = PRESETS[pi], L = P.code.split("\n"); return [L[0].split(",").map(x => { const k = x.split("=")[0].trim(); return `${k} = ${vals[k]}`; }).join(", "), ...L.slice(1)].join("\n"); };
  const countOf = (pi, vals) => { let c = 0, x;
    if (pi === 0) c = vals.n; else if (pi === 1) c = Math.floor(vals.n / vals.haba) + 1; else if (pi === 2) c = vals.n * vals.n; else if (pi === 3) c = vals.m * vals.n; else if (pi === 4) c = vals.n * (vals.n + 1) / 2;
    else { x = 1; while (x < vals.n) { x *= 2; c++; } } return c; };
  const SMALL = [() => [0, { n: ri(3, 12) }], () => [1, { n: ri(8, 30), haba: ri(2, 6) }], () => [2, { n: ri(3, 7) }], () => [3, { m: ri(2, 6), n: ri(3, 8) }], () => [4, { n: ri(3, 7) }], () => [5, { n: ri(5, 100) }]];
  const BIG = [() => [1, { n: ri(60, 400), haba: ri(3, 9) }], () => [3, { m: ri(12, 40), n: ri(15, 60) }], () => [4, { n: ri(15, 60) }], () => [5, { n: ri(300, 100000) }]];
  const quiz = (pool, shuffle) => {
    let order = [];
    return r => {
      if (r === 0) { order = pool.map(f => f); if (shuffle) order.sort(() => Math.random() - .5); }
      const [pi, vals] = order[r % order.length](), ans = countOf(pi, vals), P = PRESETS[pi];
      // 念のためプログラム表記の実行系でも数え、式と一致することを確かめる（大きすぎるものは式のみ）
      if (ans <= 1500) { const pg = parse(codeWith(pi, vals)), tl = pg.lines.findIndex(x => TARGET.test(x.code)); const c2 = run(pg, { maxEvents: 9000 }).events.filter(e => e.line === tl).length; if (c2 !== ans) console.warn("count mismatch", pi, vals, c2, ans); }
      return { html: `<pre class="mono">${esc(codeWith(pi, vals))}</pre>`, fields: [{ key: "a", label: "kaisu = kaisu + 1 の回数" }],
        check: v => ({ pts: v.a === ans ? 1 : 0, max: 1, html: `${v.a === ans ? "正解！" : `答えは <b>${ans}</b> 回（あなたは ${v.a}）。`}<br><span style="font-size:13px">${pi === 4 && vals.n > 8 ? `${vals.n} + ${vals.n - 1} + … + 1 = ${vals.n}×(${vals.n}+1)÷2 = ${ans} 回` : P.formula(vals)}</span>` }) };
    };
  };
  const gHost = document.createElement("div"); gHost.className = "panel"; gHost.style.marginTop = "-6px"; msHost.appendChild(gHost);
  roundsGame(gHost, { label: "回数を見抜け に挑戦", rounds: 5, make: quiz(SMALL, true), onDone: rs => { const k = rs.filter(x => x.pts).length; MS.report("small", k * 20, `5問中${k}問正解`); simEvent(meta.id, "operate", { mission: "small", k }); } });
  roundsGame(gHost, { label: "式で見抜け に挑戦", rounds: 4, make: quiz(BIG, true), onDone: rs => { const k = rs.filter(x => x.pts).length; MS.report("big", k * 25, `4問中${k}問正解`); simEvent(meta.id, "operate", { mission: "big", k }); } });

  // 学習サイクル
  let cycIdx = 0;
  (async () => {
    guide(flow, "左は二重ループ。外側の i が1つ進むあいだに、内側の j はどう動く？ 先に予測しよう。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "n = 4 のとき、(05)行目 kaisu = kaisu + 1 は何回実行される？", choices: ["4回", "8回", "16回", "20回"], answer: 2, k: ["k-prog-nested-loop"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で実行。「1行ずつ」にすると、内側の繰り返しが終わるたびに外側の行へ戻る様子が見える。");
    await waitEnd(stage); cyc.set(2); cycIdx = 2;
    revealPredict(flow, P1, "外側の i が 1〜4 の各回で、内側の j が 1〜4 と4回まわる。マス目は 4行×4列 = 16個。");
    cyc.set(3); cycIdx = 3;
    await ask(flow, { simId: meta.id, type: "reason", q: "n を 4 から 8 にすると、(05)行目の回数は何倍になる？（左のスライダーで確かめてよい）", choices: ["2倍", "4倍", "8倍", "変わらない"], answer: 1,
      why: "回数は n × n。n が2倍になると 外側も内側も2倍なので 2×2 = 4倍（16回 → 64回）。", k: ["k-prog-nested-loop"] });
    cyc.set(4); cycIdx = 4;
    guide(flow, "プログラムを「二重ループ（内側が i から）」に切りかえて、マス目の形を見よう。");
    await ask(flow, { simId: meta.id, type: "explain", q: "「j を i から n まで」にすると回数が n×(n+1)÷2 になる。その根拠として正しいのは？",
      choices: ["外側が n 回、内側も毎回 n 回まわるから", "i が1増えるごとに内側の回数が1つ減り、n + (n−1) + … + 1 回になるから", "内側の繰り返しが1回だけになるから", "i と j が同じ値のときだけ実行されるから"], answer: 1,
      why: "i = 1 のとき j は 1〜n で n 回、i = 2 のとき 2〜n で n−1 回…、i = n のとき1回。マス目は階段（三角形）の形になり、合計 n(n+1)/2。", k: ["k-prog-nested-triangle"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：「増やす幅を変える」で haba を変えたり、「2倍にしていく」で n を大きくしたりしよう。右の欄で回数を予測してから ▶。");
    await ask(flow, { simId: meta.id, type: "check", q: "「i を 0 から 10 まで 3 ずつ増やしながら繰り返す」の中身は何回実行される？", choices: ["3回", "4回", "10回", "11回"], answer: 1,
      why: "i = 0, 3, 6, 9 の4回。次の 12 は 10 を超えるので終わる。(終わり − 始め) ÷ 幅 + 1 = 10 ÷ 3 + 1 = 3 + 1 = 4（÷ は商）。", k: ["k-prog-loop-step"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>繰り返し回数を数える問題で確かめよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-prog-loop-count">繰り返し回数の問題</a><a class="btn sm ghost" href="#/practice/k/k-prog-nested-loop">二重ループの問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "要素数 5 の配列で「i を 0 から 3 まで」「その中で j を 0 から 3 − i まで」繰り返し、内側で隣どうしを1回比べる。比べる回数の合計は？", choices: ["10回", "16回", "20回", "25回"], answer: 0,
      why: "i = 0 で j は 0〜3 の4回、i = 1 で3回、i = 2 で2回、i = 3 で1回。4+3+2+1 = 10。これはバブルソート（隣どうしを比べて交換）の比較回数と同じ形。", k: ["k-prog-nested-triangle", "k-prog-loop-count"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  setPreset(st.preset);
  return { destroy() { stage.destroy(); } };
}

let styled = false;
function style() {
  if (styled) return; styled = true;
  const s = document.createElement("style");
  s.textContent = `.lp-big{font-size:2.4rem;font-weight:700;color:var(--accent);min-width:2.5em;text-align:right}
.lp-grid{display:grid;gap:4px;margin-top:8px;overflow-x:auto;justify-content:start;padding:0 8px 8px 0}
.lp-row{display:flex;gap:4px;align-items:center;flex-wrap:wrap}
.lp-rl{min-width:3.4em;font-size:12px;color:var(--ink2)}
.lp-cell{position:relative;min-width:40px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:6px;background:var(--accent-soft);border:1.5px solid var(--accent);font-size:11px}
.lp-cell.new{background:var(--hl)}
.lp-who{position:absolute;right:-8px;bottom:-8px}`;
  document.head.appendChild(s);
}

/* knowledge ids
 k-prog-loop-count      … 繰り返しの中の行が何回実行されるかを数える
 k-prog-loop-step       … 「cずつ増やしながら」の回数＝(終わり−始め)÷c＋1（商）
 k-prog-nested-loop     … 二重ループ：外側1回ごとに内側が全部まわる（m×n回）
 k-prog-nested-triangle … 内側の範囲が外側の変数で変わる二重ループ（n+(n−1)+…+1）
 k-prog-while-loop      … 「〜の間繰り返す」：条件が真の間くり返す（2倍にしていく回数）
*/
