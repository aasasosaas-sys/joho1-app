// 小数の2進数表現と演算誤差：0.1 は2進数でぴったり表せない → 丸め誤差がたまる。情報落ち・桁あふれ（オーバーフロー）も体験。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "num-float", title: "小数の2進数と計算の誤差", unit: { major: "コンピュータとプログラミング", middle: "コンピュータでの計算（誤差）" },
  knowledge: ["k-num-bin-fraction", "k-num-rounding-error", "k-num-error-accumulate", "k-num-info-loss", "k-num-overflow"], level: 2, threeD: false,
  summary: "1/2, 1/4, 1/8 … の重みを並べて小数を2進数で作る。0.1 はいくら並べてもぴったりにならず、打ち切った分が誤差になる。足し算を繰り返すと誤差がたまる様子、情報落ち・桁あふれも確かめる。",
};

const NS = "http://www.w3.org/2000/svg";
const W = 600, L = 30, RX = 570; // 数直線 0..1 → L..RX
const TARGETS = ["0.1", "0.2", "0.4", "0.6", "0.625", "0.375", "0.3125", "0.75"];
const KMAX = 24;
const B = BigInt, TEN = 10n;

// 10進の小数文字列 → {T, d}（値 = T / 10^d）
const parseDec = s => { const [i, f = ""] = s.split("."); return { T: B(i + f), d: f.length }; };
// num / (10^d · 2^k) を正確な10進小数の文字列に
function decStr(num, d, k, maxDigits = 30) {
  const neg = num < 0n; if (neg) num = -num;
  const n = num * 5n ** B(k), D = d + k; // = n / 10^D
  let s = n.toString().padStart(D + 1, "0"); let ip = s.slice(0, s.length - D), fp = s.slice(s.length - D).replace(/0+$/, "");
  let cut = false; if (fp.length > maxDigits) { fp = fp.slice(0, maxDigits); cut = true; }
  return (neg ? "−" : "") + ip + (fp ? "." + fp : "") + (cut ? "…" : "");
}

