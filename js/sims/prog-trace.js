// プログラムのトレース（共通テスト用プログラム表記）。コード ↔ 変数・配列・条件・表示 を1行ずつ連動させる。
import { createStage } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent, setting } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { parse, run, fmt, DnclError } from "./_dncl.js";
import { codeView, memView, outView, badgeOf, esc, seg, waitEnd, injectStyle, pad2, hudProg } from "./_progui.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "prog-trace", title: "プログラムをトレースする：実行行・変数・配列・条件", unit: { major: "プログラミング", middle: "プログラムの実行とトレース" },
  knowledge: ["k-prog-trace", "k-prog-assign", "k-prog-array-index", "k-prog-if-elif", "k-prog-for-loop", "k-prog-while-loop", "k-prog-div-mod", "k-prog-max-value", "k-prog-index-by-value"], level: 2, threeD: false,
  summary: "共通テスト用プログラム表記のプログラムを1行ずつ実行し、今の行・変数・配列・条件の真偽がどう変わるかを追う。補助表示を減らしながら、トレース表を自分で埋められるようにする。",
};

// すべて自作のプログラム（共通テストの書き方に合わせた練習用）
const PRESETS = [
  { name: "最大値をさがす（配列・もし）", code: `Data = [3, 8, 5, 9, 2]
saidai = Data[0]
i を 1 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:
  もし Data[i] > saidai ならば:
    saidai = Data[i]
表示する("最大値は", saidai)` },
  { name: "各位の数の和（÷ と % ・の間繰り返す）", code: `kazu = 3708
wa = 0
kazu > 0 の間繰り返す:
  wa = wa + kazu % 10
  kazu = kazu ÷ 10
表示する("各位の和は", wa)` },
  { name: "評価を数える（そうでなくもし）", code: `Tensu = [72, 45, 90, 60, 81]
a = 0, b = 0, c = 0
i を 0 から 要素数(Tensu) - 1 まで 1 ずつ増やしながら繰り返す:
  もし Tensu[i] >= 80 ならば:
    a = a + 1
  そうでなくもし Tensu[i] >= 60 ならば:
    b = b + 1
  そうでなければ:
    c = c + 1
表示する("A:", a, " B:", b, " C:", c)` },
  { name: "後ろから表示（減らしながら）", code: `Moji = ["じ", "ょ", "う", "ほ"]
i を 要素数(Moji) - 1 から 0 まで 1 ずつ減らしながら繰り返す:
  表示する(i, ":", Moji[i])` },
  { name: "出た目を数える（値を添字に使う）", code: `Kosu = [0, 0, 0]
Me = [2, 0, 2, 1, 2]
i を 0 から 要素数(Me) - 1 まで 1 ずつ増やしながら繰り返す:
  Kosu[Me[i]] = Kosu[Me[i]] + 1
表示する(Kosu)` },
  { name: "入力した数まで足す（外部からの入力）", inputs: "4", code: `n = 【外部からの入力】
goukei = 0
k = 1
k <= n の間繰り返す:
  goukei = goukei + k
  k = k + 1
表示する("1から", n, "までの和は", goukei)` },
];
const ASSIST = ["全部見せる", "変数だけ", "行だけ", "補助なし"];
const ASSIST_DESC = [
  "今の行・ジッコウ・条件の真偽・変数・配列をすべて表示。",
  "変数と配列の値だけ表示。どの行を実行中かは自分で追う。",
  "今の行だけ表示。変数の値は自分で計算してトレース表に書く。",
  "行も値も表示しない。最後の表示（実行結果）だけ確認できる。",
];

