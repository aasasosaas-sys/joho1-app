// 画像のデジタル化：画素・解像度（画素数）・階調・RGB。画素数×1画素のビット数＝データ量。光の三原色（加法混色）と色の三原色（減法混色）。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent, get, save } from "../core/store.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";

export const meta = {
  id: "media-pixel", title: "画像のデジタル化：画素・階調・RGB", unit: { major: "デジタル化・メディア", middle: "画像のデジタル化" },
  knowledge: ["k-pixel", "k-pixel-count", "k-gradation", "k-full-color", "k-image-data-size", "k-image-quality", "k-resolution-dpi", "k-rgb-additive", "k-cmy-subtractive", "k-additive-subtractive"],
  level: 1, threeD: false,
  summary: "風景をマス目（画素）に区切って色を読み取り（標本化）、決まった段階に丸め（量子化）、0と1にする（符号化）。画素数と1色あたりのビット数を変えて、見た目とデータ量の関係を確かめる。",
};

const RES = [[8, 6], [16, 12], [32, 24], [64, 48], [128, 96], [256, 192]];
const SW = 256, SH = 192;          // 元の風景（アナログの代わり）の細かさ
const DW = 512, DH = 384;          // 表示サイズ
const clamp = x => Math.max(0, Math.min(1, x));
const mix = (a, b, t) => a + (b - a) * t;

// オリジナルの風景（数式で生成）。u,v は 0..1、戻り値は [r,g,b]（0..1 の連続値）
function scene(u, v) {
  let r = mix(0.36, 0.86, v / 0.6), g = mix(0.58, 0.9, v / 0.6), b = mix(0.92, 0.96, v / 0.6);
  const dx = u - 0.76, dy = (v - 0.22) * 0.75, d = Math.hypot(dx, dy);
  if (d < 0.07) { r = 1; g = 0.84; b = 0.2; }
  else if (d < 0.17) { const t = (d - 0.07) / 0.1; r = mix(1, r, t); g = mix(0.9, g, t); b = mix(0.55, b, t); }
  const m1 = 0.5 - 0.1 * Math.sin(u * 7 + 1) - 0.04 * Math.sin(u * 19);
  if (v > m1) { const t = clamp((v - m1) / 0.25); r = mix(0.42, 0.3, t); g = mix(0.52, 0.42, t); b = mix(0.74, 0.6, t); if (v < m1 + 0.035 && u > 0.05 && u < 0.55) { r = g = b = 0.97; } }
  const m2 = 0.68 - 0.06 * Math.sin(u * 5 + 2.5);
  if (v > m2) { const t = clamp((v - m2) / 0.3); r = mix(0.36, 0.16, t); g = mix(0.7, 0.45, t); b = mix(0.26, 0.15, t); }
  // 家
  if (u > 0.17 && u < 0.39 && v > 0.6 && v < 0.84) { r = 0.93; g = 0.88; b = 0.76; if (u > 0.25 && u < 0.31 && v > 0.7) { r = 0.45; g = 0.28; b = 0.15; } if (u > 0.33 && u < 0.37 && v > 0.65 && v < 0.71) { r = 0.55; g = 0.8; b = 0.95; } }
  if (v > 0.47 && v <= 0.6 && Math.abs(u - 0.28) < (v - 0.47) * 1.0 + 0.005) { r = 0.78; g = 0.16; b = 0.14; }
  // 木
  const tx = u - 0.58, ty = v - 0.66;
  if (Math.hypot(tx * 1.3, ty) < 0.09) { r = 0.12; g = 0.5 + 0.1 * Math.sin(u * 60) * Math.sin(v * 60); b = 0.2; }
  if (Math.abs(tx) < 0.012 && v > 0.72 && v < 0.82) { r = 0.4; g = 0.27; b = 0.15; }
  return [r, g, b];
}
const gray = c => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];

