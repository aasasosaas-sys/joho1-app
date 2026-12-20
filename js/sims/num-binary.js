// 2進数・16進数と情報量：ビットのスイッチ（位取り・重み）と、2で割り続ける変換、4ビット区切りの16進数、nビット＝2ⁿ通り。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "num-binary", title: "2進数・16進数と情報量", unit: { major: "コンピュータとプログラミング", middle: "数値の表現（2進数・16進数）" },
  knowledge: ["k-num-binary-weight", "k-num-dec-to-bin", "k-num-bin-to-dec", "k-num-hex", "k-num-bit-patterns", "k-num-bits-needed"], level: 1, threeD: false,
  summary: "ビットのスイッチを押して位取り（重み 1,2,4,8…）を体験し、2で割り続ける変換を1段ずつ観察。4ビットずつ区切ると16進数、nビットで 2ⁿ 通り。",
};

const NS = "http://www.w3.org/2000/svg";
const SUP = n => String(n).split("").map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("");
const HEX = "0123456789ABCDEF";
const W = 600, TOP = 44, RH = 46;

export function mount(el, ctx = {}) {
  const st = { sw: 0, N: 22, infoBits: 3, need: 40 };
  el.innerHTML = `
    <style>
      .nb-bits{display:grid;grid-template-columns:repeat(4,1fr) 10px repeat(4,1fr);gap:4px;margin:6px 0}
      .nb-sw{min-height:74px;border:1.5px solid var(--line);border-radius:10px;background:var(--surface2);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px 0;line-height:1.15}
      .nb-sw small{font-size:11px;color:var(--ink2)}
      .nb-sw b{font-family:var(--mono);font-size:24px}
      .nb-sw[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
      .nb-sw[aria-pressed="true"] small{color:var(--accent-ink);opacity:.85}
      .nb-hex{display:grid;grid-template-columns:1fr 10px 1fr;gap:4px;text-align:center;font-size:13px;color:var(--ink2)}
      .nb-hex b{font-family:var(--mono);font-size:20px;color:var(--ink)}
      .nb-pats{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}
      .nb-pats span{font-family:var(--mono);font-size:13px;border:1px solid var(--line);border-radius:6px;padding:1px 6px;background:var(--surface2)}
      .nb-cells{display:grid;grid-template-columns:repeat(32,1fr);gap:1px;margin:6px 0}
      .nb-cells i{display:block;aspect-ratio:1;background:var(--accent);opacity:.75;border-radius:1px}
    </style>
    <div class="eyebrow">体験 · 論理・数値</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  let cycIdx = 0; const setCyc = i => { if (i > cycIdx) { cycIdx = i; cyc.set(i); } };
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right); left.style.minWidth = right.style.minWidth = "0";

  // ---- ビットのスイッチ（8ビット）----
  const swp = document.createElement("div"); swp.className = "panel"; left.appendChild(swp);
  swp.innerHTML = `<h3 style="margin-top:0">8ビットのスイッチ（押すと 0↔1）</h3>
    <div class="nb-bits" role="group" aria-label="ビットのスイッチ">${[7, 6, 5, 4, -1, 3, 2, 1, 0].map(i => i < 0 ? "<span></span>" :
      `<button class="nb-sw" data-i="${i}" aria-pressed="false" aria-label="重み${2 ** i}のビット"><small>2${SUP(i)}</small><small>${2 ** i}</small><b>0</b></button>`).join("")}</div>
    <div class="nb-hex"><div>上位4ビット → 16進 <b data-o="h1">0</b></div><span></span><div>下位4ビット → 16進 <b data-o="h0">0</b></div></div>
    <div class="callout" data-o="read" style="margin-bottom:0"></div>
    <div class="row" style="margin-top:8px"><button class="btn sm ghost" data-a="clear">全部0</button><button class="btn sm ghost" data-a="shl">左へ1つずらす（×2）</button><button class="btn sm ghost" data-a="conv">この値を割り算で変換して見る</button></div>`;
  const so = k => swp.querySelector(`[data-o="${k}"]`);
  function paintSw() {
    stat("スイッチ", ch ? `${st.sw.toString(2).padStart(8, "0")}（挑戦中）` : `${st.sw.toString(2).padStart(8, "0")} ＝ ${st.sw} ＝ ${HEX[st.sw >> 4]}${HEX[st.sw & 15]}(16)`); stat("1のビット", [...st.sw.toString(2)].filter(c => c === "1").length + " 個");
    swp.querySelectorAll(".nb-sw").forEach(b => { const i = +b.dataset.i, on = (st.sw >> i) & 1; b.setAttribute("aria-pressed", on ? "true" : "false"); b.querySelector("b").textContent = on; });
    if (ch) { so("h1").textContent = so("h0").textContent = "?"; so("read").innerHTML = `<b>挑戦中</b>：10進・16進の表示は隠している。重みを考えて押そう（押した回数も記録）。`; return; }
    so("h1").textContent = HEX[st.sw >> 4]; so("h0").textContent = HEX[st.sw & 15];
    const terms = []; for (let i = 7; i >= 0; i--) if ((st.sw >> i) & 1) terms.push(`${2 ** i}×1`);
    so("read").innerHTML = `2進数 <b class="mono">${st.sw.toString(2).padStart(8, "0").replace(/(\d{4})(\d{4})/, "$1 $2")}</b>（2）<br>
      ＝ <span class="mono">${terms.length ? terms.join(" ＋ ") : "0"}</span> ＝ 10進数 <b style="font-size:1.25em">${st.sw}</b>　／　16進数 <b class="mono">${HEX[st.sw >> 4]}${HEX[st.sw & 15]}</b>（16）
      <br><span class="muted" style="font-size:13px">0 のビットは足さない（重み×0＝0）。8ビットで表せるのは 0〜255 の 2⁸＝256 通り。</span>`;
  }
  swp.addEventListener("click", e => {
    const b = e.target.closest(".nb-sw"); const a = e.target.closest("[data-a]")?.dataset.a;
    if (ch && (b || a === "clear" || a === "shl")) ch.moves++;
    if (b) { st.sw ^= 1 << +b.dataset.i; paintSw(); simEvent(meta.id, "operate", { k: "bit", v: st.sw }); if (cycIdx >= 1) setCyc(1); }
    if (a === "clear") { st.sw = 0; paintSw(); }
    if (a === "shl") { const over = st.sw >> 7; st.sw = (st.sw << 1) & 255; paintSw(); if (over) toast(swp, "左端の1がはみ出して消えた（8ビットに入りきらない）。だから ×2 にならなかった。"); simEvent(meta.id, "operate", { k: "shl" }); }
    if (a === "conv" && !ch) { setN(st.sw); left.querySelector(".nb-stage-anchor").scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  let ch = null; // ミッション挑戦中の状態
  paintSw();

  // ---- ミッション（条件変更の段階で表示）：表示を隠して、最少の押し回数で目標の値を作る ----
  const msHost = document.createElement("div"); msHost.hidden = true; left.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "dec", title: "10進数をビットで作れ", goal: "表示を隠した状態で、出された<b>10進数</b>をスイッチで作って提出（3問）。まちがい＝0点、<b>必要以上に押すと1回ごとに−20点</b>。", stars: [60, 85, 100] },
    { id: "hex", title: "16進数をビットで作れ", goal: "出された<b>16進数</b>（例 B7）を、4ビットずつ考えてスイッチで作る（3問）。採点は上と同じ。", stars: [60, 85, 100] },
  ]);
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  const pop = v => { let c = 0; while (v) { c += v & 1; v >>= 1; } return c; };
  const newTarget = () => { let v; do v = 1 + Math.floor(Math.random() * 255); while (pop(v) < 3); return v; };
  function paintMc() {
    if (!ch) { mc.innerHTML = `<div class="row"><button class="btn sm" data-m="dec">「10進数」に挑戦</button><button class="btn sm ghost" data-m="hex">「16進数」に挑戦</button></div><p class="muted" style="font-size:12.5px;margin:4px 0 0">開始すると全部0から。毎回ちがう数が出る。</p>`; return; }
    const t = ch.targets[ch.i];
    mc.innerHTML = `<div class="eyebrow">${ch.kind === "dec" ? "10進数" : "16進数"}チャレンジ ${ch.i + 1}/3</div>
      <p style="margin:.3em 0;font-size:17px">目標：<b class="mono" style="font-size:1.4em">${ch.kind === "dec" ? t : HEX[t >> 4] + HEX[t & 15] + "<small>（16）</small>"}</b>　<span class="muted" style="font-size:13px">押した回数 ${ch.moves}</span></p>
      <div class="row"><button class="btn sm" data-m="submit">この並びで提出</button><button class="btn sm plain" data-m="quit">やめる</button></div>${ch.last ? `<p style="font-size:13px;margin:4px 0 0">${ch.last}</p>` : ""}`;
  }
  mc.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return;
    if (m === "dec" || m === "hex") { ch = { kind: m, targets: [newTarget(), newTarget(), newTarget()], i: 0, moves: 0, sc: [] }; st.sw = 0; paintSw(); simEvent(meta.id, "operate", { k: "mission", v: m }); }
    if (m === "quit") { ch = null; paintSw(); }
    if (m === "submit" && ch) {
      const t = ch.targets[ch.i], ok = st.sw === t, extra = Math.max(0, ch.moves - pop(t)), sc = ok ? Math.max(0, 100 - 20 * extra) : 0;
      ch.sc.push(sc);
      ch.last = ok ? `前の問題：正解（${t.toString(2).padStart(8, "0")}）・余分な押し ${extra} 回 → ${sc}点` : `前の問題：不正解。正しくは ${t.toString(2).padStart(8, "0")}（${t}）→ 0点`;
      simEvent(meta.id, "operate", { k: "mission-submit", ok, extra });
      if (ch.i < 2) { ch.i++; ch.moves = 0; st.sw = 0; paintSw(); }
      else { const k = ch.kind, avg = Math.round(ch.sc.reduce((a, b) => a + b, 0) / 3), det = ch.sc.join("・") + "点"; const last = ch.last; ch = null; paintSw(); MS.report(k, avg, det); paintMc(); mc.insertAdjacentHTML("beforeend", `<p style="font-size:13px;margin:4px 0 0">${last}<br>結果：${det} → 平均 <b>${avg}点</b></p>`); return; }
    }
    paintMc();
  });
  paintMc();

  // ---- 観察：2で割り続ける ----
  const anchor = document.createElement("h3"); anchor.className = "nb-stage-anchor"; anchor.textContent = "10進数 → 2進数（2で割り続ける）"; left.appendChild(anchor);
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} 300" role="img" aria-label="2で割り続けて余りを並べる変換"><g class="rows"></g><g class="res"></g><g class="fly"></g><g class="act"></g>
    <text class="msg" x="${W / 2}" y="150" text-anchor="middle" font-size="22" fill="var(--ink2)">予測してから観察しよう</text></svg>`;
  const svg = cv.querySelector("svg"), gRows = svg.querySelector(".rows"), gRes = svg.querySelector(".res"), gFly = svg.querySelector(".fly"), gAct = svg.querySelector(".act"), msg = svg.querySelector(".msg");
  const calc = document.createElement("div"); calc.className = "row"; calc.style.marginTop = "8px";
  calc.innerHTML = `<label class="field">変換する10進数（0〜255）<input type="number" min="0" max="255" value="${st.N}" data-k="N" style="width:7em"></label><button class="btn sm" data-a="go" style="margin-bottom:4px">この数で観察し直す</button>`;
  calc.style.alignItems = "flex-end";
  calc.addEventListener("click", e => { if (e.target.dataset.a === "go") setN(+calc.querySelector("input").value); });
  calc.addEventListener("keydown", e => { if (e.key === "Enter") setN(+calc.querySelector("input").value); });

  const alu = char("alu", { size: 58, title: "ケイサン" }); const ag = document.createElementNS(NS, "g"); ag.appendChild(alu); gAct.appendChild(ag);
  alu.setAttribute("x", 4); alu.setAttribute("y", -40); ag.style.opacity = 0;

  let R = [], S = { rows: 0, placed: false, check: false, hex: false };
  const rowsOf = N => { const r = []; let q = N; while (q > 0) { r.push({ q, q2: q >> 1, r: q & 1 }); q >>= 1; } return r; };
  const rowY = i => TOP + i * RH;
  const resY = () => TOP + Math.max(R.length, 1) * RH + 64;
  const slotX = j => 116 + j * 56; // j=0 が最上位(2^7)
  const chipX = 386;
  const H = () => resY() + 190;
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 22}" ${o.anchor ? `text-anchor="${o.anchor}"` : ""} fill="${o.fill || "var(--ink)"}" ${o.mono !== false ? 'font-family="var(--mono)"' : ""} ${o.bold ? 'font-weight="700"' : ""}>${s}</text>`;
  const chip = (x, y, v, faint) => `<g transform="translate(${x} ${y})"><rect x="-20" y="-22" width="40" height="40" rx="9" fill="${v ? "var(--accent)" : "var(--surface2)"}" stroke="${v ? "var(--accent)" : "var(--line)"}" ${faint ? 'opacity=".45"' : ""}/>${txt(0, 7, v, { anchor: "middle", fill: v ? "var(--accent-ink)" : "var(--ink)", bold: true, fs: 22 })}</g>`;
  const wName = i => i === 0 ? "1の位" : `${2 ** i}の位`;

  function render() {
    svg.setAttribute("viewBox", `0 0 ${W} ${H()}`);
    msg.style.display = "none";
    stat("変換する数", st.N); stat("÷2 の回数", `${S.rows}/${R.length} 回`); stat("2進数", S.placed ? st.N.toString(2).padStart(8, "0") : "—"); stat("16進数", S.hex ? HEX[st.N >> 4] + HEX[st.N & 15] : "—");
    let s = "";
    R.slice(0, S.rows).forEach((r, i) => {
      const y = rowY(i) + 12;
      s += `<g data-row="${i}">`;
      s += txt(64, y, `${String(r.q).padStart(3, " ").replace(/ /g, "&#160;")} ÷ 2 ＝ ${String(r.q2).padStart(3, " ").replace(/ /g, "&#160;")}`);
      s += txt(296, y, "あまり", { mono: false, fs: 18, fill: "var(--ink2)" });
      s += chip(chipX, y - 4, r.r);
      s += txt(418, y, `→ ${wName(i)}`, { fs: 16, fill: "var(--ink2)", mono: false }) + "</g>";
    });
    if (S.rows && S.rows === R.length) {
      const y0 = rowY(0) - 8, y1 = rowY(R.length - 1) + 12;
      s += `<path d="M552 ${y1} V${y0 + 8}" stroke="var(--warm)" stroke-width="3" marker-end="url(#nbArrow)"/><text transform="translate(572 ${(y0 + y1) / 2}) rotate(90)" text-anchor="middle" font-size="15" fill="var(--warm)" font-weight="700">下から読む</text>`;
      s += txt(64, rowY(R.length) + 6, "商が 0 になったら終わり", { mono: false, fs: 15, fill: "var(--ink2)" });
    }
    gRows.innerHTML = `<defs><marker id="nbArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="var(--warm)"/></marker></defs>` + s;
    // 結果の8ビット
    let r = "";
    const ry = resY();
    r += txt(16, ry + 6, "2進数", { mono: false, fs: 17, fill: "var(--ink2)" });
    for (let j = 0; j < 8; j++) {
      const i = 7 - j, x = slotX(j);
      r += txt(x, ry - 32, 2 ** i, { anchor: "middle", fs: 15, fill: "var(--ink2)" });
      r += `<rect x="${x - 24}" y="${ry - 26}" width="48" height="44" rx="9" fill="none" stroke="var(--line)"/>`;
      if (S.placed) r += chip(x, ry - 2, (st.N >> i) & 1, i >= R.length);
    }
    if (S.placed) r += txt(slotX(7) + 40, ry + 6, "(2)", { fs: 16, fill: "var(--ink2)" });
    if (S.check) {
      const terms = []; for (let i = R.length - 1; i >= 0; i--) if ((st.N >> i) & 1) terms.push(2 ** i);
      r += txt(16, ry + 54, `確かめ（1の桁の重みを足す）：${terms.join("＋") || "0"} ＝ ${st.N}`, { fs: 18 });
    }
    if (S.hex) {
      const y = ry + 96;
      [0, 1].forEach(g => {
        const x0 = slotX(g * 4) - 24, x1 = slotX(g * 4 + 3) + 24, nib = g ? st.N & 15 : st.N >> 4;
        r += `<path d="M${x0} ${y - 14} v8 H${x1} v-8" fill="none" stroke="var(--info)" stroke-width="2.5"/>`;
        r += txt((x0 + x1) / 2, y + 20, `${nib.toString(2).padStart(4, "0")}→${nib}→${HEX[nib]}`, { anchor: "middle", fs: 18, fill: "var(--info)", bold: true });
      });
      r += txt(16, y + 58, `16進数：${HEX[st.N >> 4]}${HEX[st.N & 15]}（16）※4ビット＝16通り＝1文字`, { fs: 17, mono: false });
    }
    gRes.innerHTML = r;
  }
  function moveAlu(i) { ag.style.opacity = 1; return rowY(i) - 6; }

  const obs = document.createElement("div"); left.appendChild(obs); left.appendChild(calc);
  const stage = createStage(obs, {
    reset() { S = { rows: 0, placed: false, check: false, hex: false }; gFly.innerHTML = ""; ag.style.opacity = 0; if (R.length || st.N === 0) render(); },
    steps: [],
  });
  function buildSteps() {
    R = rowsOf(st.N);
    const steps = [];
    R.forEach((row, i) => steps.push({
      label: `${row.q} ÷ 2 ＝ ${row.q2} あまり ${row.r}（余りが${wName(i)}になる）`,
      run: async () => {
        const y0 = i ? rowY(i - 1) - 6 : rowY(0) - 40, y1 = moveAlu(i);
        await tween(280, p => ag.setAttribute("transform", `translate(0 ${y0 + (y1 - y0) * p})`), stage);
        S.rows = i + 1; render();
        // 新しい行：式が現れ、余りのチップが式の位置から「あまり」の欄へ移る
        const g = gRows.querySelector(`[data-row="${i}"]`), ch = g && g.querySelector("g");
        await tween(360, p => { if (!g) return; g.style.opacity = Math.min(1, p * 2); if (ch) ch.setAttribute("transform", `translate(${300 + (chipX - 300) * p} ${rowY(i) + 8})`); }, stage);
      },
      snap: () => { ag.style.opacity = 1; ag.setAttribute("transform", `translate(0 ${rowY(i) - 6})`); S.rows = i + 1; render(); },
    }));
    if (!R.length) steps.push({ label: "0 は割るまでもなく 0。全部のビットが 0", run: async () => { S.placed = true; render(); }, snap: () => { S.placed = true; render(); } });
    else steps.push({
      label: "余りを下から上へ読んで並べる（最初の余り＝1の位）",
      run: async () => {
        ag.style.opacity = 0;
        for (let i = R.length - 1; i >= 0; i--) {
          const fx = chipX, fy = rowY(i) + 8, tx = slotX(7 - i), ty = resY() - 2;
          gFly.innerHTML = chip(0, 0, R[i].r); const g = gFly.firstElementChild;
          await tween(320, p => g.setAttribute("transform", `translate(${fx + (tx - fx) * p} ${fy + (ty - fy) * p})`), stage);
          // 飛んだチップを結果欄に残す（途中経過の描画）
          gRes.insertAdjacentHTML("beforeend", chip(tx, ty, R[i].r));
        }
        gFly.innerHTML = ""; S.placed = true; render();
      },
      snap: () => { ag.style.opacity = 0; gFly.innerHTML = ""; S.rows = R.length; S.placed = true; render(); },
    });
    steps.push({ label: "確かめ：各桁の 重み×数字 を足すと元の数に戻る", run: async () => { S.check = true; render(); await tween(200, () => {}, stage); }, snap: () => { S.rows = R.length; S.placed = true; S.check = true; render(); } });
    steps.push({ label: "4ビットずつ（下の桁から）区切ると16進数1文字", run: async () => { S.hex = true; render(); if (!ch) { st.sw = st.N; paintSw(); } }, snap: () => { S.rows = R.length; S.placed = S.check = S.hex = true; render(); if (!ch) { st.sw = st.N; paintSw(); } } });
    return steps;
  }
  function setN(n) {
    n = Math.max(0, Math.min(255, Math.floor(+n || 0))); st.N = n; calc.querySelector("input").value = n;
    if (!predicted) return;
    stage.setSteps(buildSteps()); render(); simEvent(meta.id, "operate", { k: "N", v: n }); if (cycIdx >= 3) setCyc(5);
  }

  const leg = legend(["alu"]); leg.querySelector("span").innerHTML = "<b>ケイサン</b> … 演算装置の役。ここでは「2で割って商と余りを出す」計算を1段ずつ行う（いま計算している行の横に立つ）"; left.appendChild(leg);
  note(left, "コンピュータの内部では、数ははじめから電圧の高低などの2状態（0/1）の並びとして扱われ、人が筆算するように割り算で変換しているわけではありません。ここでの割り算は、人が10進数を2進数に直すための手順です。スイッチの色つき＝1、灰色＝0。");

  // ---- 情報量（条件変更で使う）----
  const info = document.createElement("div"); info.className = "panel"; right.appendChild(info);
  info.innerHTML = `<h3 style="margin-top:0">情報量：nビットで何通り？</h3>
    <label class="field">ビット数 n：<b data-o="n"></b><input type="range" min="1" max="8" value="${st.infoBits}" data-k="infoBits" aria-label="ビット数"></label>
    <div data-o="pats"></div><div class="callout" data-o="cnt"></div>
    <hr><h3>N 通りを区別するのに必要なビット数</h3>
    <label class="field">区別したい数 N<input type="number" min="2" max="100000" value="${st.need}" data-k="need" style="width:8em"></label>
    <div class="callout" data-o="need"></div>`;
  const io = k => info.querySelector(`[data-o="${k}"]`);
  function paintInfo() {
    const n = st.infoBits, c = 2 ** n;
    io("n").textContent = n + "ビット";
    { const N = Math.max(2, Math.floor(+st.need || 2)); let b = 0; while (2 ** b < N) b++; stat("情報量", `${n} bit → ${c} 通り`); stat("必要なビット数", `${N} 通り → ${b} bit`); }
    io("pats").innerHTML = n <= 4 ? `<div class="nb-pats">${Array.from({ length: c }, (_, v) => `<span>${v.toString(2).padStart(n, "0")}</span>`).join("")}</div>`
      : `<div class="nb-cells" aria-label="${c}個の並び">${"<i></i>".repeat(c)}</div><p class="muted" style="font-size:12.5px;margin:0">1マス＝1通りの0/1の並び</p>`;
    io("cnt").innerHTML = `${n}ビット → <span class="mono">${Array(n).fill(2).join("×")}</span> ＝ 2${SUP(n)} ＝ <b>${c} 通り</b>　<span class="muted">（1ビット増えるごとに2倍）</span>`;
    const N = Math.max(2, Math.floor(+st.need || 2)); let b = 0; while (2 ** b < N) b++;
    io("need").innerHTML = `2${SUP(b - 1)} ＝ ${2 ** (b - 1)} ＜ ${N} ≦ 2${SUP(b)} ＝ ${2 ** b} なので <b>${b} ビット</b><br><span class="muted" style="font-size:13px">${b - 1}ビットでは ${2 ** (b - 1)} 通りしかなく足りない。「2ⁿ ≧ N」となる最小の n を探す。</span>`;
  }
  info.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; st[k] = +e.target.value; paintInfo(); simEvent(meta.id, "operate", { k, v: st[k] }); if (cycIdx >= 3) setCyc(5); });
  paintInfo();

  // ---- 学習サイクル ----
  const flow = document.createElement("div"); right.insertBefore(flow, info);
  let predicted = false;
  (async () => {
    guide(flow, "まず予測。10進数を2進数に直すには、<b>2で割り続けて余りを並べる</b>。並べる順番に注意して考えよう。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "10進数の 22 を2進数で表すと？", choices: ["01101", "10110", "10011", "11010"], answer: 1, k: ["k-num-dec-to-bin"] };
    await ask(flow, P1);
    predicted = true; setCyc(1);
    guide(flow, "操作：<b>8ビットのスイッチ</b>を押して、合計が 22 になる並びを作ってみよう。次に ▶（またはコマ送り ▶|）で、22 を2で割り続ける様子を最後まで観察しよう。");
    stage.setSteps(buildSteps()); render();
    await waitPlay(stage, () => setCyc(2)); setCyc(3);
    revealPredict(flow, P1, "22÷2＝11 あまり0、11÷2＝5 あまり1、5÷2＝2 あまり1、2÷2＝1 あまり0、1÷2＝0 あまり1。余りを<b>下から</b>読むと 10110。上から読んだ 01101 は逆順の誤り。確かめ：16＋4＋2＝22。");
    await ask(flow, { simId: meta.id, type: "reason", q: "最初の割り算で出た余りが、2進数のいちばん右（1の位）になるのはなぜ？",
      choices: ["最初に計算したものは左から書くきまりだから", "2で割った余りは「奇数か偶数か」を表し、それを決めるのは重み1の桁だけだから", "余りはいつも1になるから", "商のほうが余りより大きいから"], answer: 1,
      why: "重み 2,4,8,… の桁はどれも偶数なので、奇数か偶数か（2で割った余り）を決めるのは重み1の桁だけ。商は「重みを1つずつ下にずらした数」なので、次の余りは2の位、その次は4の位…と下の桁から順に決まる。だから最後の余りが最上位で、下から読む。", k: ["k-num-dec-to-bin", "k-num-binary-weight"] });
    setCyc(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "「11001（2）は10進数で 25」の根拠として正しい式は？",
      choices: ["重みを 1,10,100,1000,10000 として足すので 11001", "左から重み 1,2,4,8,16 として 1×1＋1×2＋1×16＝19", "1×16＋1×8＋0×4＋0×2＋1×1＝25", "11001 は10進数でも 11001 なので、桁を減らして 25"], answer: 2,
      why: "2進数の重みは<b>右から</b> 1,2,4,8,16 …（2倍ずつ）。各桁の 数字×重み を足す。左から重みをつけるのは典型的な誤り。", k: ["k-num-bin-to-dec", "k-num-binary-weight"] });
    setCyc(5); msHost.hidden = false;
    guide(flow, "条件を変えて再実験：変換する数を 255・128・0 などに変えて観察し直そう。「情報量」パネルでビット数を増やすと通り数がどう増えるか、区別したい数 N を変えると必要なビット数がどう変わるかも確かめよう。スイッチの「左へ1つずらす」は ×2 になることも試せる。");
    await ask(flow, { simId: meta.id, type: "apply", q: "ある部活の部員 40人 に、重ならない2進数の番号をつけたい。必要な最小のビット数は？（「区別するのに必要なビット数」で確かめてよい）",
      choices: ["5ビット", "6ビット", "7ビット", "40ビット"], answer: 1,
      why: "5ビットは 2⁵＝32 通りで 40人に足りない。6ビットは 2⁶＝64 通りで足りる。2ⁿ ≧ 40 となる最小の n は 6。", k: ["k-num-bits-needed", "k-num-bit-patterns"] });
    setCyc(6);
    await ask(flow, { simId: meta.id, type: "apply", q: "2進数 1010 1111 を16進数で表すと？", choices: ["FA", "AF", "A15", "10F"], answer: 1,
      why: "下の桁から4ビットずつ区切る。上位 1010＝8＋2＝10 → A、下位 1111＝15 → F。よって AF（16）。16進数の1文字は2進数4ビット（2⁴＝16通り）にちょうど対応する。", k: ["k-num-hex"] });
    setCyc(7);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-num-dec-to-bin">2進数の変換の問題</a><a class="btn sm ghost" href="#/practice/k/k-num-hex">16進数の問題</a><a class="btn sm ghost" href="#/practice/k/k-num-bits-needed">情報量（必要ビット数）の問題</a></div>`;
    flow.appendChild(rel); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  return { destroy() { stage.destroy(); } };
}
function waitPlay(stage, onStart) {
  return new Promise(res => { const t = setInterval(() => { if (!stage.el.isConnected) return clearInterval(t); if (stage.i > 0 && onStart) onStart(); if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 250); });
}
function toast(_host, text) { const d = document.createElement("div"); d.className = "toast"; d.textContent = text; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }

/* knowledge ids（知識DB統合用）
 k-num-binary-weight : 2進数の位取りと重み（右から 1,2,4,8,…。2倍ずつ）〔textbook: k-binary-weights〕
 k-num-dec-to-bin    : 10進→2進（2で割り続け、余りを下から読む）〔k-dec-to-bin〕
 k-num-bin-to-dec    : 2進→10進（数字×重みの和）〔k-bin-to-dec〕
 k-num-hex           : 16進数（4ビット＝1文字、A〜F＝10〜15）〔k-hexadecimal〕
 k-num-bit-patterns  : nビットで 2ⁿ 通り（1ビット増えると2倍）〔k-bit-patterns〕
 k-num-bits-needed   : N通りを区別する最小ビット数（2ⁿ ≧ N の最小 n）〔k-bit-patterns〕
*/
