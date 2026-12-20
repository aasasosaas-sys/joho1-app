// 圧縮：可逆圧縮（ランレングス圧縮・ハフマン符号）と非可逆圧縮（品質とデータ量、元に戻せない）。圧縮率＝圧縮後÷圧縮前×100%。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char } from "../core/chars.js";
import { simEvent, get, save } from "../core/store.js";
import { missionPanel } from "../ui/mission.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";

export const meta = {
  id: "media-compress", title: "圧縮：可逆圧縮と非可逆圧縮", unit: { major: "デジタル化・メディア", middle: "圧縮" },
  knowledge: ["k-compression", "k-lossless", "k-run-length", "k-compression-ratio", "k-variable-length-code", "k-huffman", "k-lossy", "k-file-format-compression"],
  level: 2, threeD: false,
  summary: "同じ色が続く所を「色と回数」に置き換える（ランレングス）、よく出る文字に短い符号を割り当てる（ハフマン符号）。どちらも完全に元に戻せる。一方、細かい部分を捨てる非可逆圧縮はずっと小さくなるが、元には戻せない。",
};

const NS = "http://www.w3.org/2000/svg";
const COLS = 16, ROWS = 8, CS = 20;
const PRESETS = {
  shape: { name: "大きな図形", rows: ["................", "..####....####..", ".######..######.", ".##############.", "..############..", "....########....", "......####......", "................"] },
  doc: { name: "文書（白が多い）", rows: ["................", ".##.###.#####...", "................", ".####.##.###.##.", "................", ".###.#####......", "................", "................"] },
  stripe: { name: "縦じま", rows: Array(8).fill("##..##..##..##..") },
  checker: { name: "市松模様", rows: Array.from({ length: 8 }, (_, r) => r % 2 ? ".#.#.#.#.#.#.#.#" : "#.#.#.#.#.#.#.#.") },
  blank: { name: "白紙", rows: Array(8).fill("................") },
};
const bin = (v, n) => v.toString(2).padStart(n, "0");

