// モンテカルロ法：乱数で点を打って円周率（またはサイコロの確率）を推定する。試行回数と推定値のばらつき。
import { createStage, tween } from "../core/stage.js";
import { stat, bump } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "model-montecarlo", title: "モンテカルロ法：乱数で円周率を求める", unit: { major: "モデル化とシミュレーション", middle: "確率的モデルのシミュレーション" },
  knowledge: ["k-monte-carlo", "k-pseudo-random", "k-model-stochastic", "k-mc-trials-variance", "k-mc-area-ratio"], level: 2, threeD: false,
  summary: "正方形の中に乱数で点を打ち、円の中に入った割合から円周率を推定する。試行回数を増やすと推定値はどう変わるか、何回やってもばらつくのはなぜかを確かめる。サイコロの確率でも試す。",
};

const NMAX = 10000, NS = "http://www.w3.org/2000/svg";
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const MODES = {
  pi: { name: "円周率 π", truth: Math.PI, truthLabel: "π = 3.14159…", factor: 4, yr: [2, 4] },
  dice: { name: "サイコロ2個の和が7になる確率", truth: 1 / 6, truthLabel: "1/6 ≒ 0.1667", factor: 1, yr: [0, 0.4] },
};
export function trials(mode, seed, n = NMAX) {
  const R = rng(seed), T = [];
  for (let i = 0; i < n; i++) {
    if (mode === "pi") { const x = Math.floor(R() * 1000) / 1000, y = Math.floor(R() * 1000) / 1000; T.push({ x, y, hit: x * x + y * y <= 1 }); }
    else { const a = 1 + Math.floor(R() * 6), b = 1 + Math.floor(R() * 6); T.push({ a, b, jx: R(), jy: R(), hit: a + b === 7 }); }
  }
  return T;
}
export const estimate = (mode, T, n) => { let k = 0; for (let i = 0; i < n; i++) if (T[i].hit) k++; return { k, est: MODES[mode].factor * k / n }; };