export function mount(el, ctx = {}) {
  const st = { ri: 2, bits: 2, mode: "rgb", dpi: 300, hi: null };
  el.innerHTML = `
    <style>
      .mp-view{position:relative}
      .mp-view canvas{display:block;width:100%;height:auto;image-rendering:pixelated}
      .mp-view svg.ov{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
      .mp-code{font-family:var(--mono);font-size:14px;line-height:1.7}
      .mp-code b.r{color:#e5484d}.mp-code b.g{color:#30a46c}.mp-code b.b{color:#3e63dd}
      .mp-sw{display:inline-block;width:1.2em;height:1.2em;border:1px solid var(--line);vertical-align:-3px;border-radius:3px}
      .mp-mix canvas{display:block;width:100%;max-width:360px;height:auto;margin:auto;border-radius:8px}
      .mp-lights{display:flex;gap:8px;flex-wrap:wrap}
      .mp-lights label{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;border:1px solid var(--line);border-radius:10px;cursor:pointer}
      .mp-flash{animation:mpf 1.2s ease 1}
      @keyframes mpf{0%{box-shadow:0 0 0 0 var(--hl)}30%{box-shadow:0 0 0 6px var(--hl)}100%{box-shadow:0 0 0 0 transparent}}
      .mp-seg button{min-height:44px}
    </style>
    <div class="eyebrow">体験 · 画像のデジタル化</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- 画像表示 ----
  const cvWrap = document.createElement("div"); cvWrap.className = "canvas mp-view"; left.appendChild(cvWrap);
  cvWrap.innerHTML = `<canvas width="${DW}" height="${DH}" aria-label="デジタル化した風景の画像（クリックで画素を調べる）" style="cursor:crosshair"></canvas><svg class="ov" viewBox="0 0 ${DW} ${DH}"><g class="act"></g></svg>`;
  const cv = cvWrap.querySelector("canvas"), g2 = cv.getContext("2d"), gAct = cvWrap.querySelector(".act");
  const src = document.createElement("canvas"); src.width = SW; src.height = SH;
  { const sg = src.getContext("2d"), im = sg.createImageData(SW, SH); for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) { const c = scene((x + .5) / SW, (y + .5) / SH), o = (y * SW + x) * 4; im.data[o] = c[0] * 255; im.data[o + 1] = c[1] * 255; im.data[o + 2] = c[2] * 255; im.data[o + 3] = 255; } sg.putImageData(im, 0, 0); }
  const off = document.createElement("canvas"), offQ = document.createElement("canvas");

  const scanner = char("runner", { size: 40, title: "標本化係" }); const sgp = document.createElementNS("http://www.w3.org/2000/svg", "g"); sgp.appendChild(scanner); gAct.appendChild(sgp);
  scanner.setAttribute("x", -40); scanner.setAttribute("y", -20); sgp.style.opacity = 0;

  const dims = () => RES[st.ri];
  const L = () => 2 ** st.bits;
  const bpp = () => st.mode === "rgb" ? 3 * st.bits : st.bits;
  const qk = x => Math.round(clamp(x) * (L() - 1));        // 量子化：段階の番号
  const qv = k => k / (L() - 1);                             // 段階の番号 → 明るさ
  const sample = (i, j) => { const [W, H] = dims(); return scene((i + .5) / W, (j + .5) / H); };  // 標本化：マスの中心の色を代表値とする
  function buildImages() {
    const [W, H] = dims(); off.width = offQ.width = W; off.height = offQ.height = H;
    const a = off.getContext("2d").createImageData(W, H), b = offQ.getContext("2d").createImageData(W, H);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const c = sample(i, j), o = (j * W + i) * 4;
      if (st.mode === "rgb") { for (let k = 0; k < 3; k++) { a.data[o + k] = c[k] * 255; b.data[o + k] = qv(qk(c[k])) * 255; } }
      else { const y = gray(c); a.data[o] = a.data[o + 1] = a.data[o + 2] = y * 255; b.data[o] = b.data[o + 1] = b.data[o + 2] = qv(qk(y)) * 255; }
      a.data[o + 3] = b.data[o + 3] = 255;
    }
    off.getContext("2d").putImageData(a, 0, 0); offQ.getContext("2d").putImageData(b, 0, 0);
  }
  // view: {phase:0 元, 1 マス目, 2 読み取り中(rows), 3 量子化(q 0..1)}
  let view = { phase: 3, rows: 999, q: 1, grid: false };
  function paint() {
    const [W, H] = dims(); g2.imageSmoothingEnabled = false;
    g2.drawImage(src, 0, 0, DW, DH);
    if (view.phase >= 2) {
      const rows = Math.min(H, view.rows), sh = rows / H;
      if (rows > 0) {
        g2.drawImage(off, 0, 0, W, rows, 0, 0, DW, DH * sh);
        if (view.phase >= 3 && view.q > 0) { g2.globalAlpha = view.q; g2.drawImage(offQ, 0, 0, W, rows, 0, 0, DW, DH * sh); g2.globalAlpha = 1; }
      }
    }
    if (view.grid || (view.phase >= 1 && W <= 64)) {
      g2.strokeStyle = "rgba(0,0,0,.35)"; g2.lineWidth = W <= 16 ? 2 : 1; g2.beginPath();
      for (let i = 0; i <= W; i++) { const x = Math.round(i * DW / W) + .5; g2.moveTo(x, 0); g2.lineTo(x, DH); }
      for (let j = 0; j <= H; j++) { const y = Math.round(j * DH / H) + .5; g2.moveTo(0, y); g2.lineTo(DW, y); }
      g2.stroke();
    }
    if (st.hi && view.phase >= 3) {
      const [i, j] = st.hi; g2.lineWidth = 4; g2.strokeStyle = "#ffe58a"; g2.strokeRect(i * DW / W + 2, j * DH / H + 2, DW / W - 4, DH / H - 4);
      g2.lineWidth = 1.5; g2.strokeStyle = "#000"; g2.strokeRect(i * DW / W + 4, j * DH / H + 4, DW / W - 8, DH / H - 8);
    }
  }
  const showFinal = () => { view = { phase: 3, rows: 999, q: 1, grid: false }; sgp.style.opacity = 0; paint(); };

  // 画素を調べる
  const insp = document.createElement("div"); insp.className = "panel mp-code"; left.appendChild(insp);
  function inspect() {
    if (!st.hi) { insp.innerHTML = `<span class="muted">画像をタップ（クリック）すると、その画素に記録されている数値と0・1の並びが見られます。</span>`; return; }
    const [i, j] = st.hi, c = sample(i, j), b = st.bits;
    const bin = k => k.toString(2).padStart(b, "0");
    if (st.mode === "rgb") {
      const ks = c.map(qk), rgb = ks.map(k => Math.round(qv(k) * 255));
      insp.innerHTML = `画素（横${i + 1}, 縦${j + 1}）<span class="mp-sw" style="background:rgb(${rgb})"></span><br>
        段階の番号（0〜${L() - 1}）：<b class="r">R ${ks[0]}</b>　<b class="g">G ${ks[1]}</b>　<b class="b">B ${ks[2]}</b><br>
        符号（0と1）：<b class="r">${bin(ks[0])}</b> <b class="g">${bin(ks[1])}</b> <b class="b">${bin(ks[2])}</b> ＝ ${b}ビット×3色 ＝ <b>${3 * b}ビット</b>`;
    } else {
      const k = qk(gray(c)), y = Math.round(qv(k) * 255);
      insp.innerHTML = `画素（横${i + 1}, 縦${j + 1}）<span class="mp-sw" style="background:rgb(${y},${y},${y})"></span><br>
        明るさの段階の番号（0〜${L() - 1}、0が黒）：<b>${k}</b><br>符号（0と1）：<b>${bin(k)}</b> ＝ <b>${b}ビット</b>`;
    }
  }
  cv.addEventListener("click", e => {
    const r = cv.getBoundingClientRect(), [W, H] = dims();
    st.hi = [Math.min(W - 1, Math.floor((e.clientX - r.left) / r.width * W)), Math.min(H - 1, Math.floor((e.clientY - r.top) / r.height * H))];
    inspect(); paint(); simEvent(meta.id, "operate", { k: "inspect" });
  });

  // ---- 操作パネル ----
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `
    <h3 style="margin-top:0">条件を変える</h3>
    <label class="field">画素数（解像度）：<b data-o="res"></b>
      <input type="range" min="0" max="${RES.length - 1}" value="${st.ri}" data-k="ri" aria-label="画素数"></label>
    <label class="field">1色あたりのビット数：<b data-o="bits"></b>（<b data-o="levels"></b>階調）
      <input type="range" min="1" max="8" value="${st.bits}" data-k="bits" aria-label="1色あたりのビット数"></label>
    <div class="seg mp-seg" role="group" aria-label="色の表し方"><button data-mode="rgb" aria-pressed="true">カラー（RGB）</button><button data-mode="gray" aria-pressed="false">グレースケール</button></div>
    <hr>
    <h3>データ量の計算（無圧縮）</h3>
    <div class="callout" data-o="calc"></div>
    <label class="field">印刷するときの解像度 dpi <select data-k="dpi">${[72, 150, 300, 600].map(v => `<option ${v == st.dpi ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    <p class="muted" data-o="print" style="font-size:13.5px"></p>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  function updateNums() {
    const [W, H] = dims(), n = W * H, bp = bpp(), bits = n * bp, bytes = bits / 8;
    out("res").textContent = `横${W}×縦${H}＝${n.toLocaleString()}画素`;
    out("bits").textContent = st.bits + "ビット"; out("levels").textContent = L();
    const colors = st.mode === "rgb" ? `${L()}×${L()}×${L()}＝${(L() ** 3).toLocaleString()}色` : `${L()}段階の明るさ`;
    out("calc").innerHTML = `1画素のビット数 ＝ ${st.mode === "rgb" ? `${st.bits}ビット × 3色（R・G・B）＝ <b>${bp}ビット</b>` : `<b>${bp}ビット</b>（明るさ1つ分）`}　<span class="muted">表せる色：${colors}</span><br>
      データ量 ＝ 画素数 × 1画素のビット数<br>
      <span class="mono">${n.toLocaleString()} × ${bp} ＝ <b>${bits.toLocaleString()} ビット</b> ＝ ${bytes.toLocaleString()} バイト（÷8）<br>
      ＝ ${(bytes / 1000).toLocaleString(undefined, { maximumFractionDigits: 3 })} KB（1KB＝1000バイトとして）</span><br>
      <span class="muted" style="font-size:13px">1KB＝1024バイトとすると ${(bytes / 1024).toLocaleString(undefined, { maximumFractionDigits: 3 })} KB。どちらを使うかは問題文の指定に従う。</span>`;
    const cm = W / st.dpi * 2.54;
    stat("画素数", `${W}×${H}＝${n.toLocaleString()} 画素`); stat("1画素のビット数", bp + " bit");
    stat("表せる色", (st.mode === "rgb" ? L() ** 3 : L()).toLocaleString() + (st.mode === "rgb" ? " 色" : " 段階"));
    stat("データ量", bytes >= 1000 ? (bytes / 1000).toFixed(2) + " KB" : bytes + " B"); stat("元の風景とのずれ", errOf(st.ri, st.bits, st.mode).toFixed(1) + " /255");
    out("print").textContent = `横${W}画素を ${st.dpi}dpi（1インチ＝2.54cmに${st.dpi}個の点）で印刷すると、横幅は ${W}÷${st.dpi}×2.54 ≒ ${cm.toFixed(2)} cm。dpi が大きいほど同じ画素数でも小さく・きめ細かく印刷される。`;
  }
  function refresh() { buildImages(); updateNums(); inspect(); stage.setSteps(buildSteps()); showFinal(); }
  ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    st[k] = +e.target.value; if (k === "ri") st.hi = null;
    refresh(); msLive(); if (k !== "dpi" && cycIdx === 1) { cyc.set(2); cycIdx = 2; }
    simEvent(meta.id, "operate", { k, v: st[k] });
  });
  ctl.querySelector(".seg").addEventListener("click", e => {
    const m = e.target.closest("[data-mode]")?.dataset.mode; if (!m) return;
    st.mode = m; ctl.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === m));
    refresh(); msLive(); simEvent(meta.id, "operate", { k: "mode", v: m });
  });

  // ---- 観察（stage）----
  const obs = document.createElement("div"); left.insertBefore(obs, insp);
  const stage = createStage(obs, { reset() { view = { phase: 0, rows: 0, q: 0, grid: false }; sgp.style.opacity = 0; paint(); }, steps: [] });
  function buildSteps() {
    const [W, H] = dims();
    const pickHi = () => { if (!st.hi) st.hi = [Math.floor(W * 0.76), Math.floor(H * 0.22)]; };  // 太陽の画素
    return [
      { label: "元の風景（なめらかに色が変わるアナログの像の代わり）", run: async () => { view = { phase: 0, rows: 0, q: 0 }; paint(); }, snap: () => { view = { phase: 0, rows: 0, q: 0 }; paint(); } },
      { label: `標本化①：横${W}×縦${H}のマス目（画素）に区切る`, run: async () => { view = { phase: 1, rows: 0, q: 0, grid: true }; paint(); }, snap: () => { view = { phase: 1, rows: 0, q: 0, grid: true }; paint(); } },
      { label: "標本化②：各マスの中心の色を、そのマスの代表の色として読み取る",
        run: async () => { sgp.style.opacity = 1; await tween(1600, p => { view = { phase: 2, rows: Math.ceil(p * H), q: 0, grid: W <= 64 }; sgp.setAttribute("transform", `translate(${DW - 8} ${p * DH})`); paint(); }, stage); sgp.style.opacity = 0; },
        snap: () => { sgp.style.opacity = 0; view = { phase: 2, rows: H, q: 0, grid: W <= 64 }; paint(); } },
      { label: `量子化：明るさを${L()}段階（${st.bits}ビット）のどれかに丸める`, run: async () => { await tween(1200, p => { view = { phase: 3, rows: H, q: p, grid: W <= 64 }; paint(); }, stage); }, snap: () => { view = { phase: 3, rows: H, q: 1, grid: W <= 64 }; paint(); } },
      { label: `符号化：段階の番号を0と1にする（1画素＝${bpp()}ビット）`, run: async () => { pickHi(); inspect(); paint(); insp.classList.remove("mp-flash"); void insp.offsetWidth; insp.classList.add("mp-flash"); }, snap: () => { pickHi(); inspect(); paint(); } },
      { label: "データ量 ＝ 画素数 × 1画素のビット数", run: async () => { const c = out("calc"); c.classList.remove("mp-flash"); void c.offsetWidth; c.classList.add("mp-flash"); }, snap: () => {} },
    ];
  }

  const leg = legend(["runner"]); leg.querySelector("span").innerHTML = "<b>標本化係</b> … 上から順に、各マスの代表の色を読み取る役（標本化そのものを表す）"; left.appendChild(leg);
  note(left, "この風景は数式で作ったオリジナルの画像で、「なめらかに色が変わる実物の景色」の代わりです（実際は 256×192 の細かい画素で表示しています）。マスの中心の色を代表値にしていますが、実際のカメラは各画素に入った光の平均に近い値を記録します。「解像度」は、画面では画素数（例 3840×2160）、印刷やスキャナでは 1インチあたりの点の数（dpi）の意味で使われます。");

  // ---- 光の三原色・色の三原色 ----
  const mixP = document.createElement("div"); mixP.className = "panel mp-mix"; mixP.style.display = "none"; right.appendChild(mixP);
  mixP.innerHTML = `<div class="eyebrow">条件変更：色の混ぜ方</div>
    <div class="seg mp-seg" role="group" aria-label="混色の種類"><button data-mx="add" aria-pressed="true">光（RGB・加法混色）</button><button data-mx="sub" aria-pressed="false">インク（CMY・減法混色）</button></div>
    <canvas width="360" height="300" style="margin-top:10px" aria-label="三つの色の重なり"></canvas>
    <div class="mp-lights" data-o="lights"></div>
    <label class="field"><span data-o="l0"></span>：<b data-v="0"></b><input type="range" min="0" max="255" value="255" data-c="0"></label>
    <label class="field"><span data-o="l1"></span>：<b data-v="1"></b><input type="range" min="0" max="255" value="255" data-c="1"></label>
    <label class="field"><span data-o="l2"></span>：<b data-v="2"></b><input type="range" min="0" max="255" value="255" data-c="2"></label>
    <div class="callout mp-code" data-o="mixout"></div>`;
  const mx = { kind: "add", v: [255, 255, 255], on: [true, true, true] };
  const mcv = mixP.querySelector("canvas"), mg = mcv.getContext("2d");
  function drawMix() {
    const add = mx.kind === "add", names = add ? ["R（赤の光）", "G（緑の光）", "B（青の光）"] : ["C（シアンのインク）", "M（マゼンタのインク）", "Y（イエローのインク）"];
    mixP.querySelector('[data-o="lights"]').innerHTML = names.map((n, i) => `<label><input type="checkbox" data-on="${i}" ${mx.on[i] ? "checked" : ""}> ${n.split("（")[0]} を${add ? "点ける" : "塗る"}</label>`).join("");
    names.forEach((n, i) => { mixP.querySelector(`[data-o="l${i}"]`).textContent = (add ? "明るさ " : "インクの量 ") + n; mixP.querySelector(`[data-v="${i}"]`).textContent = mx.v[i]; });
    mg.globalCompositeOperation = "source-over"; mg.fillStyle = add ? "#000" : "#fff"; mg.fillRect(0, 0, 360, 300);
    mg.globalCompositeOperation = add ? "lighter" : "multiply";
    const P = [[180, 112], [128, 196], [232, 196]];
    const col = i => { const v = mx.on[i] ? mx.v[i] : 0; if (add) { const c = [0, 0, 0]; c[i] = v; return c; } const c = [255, 255, 255]; c[i] = 255 - v; return c; };
    P.forEach((p, i) => { mg.fillStyle = `rgb(${col(i)})`; mg.beginPath(); mg.arc(p[0], p[1], 84, 0, Math.PI * 2); mg.fill(); });
    mg.globalCompositeOperation = "source-over";
    // 3つが重なった部分の色
    const all = add ? [0, 1, 2].map(i => col(i)[i]) : [0, 1, 2].map(i => col(i)[i]);
    const hex = "#" + all.map(x => x.toString(16).padStart(2, "0").toUpperCase()).join("");
    mixP.querySelector('[data-o="mixout"]').innerHTML = add
      ? `中央（3つの光が重なる所）＝ R${all[0]}, G${all[1]}, B${all[2]}　<span class="mp-sw" style="background:${hex}"></span> ${hex}<br>光は<b>重ねるほど明るく</b>なる（加法混色）。3色すべて最大で白、すべて消すと黒。ディスプレイはこの方式。`
      : `中央（3つのインクが重なる所）≒ R${all[0]}, G${all[1]}, B${all[2]}　<span class="mp-sw" style="background:${hex}"></span><br>インクは光を吸収するので<b>重ねるほど暗く</b>なる（減法混色）。印刷物はこの方式。実際のインクでは C・M・Y だけで純粋な黒を作るのは難しく、黒（K）を加えて CMYK で印刷することが多い。`;
  }
  mixP.addEventListener("input", e => { const c = e.target.dataset.c, o = e.target.dataset.on; if (c != null) mx.v[c] = +e.target.value; if (o != null) mx.on[o] = e.target.checked; drawMix(); simEvent(meta.id, "operate", { k: "mix" }); });
  mixP.querySelector(".seg").addEventListener("click", e => { const k = e.target.closest("[data-mx]")?.dataset.mx; if (!k) return; mx.kind = k; mixP.querySelectorAll("[data-mx]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mx === k)); drawMix(); });

  // ---- ミッション（条件変更の段階で出す）----
  const msHost = document.createElement("div"); msHost.hidden = true; right.insertBefore(msHost, mixP);
  const BUDGET = 4000; // バイト
  const TARGETS = [[0, 160, 230, "空色"], [255, 128, 0, "オレンジ"], [128, 0, 128, "紫"], [40, 120, 40, "深緑"], [200, 40, 80, "えんじ"]];
  const MS = missionPanel(msHost, meta.id, [
    { id: "budget", title: "4KBの中で一番きれいに", goal: `無圧縮で<b>${BUDGET.toLocaleString()}バイト以内</b>に収めて、元の風景との色のずれをできるだけ小さく。画素数・ビット数・カラー/グレーの組み合わせを考えて提出（容量オーバーは0点、2回目から1回ごとに−10点）。`, stars: [60, 85, 98] },
    { id: "ink", title: "インクで色を作れ", goal: "下の「色の混ぜ方」を<b>インク（CMY）</b>にして、3つのインクが重なる中央を、お題の色にする。光（RGB）の数値から逆算しよう（2回目から1回ごとに−10点、お題は毎回変わる）。", stars: [60, 85, 97] },
  ]);
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  mc.innerHTML = `<div class="callout" data-m="live" style="font-size:13.5px"></div>
    <div class="row"><button class="btn sm" data-m="budget" style="min-height:44px">「4KB」に提出</button></div><hr>
    <div data-m="tgt" style="font-size:14px"></div>
    <div class="row"><button class="btn sm ghost" data-m="ink" style="min-height:44px">「インク」に提出</button></div>`;
  const tries = mid => { const g = get().game; g.tries = g.tries || {}; return g.tries[meta.id + "|" + mid] || 0; };
  const tryN = mid => { const g = get().game; g.tries = g.tries || {}; const k = meta.id + "|" + mid; g.tries[k] = (g.tries[k] || 0) + 1; save(); return g.tries[k]; };
  // 元の風景（128×96 の点で代用）と、いまの条件で表示される色との平均のずれ（0〜255 の目盛り）
  const REF = []; for (let y = 0; y < 96; y++) for (let x = 0; x < 128; x++) REF.push([(x + .5) / 128, (y + .5) / 96, scene((x + .5) / 128, (y + .5) / 96)]);
  const SAMP = [];
  function errOf(ri, bits, mode) {
    const [W, H] = RES[ri], Lv = 2 ** bits, qq = x => Math.round(clamp(x) * (Lv - 1)) / (Lv - 1); let s = 0;
    const SM = SAMP[ri] || (SAMP[ri] = REF.map(([u, v]) => scene((Math.floor(u * W) + .5) / W, (Math.floor(v * H) + .5) / H)));
    for (let k = 0; k < REF.length; k++) {
      const c = REF[k][2], d = SM[k];
      const shown = mode === "rgb" ? d.map(qq) : Array(3).fill(qq(gray(d)));
      s += (Math.abs(shown[0] - c[0]) + Math.abs(shown[1] - c[1]) + Math.abs(shown[2] - c[2])) / 3;
    }
    return s / REF.length * 255;
  }
  const bytesOf = (ri, bits, mode) => RES[ri][0] * RES[ri][1] * (mode === "rgb" ? 3 : 1) * bits / 8;
  let OPT = null;
  function opt() { if (OPT) return OPT; let b = Infinity; for (let ri = 0; ri < RES.length; ri++) for (let bt = 1; bt <= 8; bt++) for (const m of ["rgb", "gray"]) if (bytesOf(ri, bt, m) <= BUDGET) b = Math.min(b, errOf(ri, bt, m)); return OPT = b; }
  const tgt = () => TARGETS[tries("ink") % TARGETS.length];
  function msLive() {
    if (msHost.hidden) return;
    const by = bytesOf(st.ri, st.bits, st.mode);
    mc.querySelector('[data-m="live"]').innerHTML = `いまの条件：<b class="mono">${by.toLocaleString()}バイト</b>（${by <= BUDGET ? "容量内" : "容量オーバー"}）<br><span class="muted">色のずれは提出すると測定します。</span>`;
    const t = tgt();
    mc.querySelector('[data-m="tgt"]').innerHTML = `お題：<span class="mp-sw" style="background:rgb(${t.slice(0, 3)})"></span> <b>${t[3]}</b>（R${t[0]}, G${t[1]}, B${t[2]}）`;
  }
  mc.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (m !== "budget" && m !== "ink") return;
    if (m === "budget") {
      const n = tryN(m), by = bytesOf(st.ri, st.bits, st.mode), er = errOf(st.ri, st.bits, st.mode), [W, H] = dims();
      const sc = by <= BUDGET ? Math.round(100 * opt() / er) - 10 * (n - 1) : 0;
      MS.report("budget", sc, by <= BUDGET ? `${W}×${H}・${st.bits}ビット・${st.mode === "rgb" ? "カラー" : "グレー"}：${by.toLocaleString()}バイト、ずれ${er.toFixed(1)}（${n}回目）` : `${by.toLocaleString()}バイトで容量オーバー`);
    } else {
      const t = tgt(), n = tryN(m);
      const c = [0, 1, 2].map(i => mx.on[i] ? 255 - mx.v[i] : 255), d = Math.hypot(c[0] - t[0], c[1] - t[1], c[2] - t[2]);
      const sc = mx.kind === "sub" ? Math.round(100 - d * 0.6) - 10 * (n - 1) : 0;
      MS.report("ink", sc, mx.kind === "sub" ? `${t[3]}：中央 R${c[0]},G${c[1]},B${c[2]}（ずれ${d.toFixed(0)}・${n}回目）` : "インク（CMY）になっていない");
    }
    msLive(); simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ---- 学習サイクル ----
  const flow = document.createElement("div"); right.insertBefore(flow, ctl);
  let cycIdx = 0;
  (async () => {
    guide(flow, "まず予測。画像の<b>画素数</b>を増やすと、データ量はどう変わる？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "横32×縦24 の画像を、横64×縦48（縦も横も2倍）にした。1画素のビット数は同じ。無圧縮のデータ量は何倍？",
      choices: ["2倍", "4倍", "8倍", "変わらない"], answer: 1, k: ["k-image-data-size", "k-pixel-count"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "右の「画素数」を 32×24 → 64×48 に動かして、データ量の数字を比べよう。そのあと左の ▶ で、区切る→色を読む→丸める→0と1にする の順を1つずつ見よう。");
    await waitPlay(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "画素数 ＝ 横×縦。縦も横も2倍なら画素数は 2×2＝4倍。1画素のビット数が同じなら、データ量も4倍になる。");
    await ask(flow, { simId: meta.id, type: "reason", q: "RGB各色のビット数を 8 → 4 にすると、表せる色の数はどうなる？（「1色あたりのビット数」を動かして確かめてよい）",
      choices: ["16,777,216色 → 8,388,608色（半分）", "16,777,216色 → 4,096色", "256色 → 16色", "変わらない"], answer: 1,
      why: "1色8ビットなら256段階で 256×256×256＝16,777,216色。4ビットなら16段階で 16×16×16＝4,096色。ビット数が半分でも色数は半分ではなく、ずっと少なくなる。空のなめらかな色の変化が縞（しま）になるのはこのため。", k: ["k-gradation", "k-full-color"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "「画素数や階調を増やすと、もとの景色に近づくが、データ量は大きくなる」理由として最も適切なのは？",
      choices: ["画素数を増やすと1画素あたりのビット数が減るから", "細かく区切るほど・細かく段階を分けるほど再現は正確になるが、データ量＝画素数×1画素のビット数 の両方の因数が大きくなるから", "画面のインチ数が大きくなるから", "画素数を増やすと自動的に圧縮されるから"], answer: 1,
      why: "画素数は標本化の細かさ、階調（1画素のビット数）は量子化の細かさ。どちらも再現性を上げるが、そのままデータ量の式の掛け算の数を大きくする（品質とデータ量のトレードオフ）。", k: ["k-image-quality", "k-image-data-size"] });
    cyc.set(5); cycIdx = 5;
    mixP.style.display = ""; msHost.hidden = false; msLive();
    guide(flow, "条件変更：右下の「色の混ぜ方」で、光（RGB）とインク（CMY）を切り替えて、点ける色・塗る色を変えてみよう。");
    await ask(flow, { simId: meta.id, type: "reason", q: "ディスプレイで、R（赤）と G（緑）の光だけを最大にし、B を消すと何色に見える？",
      choices: ["黄", "黒", "茶色", "白"], answer: 0, why: "光の三原色は重ねるほど明るくなる（加法混色）。R＋G＝黄、G＋B＝シアン、R＋B＝マゼンタ、R＋G＋B＝白。", k: ["k-rgb-additive"] });
    await ask(flow, { simId: meta.id, type: "explain", q: "印刷物で C・M・Y のインクを重ねるほど暗くなる理由として最も適切なのは？",
      choices: ["インクが光を出すから", "インクは光の一部を吸収し、重ねるほど反射して目に届く光が減るから", "インクの量が多いとデータ量が増えるから", "ディスプレイと同じ加法混色だから"], answer: 1,
      why: "印刷物は紙で反射した光で見える。インクは光を吸収するので、重ねるほど反射光が減り暗くなる（減法混色）。", k: ["k-cmy-subtractive", "k-additive-subtractive"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-image-data-size">画像のデータ量の問題</a><a class="btn sm ghost" href="#/practice/k/k-gradation">階調・色数の問題</a><a class="btn sm ghost" href="#/practice/k/k-additive-subtractive">加法混色・減法混色の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "横1920×縦1080画素、RGB各色8ビットの画像を無圧縮で保存するとデータ量はおよそいくつ？（1KB＝1000バイト、1MB＝1000KBとする。左の計算で確かめてよい）",
      choices: ["約 2.1MB", "約 6.2MB", "約 49.8MB", "約 259KB"], answer: 1,
      why: "画素数 1920×1080＝2,073,600。1画素＝8×3＝24ビット。2,073,600×24＝49,766,400ビット ＝ 6,220,800バイト ≒ 6.2MB。③はビットのまま（8で割り忘れ）、①は3色分を掛け忘れ（1画素8ビット）、④は白黒2階調（1ビット）の場合。", k: ["k-image-data-size", "k-full-color"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  drawMix(); refresh();
  return { destroy() { stage.destroy(); } };
}
function waitPlay(stage) { return new Promise(res => { const t = setInterval(() => { if (!document.body.contains(stage.el)) { clearInterval(t); return; } if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 300); }); }

/* knowledge ids:
 k-pixel            画素（ピクセル）：画像を構成する最小単位
 k-pixel-count      画素数（横×縦）。標本化の細かさ
 k-gradation        階調：1画素（1色）を何段階で表すか（nビット→2^n段階）
 k-full-color       フルカラー：RGB各8ビット、24ビット、16,777,216色
 k-image-data-size  無圧縮画像のデータ量＝画素数×1画素のビット数（÷8でバイト）
 k-image-quality    画素数・階調と画質・データ量のトレードオフ
 k-resolution-dpi   解像度（dpi）：1インチあたりの点の数
 k-rgb-additive     光の三原色RGB（加法混色）
 k-cmy-subtractive  色の三原色CMY（減法混色）、黒はKを加える
 k-additive-subtractive 加法混色と減法混色の区別
*/