export function mount(el, ctx = {}) {
  const st = { grid: PRESETS.shape.rows.map(r => [...r].map(c => c === "#" ? 1 : 0)), nb: 3, preset: "shape" };
  el.innerHTML = `
    <style>
      .mc-grid svg{display:block;width:100%;height:auto;touch-action:none}
      .mc-codes{font-family:var(--mono);font-size:13px;line-height:1.75;overflow-x:auto}
      .mc-codes .r{white-space:nowrap}
      .mc-codes .on{background:var(--hl)}
      .mc-run0{color:var(--ink2)}.mc-run1{color:var(--ink);font-weight:700}
      .mc-seg button{min-height:44px}
      .mc-pics{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .mc-pics figure{margin:0}.mc-pics figcaption{font-size:13px;color:var(--ink2);text-align:center}
      .mc-pics canvas{display:block;width:100%;height:auto;image-rendering:pixelated;border-radius:6px;border:1px solid var(--line)}
      .mc-tree svg{display:block;width:100%;height:auto}
      .mc-tbl{border-collapse:collapse;font-size:14px;width:100%}
      .mc-tbl td,.mc-tbl th{border:1px solid var(--line);padding:4px 6px;text-align:center}
      .mc-bits{font-family:var(--mono);word-break:break-all;font-size:13.5px}
    </style>
    <div class="eyebrow">体験 · 圧縮</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ================= A. ランレングス圧縮 =================
  const A = document.createElement("div"); A.className = "panel"; left.appendChild(A);
  A.innerHTML = `<div class="eyebrow">可逆圧縮① ランレングス圧縮（白黒 16×8 画素、1画素＝1ビット）</div>
    <div class="row" style="margin:6px 0">${Object.entries(PRESETS).map(([k, p]) => `<button class="btn sm ${k === st.preset ? "" : "ghost"}" style="min-height:44px" data-p="${k}">${p.name}</button>`).join("")}</div>
    <p class="muted" style="font-size:13px;margin:.2em 0">マスをタップすると白黒を切り替えられます。</p>
    <div class="canvas mc-grid"><svg viewBox="-34 -4 ${COLS * CS + 40} ${ROWS * CS + 8}" aria-label="白黒の画像（タップで編集）"><g class="cells"></g><g class="marks"></g><g class="act"></g></svg></div>
    <div class="row" style="margin-top:8px"><span>回数を表すビット数：</span><div class="seg mc-seg" role="group" aria-label="回数を表すビット数"><button data-nb="3" aria-pressed="true">3ビット（1〜7回）</button><button data-nb="4" aria-pressed="false">4ビット（1〜15回）</button></div></div>
    <div class="obsA"></div>
    <div class="mc-codes" data-o="codes"></div>
    <div data-o="restore" style="margin-top:8px"></div>
    <div class="callout" data-o="rle"></div>`;
  const svgA = A.querySelector("svg"), gCells = svgA.querySelector(".cells"), gMarks = svgA.querySelector(".marks"), gActA = svgA.querySelector(".act");
  const counter = char("runner", { size: 34, title: "数える係" }); const cg = document.createElementNS(NS, "g"); cg.appendChild(counter); gActA.appendChild(cg);
  counter.setAttribute("x", -17); counter.setAttribute("y", -34); cg.style.opacity = 0;
  const outA = k => A.querySelector(`[data-o="${k}"]`);

  function drawCells() {
    gCells.innerHTML = st.grid.map((row, r) => row.map((v, c) => `<rect data-rc="${r},${c}" x="${c * CS}" y="${r * CS}" width="${CS}" height="${CS}" fill="${v ? "#1b2130" : "#ffffff"}" stroke="#9aa0aa" stroke-width=".6"/>`).join("") + `<text x="-6" y="${r * CS + 14}" font-size="11" text-anchor="end" fill="var(--ink2)">${r + 1}行</text>`).join("");
  }
  // 1行を「色（1ビット）＋回数（nbビット）」の組に。回数の上限を超えたら分ける
  function runsOf(row) {
    const max = 2 ** st.nb - 1, out = []; let i = 0;
    while (i < row.length) { let j = i; while (j < row.length && row[j] === row[i] && j - i < max) j++; out.push({ v: row[i], n: j - i, s: i }); i = j; }
    return out;
  }
  const fmtRuns = (runs, upto = runs.length) => runs.slice(0, upto).map(r => `<span class="mc-run${r.v}">${r.v ? "黒" : "白"}${r.n}</span>`).join(" ");
  const fmtBits = (runs, upto = runs.length) => runs.slice(0, upto).map(r => `<span class="mc-run${r.v}">${r.v}${bin(r.n, st.nb)}</span>`).join(" ");
  let shown = []; // 行ごとに表示済みの run 数
  function paintCodes(cur = -1) {
    { const t = totals(), done = st.grid.filter((row, r) => (shown[r] || 0) >= runsOf(row).length).length;
      stat("ランレングス：符号化した行", `${done}/${ROWS} 行`); stat("ランレングス：組の数", t.runs + " 組");
      stat("ランレングス：前→後", `${t.before}→${t.after} bit`); stat("ランレングス：圧縮率", t.ratio.toFixed(1) + " %"); }
    outA("codes").innerHTML = st.grid.map((row, r) => { const rs = runsOf(row), k = shown[r] || 0; return `<div class="r ${r === cur ? "on" : ""}">${r + 1}行：${k ? fmtRuns(rs, k) + "　→ " + fmtBits(rs, k) + (k === rs.length ? `　<span class="muted">（${rs.length * (1 + st.nb)}ビット）</span>` : "") : '<span class="muted">…</span>'}</div>`; }).join("");
  }
  function totals() { const runs = st.grid.reduce((a, row) => a + runsOf(row).length, 0), before = COLS * ROWS, after = runs * (1 + st.nb); return { runs, before, after, ratio: after / before * 100 }; }
  function paintRestore(on) {
    if (!on) { outA("restore").innerHTML = ""; return; }
    // 符号だけから元の画像を作り直す（展開）
    const rows = st.grid.map(row => { const out = []; runsOf(row).forEach(r => { for (let k = 0; k < r.n; k++) out.push(r.v); }); return out; });
    const same = rows.every((row, r) => row.length === COLS && row.every((v, c) => v === st.grid[r][c]));
    outA("restore").innerHTML = `<div class="row" style="align-items:flex-start"><svg viewBox="0 0 ${COLS * 8} ${ROWS * 8}" style="width:128px;border:1px solid var(--line)" aria-label="展開した画像">${rows.map((row, r) => row.map((v, c) => `<rect x="${c * 8}" y="${r * 8}" width="8" height="8" fill="${v ? "#1b2130" : "#fff"}"/>`).join("")).join("")}</svg>
      <div style="flex:1;min-width:180px">展開（符号だけから画像を作り直す）：「白3」なら白を3個並べる…<br><b>${same ? "元の画像と1画素も違わない → 完全に元に戻せた（可逆）" : "一致しない"}</b></div></div>`;
  }
  function paintTotals(on) {
    if (!on) { outA("rle").innerHTML = "1行ずつ、同じ色が何個続くかを数えて「色＋回数」に置き換えます。▶ で観察しよう。"; return; }
    const t = totals();
    outA("rle").innerHTML = `圧縮前：16×8画素 × 1ビット ＝ <b>${t.before}ビット</b><br>
      圧縮後：組の数 ${t.runs} × （色1ビット＋回数${st.nb}ビット）＝ <b>${t.after}ビット</b><br>
      圧縮率 ＝ 圧縮後 ÷ 圧縮前 × 100 ＝ ${t.after} ÷ ${t.before} × 100 ≒ <b>${t.ratio.toFixed(1)}%</b>
      ${t.ratio > 100 ? '<br><b style="color:var(--ng)">100%を超えた ＝ 元より大きくなった！</b>' : t.ratio < 50 ? "（半分以下に縮んだ）" : ""}
      <br><span class="muted" style="font-size:13px">圧縮率は小さいほどよく縮んだことを表す（「減った割合」ではない）。</span>`;
  }
  function showFinalA() { shown = st.grid.map(row => runsOf(row).length); paintCodes(); paintRestore(true); paintTotals(true); cg.style.opacity = 0; }

  const obsA = A.querySelector(".obsA");
  const stageA = createStage(obsA, { reset() { shown = []; paintCodes(); paintRestore(false); paintTotals(false); cg.style.opacity = 0; }, steps: [] });
  function stepsA() {
    const steps = st.grid.map((row, r) => ({
      label: `${r + 1}行目：左から同じ色が何個続くか数える`,
      run: async () => {
        cg.style.opacity = 1; const rs = runsOf(row); shown[r] = 0; paintCodes(r);
        for (let k = 0; k < rs.length; k++) {
          const R = rs[k];
          await tween(110 * R.n + 80, p => { cg.setAttribute("transform", `translate(${(R.s + p * R.n) * CS} ${r * CS + 4})`); }, stageA);
          shown[r] = k + 1; paintCodes(r);
        }
      },
      snap: () => { shown[r] = runsOf(row).length; paintCodes(r); cg.style.opacity = 0; },
    }));
    steps.push({ label: "展開：符号だけから画像を作り直して、元と比べる", run: async () => { cg.style.opacity = 0; paintCodes(); paintRestore(true); }, snap: () => { cg.style.opacity = 0; paintCodes(); paintRestore(true); } });
    steps.push({ label: "圧縮前と圧縮後のビット数・圧縮率", run: async () => paintTotals(true), snap: () => paintTotals(true) });
    return steps;
  }
  function refreshA() { drawCells(); stageA.setSteps(stepsA()); showFinalA(); msLive(); }
  let painting = null;
  svgA.addEventListener("pointerdown", e => { const rc = e.target.dataset?.rc; if (!rc) return; const [r, c] = rc.split(",").map(Number); painting = 1 - st.grid[r][c]; st.grid[r][c] = painting; drawCells(); try { svgA.setPointerCapture?.(e.pointerId); } catch {} });
  svgA.addEventListener("pointermove", e => { if (painting === null) return; const t = document.elementFromPoint(e.clientX, e.clientY); const rc = t?.dataset?.rc; if (!rc) return; const [r, c] = rc.split(",").map(Number); if (st.grid[r][c] !== painting) { st.grid[r][c] = painting; drawCells(); } });
  const endPaint = () => { if (painting === null) return; painting = null; st.preset = ""; A.querySelectorAll("[data-p]").forEach(b => b.classList.add("ghost")); refreshA(); simEvent(meta.id, "operate", { k: "edit" }); opA(); };
  svgA.addEventListener("pointerup", endPaint); svgA.addEventListener("pointercancel", endPaint); svgA.addEventListener("pointerleave", endPaint);
  A.addEventListener("click", e => {
    const p = e.target.closest("[data-p]")?.dataset.p, nb = e.target.closest("[data-nb]")?.dataset.nb;
    if (p) { st.preset = p; st.grid = PRESETS[p].rows.map(r => [...r].map(c => c === "#" ? 1 : 0)); A.querySelectorAll("[data-p]").forEach(b => b.classList.toggle("ghost", b.dataset.p !== p)); refreshA(); simEvent(meta.id, "operate", { k: "preset", v: p }); opA(); }
    if (nb) { st.nb = +nb; A.querySelectorAll("[data-nb]").forEach(b => b.setAttribute("aria-pressed", b.dataset.nb === nb)); refreshA(); simEvent(meta.id, "operate", { k: "nb", v: st.nb }); }
  });
  note(A, "ここでは「色1ビット＋回数nビット」の組で表し、回数の上限を超える連続は2組に分けます（教科書の例と同じ書き方）。実際の形式（FAX など）では、行ごとの決まりや、回数ごとに長さの違う符号を使うなど、もっと工夫されています。");

  // ================= B. ハフマン符号 =================
  const B = document.createElement("div"); B.className = "panel"; B.style.display = "none"; left.appendChild(B);
  B.innerHTML = `<div class="eyebrow">可逆圧縮② ハフマン符号（よく出る文字ほど短い符号）</div>
    <label class="field">文字列（英数字・かな 40文字まで）<input type="text" maxlength="40" value="DDADCDBDDCDCD" data-k="str" style="width:100%"></label>
    <div class="mc-tree canvas"><svg viewBox="0 0 400 200" aria-label="ハフマン木"></svg></div>
    <div class="obsB"></div>
    <div data-o="htab"></div>`;
  const svgB = B.querySelector("svg"), outB = k => B.querySelector(`[data-o="${k}"]`);
  const joiner = char("sorter", { size: 30, title: "まとめ係" });
  let H = null;
  function buildHuff(s) {
    const chars = [...s]; const cnt = new Map(); chars.forEach(c => cnt.set(c, (cnt.get(c) || 0) + 1));
    let id = 0; const leaves = [...cnt.entries()].map(([c, n], k) => ({ id: id++, c, n, ord: k, born: -1 }));
    const all = [...leaves], pool = [...leaves], merges = [];
    while (pool.length > 1) {
      pool.sort((a, b) => a.n - b.n || a.ord - b.ord);
      const a = pool.shift(), b = pool.shift();
      const p = { id: id++, n: a.n + b.n, l: a, r: b, ord: 1000 + merges.length, born: merges.length };
      a.parent = p; b.parent = p; pool.push(p); all.push(p); merges.push(p);
    }
    const root = pool[0];
    const codes = new Map();
    if (root && !root.l) codes.set(root.c, "0"); // 1種類だけのとき
    const walk = (nd, code, d) => { nd.d = d; if (!nd.l) { if (root.l) codes.set(nd.c, code); return; } walk(nd.l, code + "0", d + 1); walk(nd.r, code + "1", d + 1); };
    if (root) walk(root, "", 0);
    let x = 0; const place = nd => { if (!nd.l) { nd.x = x++; return; } place(nd.l); place(nd.r); nd.x = (nd.l.x + nd.r.x) / 2; }; if (root) place(root);
    const maxD = Math.max(0, ...all.map(n => n.d || 0));
    const kinds = leaves.length, fixedBits = Math.max(1, Math.ceil(Math.log2(Math.max(2, kinds))));
    const enc = chars.map(c => codes.get(c));
    return { chars, leaves, all, merges, root, codes, maxD, nLeaves: x, kinds, fixedBits, enc, huffBits: enc.join("").length };
  }
  let hView = { upto: -1, codes: false, enc: false };
  function paintTree() {
    if (H && H.root) { stat("ハフマン：文字数／種類", `${H.chars.length} 字／${H.kinds} 種`); stat("ハフマン：まとめた回数", `${Math.max(0, hView.upto + 1)}/${H.merges.length} 回`);
      stat("ハフマン：固定長→ハフマン", `${H.chars.length * H.fixedBits}→${H.huffBits} bit`); }
    if (!H || !H.root) { svgB.innerHTML = ""; outB("htab").innerHTML = ""; return; }
    const sx = 46, W = Math.max(400, H.nLeaves * sx + 20), Ht = 40 + H.maxD * 56 + 40;
    svgB.setAttribute("viewBox", `0 0 ${W} ${Ht}`);
    const X = n => 10 + sx / 2 + n.x * sx + (W - (H.nLeaves * sx + 20)) / 2, Y = n => 26 + (n.d || 0) * 56;
    const vis = n => n.born <= hView.upto;
    let s = "";
    H.all.filter(n => n.l && vis(n)).forEach(n => [n.l, n.r].forEach((ch, k) => {
      s += `<line x1="${X(n)}" y1="${Y(n)}" x2="${X(ch)}" y2="${Y(ch)}" stroke="var(--ink2)" stroke-width="2"/>`;
      if (hView.codes) s += `<text x="${(X(n) + X(ch)) / 2 + (k ? 8 : -8)}" y="${(Y(n) + Y(ch)) / 2}" font-size="13" font-weight="700" text-anchor="middle" fill="var(--warm)">${k}</text>`;
    }));
    // まだ親がいない（まとめ待ちの）ノードを強調
    const free = H.all.filter(n => vis(n) && !(n.parent && vis(n.parent)));
    H.all.filter(vis).forEach(n => {
      const leaf = !n.l, isFree = free.includes(n) && hView.upto < H.merges.length - 1;
      s += `<circle cx="${X(n)}" cy="${Y(n)}" r="17" fill="${leaf ? "var(--accent-soft)" : "var(--surface2)"}" stroke="${isFree ? "var(--accent)" : "var(--line)"}" stroke-width="${isFree ? 2.5 : 1.2}"/>
        <text x="${X(n)}" y="${Y(n) + (leaf ? -1 : 5)}" font-size="${leaf ? 14 : 13}" text-anchor="middle" fill="var(--ink)" font-weight="700">${leaf ? esc(n.c) : n.n}</text>
        ${leaf ? `<text x="${X(n)}" y="${Y(n) + 12}" font-size="10" text-anchor="middle" fill="var(--ink2)">${n.n}回</text>` : ""}
        ${leaf && hView.codes ? `<text x="${X(n)}" y="${Y(n) + 33}" font-size="12" text-anchor="middle" font-family="var(--mono)" fill="var(--warm)">${H.codes.get(n.c)}</text>` : ""}`;
    });
    svgB.innerHTML = s;
    const m = H.merges[hView.upto];
    if (m && !hView.codes) { const g = document.createElementNS(NS, "g"); joiner.setAttribute("x", X(m) - 44); joiner.setAttribute("y", Y(m) - 22); g.appendChild(joiner); svgB.appendChild(g); }
    const rows = [...H.leaves].sort((a, b) => b.n - a.n || a.ord - b.ord);
    const fixedCode = new Map([...H.leaves].map((l, k) => [l.c, bin(k, H.fixedBits)]));
    outB("htab").innerHTML = `<table class="mc-tbl" style="margin-top:8px"><tr><th>文字</th><th>回数</th><th>固定長（${H.fixedBits}ビット）</th><th>ハフマン符号</th></tr>
      ${rows.map(l => `<tr><td>${esc(l.c)}</td><td>${l.n}</td><td class="mono">${fixedCode.get(l.c)}</td><td class="mono">${hView.codes ? H.codes.get(l.c) : "？"}</td></tr>`).join("")}</table>
      ${hView.enc ? `<div class="callout" style="margin-top:8px">固定長：${H.kinds}種類 → 1文字 ${H.fixedBits}ビット × ${H.chars.length}文字 ＝ <b>${H.fixedBits * H.chars.length}ビット</b><br>
        ハフマン符号：<span class="mc-bits">${H.enc.join(" ")}</span> ＝ <b>${H.huffBits}ビット</b>（圧縮率 ${(H.huffBits / (H.fixedBits * H.chars.length) * 100).toFixed(1)}%）<br>
        <span style="font-size:13.5px">どの符号も、ほかの符号の<b>先頭部分になっていない</b>ので、0と1を先頭から読んで木をたどれば区切りが1通りに決まり、完全に元に戻せる。</span></div>` : ""}`;
  }
  const esc = c => c === " " ? "␣" : c.replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const obsB = B.querySelector(".obsB");
  const stageB = createStage(obsB, { reset() { hView = { upto: -1, codes: false, enc: false }; paintTree(); }, steps: [] });
  function stepsB() {
    const steps = H.merges.map((m, k) => ({
      label: `まとめる ${k + 1}/${H.merges.length}：回数の最も少ない2つ（${m.l.n}回と${m.r.n}回）を1つに → ${m.n}`,
      run: async () => { hView.upto = k; paintTree(); await tween(300, () => {}, stageB); }, snap: () => { hView.upto = k; paintTree(); },
    }));
    steps.push({ label: "枝に 0・1 を付け、根から葉までの道順をその文字の符号にする", run: async () => { hView.upto = H.merges.length - 1; hView.codes = true; paintTree(); }, snap: () => { hView.upto = H.merges.length - 1; hView.codes = true; paintTree(); } });
    steps.push({ label: "文字列を符号に置き換えて、固定長とビット数を比べる", run: async () => { hView.codes = true; hView.enc = true; paintTree(); }, snap: () => { hView.upto = H.merges.length - 1; hView.codes = true; hView.enc = true; paintTree(); } });
    return steps;
  }
  function refreshB() { const s = B.querySelector('[data-k="str"]').value || "A"; H = buildHuff(s); stageB.setSteps(stepsB()); hView = { upto: H.merges.length - 1, codes: true, enc: true }; paintTree(); }
  B.querySelector('[data-k="str"]').addEventListener("input", () => { refreshB(); msLive(); simEvent(meta.id, "operate", { k: "huff" }); });
  note(B, "回数が同じものが複数あるときの選び方で符号そのものは変わることがありますが、合計ビット数は変わりません。ここでは表の作り方を分かりやすくするため、符号表を送る分のデータは数えていません。");

  // ================= C. 非可逆圧縮 =================
  const C = document.createElement("div"); C.className = "panel"; C.style.display = "none"; left.appendChild(C);
  C.innerHTML = `<div class="eyebrow">非可逆圧縮（JPEGと同じ考え方の簡易版、128×128画素、RGB各8ビット）</div>
    <label class="field">品質：<b data-o="q"></b><input type="range" min="1" max="100" value="50" data-k="q" aria-label="品質"></label>
    <div class="mc-pics"><figure><canvas width="128" height="128" data-c="orig"></canvas><figcaption>元の画像</figcaption></figure>
      <figure><canvas width="128" height="128" data-c="comp"></canvas><figcaption data-o="cap">圧縮して展開した画像</figcaption></figure></div>
    <div class="row" style="margin-top:8px"><div class="seg mc-seg" role="group" aria-label="右の表示"><button data-v="comp" aria-pressed="true">展開した画像</button><button data-v="diff" aria-pressed="false">失われた差（強調）</button></div>
      <label><input type="checkbox" data-k="zoom"> 一部を拡大</label></div>
    <div class="callout" data-o="lossy"></div>`;
  const outC = k => C.querySelector(`[data-o="${k}"]`);
  const N = 128, orig = new Float32Array(N * N * 3);
  { let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N; let r, g, b;
      r = 120 + 100 * v; g = 170 + 60 * v; b = 240 - 20 * v;
      const d = Math.hypot(u - 0.25, v - 0.25); if (d < 0.12) { const t = Math.max(0, (d - 0.09) / 0.03); r = 255 - t * (255 - r); g = 220 - t * (220 - g); b = 120 - t * (120 - b); }
      if (v > 0.55 + 0.05 * Math.sin(u * 9)) { const n = rnd(); r = 50 + 60 * n; g = 120 + 90 * n; b = 40 + 30 * n; }
      if (u > 0.55 && u < 0.92 && v > 0.3 && v < 0.62) { r = g = b = 245; if (v > 0.36 && v < 0.56 && ((Math.floor((u - 0.58) / 0.035) % 2 === 0 && u < 0.89) ? (v < 0.39 || (v > 0.445 && v < 0.475) || v > 0.53) : false)) { r = 20; g = 30; b = 80; } }
      if (u > 0.585 && u < 0.6 && v > 0.62 && v < 0.8) { r = 90; g = 70; b = 50; }
      const o = (y * N + x) * 3; orig[o] = r; orig[o + 1] = g; orig[o + 2] = b;
    } }
  const QL = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
  const QC = [17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99, 24, 26, 56, 99, 99, 99, 99, 99, 47, 66, 99, 99, 99, 99, 99, 99, ...Array(32).fill(99)];
  const COS = new Float64Array(64);
  // COS[x*8+u] = c(u)/2 * cos(...), c(0)=1/√2
  for (let i = 0; i < 64; i++) { const x = i >> 3, u = i & 7; COS[i] = 0.5 * (u ? 1 : Math.SQRT1_2) * Math.cos((2 * x + 1) * u * Math.PI / 16); }
  const bitlen = v => v === 0 ? 0 : Math.floor(Math.log2(Math.abs(v))) + 1;
  function lossy(q) {
    const s = q < 50 ? 5000 / q : 200 - 2 * q;
    const tq = t => t.map(v => Math.max(1, Math.min(255, Math.floor((v * s + 50) / 100))));
    const qL = tq(QL), qC = tq(QC);
    const ycc = [new Float32Array(N * N), new Float32Array(N * N), new Float32Array(N * N)];
    for (let i = 0; i < N * N; i++) { const r = orig[i * 3], g = orig[i * 3 + 1], b = orig[i * 3 + 2]; ycc[0][i] = 0.299 * r + 0.587 * g + 0.114 * b - 128; ycc[1][i] = -0.1687 * r - 0.3313 * g + 0.5 * b; ycc[2][i] = 0.5 * r - 0.4187 * g - 0.0813 * b; }
    const outY = ycc.map(() => new Float32Array(N * N)); let bits = 0, nz = 0;
    const blk = new Float32Array(64), F = new Float32Array(64), T = new Float32Array(64);
    for (let ch = 0; ch < 3; ch++) { const Q = ch ? qC : qL; let prevDC = 0;
      for (let by = 0; by < N; by += 8) for (let bx = 0; bx < N; bx += 8) {
        for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) blk[y * 8 + x] = ycc[ch][(by + y) * N + bx + x];
        // 2次元DCT（行→列）
        for (let y = 0; y < 8; y++) for (let u = 0; u < 8; u++) { let a = 0; for (let x = 0; x < 8; x++) a += blk[y * 8 + x] * COS[x * 8 + u]; T[y * 8 + u] = a; }
        for (let v = 0; v < 8; v++) for (let u = 0; u < 8; u++) { let a = 0; for (let y = 0; y < 8; y++) a += T[y * 8 + u] * COS[y * 8 + v]; F[v * 8 + u] = Math.round(a / Q[v * 8 + u]); }
        // データ量の目安：DC の差＋0でない係数ごとに（大きさのビット数＋約5ビット）＋ブロック終わり4ビット
        bits += bitlen(F[0] - prevDC) + 3; prevDC = F[0];
        for (let k = 1; k < 64; k++) if (F[k]) { bits += bitlen(F[k]) + 5; nz++; }
        bits += 4;
        for (let k = 0; k < 64; k++) F[k] *= Q[k];
        for (let v = 0; v < 8; v++) for (let x = 0; x < 8; x++) { let a = 0; for (let u = 0; u < 8; u++) a += F[v * 8 + u] * COS[x * 8 + u]; T[v * 8 + x] = a; }
        for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { let a = 0; for (let v = 0; v < 8; v++) a += T[v * 8 + x] * COS[y * 8 + v]; outY[ch][(by + y) * N + bx + x] = a; }
      } }
    const rgb = new Uint8ClampedArray(N * N * 3);
    for (let i = 0; i < N * N; i++) { const Y = outY[0][i] + 128, cb = outY[1][i], cr = outY[2][i]; rgb[i * 3] = Y + 1.402 * cr; rgb[i * 3 + 1] = Y - 0.34414 * cb - 0.71414 * cr; rgb[i * 3 + 2] = Y + 1.772 * cb; }
    return { rgb, bits };
  }
  const lv = { q: 50, view: "comp", zoom: false, res: null };
  function putImg(cv, f) { const g = cv.getContext("2d"), im = g.createImageData(N, N); for (let i = 0; i < N * N; i++) { const c = f(i); im.data[i * 4] = c[0]; im.data[i * 4 + 1] = c[1]; im.data[i * 4 + 2] = c[2]; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); if (lv.zoom) { g.imageSmoothingEnabled = false; const t = document.createElement("canvas"); t.width = t.height = N; t.getContext("2d").putImageData(im, 0, 0); g.drawImage(t, 64, 32, 32, 32, 0, 0, N, N); } }
  function paintC() {
    lv.res = lossy(lv.q); const R = lv.res.rgb;
    putImg(C.querySelector('[data-c="orig"]'), i => [orig[i * 3], orig[i * 3 + 1], orig[i * 3 + 2]]);
    putImg(C.querySelector('[data-c="comp"]'), lv.view === "comp" ? i => [R[i * 3], R[i * 3 + 1], R[i * 3 + 2]] : i => [0, 1, 2].map(k => 128 + 4 * (R[i * 3 + k] - Math.max(0, Math.min(255, orig[i * 3 + k])))));
    let same = 0, maxE = 0; for (let i = 0; i < N * N; i++) { let ok = true; for (let k = 0; k < 3; k++) { const e = Math.abs(R[i * 3 + k] - Math.round(orig[i * 3 + k])); maxE = Math.max(maxE, e); if (e) ok = false; } if (ok) same++; }
    const before = N * N * 24, kb = b => (b / 8 / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 });
    outC("q").textContent = lv.q;
    stat("非可逆：品質", lv.q); stat("非可逆：データ量", `${kb(before)}→約${kb(lv.res.bits)} KB`); stat("非可逆：圧縮率", (lv.res.bits / before * 100).toFixed(1) + " %"); stat("非可逆：元と同じ色の画素", (same / (N * N) * 100).toFixed(1) + " %");
    outC("cap").textContent = lv.view === "comp" ? "圧縮して展開した画像" : "元との差×4（灰色＝差なし）";
    outC("lossy").innerHTML = `圧縮前：128×128画素 × 24ビット ＝ ${before.toLocaleString()}ビット ＝ <b>${kb(before)}KB</b><br>
      圧縮後（目安）：約 ${lv.res.bits.toLocaleString()}ビット ＝ <b>約 ${kb(lv.res.bits)}KB</b>　圧縮率 約 <b>${(lv.res.bits / before * 100).toFixed(1)}%</b><br>
      展開した画像のうち、元と完全に同じ色の画素：<b>${(same / (N * N) * 100).toFixed(1)}%</b>（色のずれ最大 ${maxE}）
      <br><span class="muted" style="font-size:13px">1KB＝1000バイトとして計算。品質を100にしても、細部を丸める計算をするので完全には元に戻らない。</span>`;
  }
  C.addEventListener("input", e => { const k = e.target.dataset.k; if (k === "q") lv.q = +e.target.value; if (k === "zoom") lv.zoom = e.target.checked; paintC(); simEvent(meta.id, "operate", { k, v: lv.q }); });
  C.querySelector(".seg").addEventListener("click", e => { const v = e.target.closest("[data-v]")?.dataset.v; if (!v) return; lv.view = v; C.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); paintC(); });
  note(C, "8×8画素のブロックごとに、明るさと色の変化を「ゆるやかな成分」と「細かい成分」に分け、人が気づきにくい細かい成分ほど粗く丸めて（多くを0にして）捨てています。品質を下げるとブロックの境目が見え（ブロックノイズ）、文字の周りがにじみます。実際の JPEG は色の情報をさらに間引いたり、ハフマン符号などで仕上げたりします。データ量は目安の見積もりです。");

  // ================= ミッション（条件変更の段階で出す） =================
  const msHost = document.createElement("div"); msHost.hidden = true; left.insertBefore(msHost, C);
  const NBLK = 32;
  const MS = missionPanel(msHost, meta.id, [
    { id: "rle", title: "ランレングス設計士", goal: `上の16×8の絵を描き変えて、<b>黒をちょうど${NBLK}画素</b>使った絵を、ランレングス圧縮で<b>できるだけ小さく</b>する。回数のビット数（3/4ビット）も選べる。最小のビット数ほど高得点（2回目から1回ごとに−5点）。`, stars: [70, 85, 100] },
    { id: "huff", title: "ハフマンで半分に", goal: "ハフマン符号の文字列を<b>ちょうど16文字・4種類以上</b>にして、固定長に対する圧縮率をできるだけ小さく（50%で満点）。文字の種類の数と出現回数のかたよりがカギ（2回目から1回ごとに−5点）。", stars: [50, 80, 100] },
  ]);
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  mc.innerHTML = `<div class="callout" data-m="live" style="font-size:13.5px"></div>
    <div class="row"><button class="btn sm" data-m="rle" style="min-height:44px">今の絵で「ランレングス」に提出</button><button class="btn sm ghost" data-m="huff" style="min-height:44px">今の文字列で「ハフマン」に提出</button></div>`;
  const tryN = mid => { const g = get().game; g.tries = g.tries || {}; const k = meta.id + "|" + mid; g.tries[k] = (g.tries[k] || 0) + 1; save(); return g.tries[k]; };
  const blacks = () => st.grid.flat().filter(v => v).length;
  function msLive() {
    if (msHost.hidden) return;
    const t = totals(), hs = H ? H.chars.length : 0;
    mc.querySelector('[data-m="live"]').innerHTML = `いまの絵：黒 <b class="mono">${blacks()}</b>画素・圧縮後 <b class="mono">${t.after}ビット</b>（回数${st.nb}ビット）<br>いまの文字列：<b class="mono">${hs}</b>文字・<b class="mono">${H ? H.kinds : 0}</b>種類・ハフマン <b class="mono">${H ? H.huffBits : 0}</b>／固定長 <b class="mono">${H ? H.fixedBits * hs : 0}</b>ビット`;
  }
  mc.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (m !== "rle" && m !== "huff") return;
    const n = tryN(m);
    if (m === "rle") {
      const t = totals(), ok = blacks() === NBLK, best = ROWS * 2 * 5; // 1行16画素は回数4ビット（最大15）でも最低2組 → 8行×2組×5ビット＝80 が下限
      MS.report("rle", ok ? Math.round(100 * best / t.after) - 5 * (n - 1) : 0, ok ? `${t.runs}組×${1 + st.nb}ビット＝${t.after}ビット（圧縮率${t.ratio.toFixed(1)}%・${n}回目）` : `黒が${blacks()}画素（${NBLK}画素ちょうどにする）`);
    } else {
      const ok = H && H.chars.length === 16 && H.kinds >= 4, r = ok ? H.huffBits / (H.fixedBits * 16) * 100 : 100;
      MS.report("huff", ok ? Math.round((100 - r) / 50 * 100) - 5 * (n - 1) : 0, ok ? `${H.kinds}種類：${H.huffBits}／${H.fixedBits * 16}ビット＝${r.toFixed(1)}%（${n}回目）` : "16文字・4種類以上になっていない");
    }
    simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ================= 学習サイクル =================
  const flow = document.createElement("div"); right.appendChild(flow);
  let cycIdx = 0;
  function opA() { if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } }
  (async () => {
    guide(flow, "まず予測。ランレングス圧縮は「同じ色が続く所」をまとめる方法。では…", "think");
    const P1 = { simId: meta.id, type: "predict", q: "白と黒が1画素ずつ交互に並ぶ「市松模様」を、色1ビット＋回数3ビットのランレングス圧縮にかけると、データ量は？",
      choices: ["大きく減る", "少し減る", "元より増える", "変わらない"], answer: 2, k: ["k-run-length"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "左の「市松模様」「大きな図形」などを選び、▶ で1行ずつ数えるようすを観察しよう。マスをタップして絵を描き変えてもよい。");
    await waitPlay(stageA); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "市松模様は1画素ごとに色が変わるので、1画素（1ビット）が「色1ビット＋回数3ビット＝4ビット」になり、元の4倍（圧縮率400%）に増える。");
    await ask(flow, { simId: meta.id, type: "reason", q: "ランレングス圧縮で大きく小さくなるのは、どんなデータ？（プリセットを切り替えて圧縮率を比べよう）",
      choices: ["色が細かく変わるデータ", "同じ値が長く続くデータ", "画素数が多いデータならどれでも", "カラーのデータ"], answer: 1,
      why: "「色と回数」の1組で何画素分もまとめて表せるのは、同じ値が長く続くとき。細かく変わるデータでは組の数が増え、かえって大きくなることもある。", k: ["k-run-length"] });
    cyc.set(4); cycIdx = 4;
    B.style.display = ""; refreshB();
    guide(flow, "連続が少ないデータには別の工夫がある。左の「ハフマン符号」で ▶ を押し、回数の少ない2つをまとめていくようすを見よう。");
    await ask(flow, { simId: meta.id, type: "explain", q: "D＝0、C＝1、B＝10、A＝11 のように短い符号を割り当てると、ビット数は少なくなるが元に戻せない。その理由として最も適切なのは？",
      choices: ["符号が短すぎて0と1が足りないから", "「10」が B なのか「C と D」なのかのように、区切り方が1通りに決まらないから", "文字の出現回数を数え間違えているから", "非可逆圧縮だから"], answer: 1,
      why: "ある符号がほかの符号の先頭部分になっている（1 が 10・11 の先頭）と、0と1の並びをどこで区切るかが決まらない。ハフマン符号は木の葉だけに文字を置くので、どの符号もほかの符号の先頭にならず、1通りに戻せる。", k: ["k-variable-length-code", "k-huffman"] });
    cyc.set(5); cycIdx = 5;
    C.style.display = ""; paintC(); msHost.hidden = false; msLive();
    guide(flow, "条件変更：今度は非可逆圧縮。左の「品質」を下げたり上げたりして、見た目・データ量・「元と同じ色の画素の割合」を比べよう。「失われた差」も見てみよう。");
    await ask(flow, { simId: meta.id, type: "reason", q: "品質10で圧縮した画像を展開したら、ブロック状に崩れていた。品質100で圧縮し直せば元の画像に戻る？",
      choices: ["戻る。品質を上げれば捨てた情報も復元される", "戻らない。一度捨てた細かい情報は、圧縮後のデータのどこにも残っていない", "戻る。展開を2回すればよい", "画像の大きさによる"], answer: 1,
      why: "非可逆圧縮は細かい情報を丸めて捨てることで小さくする。捨てた情報は圧縮後のデータに無いので、あとから品質を上げても戻らない（元の画像を残しておく必要がある）。", k: ["k-lossy"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-run-length">ランレングス圧縮の問題</a><a class="btn sm ghost" href="#/practice/k/k-compression-ratio">圧縮率の問題</a><a class="btn sm ghost" href="#/practice/k/k-lossy">可逆・非可逆の問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "19ビットの白黒データ 0000001111000001111 を「色1ビット＋回数3ビット」でランレングス圧縮した。圧縮率はおよそ何％？",
      choices: ["約 16%", "約 84%", "約 119%", "約 50%"], answer: 1,
      why: "0が6個、1が4個、0が5個、1が4個 の4組。4組×（1＋3）ビット＝16ビット。圧縮率＝16÷19×100≒84%。①は減った割合（3÷19≒16%）と取り違えたもの、③は圧縮前÷圧縮後と逆に割った値。", k: ["k-run-length", "k-compression-ratio"] });
    await ask(flow, { simId: meta.id, type: "apply", q: "会社のロゴ（使う色が少なく、同じ色の部分が広い）を、1画素も劣化させずに小さく保存したい。適した方法は？",
      choices: ["非可逆圧縮（JPEG など）", "可逆圧縮（PNG など）", "画素数を減らして保存", "1画素のビット数を減らして保存"], answer: 1,
      why: "劣化させない＝完全に元に戻せる必要があるので可逆圧縮。同じ色が続く画像は可逆圧縮でもよく縮む。③④や非可逆圧縮は情報を捨てるので元に戻らない。", k: ["k-lossless", "k-file-format-compression"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  refreshA();
  return { destroy() { stageA.destroy(); stageB.destroy(); } };
}
function waitPlay(stage) { return new Promise(res => { const t = setInterval(() => { if (!document.body.contains(stage.el)) { clearInterval(t); return; } if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 300); }); }

/* knowledge ids:
 k-compression            圧縮：意味を保ったままデータ量を減らす
 k-lossless               可逆圧縮：完全に元に戻せる（PNG・GIF・FLAC）
 k-run-length             ランレングス圧縮：連続する値を「値＋回数」に置き換える。連続が少ないと逆に増える
 k-compression-ratio      圧縮率＝圧縮後÷圧縮前×100（小さいほどよく縮む）
 k-variable-length-code   出現頻度に応じた符号割当てと一意に復元できる条件
 k-huffman                ハフマン符号：回数の少ない2つをまとめる木を作り、よく出る文字に短い符号（どの符号も他の符号の先頭にならない）※新規id
 k-lossy                  非可逆圧縮：細部を捨てて大きく縮むが元に戻せない（JPEG・MP3）
 k-file-format-compression 無圧縮・可逆・非可逆の形式の分類
*/