export function mount(el, ctx = {}) {
  injectStyle();
  const st = { preset: 0, code: PRESETS[0].code, inputs: PRESETS[0].inputs || "", prog: null, res: null, assist: clampA(setting("progAssist")), pred: null, judged: false, cur: -1 };
  el.innerHTML = `<div class="eyebrow">体験 · プログラミング</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); left.className = right.className = "pv-col"; grid.append(left, right);

  // ---- 左: プログラム選択・コード・ステージ・メモリ・表示 ----
  const top = document.createElement("div"); top.className = "row"; left.appendChild(top);
  top.innerHTML = `<label class="field" style="flex:1;min-width:220px">プログラム<select data-k="preset" style="width:100%;min-height:40px">${PRESETS.map((p, i) => `<option value="${i}">${esc(p.name)}</option>`).join("")}</select></label>`;
  const codeHost = document.createElement("div"); left.appendChild(codeHost);
  const stageHost = document.createElement("div"); left.appendChild(stageHost);
  const condLine = document.createElement("div"); condLine.className = "pv-cond"; condLine.setAttribute("aria-live", "polite"); left.appendChild(condLine);
  const memHost = document.createElement("div"); memHost.className = "panel"; memHost.innerHTML = `<div class="eyebrow">メモリ（変数の箱・配列のマス）</div>`; left.appendChild(memHost);
  const mem = memView(memHost);
  const out = outView(left);
  const lg = legend(["runner"]); lg.querySelector("span").innerHTML = "<b>ジッコウ</b> … 今実行している行（コードの左）にいる。配列のマスの上に出たときは、そのマスを<b>読む</b>／<b>書く</b>ところ（同じ1人の実行者）。"; left.appendChild(lg);
  note(left, "コンピュータは「今の行」を1つずつ実行し、変数（名前のついた箱）の中身を書きかえていきます。実物の CPU は機械語の命令を実行しますが、ここでは共通テスト用プログラム表記の1行を1回の動きとして表しています。繰り返しの行は「変数を更新して、続けるかを判定する」を1回として数えます（最初は「初期値を入れて判定」）。");

  let code = null;
  const stage = createStage(stageHost, { reset() { render(-1, false); }, steps: [] });

  // ---- 右: 学習の流れ・補助表示・編集・予測・トレース表 ----
  const flow = document.createElement("div"); right.appendChild(flow);
  const asPanel = document.createElement("div"); asPanel.className = "panel"; right.appendChild(asPanel);
  asPanel.innerHTML = `<h3 style="margin-top:0">補助表示</h3><p class="muted" style="font-size:13px;margin:.2em 0 .5em" data-o="adesc"></p>`;
  const aseg = seg(ASSIST, st.assist, i => setAssist(i, true), "補助表示のレベル"); aseg.style.flexWrap = "wrap"; asPanel.insertBefore(aseg, asPanel.lastChild);
  asPanel.insertAdjacentHTML("beforeend", `<p class="muted" style="font-size:12.5px;margin:.4em 0 0">トレース表を全部正しく埋めると、補助が1段階へります。</p>`);

  // ---- ミッション（条件変更の段階で出す）。同じコード（＋入力）ごとに、見た補助と答え合わせの回数を覚える ----
  const msHost = document.createElement("div"); msHost.hidden = true; right.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "solo", title: "補助なしトレース", goal: "トレース表を全部埋めて答え合わせ。<b>実行中に見た補助が少ないほど</b>高得点（補助なし100・行だけ80・変数だけ55・全部30）×正解率。同じコードでの答え合わせ2回目以降は1回ごとに−20。", stars: [50, 80, 100] },
    { id: "pred", title: "表示を一発予測", goal: "まだ1度も実行していないコード（初期値を変えたものでもよい）で、実行結果を予測してから ▶。<b>ちがうプログラム3種類</b>で的中すると満点。1種類＝33点、はずれ1回ごとに−15。", stars: [33, 66, 100] },
  ]);
  const TRK = new Map(), trk = () => { const key = st.code + "|" + st.inputs; if (!TRK.has(key)) TRK.set(key, { help: 3, checks: 0, stepped: false, predDone: false }); return TRK.get(key); };
  const predOk = new Set(); let predNg = 0, predScorable = false;

  const ed = document.createElement("div"); ed.className = "panel"; right.appendChild(ed);
  ed.innerHTML = `<h3 style="margin-top:0">コードと初期値を変える</h3>
    <div data-o="inits"></div>
    <details><summary style="cursor:pointer;min-height:32px">コードを直接編集する</summary>
      <p class="muted" style="font-size:12.5px">字下げ（スペース）で中身を表します。問題冊子のように ｜ ⎿ を使って書いても読めます。</p>
      <textarea class="pv-ed" spellcheck="false" aria-label="プログラムの編集"></textarea>
    </details>
    <div data-o="inputs"></div>
    <div class="row" style="margin-top:6px"><button class="btn sm" data-a="apply">反映して最初から</button><button class="btn sm ghost" data-a="revert">元のプログラムに戻す</button></div>
    <div data-o="err"></div>`;
  const ta = ed.querySelector("textarea");

  const pr = document.createElement("div"); pr.className = "panel"; right.appendChild(pr);
  pr.innerHTML = `<h3 style="margin-top:0">実行結果の予測</h3><p class="muted" style="font-size:13px;margin:.2em 0">実行する前に、表示される内容を書こう（複数行は / で区切る）。最後まで進めると答え合わせ。</p>
    <div class="row"><input data-k="pred" style="flex:1;min-width:160px;min-height:40px;font-family:var(--mono)" aria-label="表示される内容の予測"><button class="btn sm" data-a="pred">予測を記録</button></div><div data-o="predfb"></div>`;

  const tt = document.createElement("div"); tt.className = "panel"; right.appendChild(tt);

  // ---- 読み込み・実行 ----
  function load(text, keepPred) {
    let prog;
    const errBox = ed.querySelector('[data-o="err"]');
    try { prog = parse(text); } catch (e) {
      if (!(e instanceof DnclError)) throw e;
      errBox.innerHTML = `<div class="callout ng">読み取れません：${e.line >= 0 ? `(${pad2(e.line)})行目 ` : ""}${esc(e.message)}</div>`; return false;
    }
    errBox.innerHTML = "";
    st.code = text; st.prog = prog;
    const inputs = st.inputs.split(/[,，、\s]+/).filter(s => s !== "");
    st.res = run(prog, { inputs, seed: 7 });
    if (st.res.error) errBox.innerHTML = `<div class="callout warm">実行中に止まります：${st.res.error.line >= 0 ? `(${pad2(st.res.error.line)})行目 ` : ""}${esc(st.res.error.message)}（ステップを進めると止まる場所が分かります）</div>`;
    codeHost.innerHTML = ""; code = codeView(codeHost, prog); applyAssistToView();
    ta.value = text; drawInits(); drawInputs();
    if (!keepPred) { st.pred = null; st.judged = false; pr.querySelector('[data-o="predfb"]').innerHTML = ""; pr.querySelector('[data-k="pred"]').value = ""; }
    stage.setSteps(st.res.events.map((e, k) => ({
      get label() { return st.assist >= 3 ? "1つ実行" : e.kind === "end" ? "終了" : e.kind === "error" ? "エラーで停止" : `(${pad2(e.line)})行目`; },
      run: () => render(k, true), snap: () => render(k, false),
    })));
    drawTrace();
    return true;
  }
  async function render(k, anim) {
    st.cur = k;
    if (!st.res || !code) return;
    hudProg(st.res.events, k);
    if (k < 0) { code.setCur(-1); code.runnerTo(-1); mem.render({}, null, { hide: st.assist >= 2 }); out.render(st.res.outputs, 0); condLine.innerHTML = `<span class="muted">▶ か ▶| で実行を始めよう（${st.res.events.length} ステップ）</span>`; revealTrace(-1); return; }
    const e = st.res.events[k];
    const T = trk(); T.stepped = true; T.help = Math.min(T.help, st.assist);
    code.setCur(e.line, badgeOf(e));
    mem.render(e.env, e, { hide: st.assist >= 2, runner: st.assist === 0 });
    out.render(st.res.outputs, e.nOut, e.out != null);
    condLine.innerHTML = e.kind === "error" ? `<div class="callout ng" style="margin:0">エラー：${esc(e.msg)}</div>` : st.assist === 0 ? `<b>${e.line >= 0 ? `(${pad2(e.line)})` : ""}</b> ${e.text != null ? `<span class="tag ${e.cond ? "ok" : "ng"}">${e.text} → ${e.cond ? "真" : "偽"}</span> ` : ""}${esc(e.msg)}` : e.kind === "end" ? "プログラム終了" : "";
    revealTrace(k);
    if (e.kind === "end" || e.kind === "error") judgePred();
    await code.runnerTo(e.line, stage, anim);
  }

  // ---- 補助表示 ----
  function clampA(v) { v = +v; return v >= 0 && v <= 3 ? v : 0; }
  function applyAssistToView() {
    if (code) code.show({ line: st.assist === 0 || st.assist === 2, runner: st.assist === 0 || st.assist === 2, cond: st.assist === 0 });
    asPanel.querySelector('[data-o="adesc"]').textContent = ASSIST_DESC[st.assist];
  }
  function setAssist(i, manual) {
    st.assist = clampA(i); setting("progAssist", st.assist); aseg.set(st.assist); applyAssistToView(); render(st.cur, false); drawTrace(true);
    const info = stage.el.querySelector(".sbinfo"), cs = stage.steps[stage.i - 1]; if (info && cs) info.textContent = `${stage.i}/${stage.steps.length}　${cs.label}`;
    if (manual) simEvent(meta.id, "operate", { assist: st.assist });
  }

  // ---- 初期値・入力 ----
  function initItems() {
    const items = [];
    for (const x of st.prog.lines) {
      if (x.depth !== 0 || x.kind !== "assign") break;
      if (x.st.items.every(it => it.lhs.t === "var" && isLit(it.rhs))) x.st.items.forEach((it, j) => items.push({ line: x.n, j, name: it.lhs.name, val: litSrc(it.rhs) }));
      else break;
    }
    return items;
  }
  const isLit = n => n.t === "num" || n.t === "str" || (n.t === "neg" && n.e.t === "num") || (n.t === "list" && n.items.every(isLit));
  const litSrc = n => n.t === "num" ? fmt(n.v) : n.t === "str" ? `"${n.v}"` : n.t === "neg" ? "-" + fmt(n.e.v) : "[" + n.items.map(litSrc).join(", ") + "]";
  function drawInits() {
    const box = ed.querySelector('[data-o="inits"]'), items = initItems();
    box.innerHTML = items.length ? `<p class="muted" style="font-size:13px;margin:.2em 0">初期値（最初に代入する値）</p>` + items.map((it, i) => `<label class="field">${esc(it.name)} =<input data-init="${i}" value="${esc(it.val)}" style="width:100%;min-height:40px;font-family:var(--mono)" aria-label="${esc(it.name)} の初期値"></label>`).join("") : "";
    box.querySelectorAll("[data-init]").forEach(inp => inp.addEventListener("change", () => {
      const its = initItems(), it = its[+inp.dataset.init];
      const lineItems = its.filter(x => x.line === it.line).map(x => x === it ? `${x.name} = ${inp.value.trim()}` : `${x.name} = ${x.val}`);
      const raw = st.code.split("\n"); const src = st.prog.lines[it.line].src; const cmt = st.prog.lines[it.line].comment;
      raw[src] = lineItems.join(", ") + (cmt ? "  # " + cmt : "");
      if (load(raw.join("\n"))) { simEvent(meta.id, "operate", { init: it.name }); cyc.set(Math.max(cycIdx, 5)); }
    }));
  }
  function drawInputs() {
    const box = ed.querySelector('[data-o="inputs"]');
    box.innerHTML = /【/.test(st.code) ? `<label class="field">【外部からの入力】で読み込む値（複数はカンマ区切り）<input data-k="inputs" value="${esc(st.inputs)}" style="width:100%;min-height:40px;font-family:var(--mono)"></label>` : "";
    const inp = box.querySelector("input"); if (inp) inp.addEventListener("change", () => { st.inputs = inp.value; load(st.code); simEvent(meta.id, "operate", { inputs: 1 }); });
  }
  ed.addEventListener("click", e => {
    const a = e.target.dataset.a;
    if (a === "apply") { if (load(ta.value)) { simEvent(meta.id, "operate", { edit: 1 }); cyc.set(Math.max(cycIdx, 5)); } }
    if (a === "revert") { st.inputs = PRESETS[st.preset].inputs || ""; load(PRESETS[st.preset].code); }
  });
  top.querySelector("select").addEventListener("change", e => { st.preset = +e.target.value; st.inputs = PRESETS[st.preset].inputs || ""; load(PRESETS[st.preset].code); simEvent(meta.id, "operate", { preset: st.preset }); });

  // ---- 実行結果の予測 ----
  const norm = s => String(s).replace(/[\s　]/g, "").replace(/[，、]/g, ",");
  pr.addEventListener("click", e => {
    if (e.target.dataset.a !== "pred") return;
    const v = pr.querySelector('[data-k="pred"]').value;
    st.pred = v; st.judged = false;
    const T = trk(); predScorable = !T.stepped && !T.predDone; T.predDone = true;
    pr.querySelector('[data-o="predfb"]').innerHTML = `<div class="callout">予測を記録しました。▶ で最後まで実行して確かめよう。</div>`;
    stage.restart();
  });
  function judgePred() {
    if (st.pred == null || st.judged) return; st.judged = true;
    const act = st.res.outputs, ok = norm(st.pred.split("/").join("\n")) === norm(act.join("\n")) || norm(st.pred) === norm(act.join("/"));
    pr.querySelector('[data-o="predfb"]').innerHTML = `<div class="callout ${ok ? "ok" : "warm"}">${ok ? "予測どおり！" : "予測とちがった。"} 実際の表示：<span class="mono">${esc(act.join(" / ")) || "（なし）"}</span>${ok ? "" : "<br>どの行で予測とずれたか、◀ で戻って確かめよう。"}</div>`;
    simEvent(meta.id, "predict", { ok });
    if (predScorable && !msHost.hidden) {
      predScorable = false; if (ok) predOk.add(st.preset); else predNg++;
      MS.report("pred", Math.round(100 * Math.min(3, predOk.size) / 3) - 15 * predNg, `的中 ${predOk.size} 種類・はずれ ${predNg} 回`);
    } else if (!msHost.hidden && st.pred != null) pr.querySelector('[data-o="predfb"]').insertAdjacentHTML("beforeend", `<p class="muted" style="font-size:12.5px">（ミッション対象外：このコードは予測の前に実行したか、すでに予測済み）</p>`);
    predScorable = false;
  }

  // ---- トレース表 ----
  let traceRows = [], traceCols = [];
  function drawTrace(keepInputs) {
    const ev = st.res.events;
    const cols = []; ev.forEach(e => e.changed.forEach(n => { if (!Array.isArray(e.env[n]) && !cols.includes(n)) cols.push(n); }));
    traceCols = cols.slice(0, 5);
    traceRows = [];
    ev.forEach((e, k) => { const c = e.changed.filter(n => traceCols.includes(n)); if (c.length && (e.kind === "assign" || e.kind === "for")) traceRows.push({ k, line: e.line, vals: Object.fromEntries(c.map(n => [n, fmt(e.env[n])])) }); });
    const MAXR = 24, cut = traceRows.length > MAXR; traceRows = traceRows.slice(0, MAXR);
    const old = keepInputs ? [...tt.querySelectorAll("input")].map(i => i.value) : null;
    tt.innerHTML = `<h3 style="margin-top:0">トレース表を埋める</h3>
      <p class="muted" style="font-size:13px;margin:.2em 0 .5em">その行を実行した<b>直後</b>に値が変わった変数だけを書く（空欄＝変化なし）。補助が「全部見せる」「変数だけ」のときは、ステップを進めると答えの行が見えていきます。</p>
      ${traceCols.length ? `<div class="pv-wrap"><table class="pv-tt"><thead><tr><th>順</th><th>行</th>${traceCols.map(c => `<th class="mono">${esc(c)}</th>`).join("")}</tr></thead><tbody>
      ${traceRows.map((r, i) => `<tr data-k="${r.k}"><td>${i + 1}</td><td class="mono">(${pad2(r.line)})</td>${traceCols.map(c => r.vals[c] !== undefined ? `<td data-c="${esc(c)}"><input inputmode="text" aria-label="${i + 1}行目の${esc(c)}"></td>` : `<td class="muted"></td>`).join("")}</tr>`).join("")}</tbody></table></div>
      ${cut ? `<p class="muted" style="font-size:12px">（長いので先頭 ${MAXR} 行まで）</p>` : ""}
      <div class="row" style="margin-top:8px"><button class="btn sm" data-a="check">答え合わせ</button><button class="btn sm ghost" data-a="clear">消す</button></div><div data-o="ttfb"></div>` : `<p class="muted">このプログラムには数や文字の変数がありません。</p>`}`;
    if (old) [...tt.querySelectorAll("input")].forEach((x, i) => { if (old[i] != null) x.value = old[i]; });
    revealTrace(st.cur);
  }
  function revealTrace(k) {
    // 補助 0/1 では、実行済みの行の答えを薄く表示（自分の答えと見比べる）
    tt.querySelectorAll("tbody tr").forEach(tr => {
      const done = +tr.dataset.k <= k && st.assist <= 1;
      tr.querySelectorAll("td[data-c]").forEach(td => { const inp = td.querySelector("input"); const r = traceRows.find(x => x.k === +tr.dataset.k); inp.placeholder = done ? r.vals[td.dataset.c] : ""; });
    });
  }
  tt.addEventListener("click", e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === "clear") { tt.querySelectorAll("input").forEach(i => { i.value = ""; i.parentElement.className = ""; }); tt.querySelector('[data-o="ttfb"]').innerHTML = ""; return; }
    if (a !== "check") return;
    let ok = 0, n = 0;
    tt.querySelectorAll("tbody tr").forEach(tr => {
      const r = traceRows.find(x => x.k === +tr.dataset.k);
      tr.querySelectorAll("td[data-c]").forEach(td => {
        const inp = td.querySelector("input"), want = r.vals[td.dataset.c], got = inp.value.trim().replace(/^"(.*)"$/, "$1");
        n++; const good = norm(got) === norm(want); if (good) ok++;
        td.className = good ? "ok" : "ng"; if (!good) inp.title = "正しくは " + want;
      });
    });
    const all = ok === n;
    let msg = `${n} 個中 ${ok} 個正解。`;
    if (all && st.assist < 3) { msg += ` 補助を「${ASSIST[st.assist + 1]}」に減らしました。表を消して、もっと少ない手がかりでもう一度追ってみよう（別のプログラムでもよい）。`; setAssist(st.assist + 1); }
    else if (all) msg += " 補助なしで全部正解！ 別のプログラムやコードを変えて試そう。";
    else if (ok / n < 0.6 && st.assist > 0) msg += ` まちがいが多いので、補助を「${ASSIST[st.assist - 1]}」に増やすボタンを押して、◀ ▶| で確かめながらやり直そう。`;
    else msg += " 赤いマスにカーソルを合わせると正しい値が出ます。◀ ▶| で確かめよう。";
    const fb = tt.querySelector('[data-o="ttfb"]');
    fb.innerHTML = `<div class="callout ${all ? "ok" : "warm"}">${msg}</div>`;
    if (!all && ok / n < 0.6 && st.assist > 0) { const b = document.createElement("button"); b.className = "btn sm ghost"; b.textContent = "補助を増やす"; b.onclick = () => setAssist(st.assist - 1, true); fb.appendChild(b); }
    simEvent(meta.id, "operate", { trace: ok / n, assist: st.assist });
    if (!msHost.hidden) {
      const T = trk(); T.checks++;
      const base = [30, 55, 80, 100][T.help], sc = Math.round(base * ok / n) - 20 * (T.checks - 1);
      MS.report("solo", sc, `見た補助「${ASSIST[T.help]}」・${n}個中${ok}個・答え合わせ${T.checks}回目`);
    }
    if (all) { cyc.set(Math.max(cycIdx, 5)); }
  });

  // ---- 学習サイクル ----
  let cycIdx = 0;
  (async () => {
    guide(flow, "まず予測。左のプログラム（最大値をさがす）で、<b>(05)行目 saidai = Data[i]</b> は何回実行される？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "Data = [3, 8, 5, 9, 2] のとき、(05)行目は何回実行される？", choices: ["1回", "2回", "4回", "5回"], answer: 1, k: ["k-prog-trace", "k-prog-max-value"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶| （コマ送り）で1行ずつ進めよう。ジッコウのいる行・緑/赤の真偽・黄色くなった変数を見る。▶ で自動再生、◀ で戻れる。");
    await waitEnd(stage); cyc.set(2); cycIdx = 2;
    revealPredict(flow, P1, "(04)行目の条件 Data[i] > saidai が真になったとき（8 と 9 のとき）だけ (05)行目に進む。偽のときは (05)行目をとばして (03)行目に戻る。");
    cyc.set(3); cycIdx = 3;
    await ask(flow, { simId: meta.id, type: "reason", q: "(04)行目の条件が偽だったとき、次に実行されるのはどこ？", choices: ["(05)行目", "(03)行目（i を1増やして続けるか判定）", "(06)行目", "プログラムが終わる"], answer: 1,
      why: "もし の中身をとばすと、その次は繰り返しの中の最後なので、繰り返しの行 (03) に戻って i を1増やし、まだ続けるかを判定する。", k: ["k-prog-if-elif", "k-prog-for-loop"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "このプログラムで最後に正しい最大値が表示される根拠として最も適切なのは？",
      choices: ["saidai には最初に Data[0] を入れたから", "繰り返しの各回が終わった時点で、saidai には常に Data[0]〜Data[i] の中の最大値が入っているから", "Data の値が小さい順に並んでいるから", "表示する で最大の値を選んで表示するから"], answer: 1,
      why: "1回ごとに「ここまでの最大」を保つ（より大きい値が来たら入れかえる）ので、最後の要素まで調べ終えたとき saidai は全体の最大になる。並び順には関係しない。", k: ["k-prog-max-value", "k-prog-trace"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：右の初期値で Data を <b>[9, 8, 5, 3, 2]</b> や <b>[1, 2, 3, 4, 5]</b> に変えて実行しよう。(05)行目の回数（ジッコウが来た回数）はどう変わる？ そのあと右下のトレース表も埋めてみよう。");
    await ask(flow, { simId: meta.id, type: "check", q: "Data = [1, 2, 3, 4, 5] にすると (05)行目は何回実行される？（初期値を変えて確かめてよい）", choices: ["0回", "1回", "4回", "5回"], answer: 2,
      why: "後ろに行くほど大きいので、i = 1, 2, 3, 4 の4回すべてで条件が真になる。i は 1 から始まるので5回にはならない。", k: ["k-prog-max-value"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>トレース（変数の値を追う）問題で確かめよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-prog-trace">トレースの問題</a><a class="btn sm ghost" href="#/practice/k/k-prog-array-index">配列・添字の問題</a><a class="btn sm ghost" href="#/practice/k/k-prog-if-elif">条件分岐の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    guide(flow, "応用：左のプログラムを「出た目を数える（値を添字に使う）」に切りかえて、先に考えてから実行しよう。", "think");
    await ask(flow, { simId: meta.id, type: "apply", q: "「出た目を数える」で Me = [1, 1, 0, 2, 1] にしたとき、表示される Kosu は？", choices: ["[1, 3, 1]", "[3, 1, 1]", "[1, 1, 3]", "[0, 1, 2]"], answer: 0,
      why: "Kosu[Me[i]] は「Me[i] の値番目のマス」を1増やす。0 が1回、1 が3回、2 が1回出るので [1, 3, 1]。添字の中に配列の値が入る形は共通テストでよく出る。", k: ["k-prog-index-by-value", "k-prog-array-index"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  load(st.code);
  return { destroy() { stage.destroy(); } };
}

/* knowledge ids（あとで知識DBと統合）
 k-prog-trace         … プログラムを1行ずつ追い、変数の値の変化を表（トレース表）にできる
 k-prog-assign        … 代入：右辺を計算してから左辺の変数に入れる（前の値は上書き）
 k-prog-array-index   … 配列と添字（0から始まる）、範囲外の添字
 k-prog-if-elif       … もし／そうでなくもし／そうでなければ：上から順に判定し、最初に真になった所だけ実行
 k-prog-for-loop      … 「iをaからbまでcずつ増やしながら（減らしながら）繰り返す」の動き
 k-prog-while-loop    … 「〜の間繰り返す」：条件が真の間、中身を実行（判定→実行→判定…）
 k-prog-div-mod       … ÷（商）と %（余り）で各位の数を取り出す
 k-prog-max-value     … 最大値を求める（ここまでの最大を保つ）
 k-prog-index-by-value… 配列の値を別の配列の添字に使う（数え上げ Kosu[Me[i]]）
*/