export function mount(el, ctx = {}) {
  const st = { target: "0.1", K: 12, addV: "0.1", addN: 10, prec: false, errTab: "round" };
  el.innerHTML = `
    <style>
      .nf-tbl{width:100%;border-collapse:collapse;font-size:13.5px;font-family:var(--mono)}
      .nf-tbl th{font-family:var(--font);font-size:12px;color:var(--ink2);text-align:left;white-space:nowrap}
      .nf-tbl td{white-space:nowrap}
      .nf-tbl th,.nf-tbl td{border-bottom:1px solid var(--line);padding:3px 4px}
      .nf-tbl tr.cur td{background:var(--hl)}
      .nf-tbl td.b1{color:var(--accent);font-weight:700}
      .nf-wrap{max-height:300px;overflow:auto}
      .nf-sums{font-family:var(--mono);font-size:14px;line-height:1.6;columns:2 220px;column-gap:18px}
      .nf-sums .ng{color:var(--ng);font-weight:700}
      .nf-digits{display:grid;gap:2px;font-family:var(--mono);font-size:15px;margin:6px 0;overflow-x:auto}
      .nf-digits span{min-width:22px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:4px}
      .nf-digits .in{background:var(--accent-soft);color:var(--ink);font-weight:700}
      .nf-digits .out{color:var(--ng);text-decoration:line-through;opacity:.8}
      .nf-digits .hd{font-size:10px;color:var(--ink2);height:16px}
      .nf-digits .lb{justify-content:flex-start;font-family:var(--font);font-size:12px;color:var(--ink2);white-space:nowrap;padding-right:4px}
    </style>
    <div class="eyebrow">体験 · 論理・数値</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  let cycIdx = 0; const setCyc = i => { if (i > cycIdx) { cycIdx = i; cyc.set(i); } };
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right); left.style.minWidth = right.style.minWidth = "0";

  // ---- 2進小数を作る ----
  const ctl = document.createElement("div"); ctl.className = "panel"; left.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">小数を 1/2, 1/4, 1/8 … の和で作る（2進数の小数）</h3>
    <div class="row"><label class="field">作りたい小数<select data-k="target">${TARGETS.map(t => `<option ${t === st.target ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    <label class="field grow">使える桁数（小数点以下のビット数）：<b data-o="K"></b><input type="range" min="4" max="${KMAX}" value="${st.K}" data-k="K" aria-label="小数点以下のビット数"></label></div>`;
  ctl.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; st[k] = k === "K" ? +e.target.value : e.target.value; ctl.querySelector('[data-o="K"]').textContent = st.K + "ビット"; if (predicted) { stage.setSteps(buildSteps()); if (cycIdx >= 3) setCyc(5); } simEvent(meta.id, "operate", { k, v: st[k] }); });
  ctl.querySelector('[data-o="K"]').textContent = st.K + "ビット";

  // ---- ミッション（条件変更の段階で表示）----
  const msHost = document.createElement("div"); msHost.hidden = true; left.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "build", title: "2進小数を書け", goal: "出された小数を<b>2進数の小数</b>で書いて提出（3問・各1回だけ）。3問目は「8ビットで打ち切った値」を書く。", stars: [33, 66, 100] },
    { id: "loss", title: "情報落ちぎりぎり", goal: "下の「情報落ち」で、<b>2つ目の数が丸ごと消える</b>足し算を作る。消える範囲で、2つ目の数を1つ目の数に対して<b>できるだけ大きく</b>（1つ目は4桁の箱に収まる数）。", stars: [40, 80, 95] },
  ]);
  const mb = document.createElement("div"); mb.className = "panel"; msHost.appendChild(mb);
  let MB = null;
  const ODD = [0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.9];
  function newRounds() {
    const dy = () => { const k = 3 + Math.floor(Math.random() * 4); let m; do m = 1 + 2 * Math.floor(Math.random() * 2 ** (k - 1)); while (m >= 2 ** k); return { v: m / 2 ** k, k: 0 }; };
    return [dy(), dy(), { v: ODD[Math.floor(Math.random() * ODD.length)], k: 8 }];
  }
  function paintMb(msg = "") {
    if (!MB) { mb.innerHTML = `<button class="btn sm" data-mb="start">「2進小数を書け」に挑戦</button>${msg ? `<p style="font-size:13px;margin:6px 0 0">${msg}</p>` : ""}`; return; }
    const r = MB.r[MB.i];
    mb.innerHTML = `<div class="eyebrow">2進小数を書け ${MB.i + 1}/3</div><p style="margin:.3em 0">${r.k ? `<b class="mono">${r.v}</b> を小数点以下 <b>8ビット</b>で打ち切ると？（8桁ちょうど）` : `<b class="mono">${r.v}</b> を2進数で（ぴったり表せる）`}</p>
      <div class="row" style="align-items:center"><span class="mono" style="font-size:18px">0.</span><input data-mb="in" inputmode="numeric" maxlength="12" style="width:9em;font-family:var(--mono);font-size:18px" aria-label="小数点以下の2進数"><span class="mono">（2）</span><button class="btn sm" data-mb="go">提出</button></div>
      ${msg ? `<p style="font-size:13px;margin:6px 0 0">${msg}</p>` : ""}`;
  }
  function submitMb() {
    const r = MB.r[MB.i], raw = (mb.querySelector('[data-mb="in"]').value || "").trim();
    if (!/^[01]{1,12}$/.test(raw)) return paintMb("0 と 1 だけで書こう（最大12桁）。");
    const val = [...raw].reduce((a, c, i) => a + (+c) / 2 ** (i + 1), 0);
    const want = r.k ? Math.floor(r.v * 2 ** r.k) / 2 ** r.k : r.v;
    const ok = r.k ? raw.length === r.k && val === want : val === want;
    const right = r.k ? Math.floor(r.v * 2 ** r.k).toString(2).padStart(r.k, "0") : (r.v * 64).toString(2).padStart(6, "0").replace(/0+$/, "");
    MB.ok.push(ok ? 1 : 0); simEvent(meta.id, "operate", { k: "mission-build", ok });
    const m = ok ? `正解（0.${raw}）` : `不正解。正しくは 0.${right}（2）`;
    if (MB.i < 2) { MB.i++; paintMb("前の問題：" + m); return; }
    const n = MB.ok.reduce((a, b) => a + b, 0), sc = Math.round(n / 3 * 100); MB = null;
    MS.report("build", sc, `${n}/3問正解`); paintMb(`前の問題：${m}<br>結果：${n}/3 → <b>${sc}点</b>`);
  }
  mb.addEventListener("click", e => { const a = e.target.closest("[data-mb]")?.dataset.mb; if (a === "start") { MB = { r: newRounds(), i: 0, ok: [] }; paintMb(); } if (a === "go" && MB) submitMb(); });
  mb.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.mb === "in" && MB) submitMb(); });
  paintMb();

  const cv = document.createElement("div"); cv.className = "canvas"; cv.style.marginTop = "var(--gap)"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} 250" role="img" aria-label="数直線の上に 1/2, 1/4 … のタイルを並べる"><g class="axis"></g><g class="tiles"></g><g class="fly"></g><g class="act"></g><g class="txt"></g></svg>`;
  const svg = cv.querySelector("svg"), gAx = svg.querySelector(".axis"), gT = svg.querySelector(".tiles"), gFly = svg.querySelector(".fly"), gAct = svg.querySelector(".act"), gTxt = svg.querySelector(".txt");
  const X = v => L + v * (RX - L);
  const alu = char("alu", { size: 52, title: "ケイサン" }); const ag = document.createElementNS(NS, "g"); ag.appendChild(alu); gAct.appendChild(ag);
  alu.setAttribute("x", -26); alu.setAttribute("y", 0); ag.style.opacity = 0;
  const tblBox = document.createElement("div"); tblBox.className = "nf-wrap"; left.appendChild(tblBox);

  let E = null, S = { k: 0, sums: false };
  function expand() { // 正確な計算（BigInt）
    const { T, d } = parseDec(st.target), K = st.K;
    let R = T * 2n ** B(KMAX); const rows = []; let Ssum = 0n, done = -1;
    for (let k = 1; k <= K; k++) {
      const w = TEN ** B(d) * 2n ** B(KMAX - k); const bit = R >= w ? 1 : 0; if (bit) R -= w;
      Ssum = Ssum * 2n + B(bit);
      // 合計 = Ssum / 2^k、残り = T/10^d − Ssum/2^k = (T·2^k − Ssum·10^d) / (10^d·2^k)
      const remNum = T * 2n ** B(k) - Ssum * TEN ** B(d);
      rows.push({ k, bit, sum: decStr(Ssum * TEN ** B(d), d, k), rem: decStr(remNum, d, k), remZero: remNum === 0n, sumV: Number(Ssum) / 2 ** k, w: decStr(TEN ** B(d), d, k) });
      if (remNum === 0n && done < 0) { done = k; break; }
    }
    return { rows, d, T, exactAt: done, val: +st.target };
  }
  function drawAxis() {
    let a = `<line x1="${L}" x2="${RX}" y1="70" y2="70" stroke="var(--ink2)" stroke-width="2"/>`;
    [0, .25, .5, .75, 1].forEach(v => a += `<line x1="${X(v)}" x2="${X(v)}" y1="64" y2="76" stroke="var(--ink2)"/><text x="${X(v)}" y="94" font-size="14" text-anchor="middle" fill="var(--ink2)" font-family="var(--mono)">${v}</text>`);
    a += `<line x1="${X(E.val)}" x2="${X(E.val)}" y1="18" y2="70" stroke="var(--ng)" stroke-width="2.5"/><text x="${X(E.val) + 6}" y="26" font-size="16" fill="var(--ng)" font-weight="700">目標 ${st.target}</text>`;
    gAx.innerHTML = a;
  }
  function render() {
    drawAxis();
    const rows = E.rows.slice(0, S.k);
    gT.innerHTML = rows.map(r => r.bit ? `<rect x="${X(r.sumV - 1 / 2 ** r.k)}" y="40" width="${Math.max(.6, (RX - L) / 2 ** r.k)}" height="26" fill="var(--accent)" stroke="var(--surface)" stroke-width="1"/>` : "").join("");
    const last = rows[rows.length - 1];
    stat("目標の小数", st.target); stat("使ったビット", `${S.k}/${st.K} 桁`); stat("2進小数", last ? "0." + rows.map(r => r.bit).join("") + (last.remZero ? "" : "…") : "—");
    stat("残り（誤差）", last ? (last.remZero ? "0（ぴったり）" : last.rem) : "—");
    let t = "";
    if (last) {
      const bits = rows.map(r => r.bit).join("");
      t += `<text x="${L}" y="132" font-size="20" font-family="var(--mono)" fill="var(--ink)">2進数：0.${bits}${last.remZero ? "" : "…"}（2）</text>`;
      t += `<text x="${L}" y="162" font-size="16" fill="var(--ink2)">ここまでの合計 <tspan font-family="var(--mono)" fill="var(--ink)">${last.sum}</tspan></text>`;
      t += `<text x="${L}" y="188" font-size="16" fill="var(--ink2)">目標との差（誤差） <tspan font-family="var(--mono)" fill="${last.remZero ? "var(--ok)" : "var(--ng)"}" font-weight="700">${last.remZero ? "0（ぴったり）" : last.rem}</tspan></text>`;
      if (S.k >= E.rows.length) t += `<text x="${L}" y="222" font-size="16" font-weight="700" fill="${E.exactAt > 0 ? "var(--ok)" : "var(--ng)"}">${E.exactAt > 0 ? `→ ${E.exactAt}ビットで ぴったり表せた（有限の2進小数）` : `→ ${st.K}ビットで打ち切り。残りの差が「丸め誤差」になる`}</text>`;
    } else t += `<text x="${L}" y="150" font-size="17" fill="var(--ink2)">${predicted ? "▶ で 1/2 のタイルから順に入れてみる" : "予測してから観察しよう"}</text>`;
    gTxt.innerHTML = t;
    tblBox.innerHTML = rows.length ? `<table class="nf-tbl"><tr><th>桁</th><th>重み</th><th>入る？</th><th>ここまでの合計</th><th>残り（誤差）</th></tr>${rows.map((r, i) => `<tr class="${i === rows.length - 1 ? "cur" : ""}"><td>2${sup(-r.k)}</td><td>${r.w}</td><td class="${r.bit ? "b1" : ""}">${r.bit ? "1 入る" : "0 入らない"}</td><td>${r.sum}</td><td>${r.remZero ? "0" : r.rem}</td></tr>`).join("")}</table>` : "";
    paintSums();
  }

  const obs = document.createElement("div"); left.insertBefore(obs, tblBox);
  const stage = createStage(obs, { reset() { S = { k: 0, sums: false }; E = expand(); gFly.innerHTML = ""; ag.style.opacity = 0; render(); }, steps: [] });
  function buildSteps() {
    E = expand();
    const steps = E.rows.map((r, i) => ({
      label: `重み 1/${2 ** r.k}（＝${r.w}）は残りに${r.bit ? "入る → 1" : "入らない → 0"}`,
      run: async () => {
        const prevSum = i ? E.rows[i - 1].sumV : 0, w = 1 / 2 ** r.k, wpx = Math.max(.6, (RX - L) * w);
        ag.style.opacity = 1; ag.setAttribute("transform", `translate(${Math.min(RX - 30, X(prevSum) + 20)} 92)`);
        gFly.innerHTML = `<rect y="0" width="${wpx}" height="26" fill="${r.bit ? "var(--accent)" : "var(--warm)"}" opacity=".85"/>`; const g = gFly.firstElementChild;
        if (r.bit) await tween(360, p => g.setAttribute("transform", `translate(${X(prevSum)} ${8 + 32 * p})`), stage);
        else { await tween(260, p => g.setAttribute("transform", `translate(${X(prevSum)} ${8 + 32 * p})`), stage); await tween(260, p => g.setAttribute("transform", `translate(${X(prevSum)} ${40 - 32 * p})`), stage); }
        gFly.innerHTML = ""; S.k = i + 1; render();
      },
      snap: () => { S.k = i + 1; ag.style.opacity = 1; ag.setAttribute("transform", `translate(${Math.min(RX - 30, X(r.sumV) + 20)} 92)`); render(); },
    }));
    steps.push({ label: `コンピュータで ${st.target} を10回足すと？（実際の計算結果）`, run: async () => { ag.style.opacity = 0; S.k = E.rows.length; S.sums = true; st.addV = st.target; st.addN = 10; syncAdd(); render(); sumsBox.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, snap: () => { ag.style.opacity = 0; S.k = E.rows.length; S.sums = true; st.addV = st.target; st.addN = 10; syncAdd(); render(); } });
    return steps;
  }

  const leg = legend(["alu"]); leg.querySelector("span").innerHTML = "<b>ケイサン</b> … 演算装置の役。重み（1/2, 1/4 …）のタイルが「残り」に入るかを比べ、入れば 1、入らなければ 0 にする"; left.appendChild(leg);
  note(left, "実際のコンピュータ（表計算ソフトや Python）は「浮動小数点数」という形式で、小数を決まった桁数（よく使われる倍精度では有効数字が2進数で53桁）の2進数にして記録します。ここでは桁数を 4〜24 ビットに減らして、打ち切りで誤差が生まれる仕組みだけを見せています。下の「足し算の実験」はブラウザの実際の計算（倍精度）です。");

  // ---- 足し算を繰り返す実験（実際の倍精度で計算）----
  const sumsBox = document.createElement("div"); sumsBox.className = "panel"; sumsBox.style.marginTop = "var(--gap)"; left.insertBefore(sumsBox, left.querySelector(".legend"));
  sumsBox.innerHTML = `<h3 style="margin-top:0">足し算をくり返す実験（このブラウザの実際の計算）</h3>
    <div class="row"><label class="field">足す数<select data-k="addV">${TARGETS.concat(["0.5", "0.25"]).map(t => `<option>${t}</option>`).join("")}</select></label>
    <label class="field">回数<select data-k="addN">${[10, 100, 1000, 10000].map(n => `<option>${n}</option>`).join("")}</select></label>
    <label class="field" style="display:flex;gap:6px;align-items:center;margin-top:22px"><input type="checkbox" data-k="prec"> 17桁まで表示</label></div>
    <div data-o="out"></div>`;
  function syncAdd() { sumsBox.querySelector('[data-k="addV"]').value = st.addV; sumsBox.querySelector('[data-k="addN"]').value = st.addN; }
  sumsBox.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; st[k] = k === "prec" ? e.target.checked : k === "addN" ? +e.target.value : e.target.value; sumsShown = true; paintSums(); simEvent(meta.id, "operate", { k, v: st[k] }); if (cycIdx >= 3) setCyc(5); });
  let sumsShown = false;
  const fmt = x => st.prec ? x.toPrecision(17) : String(x);
  function paintSums() {
    const out = sumsBox.querySelector('[data-o="out"]');
    if (!S.sums && !sumsShown) { out.innerHTML = `<p class="muted">観察の最後のステップで結果が出ます。</p>`; return; }
    const v = +st.addV, N = st.addN, { T, d } = parseDec(st.addV);
    let s = 0; const list = [], errs = [];
    for (let i = 1; i <= N; i++) {
      s += v;
      if (i <= 10) list.push(s);
      if (i % Math.max(1, N / 100) === 0 || i === N) errs.push([i, s - Number(B(i) * T) / 10 ** d]);
    }
    const exact = decStr(B(N) * T, d, 0), eq = s === Number(B(N) * T) / 10 ** d;
    stat("くり返し足し算", `${st.addV}×${N}回 → ${fmt(s)}（${eq ? "一致" : "ずれ " + Math.abs(s - Number(B(N) * T) / 10 ** d).toExponential(1)}）`);
    const maxE = Math.max(...errs.map(e => Math.abs(e[1])), 1e-300);
    const pts = errs.map(([i, e]) => `${(20 + (i / N) * 360).toFixed(1)},${(52 - (e / maxE) * 34).toFixed(1)}`).join(" ");
    out.innerHTML = `<div class="nf-sums">${list.map((x, i) => { const ok = x === Number(B(i + 1) * T) / 10 ** d; return `<div>${i + 1}回：<span class="${ok ? "" : "ng"}">${fmt(x)}</span></div>`; }).join("")}</div>
      <div class="callout ${eq ? "ok" : "ng"}">${N}回足した結果：<b class="mono">${fmt(s)}</b><br>本来の答え ${exact} と比べると <b>${eq ? "等しい" : "等しくない"}</b>${eq ? "（足す数が2進数でぴったり表せるので誤差が出ない）" : `（ずれ 約 ${Math.abs(errs[errs.length - 1][1]).toExponential(1)}）`}</div>
      ${eq ? "" : `<svg viewBox="0 0 400 100" style="width:100%;max-width:420px" role="img" aria-label="回数とずれのグラフ"><line x1="20" x2="380" y1="52" y2="52" stroke="var(--line)"/><text x="384" y="56" font-size="11" fill="var(--ink2)">0</text><text x="20" y="28" font-size="10" fill="var(--ink2)">↑本来より大きい</text><text x="20" y="84" font-size="10" fill="var(--ink2)">↓本来より小さい</text><text x="20" y="96" font-size="12" fill="var(--ink2)">0回</text><text x="380" y="96" font-size="12" text-anchor="end" fill="var(--ink2)">${N}回</text><text x="24" y="14" font-size="12" fill="var(--ink2)">ずれ（本来の答えとの差）の変化</text><polyline points="${pts}" fill="none" stroke="var(--ng)" stroke-width="2"/></svg>`}
      <p class="muted" style="font-size:12.5px;margin:0">赤字＝本来の値とずれている。表示は Python などと同じく「元の値を区別できる最短の桁数」。「17桁まで表示」にすると、0.1 自体がもう少しずれた値で記録されているのが見える。</p>`;
  }

  // ---- 誤差の種類（有効数字4桁の10進の箱で見る）----
  const errBox = document.createElement("div"); errBox.className = "panel"; errBox.style.marginTop = "var(--gap)"; left.appendChild(errBox);
  errBox.innerHTML = `<h3 style="margin-top:0">桁数が限られると起こること</h3>
    <div class="seg" role="group" aria-label="誤差の種類"><button data-t="round">丸め誤差</button><button data-t="loss">情報落ち</button><button data-t="over">桁あふれ</button></div>
    <div class="row" style="margin-top:8px" data-o="ins"></div><div data-o="viz"></div><div data-o="real"></div>
    <p class="muted" style="font-size:12.5px;margin:4px 0 0">箱のしくみ（教育用）：10進数で <b>有効数字4桁</b>、大きさは 10⁻⁹〜10⁹ 程度までしか記録できない箱。5桁目を四捨五入して記録する。</p>`;
  const E4 = { round: ["2", "3"], loss: ["2468", "0.13"], over: ["600000000", "30"] };
  const SC = 12; // 内部では「値×10^12」の整数で正確に計算する
  const leadOf = n => n === 0n ? 0 : n.toString().length - 1 - SC; // 先頭桁の位（10^lead）
  const lowNZ = n => { if (n === 0n) return 0; const t = n.toString(); return t.length - 1 - SC - (t.replace(/0+$/, "").length - 1); };
  const digitAt = (n, p) => p === 0 && leadOf(n) < 0 ? "0" : p > leadOf(n) ? "" : String((n / TEN ** B(p + SC)) % 10n);
  const round4 = n => { const cut = n.toString().length - 4; if (cut <= 0) return n; const q = TEN ** B(cut); return (n + q / 2n) / q * q; }; // 5桁目を四捨五入
  const toFix = str => { const { T, d } = parseDec(str.trim() || "0"); return d <= SC ? T * TEN ** B(SC - d) : T / TEN ** B(d - SC); };
  const fixStr = n => decStr(n, SC, 0, 12);
  function paintErr() {
    errBox.querySelectorAll("[data-t]").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === st.errTab));
    const t = st.errTab, [a, b] = E4[t], ins = errBox.querySelector('[data-o="ins"]'), viz = errBox.querySelector('[data-o="viz"]');
    if (ins.dataset.t !== t) {
      ins.dataset.t = t;
      const op = t === "round" ? "÷" : t === "loss" ? "＋" : "×";
      ins.innerHTML = `<input type="text" inputmode="decimal" value="${a}" data-x="a" aria-label="1つ目の数" style="width:9em"> <b>${op}</b> <input type="text" inputmode="decimal" value="${b}" data-x="b" aria-label="2つ目の数" style="width:7em">`;
    }
    const va = ins.querySelector('[data-x="a"]').value, vb = ins.querySelector('[data-x="b"]').value;
    if (!/^\s*\d+(\.\d{0,8})?\s*$/.test(va) || !/^\s*\d+(\.\d{0,8})?\s*$/.test(vb)) { viz.innerHTML = `<p class="callout ng">0以上の数を入力してください（小数は8桁まで。例 2468 や 0.13）。</p>`; return; }
    const A = toFix(va), Bv = toFix(vb);
    let exact, label, inexact = false;
    if (t === "round") { if (Bv === 0n) { viz.innerHTML = `<p class="callout ng">0 では割れません。</p>`; return; } exact = A * TEN ** B(SC) / Bv; inexact = (A * TEN ** B(SC)) % Bv !== 0n; label = "割り算の答え"; }
    else if (t === "loss") { exact = A + Bv; label = "足し算の答え"; }
    else { exact = A * Bv / TEN ** B(SC); label = "かけ算の答え"; }
    const kept = round4(exact), lead = leadOf(exact), over = lead > 9;
    stat("4桁の箱", `${{ round: "丸め誤差", loss: "情報落ち", over: "桁あふれ" }[t]}：${over ? "あふれた" : fixStr(kept)}`); stat("桁あふれ", over ? "あり" : "なし");
    const rowsSrc = t === "loss" ? [["1つ目", A], ["2つ目", Bv], [label, exact]] : [[label, exact]];
    const hi = Math.max(0, ...rowsSrc.map(([, n]) => leadOf(n)));
    const lo = Math.max(-8, Math.min(lead - 3, ...rowsSrc.map(([, n]) => lowNZ(n))));
    let g = `<div class="nf-digits" style="grid-template-columns:auto repeat(${hi - lo + 1},minmax(20px,1fr))"><span class="lb"></span>`;
    for (let p = hi; p >= lo; p--) g += `<span class="hd">${p === 0 ? "一の位" : "10" + sup(p)}</span>`;
    rowsSrc.forEach(([nm, n]) => {
      g += `<span class="lb">${nm}</span>`;
      for (let p = hi; p >= lo; p--) {
        let ch = digitAt(n, p); if (p < 0 && p < lowNZ(n)) ch = "";
        const cls = ch === "" || nm !== label ? "" : (p <= lead && p >= lead - 3 && !over ? "in" : "out");
        g += `<span class="${cls}">${ch}${p === 0 && lo < 0 && ch !== "" ? "." : ""}</span>`;
      }
    });
    g += `</div><p class="muted" style="font-size:12.5px;margin:0">色つき＝有効数字4桁として記録される桁、打ち消し線＝記録されない桁${inexact ? "（割り算の答えは割り切れず、まだ続く）" : ""}</p>`;
    let msg;
    if (over) msg = `<div class="callout ng"><b>桁あふれ（オーバーフロー）</b>：答え ${fixStr(exact)} は 10${sup(lead)} の位まであり、箱が記録できる大きさ（10⁹ の位まで）を超えた。正しい値を記録できない。</div>`;
    else if (t === "loss") {
      const big = A > Bv ? A : Bv;
      msg = kept === exact ? `<div class="callout ok">箱に記録される値：<b class="mono">${fixStr(kept)}</b><br>4桁に収まったので、何も失われていない。2つ目の数をもっと小さくしてみよう。</div>`
        : kept === big ? `<div class="callout ng">箱に記録される値：<b class="mono">${fixStr(kept)}</b><br><b>情報落ち</b>：小さい数を足したのに、その桁が4桁の窓の外に出て、結果にまったく反映されなかった。</div>`
        : `<div class="callout warm">箱に記録される値：<b class="mono">${fixStr(kept)}</b><br>小さい数の一部の桁が窓の外に出て失われた。大きさの差をもっと広げると、小さい数が全部消える（情報落ち）。</div>`;
    } else msg = kept === exact && !inexact ? `<div class="callout ok">箱に記録される値：<b class="mono">${fixStr(kept)}</b><br>4桁に収まったので誤差なし。</div>`
      : `<div class="callout warm">箱に記録される値：<b class="mono">${fixStr(kept)}</b><br><b>丸め誤差</b>：5桁目以降（打ち消し線）を四捨五入して捨てたので、本当の答えとの差（約 ${fixStr(exact > kept ? exact - kept : kept - exact)}${inexact ? "…" : ""}）が生まれた。</div>`;
    viz.innerHTML = g + msg;
    if (t === "loss" && !over && !msHost.hidden) lossCheck(A, Bv, kept);
    const real = { round: `実際のコンピュータでも：<span class="mono">0.1 ＋ 0.2</span> → <b class="mono">${0.1 + 0.2}</b>（0.1 も 0.2 も2進数で打ち切られている）`, loss: `実際のコンピュータでも：<span class="mono">10000000000000000 ＋ 1</span> → <b class="mono">${1e16 + 1}</b>（1 が反映されない）`, over: `実際のコンピュータでも：<span class="mono">1e308 × 10</span> → <b class="mono">${1e308 * 10}</b>（表せる最大を超え「無限大」扱いになる）` }[t];
    errBox.querySelector('[data-o="real"]').innerHTML = `<p style="font-size:14px;margin:.4em 0 0">${real}</p>`;
  }
  let lossKey = "";
  function lossCheck(A, Bv, kept) {
    const key = A + "|" + Bv; if (key === lossKey) return; lossKey = key;
    if (A === 0n || Bv === 0n || Bv > A) return;
    if (round4(A) !== A) return errBox.querySelector('[data-o="viz"]').insertAdjacentHTML("beforeend", `<p class="muted" style="font-size:12.5px">ミッション：1つ目の数が4桁の箱に収まっていない（有効数字4桁までにしよう）。</p>`);
    if (kept !== A) return;
    const ratio = Number(Bv) / Number(A), sc = Math.min(100, Math.round(ratio / 5e-4 * 100));
    MS.report("loss", sc, `${fixStr(A)} ＋ ${fixStr(Bv)}（比 ${ratio.toExponential(2)}）`);
  }
  errBox.addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (!b) return; st.errTab = b.dataset.t; paintErr(); simEvent(meta.id, "operate", { k: "errTab", v: st.errTab }); });
  errBox.addEventListener("input", e => { if (e.target.dataset.x) { paintErr(); simEvent(meta.id, "operate", { k: "err-" + st.errTab }); } });
  paintErr();

  // ---- 学習サイクル ----
  const flow = document.createElement("div"); right.appendChild(flow);
  let predicted = false;
  (async () => {
    guide(flow, "表計算ソフトやプログラムで、小数の足し算をくり返すと…？ まず予測しよう。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "コンピュータで 0.1 を10回足した結果を、1 と比べると？",
      choices: ["ちょうど 1 になり「等しい」", "ごくわずかに 1 とずれていて「等しくない」", "0.1 の10倍なので必ず 1 より大きくなる", "計算できずエラーになる"], answer: 1, k: ["k-num-rounding-error"] };
    await ask(flow, P1);
    predicted = true; setCyc(1);
    guide(flow, "操作と観察：「作りたい小数」が 0.1 になっている。▶ またはコマ送り ▶| で、1/2, 1/4, 1/8 … のタイルが入るかどうかを順に確かめ、最後のステップ（10回足す）まで進めよう。");
    stage.setSteps(buildSteps());
    await waitPlay(stage, () => setCyc(2)); setCyc(3);
    revealPredict(flow, P1, `0.1 は2進数で 0.000110011001100…と無限に続くので、決まった桁数で打ち切った<b>近い値</b>として記録される。10回足すとずれがたまり、結果は 0.9999999999999999 になる（1 と等しくない）。`);
    await ask(flow, { simId: meta.id, type: "reason", q: "0.1 が2進数でぴったり表せないのはなぜ？",
      choices: ["1/2, 1/4, 1/8 … の重みを有限個足しても 0.1 ちょうどにはならず、2進数では無限に続く小数になるから", "0.1 は小さすぎて2進数で表せないから", "2進数には小数点以下の桁がないから", "コンピュータの部品が古いから"], answer: 0,
      why: "観察の表のとおり、何ビット使っても「残り」が 0 にならない。2進数の小数点以下の重みは 1/2, 1/4, 1/8 … なので、表せるのは「整数 ÷ 2のべき乗」の形の数だけ。0.1＝1/10 はこの形にできない。有限のビットで打ち切った差が丸め誤差。", k: ["k-num-bin-fraction", "k-num-rounding-error"] });
    setCyc(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "0.5 を10回足すと、ちょうど 5 になり誤差が出ない。その根拠として正しいものは？（「足す数」を 0.5 にして確かめてよい）",
      choices: ["0.5 は 0.1 より大きいから", "0.5＝1/2 は2進数で 0.1（2）とぴったり表せ、足し算の結果もぴったり表せるから", "足す回数が少ないから", "0.5 を足すときだけ10進数で計算するから"], answer: 1,
      why: "0.5＝1/2、0.25＝1/4、0.625＝1/2＋1/8 のように「1/2のべき乗の和」で書ける数は2進数で有限の桁で表せ、誤差が生まれない。誤差の原因は「計算ミス」ではなく、2進数で表せない数を打ち切ること。", k: ["k-num-bin-fraction", "k-num-error-accumulate"] });
    setCyc(5); msHost.hidden = false;
    guide(flow, "条件を変えて再実験：作りたい小数を 0.625・0.375・0.4 などに変えたり、足す数を 0.25 や 0.3、回数を 1000 回にしたりして、誤差が出る数・出ない数、誤差のたまり方を確かめよう。「桁数が限られると起こること」で情報落ち・桁あふれも試そう。");
    await ask(flow, { simId: meta.id, type: "apply", q: "次のうち、2進数の有限小数でぴったり表せる数は？",
      choices: ["0.3", "0.6", "0.375", "0.7"], answer: 2,
      why: "0.375＝1/4＋1/8＝0.011（2）。0.3・0.6・0.7 は分母に 5 が残り（3/10, 3/5, 7/10）、1/2のべき乗の和で有限に表せない。", k: ["k-num-bin-fraction"] });
    setCyc(6);
    await ask(flow, { simId: meta.id, type: "apply", q: "とても大きな数にとても小さな数を足したとき、記録できる有効桁数が足りず、小さな数が結果に反映されない現象は？",
      choices: ["オーバーフロー（桁あふれ）", "情報落ち", "丸め誤差", "標本化"], answer: 1,
      why: "大きい数に合わせて有効桁の窓が決まるため、小さい数の桁が窓の外に出て消える＝情報落ち。オーバーフローは結果が記録できる大きさの上限を超えること、丸め誤差は桁を打ち切る（丸める）ことで生じる差。", k: ["k-num-info-loss"] });
    await ask(flow, { simId: meta.id, type: "apply", q: "表計算ソフトで「0.1＋0.2 が 0.3 と等しいか」を調べたら「等しくない」と出た。意図どおり比べるための工夫として適切なものは？",
      choices: ["もう一度計算し直す", "両方を必要な桁数で丸めてから比べる、または差がごく小さければ等しいとみなす", "0.1 と 0.2 を入れる順番を逆にする", "表示する桁数を減らすだけで、比べ方は変えない"], answer: 1,
      why: "誤差は2進数で記録するしくみから必ず生まれるので、計算し直しても同じ。丸めてから比べる・差の絶対値がごく小さいかで判定する、などで対処する。表示桁数を減らしても内部の値は変わらないので比較結果は同じ。", k: ["k-num-rounding-error"] });
    setCyc(7);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-num-rounding-error">誤差の問題</a><a class="btn sm ghost" href="#/practice/k/k-num-bin-fraction">2進数の小数の問題</a><a class="btn sm ghost" href="#/practice/k/k-num-info-loss">情報落ち・オーバーフローの問題</a></div>`;
    flow.appendChild(rel); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  E = expand(); render();
  return { destroy() { stage.destroy(); } };
}
function sup(n) { return String(n).split("").map(c => c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join(""); }
function waitPlay(stage, onStart) {
  return new Promise(res => { const t = setInterval(() => { if (!stage.el.isConnected) return clearInterval(t); if (stage.i > 0 && onStart) onStart(); if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 250); });
}

/* knowledge ids（知識DB統合用）
 k-num-bin-fraction      : 2進数の小数（重み 1/2,1/4,…）。「整数÷2のべき乗」で書ける数だけ有限で表せる〔textbook: k-binary-fraction〕
 k-num-rounding-error    : 丸め誤差（2進数で無限に続く小数を有限の桁で打ち切る差）。比較の工夫〔k-rounding-error〕
 k-num-error-accumulate  : 誤差の蓄積（0.1 をくり返し足すとずれがたまる）〔k-rounding-error〕
 k-num-info-loss         : 情報落ち（大きい数＋小さい数で、小さい数が有効桁の外に出て反映されない）〔テキストに定義なし・選択肢に登場〕
 k-num-overflow          : オーバーフロー（桁あふれ。記録できる大きさの上限を超える）〔k-overflow〕
*/
