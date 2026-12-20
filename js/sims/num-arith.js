// 2進数の加算（繰り上がり）・2の補数による負の数と引き算・オーバーフロー。決まったビット数の「箱」で計算する。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "num-arith", title: "2進数の計算：繰り上がり・補数・オーバーフロー", unit: { major: "コンピュータとプログラミング", middle: "コンピュータでの計算（2進数の演算）" },
  knowledge: ["k-num-bin-add", "k-num-twos-complement", "k-num-signed", "k-num-complement-sub", "k-num-overflow"], level: 2, threeD: false,
  summary: "決まったビット数の箱で2進数を足す。繰り上がりが桁を移る様子、引き算を「2の補数を足す」に変える様子、箱に入りきらない桁があふれる（オーバーフロー）様子を1桁ずつ観察する。",
};

const NS = "http://www.w3.org/2000/svg";
const W = 600, XR = 452;
const Y = { carry: 56, A: 116, B: 172, line: 200, sum: 244, alu: 300 };

export function mount(el, ctx = {}) {
  const st = { n: 4, mode: "add", A: 0b1011, B: 0b0110 };
  el.innerHTML = `
    <style>
      .na-bits{display:flex;gap:4px;flex-wrap:nowrap;align-items:center}
      .na-bits .lab{min-width:2.2em;font-weight:700}
      .na-b{flex:1;min-width:0;max-width:56px;min-height:48px;border:1.5px solid var(--line);border-radius:9px;background:var(--surface2);font-family:var(--mono);font-size:20px;font-weight:700;cursor:pointer}
      .na-b[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
      .na-dec{font-size:13px;color:var(--ink2);margin:2px 0 8px 2.6em}
      .na-tbl{width:100%;border-collapse:collapse;font-size:14px}
      .na-tbl th{white-space:nowrap;font-size:13px}
      .na-tbl .tag{white-space:normal}
      .na-tbl th,.na-tbl td{border-bottom:1px solid var(--line);padding:5px 4px;text-align:left;vertical-align:top}
      .na-tbl td.mono{font-family:var(--mono)}
    </style>
    <div class="eyebrow">体験 · 論理・数値</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  let cycIdx = 0; const setCyc = i => { if (i > cycIdx) { cycIdx = i; cyc.set(i); } };
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right); left.style.minWidth = right.style.minWidth = "0";

  // ---- 入力 ----
  const ctl = document.createElement("div"); ctl.className = "panel"; left.appendChild(ctl);
  ctl.innerHTML = `
    <div class="row" style="justify-content:space-between">
      <div class="seg" role="group" aria-label="計算の種類"><button data-mode="add">A ＋ B</button><button data-mode="sub">A − B（補数）</button></div>
      <div class="seg" role="group" aria-label="ビット数"><button data-n="4">4ビット</button><button data-n="8">8ビット</button></div>
    </div>
    <div style="margin-top:10px" data-o="inA"></div><div data-o="inB"></div>
    <p class="muted" style="font-size:12.5px;margin:0">ビットを押すと 0↔1。左端が最上位ビット。</p>`;
  const co = k => ctl.querySelector(`[data-o="${k}"]`);
  const mask = () => (1 << st.n) - 1;
  const sgn = v => (v >> (st.n - 1)) & 1 ? v - (1 << st.n) : v; // 符号付き（2の補数）として読む
  const bstr = v => (v & mask()).toString(2).padStart(st.n, "0");
  function paintIn() {
    ctl.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === st.mode));
    ctl.querySelectorAll("[data-n]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.n === st.n));
    ["A", "B"].forEach(k => {
      const v = st[k];
      co("in" + k).innerHTML = `<div class="na-bits"><span class="lab">${k}</span>${Array.from({ length: st.n }, (_, j) => { const i = st.n - 1 - j, on = (v >> i) & 1; return `<button class="na-b" data-k="${k}" data-i="${i}" aria-pressed="${!!on}" aria-label="${k}の重み${2 ** i}のビット">${on}</button>`; }).join("")}</div>
        <div class="na-dec">符号なしで読むと <b>${v}</b>　／　符号付き（2の補数）で読むと <b>${sgn(v)}</b></div>`;
    });
  }
  ctl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.k) { st[b.dataset.k] ^= 1 << +b.dataset.i; }
    else if (b.dataset.mode) { if (st.mode === b.dataset.mode) return; st.mode = b.dataset.mode; if (st.mode === "sub") { st.A = st.n === 4 ? 0b0110 : 0b01100100; st.B = st.n === 4 ? 0b0010 : 0b00011110; } }
    else if (b.dataset.n) { const n = +b.dataset.n; if (n === st.n) return; st.A = n === 8 ? (st.A & 0xF) | ((st.A & 8) ? 0xF0 : 0) : st.A & 0xF; st.B = n === 8 ? (st.B & 0xF) | ((st.B & 8) ? 0xF0 : 0) : st.B & 0xF; st.n = n; }
    else return;
    paintIn(); changed(); simEvent(meta.id, "operate", { mode: st.mode, n: st.n, A: st.A, B: st.B });
  });

  // ---- ミッション（条件変更の段階で表示）：条件どおりのオーバーフローを「設計」して、観察で確かめる ----
  const msHost = document.createElement("div"); msHost.hidden = true; left.appendChild(msHost);
  const MDEF = [
    { id: "uOnly", mode: "add", title: "符号なしだけ失敗", goal: "<b>A＋B</b> で、<b>符号なしではオーバーフロー</b>するが<b>符号付きでは正しい</b>入力を作り、観察を最後まで進めて判定。失敗した観察1回ごとに −20点。", stars: [60, 80, 100] },
    { id: "sOnly", mode: "add", title: "符号付きだけ失敗", goal: "<b>A＋B</b> で、<b>符号付きではオーバーフロー</b>するが<b>符号なしでは正しい</b>入力を作る。採点は上と同じ。", stars: [60, 80, 100] },
    { id: "subOver", mode: "sub", title: "引き算であふれさせる", goal: "<b>A − B（補数）</b>で、<b>符号付きの答えが範囲を超える</b>入力を作る（4ビットなら −8〜7 の外）。採点は上と同じ。", stars: [60, 80, 100] },
  ];
  const MS = missionPanel(msHost, meta.id, MDEF.map(({ id, title, goal, stars }) => ({ id, title, goal, stars })));
  const mSel = document.createElement("div"); mSel.className = "panel"; msHost.appendChild(mSel);
  const MST = { tgt: "uOnly", fails: { uOnly: 0, sOnly: 0, subOver: 0 }, judged: "" };
  function paintMSel(msg = "") {
    mSel.innerHTML = `<div class="field">ねらうミッション</div><div class="seg" role="group" aria-label="ねらうミッション">${MDEF.map(m => `<button data-tgt="${m.id}" aria-pressed="${MST.tgt === m.id}">${m.title}</button>`).join("")}</div>
      <p class="muted" style="font-size:12.5px;margin:6px 0 0">A・B を決めたら ▶ で最後まで観察すると判定される（このミッションの失敗 ${MST.fails[MST.tgt]} 回）。${msg}</p>`;
  }
  mSel.addEventListener("click", e => { const t = e.target.closest("[data-tgt]")?.dataset.tgt; if (t) { MST.tgt = t; paintMSel(); } });
  paintMSel();
  function judgeMission(uOK, sOK) {
    if (msHost.hidden) return;
    const key = [MST.tgt, st.mode, st.n, st.A, st.B].join("|"); if (MST.judged === key) return; MST.judged = key;
    const m = MDEF.find(x => x.id === MST.tgt);
    if (st.mode !== m.mode) { paintMSel(`<b>計算の種類が「${m.mode === "add" ? "A ＋ B" : "A − B（補数）"}」ではないので判定しない。</b>`); return; }
    const ok = m.id === "uOnly" ? !uOK && sOK : m.id === "sOnly" ? uOK && !sOK : !sOK;
    const det = `${st.n}ビット ${bstr(st.A)} ${st.mode === "sub" ? "−" : "＋"} ${bstr(st.B)}`;
    if (ok) { MS.report(m.id, Math.max(40, 100 - 20 * MST.fails[m.id]), `${det}（失敗${MST.fails[m.id]}回）`); paintMSel("<b>達成！</b>"); }
    else { MST.fails[m.id]++; paintMSel(`<b>条件を満たしていない</b>（符号なし${uOK ? "正しい" : "オーバーフロー"}・符号付き${sOK ? "正しい" : "オーバーフロー"}）。`); }
    simEvent(meta.id, "operate", { k: "mission", tgt: m.id, ok });
  }

  // ---- キャンバス ----
  const cv = document.createElement("div"); cv.className = "canvas"; cv.style.marginTop = "var(--gap)"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} 340" role="img" aria-label="2進数の筆算"><g class="bg"></g><g class="main"></g><g class="fly"></g><g class="act"></g></svg>`;
  const svg = cv.querySelector("svg"), gBg = svg.querySelector(".bg"), gM = svg.querySelector(".main"), gFly = svg.querySelector(".fly"), gAct = svg.querySelector(".act");
  const alu = char("alu", { size: 54, title: "ケイサン" }); const ag = document.createElementNS(NS, "g"); ag.appendChild(alu); gAct.appendChild(ag);
  alu.setAttribute("x", -27); alu.setAttribute("y", -30); ag.style.opacity = 0;
  const colW = () => st.n === 4 ? 78 : 50;
  const X = c => XR - c * colW(); // c=0 が最下位ビット、c=n があふれ桁
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 26}" text-anchor="${o.anchor || "middle"}" fill="${o.fill || "var(--ink)"}" ${o.mono === false ? "" : 'font-family="var(--mono)"'} ${o.bold ? 'font-weight="700"' : ""} ${o.op ? `opacity="${o.op}"` : ""}>${s}</text>`;
  const fs = () => st.n === 4 ? 30 : 24;

  let S, C, seen = false; // S: 表示状態, C: 計算結果
  function compute() {
    const n = st.n, inv = ~st.B & mask(), comp = (inv + 1) & mask();
    const Bop = st.mode === "sub" ? comp : st.B;
    const sum = [], cin = [0];
    for (let c = 0; c < n; c++) { const s = ((st.A >> c) & 1) + ((Bop >> c) & 1) + cin[c]; sum.push(s & 1); cin.push(s >> 1); }
    const res = sum.reduce((a, b, c) => a | (b << c), 0);
    return { inv, comp, Bop, sum, cin, res, cout: cin[n] };
  }
  const bShown = () => st.mode === "sub" ? (S.plus1 ? C.comp : S.flip ? C.inv : st.B) : st.B;
  const bLabel = () => st.mode === "sub" ? (S.plus1 ? "Bの2の補数" : S.flip ? "Bを反転" : "B") : "B";

  function render() {
    const n = st.n, f = fs();
    const boxL = X(n - 1) - colW() / 2, boxR = X(0) + colW() / 2;
    let b = `<rect x="${boxL}" y="${Y.sum - 34}" width="${boxR - boxL}" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      ${txt((boxL + boxR) / 2, Y.sum + 34, `結果を入れる ${n}ビットの箱`, { fs: 14, fill: "var(--accent)", mono: false })}
      <rect x="${X(n) - colW() / 2 + 3}" y="${Y.sum - 34}" width="${colW() - 6}" height="50" rx="8" fill="none" stroke="var(--ng)" stroke-dasharray="5 4"/>
      ${txt(X(n), Y.sum + 34, "箱の外", { fs: 13, fill: "var(--ng)", mono: false })}
      <line x1="${X(n) - colW() / 2}" x2="${boxR}" y1="${Y.line}" y2="${Y.line}" stroke="var(--ink)" stroke-width="2"/>
      ${txt(X(n) - colW() / 2 + 4, Y.B + 10, st.mode === "sub" && !S.plus1 ? "−" : "＋", { fs: 26, anchor: "start" })}`;
    for (let c = 0; c < n; c++) b += txt(X(c), 24, 2 ** c, { fs: 13, fill: "var(--ink2)" });
    b += txt(X(0) + colW() / 2 + 8, 24, "←重み", { fs: 13, fill: "var(--ink2)", anchor: "start", mono: false });
    gBg.innerHTML = b;
    let m = "";
    const lab = (y, s) => txt(boxR + 8, y, s, { fs: 14, fill: "var(--ink2)", anchor: "start", mono: false });
    m += lab(Y.carry, "繰り上がり") + lab(Y.A, "A") + lab(Y.B, bLabel()) + lab(Y.sum, "結果");
    const bs = bShown();
    for (let c = 0; c < n; c++) {
      m += txt(X(c), Y.A + 10, (st.A >> c) & 1, { fs: f });
      m += `<g data-b="${c}">${txt(X(c), Y.B + 10, (bs >> c) & 1, { fs: f, fill: st.mode === "sub" && S.flip ? "var(--info)" : "var(--ink)" })}</g>`;
      if (c < S.col) m += txt(X(c), Y.sum + 10, C.sum[c], { fs: f, bold: true });
    }
    // 繰り上がり（計算済みの桁から次の桁へ）
    for (let c = 1; c <= Math.min(S.col, n); c++) {
      const v = C.cin[c], x = X(c);
      if (c === n && S.drop) continue;
      m += v ? `<circle cx="${x}" cy="${Y.carry - 6}" r="14" fill="var(--warm)"/>${txt(x, Y.carry + 1, 1, { fs: 20, fill: "#fff", bold: true })}` : txt(x, Y.carry + 1, 0, { fs: 18, fill: "var(--ink2)", op: .55 });
    }
    // あふれ桁
    if (S.col >= n && C.cout) {
      if (!S.drop) m += txt(X(n), Y.sum + 10, 1, { fs: f, bold: true, fill: "var(--ng)" });
      else m += txt(X(n), Y.alu + 26, "1 →捨てる", { fs: 15, fill: "var(--ng)", bold: true });
    }
    if (st.mode === "sub" && S.plus1) m += txt(X(0) + colW() / 2 + 8, Y.B + 30, `(元のB＝${bstr(st.B)})`, { fs: 12, fill: "var(--ink2)", anchor: "start" });
    gM.innerHTML = m;
    { const done = Math.min(S.col, n), sg = v => v >= 2 ** (n - 1) ? v - 2 ** n : v;
      stat("ビット数", n + " bit"); stat("計算", `${bstr(st.A)} ${st.mode === "sub" ? "−" : "＋"} ${bstr(st.B)}（${st.A}${st.mode === "sub" ? "−" : "＋"}${st.B}）`);
      stat("計算した桁", `${done}/${n} 桁`); stat("繰り上がり", C.cin.slice(1, done + 1).filter(v => v).length + " 回");
      stat("結果", S.col >= n ? `${bstr(C.res)}（${C.res}${st.mode === "sub" ? "／符号付き " + sg(C.res) : ""}）` : "計算中");
      stat("桁あふれ", S.col >= n ? (C.cout ? (st.mode === "sub" ? "あり（捨てる）" : "あり") : "なし") : "—"); }
  }
  function aluAt(c) { ag.style.opacity = 1; ag.setAttribute("transform", `translate(${X(c)} ${Y.alu})`); }

  // ---- 観察 ----
  const obs = document.createElement("div"); left.appendChild(obs);
  const stage = createStage(obs, { reset() { S = { col: 0, flip: false, plus1: false, drop: false }; C = compute(); gFly.innerHTML = ""; ag.style.opacity = 0; render(); seen = false; paintTbl(); }, steps: [] });
  function buildSteps() {
    C = compute(); const n = st.n, steps = [];
    if (st.mode === "sub") {
      steps.push({ label: "引き算を足し算に変える準備①：B の各ビットを反転する（0↔1）",
        run: async () => { for (let c = n - 1; c >= 0; c--) { const g = gM.querySelector(`[data-b="${c}"]`); if (g) await tween(110, p => g.setAttribute("transform", `translate(0 ${Y.B}) scale(1 ${Math.abs(1 - 2 * p) || 0.01}) translate(0 ${-Y.B})`), stage); } S.flip = true; render(); },
        snap: () => { S.flip = true; render(); } });
      steps.push({ label: `準備②：反転したものに 1 を足す → Bの2の補数 ${bstr(C.comp)}（B の符号を逆にした数）`,
        run: async () => { S.flip = true; S.plus1 = true; render(); await tween(250, () => {}, stage); }, snap: () => { S.flip = S.plus1 = true; render(); } });
    }
    for (let c = 0; c < n; c++) {
      const a = (st.A >> c) & 1, bb = (C.Bop >> c) & 1, ci = C.cin[c], s = a + bb + ci;
      steps.push({
        label: `${c + 1}桁目（重み${2 ** c}）：${a}＋${bb}${c ? `＋繰り上がり${ci}` : ""} ＝ ${s}（2進で ${s.toString(2)}）→ 結果 ${s & 1}、繰り上がり ${s >> 1}`,
        run: async () => {
          const x0 = c ? X(c - 1) : X(0) + 60;
          ag.style.opacity = 1; await tween(260, p => ag.setAttribute("transform", `translate(${x0 + (X(c) - x0) * p} ${Y.alu})`), stage);
          S.col = c; render();
          if (s >> 1) { // 繰り上がりが次の桁へ移る
            gFly.innerHTML = `<g><circle r="14" fill="var(--warm)"/>${txt(0, 7, 1, { fs: 20, fill: "#fff", bold: true })}</g>`; const g = gFly.firstElementChild;
            await tween(420, p => g.setAttribute("transform", `translate(${X(c) + (X(c + 1) - X(c)) * p} ${Y.sum - 20 - Math.sin(Math.PI * p) * 40 - (Y.sum - Y.carry - 14) * p})`), stage);
            gFly.innerHTML = "";
          }
          S.col = c + 1; render();
        },
        snap: () => { if (st.mode === "sub") S.flip = S.plus1 = true; S.col = c + 1; aluAt(c); render(); },
      });
    }
    if (C.cout) steps.push({
      label: st.mode === "sub" ? `最上位からあふれた 1 は箱に入らないので捨てる（補数の引き算ではこれで正しい答えになる）` : `最上位からあふれた 1 は ${n}ビットの箱に入らず捨てられる → 符号なしではオーバーフロー`,
      run: async () => {
        ag.style.opacity = 0; gFly.innerHTML = txt(0, 0, 1, { fs: fs(), bold: true, fill: "var(--ng)" }); const g = gFly.firstElementChild; S.drop = true; render();
        await tween(600, p => { g.setAttribute("transform", `translate(${X(n)} ${Y.sum + 10 + p * 60})`); g.setAttribute("opacity", 1 - p * .7); }, stage);
        gFly.innerHTML = ""; render();
      },
      snap: () => { if (st.mode === "sub") S.flip = S.plus1 = true; S.col = n; S.drop = true; ag.style.opacity = 0; render(); },
    });
    steps.push({ label: `箱に残ったビット列 ${bstr(C.res)} を10進数で確かめる（下の表）`, run: async () => { seen = true; paintTbl(); }, snap: () => { if (st.mode === "sub") S.flip = S.plus1 = true; S.col = n; S.drop = !!C.cout; ag.style.opacity = 0; render(); seen = true; paintTbl(); } });
    return steps;
  }

  // ---- 10進数で確かめる表 ----
  const tbl = document.createElement("div"); tbl.className = "panel"; tbl.style.marginTop = "var(--gap)"; left.appendChild(tbl);
  function paintTbl() {
    if (!seen) { tbl.innerHTML = `<h3 style="margin-top:0">10進数で確かめる</h3><p class="muted">観察を最後まで進めると、結果の読み方がここに出ます。</p>`; return; }
    const n = st.n, r = C.res, op = st.mode === "sub" ? "−" : "＋";
    const uA = st.A, uB = st.B, sA = sgn(st.A), sB = sgn(st.B);
    const uT = st.mode === "sub" ? uA - uB : uA + uB, sT = st.mode === "sub" ? sA - sB : sA + sB;
    const uR = r, sR = sgn(r), uMax = 2 ** n - 1, sMin = -(2 ** (n - 1)), sMax = 2 ** (n - 1) - 1;
    const judge = (t, got, lo, hi) => t === got ? `<span class="tag ok">正しい</span>` : `<span class="tag ng">${t < lo && lo === 0 ? "範囲外（負の数は表せない）" : t < lo || t > hi ? "範囲外＝オーバーフロー" : "ちがう"}</span>`;
    tbl.innerHTML = `<h3 style="margin-top:0">10進数で確かめる（箱に残ったビット列 <span class="mono">${bstr(r)}</span>）</h3>
      <table class="na-tbl"><tr><th>読み方</th><th>範囲</th><th>本当の答え</th><th>箱の値</th><th>判定</th></tr>
      <tr><td style="white-space:nowrap">符号なし</td><td class="mono">0〜${uMax}</td><td class="mono">${uA}${op}${uB}＝${uT}</td><td class="mono">${uR}</td><td>${judge(uT, uR, 0, uMax)}</td></tr>
      <tr><td style="white-space:nowrap">符号付き<br><span class="muted" style="font-size:12px">（2の補数）</span></td><td class="mono">${sMin}〜${sMax}</td><td class="mono">${sA}${op}${sB < 0 ? `(${sB})` : sB}＝${sT}</td><td class="mono">${sR}</td><td>${judge(sT, sR, sMin, sMax)}</td></tr></table>
      <p class="muted" style="font-size:13px;margin:.5em 0 0">同じビット列でも「符号なし」か「符号付き」かで表す数が違う。本当の答えが表せる範囲を超えると、箱の中身は正しくない値になる（オーバーフロー）。${st.mode === "sub" && C.cout ? "補数を足す引き算では、最上位からのあふれ（桁あふれ）は捨てるきまり。" : ""}</p>`;
    judgeMission(uT === uR, sT === sR);
  }

  const leg = legend(["alu"]); leg.querySelector("span").innerHTML = "<b>ケイサン</b> … 演算装置（加算器）の役。いま足している桁の下に立ち、その桁の 2つのビット＋繰り上がり を足す"; left.appendChild(leg);
  const leg2 = document.createElement("div"); leg2.className = "legend"; leg2.innerHTML = `<div class="lg"><svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="11" fill="var(--warm)"/><text x="14" y="19" font-size="14" text-anchor="middle" fill="#fff" font-weight="700">1</text></svg><span><b>オレンジの玉</b> … 繰り上がり。1＋1＝10 の「1」が次の桁へ移る</span></div>`; left.appendChild(leg2);
  note(left, "実際の加算器は、全加算器という回路を桁の数だけ並べ、電気信号で一度に計算します（キャラが1桁ずつ歩くのは、繰り上がりが下の桁から上の桁へ伝わる順序を見せるため）。ここでは 4ビット／8ビットの箱で計算しています。");

  function changed() { if (!predicted) { S = { col: 0, flip: false, plus1: false, drop: false }; C = compute(); render(); return; } stage.setSteps(buildSteps()); seen = false; paintTbl(); if (cycIdx >= 3) setCyc(5); }

  // ---- 学習サイクル ----
  const flow = document.createElement("div"); right.appendChild(flow);
  let predicted = false;
  (async () => {
    guide(flow, "4ビットの箱で足し算をする。2進数では 1＋1＝10（「1」が次の桁へ繰り上がる）。いちばん上の桁で繰り上がったらどうなる？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "4ビット（符号なし）で 1011 ＋ 0110 を計算すると、4ビットの箱に残る結果は？", choices: ["1101", "10001", "0001", "1111"], answer: 2, k: ["k-num-bin-add", "k-num-overflow"] };
    await ask(flow, P1);
    predicted = true; Object.assign(st, { n: 4, mode: "add", A: 0b1011, B: 0b0110 }); paintIn();
    setCyc(1);
    guide(flow, "入力の A・B は今 1011 と 0110。▶ またはコマ送り ▶| で、下の桁から1桁ずつ足す様子を最後まで観察しよう。繰り上がりの玉の動きに注目。");
    stage.setSteps(buildSteps());
    await waitPlay(stage, () => setCyc(2)); setCyc(3);
    revealPredict(flow, P1, "1011(11)＋0110(6)＝10001(17)。でも箱は4ビットなので、5桁目の 1 は入らず捨てられ、箱には 0001(1) が残る。繰り上がりを無視した 1101 は誤り。");
    await ask(flow, { simId: meta.id, type: "reason", q: "11＋6 の答えが箱の中では 1 になってしまったのはなぜ？",
      choices: ["ケイサンが計算をまちがえたから", "4ビットで表せるのは 0〜15 までで、17 を表すのに必要な5桁目が箱に入らず捨てられたから", "2進数では足し算の結果が小さくなるから", "1＋1＝0 と計算するきまりだから"], answer: 1,
      why: "4ビットは 2⁴＝16 通り（0〜15）しか表せない。17＝10001 は5ビット必要で、あふれた最上位の1が捨てられ 0001 が残る。演算結果が表せる範囲を超えることをオーバーフローという。", k: ["k-num-overflow"] });
    setCyc(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "2進数の足し算で、ある桁が 1＋1 になったときの説明として正しいものは？",
      choices: ["その桁は 2 になる", "その桁は 0 になり、次の桁へ 1 繰り上がる", "その桁は 1 になり、繰り上がりはない", "その桁は 11 になる"], answer: 1,
      why: "2進数で 1＋1＝2 は「10」と書く。その桁には 0 を書き、1 を次の桁（重みが2倍の桁）へ繰り上げる。次の桁で 1＋1＋繰り上がり1＝3＝11 なら、その桁は 1、繰り上がり 1。", k: ["k-num-bin-add"] });
    setCyc(5); msHost.hidden = false;
    guide(flow, "条件を変えて再実験：入力欄の <b>「A − B（補数）」</b> に切り替えよう。引き算は「Bの2の補数（反転して＋1）」を足す足し算に変わる。B のビットを変えて A より大きくしたり、8ビットにしたりして、表の判定がどう変わるか確かめよう。");
    await ask(flow, { simId: meta.id, type: "reason", q: "4ビットで 0101 の2の補数は？（「A − B」に切り替えて B を 0101 にすると確かめられる）",
      choices: ["1010", "1011", "0110", "1101"], answer: 1,
      why: "各ビットを反転して 1010、それに 1 を足して 1011。0101(5)＋1011 ＝ 10000 で、4ビットの箱には 0000 が残る。足すと 0 になる＝ −5 を表す数になっている。反転だけ（1010）で止めるのは典型的な誤り。", k: ["k-num-twos-complement"] });
    setCyc(6);
    await ask(flow, { simId: meta.id, type: "apply", q: "符号付き4ビット（2の補数表現）で 1100 が表す10進数は？",
      choices: ["12", "−4", "−3", "−12"], answer: 1,
      why: "先頭ビットが1なので負の数。反転 0011＋1＝0100＝4 なので −4。符号なしで読めば 12。同じビット列でも読み方の約束で値が変わる。", k: ["k-num-signed"] });
    await ask(flow, { simId: meta.id, type: "apply", q: "符号付き4ビットで 0110 ＋ 0011 を計算すると、箱には 1001 が残る。正しい説明は？",
      choices: ["6＋3＝9 が正しく表されている", "答えの 9 が符号付き4ビットの範囲（−8〜7）を超えたのでオーバーフロー。1001 は −7 と読まれてしまう", "足し算のはずが引き算になった", "符号なし4ビットで読んでもオーバーフローしている"], answer: 1,
      why: "符号付き4ビットの範囲は −8〜7。9 は表せず、1001 を符号付きで読むと −7（反転0110＋1＝0111＝7）。符号なしなら 0〜15 の範囲内なので 9 として正しい。オーバーフローかどうかは「どの読み方で、範囲はいくつか」で決まる。", k: ["k-num-overflow", "k-num-signed"] });
    setCyc(7);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-num-bin-add">2進数の足し算の問題</a><a class="btn sm ghost" href="#/practice/k/k-num-twos-complement">2の補数・引き算の問題</a><a class="btn sm ghost" href="#/practice/k/k-num-overflow">オーバーフローの問題</a></div>`;
    flow.appendChild(rel); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  paintIn(); S = { col: 0, flip: false, plus1: false, drop: false }; C = compute(); render(); paintTbl();
  return { destroy() { stage.destroy(); } };
}
function waitPlay(stage, onStart) {
  return new Promise(res => { const t = setInterval(() => { if (!stage.el.isConnected) return clearInterval(t); if (stage.i > 0 && onStart) onStart(); if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 250); });
}

/* knowledge ids（知識DB統合用）
 k-num-bin-add          : 2進数の足し算（1＋1＝10、繰り上がりは下の桁から上へ）〔textbook: k-binary-addition, k-binary-add〕
 k-num-twos-complement  : 2の補数（各ビット反転＋1。足すと桁があふれて0になる数）〔k-twos-complement, k-complement〕
 k-num-signed           : 符号付き表現（2の補数）。先頭1は負。同じビット列でも符号なし/付きで値が違う〔k-signed-bits〕
 k-num-complement-sub   : 補数を足して引き算し、最上位のあふれを捨てる〔k-complement-subtraction〕
 k-num-overflow         : オーバーフロー（結果が表せる範囲を超える。範囲は読み方とビット数で決まる）〔k-overflow〕
*/