export function mount(el, ctx = {}) {
  const st = { mode: "pi", seed: 3 };
  let cycIdx = 0, T = trials(st.mode, st.seed), cum = [], shown = 0, spreadDone = null;
  const setCyc = i => { if (i > cycIdx) { cycIdx = i; cyc.set(i); } };
  const css = v => getComputedStyle(el).getPropertyValue(v).trim() || "#888";
  el.innerHTML = `<div class="eyebrow">体験 · モデル化とシミュレーション</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); left.style.minWidth = right.style.minWidth = "0"; grid.append(left, right);

  // ---- 点を打つ場所（canvas に点、svg に枠・キャラ）----
  const V = 600, X0 = 56, Y0 = 20, S = 520;
  const cv = document.createElement("div"); cv.className = "canvas"; cv.style.maxWidth = "520px"; left.appendChild(cv);
  cv.innerHTML = `<canvas width="${V}" height="${V}" style="display:block;width:100%;height:auto" aria-hidden="true"></canvas>
    <svg viewBox="0 0 ${V} ${V}" style="position:absolute;inset:0;width:100%;height:100%" role="img" aria-label="乱数で打った点の図"><g class="frame"></g><g class="act"></g></svg>`;
  const can = cv.querySelector("canvas"), c2 = can.getContext("2d"), svg = cv.querySelector("svg"), gF = svg.querySelector(".frame"), gA = svg.querySelector(".act");
  const PX = x => X0 + x * S, PY = y => Y0 + S - y * S;
  const judge = char("alu", { size: 58, title: "判定係" }); const jg = document.createElementNS(NS, "g"); jg.appendChild(judge); judge.setAttribute("x", -29); judge.setAttribute("y", -62); gA.appendChild(jg); jg.style.opacity = 0;
  const jt = document.createElementNS(NS, "g"); gA.appendChild(jt);

  function frame() {
    let s = `<rect x="${X0}" y="${Y0}" width="${S}" height="${S}" fill="none" stroke="var(--ink2)" stroke-width="2"/>`;
    if (st.mode === "pi") {
      s += `<path d="M${PX(0)} ${PY(1)} A${S} ${S} 0 0 1 ${PX(1)} ${PY(0)}" fill="none" stroke="var(--accent)" stroke-width="3"/>`;
      s += `<text x="${X0 - 8}" y="${PY(0) + 4}" font-size="16" text-anchor="end" fill="var(--ink2)">0</text><text x="${X0 - 8}" y="${PY(1) + 5}" font-size="16" text-anchor="end" fill="var(--ink2)">1</text><text x="${PX(1)}" y="${PY(0) + 24}" font-size="16" text-anchor="middle" fill="var(--ink2)">1</text>`;
      s += `<text x="${PX(0.5)}" y="${PY(0) + 26}" font-size="15" text-anchor="middle" fill="var(--ink2)">x</text><text x="${X0 - 26}" y="${PY(0.5)}" font-size="15" fill="var(--ink2)">y</text>`;
    } else {
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) {
        const x = X0 + (a - 1) * S / 6, y = Y0 + (6 - b) * S / 6;
        s += `<rect x="${x}" y="${y}" width="${S / 6}" height="${S / 6}" fill="${a + b === 7 ? "var(--accent-soft)" : "none"}" stroke="var(--line)"/>`;
        if (a + b === 7) s += `<text x="${x + 6}" y="${y + 18}" font-size="13" fill="var(--accent)">和7</text>`;
      }
      for (let i = 1; i <= 6; i++) s += `<text x="${X0 + (i - .5) * S / 6}" y="${Y0 + S + 22}" font-size="16" text-anchor="middle" fill="var(--ink2)">${i}</text><text x="${X0 - 12}" y="${Y0 + (6.5 - i) * S / 6 + 5}" font-size="16" text-anchor="end" fill="var(--ink2)">${i}</text>`;
      s += `<text x="${X0 + S}" y="${Y0 + S + 42}" font-size="14" text-anchor="end" fill="var(--ink2)">1個目の目 a</text><text x="4" y="${Y0 + 12}" font-size="14" fill="var(--ink2)">2個目 b</text>`;
    }
    gF.innerHTML = s;
  }
  const pos = t => st.mode === "pi" ? [PX(t.x), PY(t.y)] : [X0 + (t.a - 1 + 0.12 + 0.76 * t.jx) * S / 6, Y0 + (6 - t.b + 0.12 + 0.76 * t.jy) * S / 6];
  function paint(n) {
    c2.clearRect(0, 0, V, V); const hit = css("--accent"), miss = css("--warm"), r = n <= 100 ? 5 : n <= 1000 ? 3 : 1.6;
    for (let i = 0; i < n; i++) { const [x, y] = pos(T[i]); c2.fillStyle = T[i].hit ? hit : miss; c2.beginPath(); c2.arc(x, y, i < 5 && n <= 10 ? 7 : r, 0, 7); c2.fill(); }
  }

  // ---- 数値 ----
  const num = document.createElement("div"); num.className = "callout"; num.setAttribute("aria-live", "polite"); left.appendChild(num);
  function numbers(n) {
    const M = MODES[st.mode], H = estimate(st.mode, T, n);
    stat("試行回数", n.toLocaleString() + " 回"); stat("引いた乱数", (2 * n).toLocaleString() + " 個");
    stat("当たり", H.k.toLocaleString() + (st.mode === "pi" ? " 回（円の中）" : " 回（和が7）"));
    stat("推定値", n ? H.est.toFixed(4) : "—"); stat("真の値との差", n ? (H.est - M.truth >= 0 ? "+" : "") + (H.est - M.truth).toFixed(4) : "—");
    if (!n) { num.innerHTML = `まだ点はない。▶ で1回ずつ試し、そのあと 10回 → 100回 → 1000回 → 10000回 と増やしていく。`; return; }
    const { k, est } = estimate(st.mode, T, n);
    const f = st.mode === "pi" ? `4 × ${k} ÷ ${n.toLocaleString()}` : `${k} ÷ ${n.toLocaleString()}`;
    num.innerHTML = `試行回数 <b>${n.toLocaleString()}</b>回 ／ ${st.mode === "pi" ? "円の中" : "和が7"} <b>${k.toLocaleString()}</b>回<br>
      推定値 ＝ <span class="mono">${f} ＝ <b>${est.toFixed(4)}</b></span>　<span class="muted">（真の値 ${M.truthLabel}、差 ${(est - M.truth >= 0 ? "+" : "") + (est - M.truth).toFixed(4)}）</span>`;
  }

  // ---- 収束グラフ ----
  const gc = document.createElement("div"); gc.className = "canvas"; gc.style.marginTop = "var(--gap)"; left.appendChild(gc);
  gc.innerHTML = `<svg viewBox="0 0 600 230" role="img" aria-label="試行回数と推定値のグラフ"></svg>`; const csvg = gc.querySelector("svg");
  const LX = n => 60 + Math.log10(Math.max(1, n)) / 4 * 500;
  function chart(n) {
    const [y0, y1] = MODES[st.mode].yr, LY = v => 200 - (Math.min(y1, Math.max(y0, v)) - y0) / (y1 - y0) * 168;
    let s = `<text x="8" y="14" font-size="13" fill="var(--ink)" font-weight="700">試行回数と推定値</text>`;
    [1, 10, 100, 1000, 10000].forEach(m => s += `<line x1="${LX(m)}" x2="${LX(m)}" y1="30" y2="200" stroke="var(--line)"/><text x="${LX(m)}" y="216" font-size="12" text-anchor="middle" fill="var(--ink2)">${m.toLocaleString()}</text>`);
    for (let i = 0; i <= 4; i++) { const v = y0 + (y1 - y0) * i / 4; s += `<text x="54" y="${LY(v) + 4}" font-size="11" text-anchor="end" fill="var(--ink2)">${v.toFixed(st.mode === "pi" ? 1 : 2)}</text>`; }
    s += `<line x1="60" x2="580" y1="${LY(MODES[st.mode].truth)}" y2="${LY(MODES[st.mode].truth)}" stroke="var(--info)" stroke-dasharray="6 4" stroke-width="2"/><text x="578" y="${LY(MODES[st.mode].truth) - 6}" font-size="12" text-anchor="end" fill="var(--info)">真の値</text>`;
    if (n) {
      const pts = []; for (let m = 1; m <= n; m = m < 50 ? m + 1 : Math.ceil(m * 1.04)) pts.push(m); if (pts[pts.length - 1] !== n) pts.push(n);
      s += `<polyline fill="none" stroke="var(--accent)" stroke-width="2.2" points="${pts.map(m => `${LX(m).toFixed(1)},${LY(cum[m]).toFixed(1)}`).join(" ")}"/><circle cx="${LX(n)}" cy="${LY(cum[n])}" r="5" fill="var(--accent)"/>`;
    }
    s += `<text x="580" y="229" font-size="11" text-anchor="end" fill="var(--ink2)">試行回数（目盛りは10倍ずつ）</text>`;
    csvg.innerHTML = s;
  }
  function prep() { T = trials(st.mode, st.seed); cum = [0]; let k = 0; T.forEach((t, i) => { if (t.hit) k++; cum.push(MODES[st.mode].factor * k / (i + 1)); }); }

  // ---- コード（DNCL）----
  const codeBox = document.createElement("div"); codeBox.style.marginTop = "var(--gap)"; left.appendChild(codeBox);
  const CODE = {
    pi: ["kazu = 0", "i を 1 から n まで 1 ずつ増やしながら繰り返す:", "｜ x = 乱数()", "｜ y = 乱数()", "｜ もし x * x + y * y <= 1 ならば:", "｜ └ kazu = kazu + 1", "suitei = 4 * kazu / n", "表示する(suitei)"],
    dice: ["kazu = 0", "i を 1 から n まで 1 ずつ増やしながら繰り返す:", "｜ a = さいころ()", "｜ b = さいころ()", "｜ もし a + b == 7 ならば:", "｜ └ kazu = kazu + 1", "suitei = kazu / n", "表示する(suitei)"],
  };
  function code(cur = -1) {
    codeBox.innerHTML = `<div class="code" role="region" aria-label="プログラム（共通テスト用プログラム表記）">${CODE[st.mode].map((l, i) => `<div class="ln${i === cur ? " cur" : ""}"><span class="n">(${i + 1})</span>${l}</div>`).join("")}</div>
      <p class="muted" style="font-size:12.5px;margin:.3em 0 0">${st.mode === "pi" ? "乱数() は 0以上1未満の値をランダムに返す関数とする（ここでは小数第3位まで）。" : "さいころ() は 1〜6 の整数をランダムに返す関数とする。"}共通テスト用プログラム表記で書いた例。</p>`;
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.insertBefore(obs, num);
  function show(n) { shown = n; paint(n); numbers(n); chart(n); if (n >= 1 && n <= 5) num.insertAdjacentHTML("beforeend", `<br><span class="mono" style="font-size:13px">${n}回目：${judgeText(T[n - 1])}</span>`); }
  const stage = createStage(obs, { reset() { jg.style.opacity = 0; jt.innerHTML = ""; code(); show(0); }, steps: [], onStep(i) { if (i > 0) setCyc(2); } });
  function judgeText(t) {
    if (st.mode === "pi") { const v = t.x * t.x + t.y * t.y; return `x=${t.x.toFixed(3)}, y=${t.y.toFixed(3)} → x²+y² = ${v.toFixed(3)} ${v <= 1 ? "≦ 1 → 円の中" : "＞ 1 → 円の外"}`; }
    return `a=${t.a}, b=${t.b} → 和 ${t.a + t.b} ${t.hit ? "→ 当たり" : "→ はずれ"}`;
  }
  function judgeAt(t) {
    const [x, y] = pos(t); jg.setAttribute("transform", `translate(${x} ${y})`); jg.style.opacity = 1;
    const tx = Math.min(V - 452, Math.max(4, x - 220)), ty = y < 140 ? y + 30 : y - 92;
    jt.innerHTML = `<rect x="${tx}" y="${ty}" width="448" height="28" rx="6" fill="var(--surface)" stroke="var(--line)"/><text x="${tx + 8}" y="${ty + 19}" font-size="13.5" font-family="var(--mono)" fill="${t.hit ? "var(--accent)" : "var(--warm)"}">${judgeText(t)}</text>`;
  }
  function buildSteps() {
    const steps = [];
    for (let i = 0; i < 5; i++) steps.push({
      label: `${i + 1}回目：乱数を2つ引いて判定する`,
      run: async () => {
        const t = T[i]; jt.innerHTML = ""; show(i);
        for (const ln of [2, 3]) { code(ln); await tween(260, () => {}, stage); }
        const [x, y] = pos(t), [fx, fy] = shown ? pos(T[i - 1]) : [V / 2, Y0 + 30];
        jg.style.opacity = 1; await tween(450, p => jg.setAttribute("transform", `translate(${fx + (x - fx) * p} ${fy + (y - fy) * p})`), stage);
        code(4); judgeAt(t); await tween(500, () => {}, stage);
        if (t.hit) { code(5); await tween(260, () => {}, stage); }
        show(i + 1); code(6);
      },
      snap: () => { show(i + 1); judgeAt(T[i]); code(6); },
    });
    for (const n of [10, 100, 1000, NMAX]) steps.push({
      label: `試行回数を ${n.toLocaleString()} 回にする`,
      run: async () => { jg.style.opacity = 0; jt.innerHTML = ""; code(1); const from = shown; await tween(n > 1000 ? 1400 : 900, p => { const m = Math.round(from + (n - from) * p); paint(m); numbers(m); chart(m); }, stage); show(n); code(6); },
      snap: () => { jg.style.opacity = 0; jt.innerHTML = ""; show(n); code(6); },
    });
    return steps;
  }

  const leg = legend(["alu"]); leg.querySelector(".lg span").innerHTML = st.mode === "pi" ? "<b>判定係</b> … 乱数で決まった点 (x, y) について x²＋y² を計算し、1以下なら「円の中」と判定する（プログラムの (5) 行の働き）" : "";
  left.appendChild(leg);
  const legSet = () => { leg.querySelector(".lg span").innerHTML = st.mode === "pi" ? "<b>判定係</b> … 乱数で決まった点 (x, y) について x²＋y² を計算し、1以下なら「円の中」と判定する（プログラムの (5) 行の働き）" : "<b>判定係</b> … 2つのサイコロの目 a, b の和を計算し、7なら「当たり」と判定する（プログラムの (5) 行の働き）"; };
  note(left, "点の色：緑＝円の中（当たり）、橙＝円の外（はずれ）。乱数はコンピュータが計算で作る擬似乱数で、同じ「乱数列の番号」なら同じ点の並びになります。実際のモンテカルロ法でも結果は乱数によって毎回少し変わり、試行回数を増やすほど真の値の近くに集まりますが、ぴったり一致するとは限りません。");

  // ---- controls ----
  const ctl = document.createElement("div"); ctl.className = "panel"; ctl.style.marginTop = "var(--gap)"; left.insertBefore(ctl, leg);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div class="seg" role="group" aria-label="求めるもの" style="flex-wrap:wrap"><button data-mode="pi" aria-pressed="true">円周率 π を求める</button><button data-mode="dice" aria-pressed="false">サイコロ2個の和が7の確率</button></div>
    <div class="row" style="margin-top:8px"><button class="btn sm ghost" data-a="seed">別の乱数列でやり直す</button><span class="muted" data-o="seed" style="font-size:13px"></span></div>
    <hr><h3>同じ回数で20回ずつくり返して比べる</h3>
    <p class="muted" style="font-size:13px;margin:0 0 6px">試行回数 10・100・1000・10000 回で、それぞれ別の乱数列を使って20回ずつ推定する。点1つが1回分の推定値。</p>
    <button class="btn sm" data-a="spread" disabled>20回ずつくり返す</button> <span class="muted" data-o="hint" style="font-size:12.5px">1回目の観察が終わると押せます。</span>
    <div class="canvas" style="margin-top:8px"><svg class="spread" viewBox="0 0 400 230" role="img" aria-label="推定値のばらつき"></svg></div><div data-o="spsum" style="font-size:13.5px"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`), spsvg = ctl.querySelector(".spread");
  function drawSpread(res) {
    const [y0, y1] = MODES[st.mode].yr, LY = v => 200 - (Math.min(y1, Math.max(y0, v)) - y0) / (y1 - y0) * 180, cols = [10, 100, 1000, 10000], CX = i => 90 + i * 90;
    let s = `<line x1="50" x2="390" y1="${LY(MODES[st.mode].truth)}" y2="${LY(MODES[st.mode].truth)}" stroke="var(--info)" stroke-dasharray="6 4" stroke-width="2"/>`;
    for (let i = 0; i <= 4; i++) { const v = y0 + (y1 - y0) * i / 4; s += `<text x="44" y="${LY(v) + 4}" font-size="11" text-anchor="end" fill="var(--ink2)">${v.toFixed(st.mode === "pi" ? 1 : 2)}</text><line x1="50" x2="390" y1="${LY(v)}" y2="${LY(v)}" stroke="var(--line)" stroke-dasharray="2 4"/>`; }
    cols.forEach((n, i) => {
      s += `<text x="${CX(i)}" y="220" font-size="12" text-anchor="middle" fill="var(--ink2)">${n.toLocaleString()}回</text>`;
      if (!res) return; const v = res[i];
      s += `<line x1="${CX(i)}" x2="${CX(i)}" y1="${LY(Math.max(...v))}" y2="${LY(Math.min(...v))}" stroke="var(--warm)" stroke-width="3" opacity=".6"/>`;
      v.forEach((e, j) => s += `<circle cx="${CX(i) + ((j % 5) - 2) * 6}" cy="${LY(e)}" r="3.4" fill="var(--accent)" opacity=".8"/>`);
    });
    spsvg.innerHTML = s;
    if (res) out("spsum").innerHTML = `ばらつきの幅（最大−最小）：` + cols.map((n, i) => `${n.toLocaleString()}回 <b>${(Math.max(...res[i]) - Math.min(...res[i])).toFixed(3)}</b>`).join(" ／ ");
  }
  function spread() {
    const cols = [10, 100, 1000, 10000];
    const res = cols.map((n, ci) => Array.from({ length: 20 }, (_, j) => estimate(st.mode, trials(st.mode, st.seed * 977 + ci * 131 + j * 7 + 1, n), n).est));
    drawSpread(res); bump("くり返し推定（累計）", 80); simEvent(meta.id, "operate", { k: "spread" }); if (spreadDone) spreadDone();
  }
  ctl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.mode && b.dataset.mode !== st.mode) { st.mode = b.dataset.mode; ctl.querySelectorAll("[data-mode]").forEach(x => x.setAttribute("aria-pressed", x === b)); reset(); simEvent(meta.id, "operate", { k: "mode", v: st.mode }); if (cycIdx >= 5) setCyc(5); }
    if (b.dataset.a === "seed") { st.seed = st.seed * 17 % 9973 + 5; reset(); simEvent(meta.id, "operate", { k: "seed" }); }
    if (b.dataset.a === "spread") spread();
  });
  // ---- ミッション（条件変更の段階で出す）----
  const msHost = document.createElement("div"); msHost.hidden = true; msHost.style.marginTop = "var(--gap)"; ctl.after(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "budget", title: "必要な試行回数を見積もれ", goal: "π の推定を<b>20回くり返しても全部 3.04〜3.24（誤差0.1以内）</b>に収めたい。試行回数は少ないほど安上がり。約1700回以下で満点。失敗1回ごとに−10点。", stars: [50, 80, 100] },
    { id: "range", title: "結果の範囲を予想", goal: "サイコロ2個を<b>600回</b>振ると、和が7になる回数は？ 範囲で予想して振る。範囲が<b>せまいほど高得点</b>（37通り以下で満点）、外れたら0点で、次からの得点が−10点。", stars: [50, 80, 100] },
  ]);
  const msUi = document.createElement("div"); msUi.style.marginTop = "6px";
  msUi.innerHTML = `<div class="row" style="gap:6px 10px"><label class="field" style="margin:0">試行回数 <input type="number" min="10" max="10000" step="10" value="500" data-mi="n" style="width:7em;min-height:44px"></label><button class="btn sm" data-m="budget" style="min-height:44px">20回くり返して確かめる</button></div>
    <div class="row" style="gap:6px 10px;margin-top:6px"><label class="field" style="margin:0">和7の回数 <input type="number" min="0" max="600" value="80" data-mi="a" style="width:5em;min-height:44px"></label>〜<label class="field" style="margin:0"><input type="number" min="0" max="600" value="120" data-mi="b" style="width:5em;min-height:44px" aria-label="上限"></label>回<button class="btn sm" data-m="range" style="min-height:44px">600回振る</button></div>
    <div data-mi="res" style="font-size:13.5px;margin-top:4px" aria-live="polite"></div>`;
  msHost.appendChild(msUi);
  const mi = k => msUi.querySelector(`[data-mi="${k}"]`);
  let msFail = { budget: 0, range: 0 }, msTry = 0;
  msUi.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return; msTry++;
    const sd = (st.seed * 7919 + msTry * 104729 + Date.now() % 9973) >>> 0;
    if (m === "budget") {
      const n = Math.max(10, Math.min(10000, Math.round(+mi("n").value || 10))); mi("n").value = n;
      const ests = Array.from({ length: 20 }, (_, j) => estimate("pi", trials("pi", sd + j * 31, n), n).est), bad = ests.filter(v => Math.abs(v - Math.PI) > 0.1).length;
      mi("res").innerHTML = `${n}回×20回：推定値 ${Math.min(...ests).toFixed(3)}〜${Math.max(...ests).toFixed(3)}、誤差0.1をこえたのは <b>${bad}回</b>`;
      if (bad) { msFail.budget++; MS.report(m, 0, `${n}回では${bad}回はみ出した`); }
      else MS.report(m, Math.round(Math.min(100, 100 * 1700 / n)) - 10 * msFail.budget, `${n}回で20回とも誤差0.1以内`);
    } else {
      let a = Math.round(+mi("a").value || 0), b = Math.round(+mi("b").value || 0); if (a > b) [a, b] = [b, a];
      const k = estimate("dice", trials("dice", sd, 600), 600).k, w = b - a + 1, hit = k >= a && k <= b;
      mi("res").innerHTML = `600回振った結果：和が7は <b>${k}回</b>（予想 ${a}〜${b}回 → ${hit ? "当たり" : "外れ"}）`;
      if (!hit) { msFail.range++; MS.report(m, 0, `${k}回で範囲 ${a}〜${b} の外`); }
      else MS.report(m, Math.max(0, Math.round(Math.min(100, 100 * 37 / w)) - 10 * msFail.range), `${k}回・範囲 ${a}〜${b}（${w}通り）`);
    }
    simEvent(meta.id, "operate", { k: "mission", m });
  });
  function reset() { prep(); frame(); legSet(); out("seed").textContent = "乱数列 #" + st.seed; stage.setSteps(buildSteps()); drawSpread(null); out("spsum").textContent = ""; }

  // ---- learning cycle ----
  const flow = document.createElement("div"); right.appendChild(flow);
  let waitT = null;
  (async () => {
    guide(flow, "1辺1の正方形の中に、乱数で点をでたらめに打つ。左下を中心とする半径1の円（4分の1）の中に入った割合を4倍すると…π が求まる？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "点の数（試行回数）を 10回 → 10000回 に増やすと、推定値（4 × 円の中の割合）はどうなる？",
      choices: ["毎回ぴったり 3.14159… になる", "3.14… に近づきやすくなるが、乱数なので実行するたびに少しずつ違う", "増やしても近づかない", "点が増えるほど大きくなり続ける"], answer: 1, k: ["k-monte-carlo", "k-mc-trials-variance"] };
    await ask(flow, P1); setCyc(1);
    guide(flow, "▶| で1回ずつ進めよう。最初の5回は、判定係が x²＋y² を計算して円の中か外かを判定する様子と、プログラムの実行行を見る。そのあと回数を10倍ずつ増やす。");
    await new Promise(res => { waitT = setInterval(() => { if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(waitT); res(); } }, 300); });
    setCyc(3);
    const e = estimate(st.mode, T, NMAX).est;
    revealPredict(flow, P1, `今回は10000回で ${e.toFixed(4)}（真の値との差 ${Math.abs(e - MODES[st.mode].truth).toFixed(4)}）。グラフの線は、回数が少ないうちは大きく揺れ、増えるにつれて真の値の近くに落ち着く。`);
    ctl.querySelector('[data-a="spread"]').disabled = false; out("hint").textContent = "";
    await ask(flow, { simId: meta.id, type: "reason", q: "円の中に入った点の割合を4倍すると π が推定できるのはなぜ？",
      choices: ["正方形（面積1）の中で、4分の1円の面積は π/4。点がまんべんなく散らばれば、円の中に入る割合 ≒ π/4 になるから", "円の中には点が4倍入りやすいから", "乱数を x と y の2つ使うから", "4回に1回は必ず円の中に入るから"], answer: 0,
      why: "一様乱数で打った点は、面積に比例した割合で各部分に入る。円の中の割合 ≒ (π/4) ÷ 1 なので、4倍すれば π。<b>確率（割合）を面積比に置き換えて、乱数で数える</b>のがモンテカルロ法の考え方。", k: ["k-mc-area-ratio"] });
    guide(flow, "左の「20回ずつくり返す」を押そう。同じ試行回数でも、乱数列が変わると推定値はどのくらい違う？");
    await new Promise(res => { spreadDone = res; });
    setCyc(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "試行回数を増やすほど推定値のばらつきが小さくなる理由として最も適切なのは？",
      choices: ["乱数による偶然の偏りが、試行回数が多いほど打ち消し合い、割合が本来の確率（面積比）に近づくから", "試行回数が多いと、乱数が規則正しく並ぶようになるから", "コンピュータの計算の桁数が増えるから", "真の値に近い点だけが選ばれるようになるから"], answer: 0,
      why: "1回1回の結果は偶然で決まるが、回数が多いと偏りが平均化される。だから試行回数を増やすと推定は安定する。ただし乱数を使う限り、ぴったり真の値になるとは限らない。", k: ["k-mc-trials-variance", "k-model-stochastic"] });
    await ask(flow, { simId: meta.id, type: "check", q: "上の「ばらつきの幅」を見よう。試行回数を100倍（例：100回→10000回）にすると、ばらつきの幅はおよそどうなる？",
      choices: ["およそ100分の1になる", "およそ10分の1になる", "変わらない", "大きくなる"], answer: 1,
      why: "回数を100倍にしても、ばらつきは100分の1ではなく、およそ10分の1（√100分の1）にしか小さくならない（発展的な内容）。精度を1桁上げるには、回数を約100倍にする必要がある。", k: ["k-mc-trials-variance"] });
    setCyc(5); msHost.hidden = false;
    guide(flow, "左の「20回ずつくり返す」の下に<b>ミッション</b>が出た。ばらつきの大きさを見積もって挑戦しよう。");
    guide(flow, "条件変更：「サイコロ2個の和が7の確率」に切り替えて、もう一度 ▶ で試そう。36通りの目のうち、和が7になるのはどれ？");
    await ask(flow, { simId: meta.id, type: "check", q: "サイコロ2個を1000回振るシミュレーションをした。和が7になった回数として、最も起こりやすいのは？",
      choices: ["70回前後", "167回前後", "500回前後", "7回前後"], answer: 1,
      why: "36通りのうち和が7は (1,6)(2,5)(3,4)(4,3)(5,2)(6,1) の6通りで、確率 6/36 = 1/6。1000 × 1/6 ≒ 167回。実際のシミュレーションでは乱数により160回や175回などになる。", k: ["k-monte-carlo"] });
    setCyc(6);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-monte-carlo">モンテカルロ法の問題</a><a class="btn sm ghost" href="#/practice/k/k-pseudo-random">乱数の問題</a></div>`;
    flow.appendChild(rel);
    setCyc(7);
    await ask(flow, { simId: meta.id, type: "apply", q: "ある池の形が複雑で、面積を式で求められない。池を囲む縦100m・横200mの長方形の範囲に乱数で点を5000個打つと、池の中に1500個入った。池の面積の推定値は？",
      choices: ["約1500 m²", "約6000 m²", "約20000 m²", "約3000 m²"], answer: 1,
      why: "長方形の面積 100 × 200 = 20000 m²。池に入った割合 1500 ÷ 5000 = 0.3。面積 ≒ 20000 × 0.3 = 6000 m²。式で求めにくい量も、乱数と割合で推定できるのがモンテカルロ法の強み。", k: ["k-monte-carlo", "k-mc-area-ratio"] });
    await ask(flow, { simId: meta.id, type: "apply", q: "モンテカルロ法の説明として最も適切なのは？",
      choices: ["同じデータが続く部分をまとめてデータ量を減らす手法", "乱数を用いたシミュレーションを多数回行い、問題の答えを近似的に求める手法", "計画・実行・評価・改善を繰り返す手法", "結果が1つに定まる式で正確な値を計算する手法"], answer: 1,
      why: "モンテカルロ法は、乱数で偶然を再現する試行を何度もくり返し、その結果から答えを見積もる手法。①はランレングス圧縮、③はPDCAサイクル、④は確定的モデルの計算。", k: ["k-monte-carlo"] });
    cyc.set(8); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  reset();
  return { destroy() { stage.destroy(); clearInterval(waitT); } };
}

/* knowledge ids
k-monte-carlo         モンテカルロ法（乱数を用いたシミュレーションで近似的に答えを求める）
k-pseudo-random       乱数・擬似乱数（同じ乱数列の番号なら同じ並び）
k-model-stochastic    確率的モデル（結果が1つに定まらない）
k-mc-trials-variance  試行回数と推定値のばらつき（回数↑で安定、ただし毎回少し違う）
k-mc-area-ratio       確率・割合を面積比に置き換えて乱数で数える考え方（π、池の面積）
*/
