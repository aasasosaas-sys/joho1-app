// 代表値と散らばり：平均値・中央値・最頻値・分散・標準偏差。点をドラッグすると全部の値が連動して変わる。
// 分散は情報Ⅰの教科書どおり「偏差の二乗の平均（÷データの個数 n）」＝表計算の VAR.P / STDEV.P（Googleスプレッドシートでは VARP / STDEVP）。
import { createStage, tween } from "../core/stage.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";
import { stat as hstat } from "../core/hud.js";

export const meta = {
  id: "stats-basic", title: "代表値と散らばり：平均値・中央値・最頻値・分散・標準偏差", unit: { major: "データ分析", middle: "代表値と散らばり" },
  knowledge: ["k-mean-median-mode", "k-variance-sd", "k-outlier-effect", "k-deviation"], level: 1, threeD: false,
  summary: "数直線の上の点（1人分のデータ）を動かすと、平均値・中央値・最頻値・分散・標準偏差がその場で変わる。偏差を正方形にして、分散が「偏差の二乗の平均」であることを目で確かめる。",
};

const NS = "http://www.w3.org/2000/svg";
const W = 720, H = 720, PAD = 44, VMAX = 60, AXY = 178, ROW0 = 282, ROWH = 14, SQY = 492;
const X = v => PAD + v / VMAX * (W - 2 * PAD);
const fmt = (n, d = 2) => { if (!isFinite(n)) return "—"; const r = Math.round(n * 10 ** d) / 10 ** d; return String(r); };
const INIT = [8, 12, 15, 15, 15, 18, 20, 24, 28];
const OUTV = 60;

export function stats(vals) {
  const n = vals.length, s = [...vals].sort((a, b) => a - b), sum = vals.reduce((a, b) => a + b, 0), mean = sum / n;
  const median = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  const cnt = new Map(); s.forEach(v => cnt.set(v, (cnt.get(v) || 0) + 1));
  const maxc = Math.max(...cnt.values()); const modes = maxc > 1 ? [...cnt].filter(([, c]) => c === maxc).map(([v]) => v) : [];
  const dev = vals.map(v => v - mean), sq = dev.map(d => d * d), variance = sq.reduce((a, b) => a + b, 0) / n;
  return { n, sorted: s, sum, mean, median, modes, maxc, dev, sq, variance, sd: Math.sqrt(variance) };
}

export function mount(el, ctx = {}) {
  let dead = false, nextId = 1, sel = null, phase = 0;
  let data = INIT.map(v => ({ id: nextId++, v }));
  const snaps = { without: null, with: null };
  el.innerHTML = `
    <div class="eyebrow">体験 · データ分析</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- canvas ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  cv.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="数直線上のデータと、偏差・偏差の二乗の図" style="touch-action:none;user-select:none">
    <text x="${PAD}" y="22" font-size="16" font-weight="700" fill="var(--ink)">通学時間（分）— 点1つ＝生徒1人。ドラッグで値を変える</text>
    <g class="band"></g><g class="axis"></g><g class="marks"></g><g class="dots"></g><g class="rows"></g><g class="squares"></g></svg>`;
  const svg = cv.querySelector("svg"), g = k => svg.querySelector("." + k);
  const ctl = document.createElement("div"); ctl.className = "row"; ctl.style.margin = "8px 0";
  ctl.innerHTML = `<button class="btn sm plain" data-a="add" style="min-height:44px">＋ 点を追加</button>
    <button class="btn sm plain" data-a="dec" style="min-height:44px" disabled aria-label="選んだ点を1分減らす">◀ −1</button><button class="btn sm plain" data-a="inc" style="min-height:44px" disabled aria-label="選んだ点を1分増やす">＋1 ▶</button>
    <button class="btn sm plain" data-a="del" style="min-height:44px" disabled>選んだ点を削除</button>
    <button class="btn sm ghost" data-a="out" style="min-height:44px">外れ値（60分の人）を入れる</button>
    <button class="btn sm plain" data-a="reset" style="min-height:44px">はじめのデータに戻す</button>`;
  left.appendChild(ctl);
  const btn = a => ctl.querySelector(`[data-a="${a}"]`);

  // ---- ミッション（条件変更の段階で出す）----
  const msHost = document.createElement("div"); msHost.hidden = true; left.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "keepmed", title: "中央値を守って平均を上げろ", goal: "はじめの9人のデータから<b>1人だけ</b>値を変えて、<b>中央値15のまま</b>平均値をできるだけ大きく。どの人を動かすかがカギ。", stars: [50, 80, 100] },
    { id: "tight", title: "条件つきで散らばりを最小に", goal: "<b>9人</b>・平均値<b>20</b>・中央値<b>15</b>・最頻値<b>15だけ</b>を全部満たし、標準偏差をできるだけ小さく（理論上の最小に近いほど高得点）。", stars: [50, 80, 97] },
  ]);
  const msBtns = document.createElement("div"); msBtns.className = "row"; msBtns.style.margin = "6px 0";
  msBtns.innerHTML = `<button class="btn sm" data-m="keepmed" style="min-height:44px">「中央値を守って…」を判定</button><button class="btn sm" data-m="tight" style="min-height:44px">「散らばりを最小に」を判定</button>`;
  msHost.appendChild(msBtns);
  msBtns.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return;
    const vals = data.map(d => d.v), S = stats(vals);
    if (m === "keepmed") {
      if (S.n !== 9 || data.some(d => d.id === "out")) return MS.report(m, 0, "9人（外れ値なし）で挑戦しよう");
      const rest = [...INIT]; let extra = 0, nv = null; vals.forEach(v => { const i = rest.indexOf(v); if (i >= 0) rest.splice(i, 1); else { extra++; nv = v; } });
      if (extra !== 1) return MS.report(m, 0, extra === 0 ? "まだ誰も変えていない" : `${extra}人変えている（1人だけ）`);
      if (S.median !== 15) return MS.report(m, 0, `中央値が ${fmt(S.median)} に変わった`);
      const up = S.sum - INIT.reduce((a, b) => a + b, 0);
      MS.report(m, Math.max(0, Math.round(100 * up / 42)), `${rest[0]}分の人→${nv}分・平均 ${fmt(S.mean)}（+${fmt(up / 9)}）`);
    } else {
      const miss = [S.n === 9 ? "" : "9人", S.mean === 20 ? "" : "平均20", S.median === 15 ? "" : "中央値15", S.modes.length === 1 && S.modes[0] === 15 ? "" : "最頻値15だけ"].filter(Boolean);
      if (miss.length) return MS.report(m, 0, "未達：" + miss.join("・"));
      MS.report(m, Math.round(Math.min(100, 100 * Math.sqrt(282 / 9) / S.sd)), `標準偏差 ${fmt(S.sd)}`);
    }
    simEvent(meta.id, "operate", { k: "mission", m });
  });

  function drawAxis() {
    let h = `<line x1="${PAD}" x2="${W - PAD}" y1="${AXY}" y2="${AXY}" stroke="var(--ink2)" stroke-width="2"/>`;
    for (let v = 0; v <= VMAX; v += 5) h += `<line x1="${X(v)}" x2="${X(v)}" y1="${AXY}" y2="${AXY + (v % 10 ? 4 : 8)}" stroke="var(--ink2)"/>${v % 10 ? "" : `<text x="${X(v)}" y="${AXY + 24}" font-size="13" text-anchor="middle" fill="var(--ink2)" font-family="var(--mono)">${v}</text>`}`;
    g("axis").innerHTML = h;
  }

  // 積み上げ位置（同じ値は上に積む）
  function layout() {
    const seen = new Map();
    return [...data].sort((a, b) => a.v - b.v || a.id - b.id).map(d => { const k = seen.get(d.v) || 0; seen.set(d.v, k + 1); return { d, k }; });
  }
  const dotEls = new Map();
  function drawDots(S) {
    const L = layout(), gd = g("dots"), keep = new Set();
    const rank = new Map(L.map((o, i) => [o.d.id, i + 1]));
    L.forEach(({ d, k }) => {
      keep.add(d.id);
      let e = dotEls.get(d.id);
      if (!e) {
        e = document.createElementNS(NS, "g"); e.dataset.id = d.id; e.style.cursor = "grab";
        const c = char("data", { size: 30, title: "データ（生徒1人の値）" }); c.setAttribute("x", -15); c.setAttribute("y", -30);
        e.innerHTML = `<rect class="hit" x="-17" y="-44" width="34" height="56" fill="transparent"/><circle class="selring" cx="0" cy="-14" r="19" fill="none" stroke="var(--info)" stroke-width="3" opacity="0"/>`;
        e.appendChild(c); e.insertAdjacentHTML("beforeend", `<text class="rk" x="0" y="-34" font-size="12" text-anchor="middle" fill="var(--info)" font-family="var(--mono)"></text><text class="vl" x="0" y="-34" font-size="12.5" text-anchor="middle" fill="var(--ink2)" font-family="var(--mono)"></text>`);
        gd.appendChild(e); dotEls.set(d.id, e);
      }
      e.setAttribute("transform", `translate(${X(d.v)} ${AXY - 2 - k * 27})`);
      e.querySelector(".selring").setAttribute("opacity", sel === d.id ? 1 : 0);
      const top = !L.some(o => o.d.v === d.v && o.k > k);
      const same = L.filter(o => o.d.v === d.v).map(o => rank.get(o.d.id));
      e.querySelector(".rk").textContent = phase >= 2 && top ? (same.length > 1 ? `${same[0]}〜${same[same.length - 1]}番` : rank.get(d.id) + "番") : "";
      e.querySelector(".vl").textContent = phase < 2 && top ? d.v : "";
    });
    for (const [id, e] of dotEls) if (!keep.has(id)) { e.remove(); dotEls.delete(id); }
  }

  // phase: 0 点のみ 1 平均 2 中央値 3 最頻値 4 偏差 5 偏差² 6 分散 7 標準偏差。p は最新フェーズの進み具合(0..1)
  function draw(ph = phase, p = 1) {
    phase = ph;
    const S = stats(data.map(d => d.v));
    hstat("データ数 n", S.n + " 個"); hstat("合計", S.sum); hstat("平均値", +S.mean.toFixed(2)); hstat("中央値", S.median);
    hstat("最頻値", S.modes.length ? S.modes.join(", ") : "なし"); hstat("範囲", S.sorted[S.n - 1] - S.sorted[0]);
    hstat("分散", +S.variance.toFixed(2)); hstat("標準偏差", +S.sd.toFixed(2));
    drawDots(S);
    // marks
    let m = "";
    if (ph >= 1) {
      const mx = ph === 1 ? X(0) + (X(S.mean) - X(0)) * p : X(S.mean);
      m += `<path d="M${mx} ${AXY + 30} l-11 20 h22z" fill="var(--accent)"/><text x="${mx}" y="${AXY + 66}" font-size="13.5" text-anchor="middle" fill="var(--accent)" font-weight="700">平均値 ${fmt(S.mean)}</text>`;
      if (ph >= 4) m += `<line x1="${X(S.mean)}" x2="${X(S.mean)}" y1="${ROW0 - 2}" y2="${ROW0 + S.n * ROWH + 4}" stroke="var(--accent)" stroke-dasharray="4 3"/>`;
    }
    if (ph >= 2) m += `<line x1="${X(S.median)}" x2="${X(S.median)}" y1="34" y2="${AXY}" stroke="var(--info)" stroke-width="2" stroke-dasharray="6 4" opacity="${ph === 2 ? p : 1}"/><text x="${X(S.median)}" y="48" font-size="13.5" text-anchor="${X(S.median) > W - 120 ? "end" : "start"}" dx="${X(S.median) > W - 120 ? -4 : 4}" fill="var(--info)" font-weight="700" opacity="${ph === 2 ? p : 1}">中央値 ${fmt(S.median)}</text>`;
    if (ph >= 3) {
      if (S.modes.length) S.modes.forEach(v => { const h = S.maxc * 27 + 8; m += `<rect x="${X(v) - 19}" y="${AXY - h}" width="38" height="${h}" rx="8" fill="none" stroke="var(--warm)" stroke-width="2.5" opacity="${ph === 3 ? p : 1}"/><text x="${X(v) + (X(v) > W - 140 ? -22 : 22)}" y="${AXY - h + 14}" font-size="13.5" text-anchor="${X(v) > W - 140 ? "end" : "start"}" fill="var(--warm)" font-weight="700">最頻値 ${v}</text>`; });
      else m += `<text x="${W - PAD}" y="70" font-size="13" text-anchor="end" fill="var(--warm)">どの値も1回ずつ → 最頻値は1つに決まらない</text>`;
    }
    g("marks").innerHTML = m;
    // 偏差の棒（小さい順に1行ずつ）
    let r = "";
    if (ph >= 4) {
      const L = layout();
      r += `<text x="${PAD}" y="${ROW0 - 8}" font-size="14" fill="var(--ink)" font-weight="700">偏差 ＝ 値 − 平均値（右向き＝正、左向き＝負）</text>`;
      L.forEach(({ d }, i) => {
        const y = ROW0 + i * ROWH + 6, dv = d.v - S.mean, x0 = X(S.mean), x1 = x0 + (X(d.v) - x0) * (ph === 4 ? p : 1);
        r += `<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" stroke="${dv >= 0 ? "var(--info)" : "var(--warm)"}" stroke-width="7" stroke-linecap="butt"/><circle cx="${X(d.v)}" cy="${y}" r="2.5" fill="var(--ink2)"/>
          <text x="${dv >= 0 ? (Math.max(x1, x0) > W - 50 ? Math.max(x1, x0) - 4 : Math.max(x1, x0) + 6) : Math.min(x1, x0) - 6}" y="${y + (dv >= 0 && Math.max(x1, x0) > W - 50 ? -5 : 4)}" font-size="11.5" text-anchor="${dv >= 0 ? (Math.max(x1, x0) > W - 50 ? "end" : "start") : "end"}" fill="var(--ink2)" font-family="var(--mono)">${dv >= 0 ? "+" : ""}${fmt(dv, 1)}</text>`;
      });
      const dsum = S.dev.reduce((a, b) => a + b, 0); r += `<text x="${W - PAD}" y="${ROW0 - 8}" font-size="12" text-anchor="end" fill="var(--ink2)">偏差の合計 ＝ ${Math.abs(dsum) < 1e-9 ? 0 : fmt(dsum, 6)}</text>`;
    }
    g("rows").innerHTML = r;
    // 正方形（偏差の二乗）
    let q = "";
    if (ph >= 5) {
      const L = layout(), maxA = Math.max(1e-9, ...S.dev.map(Math.abs)), XL = W - PAD - 180, YMAX = H - 26;
      // 正方形を左から並べ、入りきる最大の縮尺を探す
      const pack = SIDE => { const sc = SIDE / maxA; let x = PAD, y = SQY + 4, rowH = 0; const pos = [];
        for (const { d } of L) { const sd = Math.abs(d.v - S.mean) * sc, wd = Math.max(sd, 34); if (x + wd > XL) { x = PAD; y += rowH + 20; rowH = 0; } pos.push({ d, x, y, sd }); x += wd + 10; rowH = Math.max(rowH, sd); }
        return { pos, sc, ok: y + rowH + 16 <= YMAX }; };
      let P = null; for (let SIDE = 120; SIDE >= 16; SIDE *= .92) { P = pack(SIDE); if (P.ok) break; }
      const sc = P.sc;
      q += `<text x="${PAD}" y="${SQY - 12}" font-size="14" fill="var(--ink)" font-weight="700">偏差の二乗 ＝ 一辺が |偏差| の正方形の面積</text>`;
      const rowBottom = new Map(); P.pos.forEach(o => rowBottom.set(o.y, Math.max(rowBottom.get(o.y) || 0, o.sd)));
      P.pos.forEach(({ d, x, y, sd }) => {
        const dv = d.v - S.mean, s = sd * (ph === 5 ? p : 1), yb = y + rowBottom.get(y);
        q += `<rect x="${x}" y="${yb - s}" width="${s}" height="${s}" fill="${dv >= 0 ? "var(--info-soft)" : "var(--warm-soft)"}" stroke="${dv >= 0 ? "var(--info)" : "var(--warm)"}" stroke-width="1.5" opacity="${ph >= 6 ? .55 : 1}"/>
          <text x="${x}" y="${yb + 14}" font-size="12" fill="var(--ink2)" font-family="var(--mono)">${fmt(dv * dv, 1)}</text>`;
      });
      if (ph >= 6) {
        const pv = ph === 6 ? p : 1, s = S.sd * sc * pv, x = W - PAD - 160, yb = SQY + 36 + S.sd * sc;
        q += `<line x1="${x - 14}" x2="${x - 14}" y1="${SQY - 6}" y2="${H - 26}" stroke="var(--line)"/>
          <text x="${x}" y="${SQY + 4}" font-size="14" fill="var(--accent)" font-weight="700">分散 ＝ 面積の平均</text>
          <text x="${x}" y="${SQY + 21}" font-size="13" fill="var(--ink2)" font-family="var(--mono)">${fmt(S.sq.reduce((a, b) => a + b, 0), 1)} ÷ ${S.n} ＝ ${fmt(S.variance)}</text>
          <rect x="${x}" y="${yb - s}" width="${s}" height="${s}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>`;
        if (ph >= 7) q += `<line x1="${x}" x2="${x + s}" y1="${yb + 6}" y2="${yb + 6}" stroke="var(--accent)" stroke-width="4"/><text x="${x}" y="${yb + 24}" font-size="14" fill="var(--accent)" font-weight="700">一辺 ＝ 標準偏差 ${fmt(S.sd)}</text><text x="${x}" y="${yb + 40}" font-size="12.5" fill="var(--ink2)">（√分散。単位は「分」に戻る）</text><text x="${x}" y="${yb + 56}" font-size="12.5" fill="var(--ink2)">数直線の帯＝平均値±標準偏差</text>`;
      }
      q += `<text x="${PAD}" y="${H - 8}" font-size="12" fill="var(--ink2)">正方形は見やすさのため縮尺を自動で合わせている（大小の比べ方は正しい）</text>`;
    }
    g("squares").innerHTML = q;
    // 平均±標準偏差の帯
    g("band").innerHTML = ph >= 7 ? (() => { const k = ph === 7 ? p : 1, a = X(S.mean - S.sd * k), b = X(S.mean + S.sd * k); return `<rect x="${a}" y="${AXY - 112}" width="${Math.max(0, b - a)}" height="112" fill="var(--accent-soft)" opacity=".75"/><text x="${a + 4}" y="${AXY - 98}" font-size="12" fill="var(--accent)">−SD</text><text x="${b - 4}" y="${AXY - 98}" font-size="12" text-anchor="end" fill="var(--accent)">+SD</text>`; })() : "";
    updateNums(S);
  }

  // ---- drag / select ----
  let drag = null;
  const toV = ev => { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); return Math.max(0, Math.min(VMAX, Math.round((p.x - PAD) / (W - 2 * PAD) * VMAX))); };
  svg.addEventListener("pointerdown", e => {
    const gEl = e.target.closest("g[data-id]"); if (!gEl) return;
    const id = gEl.dataset.id === "out" ? "out" : +gEl.dataset.id;
    drag = { id, moved: false, v0: data.find(d => d.id === id).v }; try { svg.setPointerCapture(e.pointerId); } catch {} e.preventDefault();
  });
  svg.addEventListener("pointermove", e => {
    if (!drag) return; const d = data.find(x => x.id === drag.id); const v = toV(e);
    if (v !== d.v) { d.v = v; drag.moved = true; draw(phase); }
  });
  const endDrag = () => {
    if (!drag) return;
    if (!drag.moved) { sel = sel === drag.id ? null : drag.id; syncBtns(); draw(phase); }
    else { simEvent(meta.id, "operate", { k: "drag", v: data.find(x => x.id === drag.id).v }); touched(); }
    drag = null;
  };
  svg.addEventListener("pointerup", endDrag); svg.addEventListener("pointercancel", endDrag);
  // キーボード操作（選んだ点を ← → で動かす）
  svg.tabIndex = 0;
  svg.addEventListener("keydown", e => {
    if (sel == null) return; const d = data.find(x => x.id === sel); if (!d) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { d.v = Math.max(0, Math.min(VMAX, d.v + (e.key === "ArrowLeft" ? -1 : 1))); draw(phase); touched(); e.preventDefault(); }
  });

  ctl.addEventListener("click", e => {
    const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
    if (a === "add") { if (data.filter(d => d.id !== "out").length >= 12) return toastIn("点は12個まで（外れ値を除く）"); const id = nextId++; data.push({ id, v: 30 }); sel = id; }
    if (a === "del" && sel != null && data.length > 3) { data = data.filter(d => d.id !== sel); sel = null; }
    if ((a === "dec" || a === "inc") && sel != null) { const d = data.find(x => x.id === sel); if (d) d.v = Math.max(0, Math.min(VMAX, d.v + (a === "dec" ? -1 : 1))); }
    if (a === "out") {
      const has = data.some(d => d.id === "out"), cur = stats(data.map(d => d.v));
      if (has) { data = data.filter(d => d.id !== "out"); } else { snaps.without = cur; data.push({ id: "out", v: OUTV }); snaps.with = stats(data.map(d => d.v)); outlierTried = true; }
      btn("out").textContent = has ? "外れ値（60分の人）を入れる" : "外れ値を取り除く";
    }
    if (a === "reset") { data = INIT.map(v => ({ id: nextId++, v })); sel = null; btn("out").textContent = "外れ値（60分の人）を入れる"; }
    syncBtns();
    draw(phase); touched(); simEvent(meta.id, "operate", { k: a, n: data.length });
  });
  function syncBtns() { btn("del").disabled = sel == null || data.length <= 3 || !data.some(d => d.id === sel); btn("dec").disabled = btn("inc").disabled = sel == null || !data.some(d => d.id === sel); }
  function toastIn(t) { const d = document.createElement("div"); d.className = "callout warm"; d.textContent = t; left.appendChild(d); setTimeout(() => d.remove(), 2200); }

  // ---- numbers panel ----
  const nums = document.createElement("div"); nums.className = "panel"; nums.style.marginTop = "var(--gap)";
  function updateNums(S) {
    const vals = data.map(d => d.v), list = S.sorted.join(", ");
    const mid = S.n % 2 ? `${(S.n + 1) / 2}番目の値 ＝ ${fmt(S.median)}` : `${S.n / 2}番目と${S.n / 2 + 1}番目の平均 ＝ (${S.sorted[S.n / 2 - 1]} ＋ ${S.sorted[S.n / 2]}) ÷ 2 ＝ ${fmt(S.median)}`;
    nums.innerHTML = `<h3 style="margin-top:0">今のデータで計算（n ＝ ${S.n}）</h3>
      <p class="mono" style="font-size:13px;margin:.2em 0">小さい順：${list}</p>
      <div class="kpi" style="margin:8px 0">
        <div><span>平均値</span><b style="color:var(--accent)">${fmt(S.mean)}</b></div>
        <div><span>中央値</span><b style="color:var(--info)">${fmt(S.median)}</b></div>
        <div><span>最頻値</span><b style="color:var(--warm)">${S.modes.length ? S.modes.join(", ") : "—"}</b></div>
        <div><span>分散</span><b>${fmt(S.variance)}</b></div>
        <div><span>標準偏差</span><b>${fmt(S.sd)}</b></div></div>
      <div style="font-size:13.5px;line-height:1.8">
      <div><b>平均値</b> ＝ 合計 ÷ 個数 ＝ <span class="mono">${S.sum} ÷ ${S.n} ＝ ${fmt(S.mean)}</span></div>
      <div><b>中央値</b> ＝ 小さい順で真ん中：<span class="mono">${mid}</span></div>
      <div><b>最頻値</b> ＝ いちばん多く出る値：${S.modes.length ? `<span class="mono">${S.modes.join(", ")}（${S.maxc}回）</span>` : "どの値も1回ずつで、1つに決まらない"}</div>
      <div><b>分散</b> ＝ 偏差の二乗の和 ÷ n ＝ <span class="mono">${fmt(S.sq.reduce((a, b) => a + b, 0))} ÷ ${S.n} ＝ ${fmt(S.variance)}</span></div>
      <div><b>標準偏差</b> ＝ √分散 ＝ <span class="mono">√${fmt(S.variance)} ≒ ${fmt(S.sd)}</span></div></div>
      ${snaps.without && snaps.with ? `<hr><h3>外れ値の影響（60分の人を入れる前→後）</h3>
      <table style="width:100%;font-size:13.5px;border-collapse:collapse" class="mono">
        <tr><th style="text-align:left">指標</th><th>入れる前</th><th>入れた後</th><th>変化</th></tr>
        ${[["平均値", "mean"], ["中央値", "median"], ["標準偏差", "sd"]].map(([l, k]) => `<tr style="border-top:1px solid var(--line)"><td style="font-family:var(--font)">${l}</td><td style="text-align:center">${fmt(snaps.without[k])}</td><td style="text-align:center">${fmt(snaps.with[k])}</td><td style="text-align:center"><b>${snaps.with[k] - snaps.without[k] >= 0 ? "+" : ""}${fmt(snaps.with[k] - snaps.without[k])}</b></td></tr>`).join("")}
      </table>` : ""}`;
    void vals;
  }

  // ---- stage（観察：計算の手順を1つずつ）----
  const obs = document.createElement("div"); left.appendChild(obs);
  const PH = [
    ["平均値：全部足して個数で割る（数直線がつり合う位置＝支点）", 1, 700],
    ["中央値：小さい順に番号をつけ、真ん中の値を見る", 2, 500],
    ["最頻値：いちばん多く積み重なっている値", 3, 400],
    ["偏差：それぞれの値 − 平均値（合計は必ず0）", 4, 700],
    ["偏差を二乗：一辺が|偏差|の正方形の面積にする", 5, 700],
    ["分散：正方形の面積の平均（÷個数）", 6, 700],
    ["標準偏差：分散の正の平方根＝平均の正方形の一辺", 7, 600],
  ];
  const stage = createStage(obs, {
    reset() { draw(0); },
    steps: PH.map(([label, k, ms]) => ({ label, run: async () => { await tween(ms, p => draw(k, p), stage); draw(k); }, snap: () => draw(k) })),
  });
  left.appendChild(legend(["data"])).querySelector("span").innerHTML = "<b>データ</b> … 生徒1人分の通学時間（1つの値）。横の位置が値。ドラッグで値を変えられる（タップで選んで「◀ −1」「＋1 ▶」や ← → キーでも動く）";
  const lg2 = document.createElement("div"); lg2.className = "legend"; lg2.innerHTML = `<div class="lg"><svg width="28" height="20" viewBox="0 0 28 20"><path d="M14 2 l-10 16 h20z" fill="var(--accent)"/></svg><span><b>▲ 平均値</b> … 数直線を板と見たとき、つり合う支点の位置（偏差の合計が0になる点）</span></div>`; left.appendChild(lg2);
  note(left, "点は「重さが同じおもり」、平均値は「つり合う支点」として描いています（偏差の合計が0になる位置＝つり合いの位置、という意味で正確な対応です）。分散は情報Ⅰの教科書どおり <b>偏差の二乗の和 ÷ データの個数 n</b>（表計算の VAR.P / STDEV.P、Googleスプレッドシートでは VARP / STDEVP）。標本から母集団を推定するときに使う n−1 で割る値（VAR.S / STDEV.S）とは別物です。");
  right.appendChild(nums);

  // ---- learning cycle ----
  const flow = document.createElement("div"); right.insertBefore(flow, nums);
  let cycIdx = 0, outlierTried = false, lastTouch = 0;
  function touched() { lastTouch = Date.now(); if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } if (cycIdx >= 5) cyc.set(Math.max(cycIdx, 5)); }
  const waitFor = f => new Promise(res => { const t = setInterval(() => { if (dead) return clearInterval(t); if (f()) { clearInterval(t); res(); } }, 300); });
  (async () => {
    guide(flow, "まず予測。9人の通学時間に、<b>1人だけ60分</b>の人が加わると、平均値と中央値はどうなる？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "通学時間（8〜28分の9人）に、60分の人が1人加わると？",
      choices: ["平均値も中央値も同じくらい大きくなる", "平均値は大きく動くが、中央値はあまり動かない", "中央値は大きく動くが、平均値はあまり動かない", "どちらもほとんど変わらない"], answer: 1, k: ["k-outlier-effect"] };
    await ask(flow, P1); if (dead) return;
    cyc.set(1); cycIdx = 1;
    guide(flow, "図の下の ▶（またはコマ送り ▶|）で、平均値→中央値→最頻値→偏差→分散→標準偏差 の求め方を1つずつ見よう。見終わったら「外れ値（60分の人）を入れる」を押して、「今のデータで計算」の表で変化を確かめよう。");
    await waitFor(() => stage.i >= stage.steps.length); if (dead) return;
    cyc.set(2); cycIdx = 2;
    if (!outlierTried) { guide(flow, "次は「外れ値（60分の人）を入れる」を押してみよう。点（データ）の動きと、▲平均値・中央値の線の動きに注目。"); await waitFor(() => outlierTried); if (dead) return; }
    cyc.set(3); cycIdx = 3;
    const w = snaps.with, wo = snaps.without;
    revealPredict(flow, P1, `いまのデータでは 平均値 ${fmt(wo.mean)}→${fmt(w.mean)}（${fmt(w.mean - wo.mean)}増）、中央値 ${fmt(wo.median)}→${fmt(w.median)}。平均値は全部の値の合計を使うので1つの大きな値に引っぱられるが、中央値は「真ん中の順位の値」なので端の値がどれだけ大きくても、順番が1つずれる分しか動かない。`);
    await ask(flow, { simId: meta.id, type: "reason", q: "分散を求めるとき、偏差をそのまま平均せず「二乗してから」平均するのはなぜ？（図の「偏差の合計」を見よう）",
      choices: ["偏差をそのまま足すと、正と負が打ち消し合って合計が必ず0になり、散らばりを表せないから", "二乗すると計算が速くなるから", "二乗すると値の単位が元と同じになるから", "二乗すると中央値と同じ値になるから"], answer: 0,
      why: "平均値は偏差の合計が0になる位置（つり合いの支点）。だから偏差の平均は常に0。二乗すると全部0以上になり、平均から遠い値ほど大きく効く。単位は「分²」になるので、元の単位に戻すため平方根をとったのが標準偏差。", k: ["k-variance-sd", "k-deviation"] });
    if (dead) return; cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "「外れ値を含むデータの代表値として、平均値より中央値が適していることがある」。その根拠として正しい文は？",
      choices: ["中央値は全データの合計を使うので、外れ値の影響を打ち消せるから", "中央値は小さい順に並べた真ん中の値で、端の値の大きさそのものは使わないから", "中央値は必ず平均値より小さくなるから", "中央値は最も多く出る値なので、多数派を表すから"], answer: 1,
      why: "中央値は「順位が真ん中の値」。外れ値がどれほど大きくても、使われるのは順位だけ。平均値は合計を使うので外れ値の大きさがそのまま効く。④は最頻値の説明。", k: ["k-mean-median-mode", "k-outlier-effect"] });
    if (dead) return; cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "左の図の下に<b>ミッション</b>が出た。平均値と中央値のちがいを使って挑戦しよう。");
    guide(flow, "条件変更の実験：<b>標準偏差を 0</b> にしてみよう（点をドラッグ）。できたら、その状態から1つだけ点を遠くに動かすと分散がどう増えるか見よう。");
    const sk = document.createElement("button"); sk.className = "btn sm ghost"; sk.textContent = "この実験をとばす"; sk.style.minHeight = "44px"; flow.appendChild(sk);
    let skipped = false; sk.onclick = () => { skipped = true; };
    await waitFor(() => skipped || stats(data.map(d => d.v)).variance === 0); sk.remove(); if (dead) return;
    const ok0 = document.createElement("div"); ok0.className = "callout " + (skipped ? "" : "ok");
    ok0.innerHTML = skipped ? "（とばしました）全員が同じ値なら偏差はすべて0、正方形もすべて面積0なので、分散も標準偏差も0になります。" : "できた！全員が同じ値 → 偏差がすべて0 → 正方形の面積もすべて0 → 分散 0、標準偏差 0。散らばりがない状態です。";
    flow.appendChild(ok0); simEvent(meta.id, "operate", { k: "sd0", skipped });
    await ask(flow, { simId: meta.id, type: "apply", q: "データ 2, 4, 4, 6, 9 の分散は？（図でこの5つを作って確かめてもよい）",
      choices: ["2.37", "5", "5.6", "28"], answer: 2,
      why: "平均値 ＝ 25÷5 ＝ 5。偏差 −3, −1, −1, 1, 4 → 二乗 9, 1, 1, 1, 16 → 和 28 → 28÷5 ＝ 5.6。2.37 は標準偏差（√5.6）、28 は二乗の和、5 は平均値。", k: ["k-variance-sd"] });
    if (dead) return; cyc.set(6); cycIdx = 6;
    await ask(flow, { simId: meta.id, type: "apply", q: "全員の通学時間がそろって10分ずつ長くなった（全データに＋10）。平均値と標準偏差はどうなる？",
      choices: ["平均値も標準偏差も10増える", "平均値は10増え、標準偏差は変わらない", "平均値は変わらず、標準偏差が10増える", "どちらも変わらない"], answer: 1,
      why: "全部の点が同じだけ右に動くので、支点（平均値）も10右に動く。各値と平均の差（偏差）は変わらないので、正方形も分散・標準偏差も変わらない。図で全部の点を同じだけ動かして確かめよう。", k: ["k-variance-sd", "k-deviation"] });
    if (dead) return; cyc.set(7); cycIdx = 7;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題・応用</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-mean-median-mode">代表値の問題</a><a class="btn sm ghost" href="#/practice/k/k-variance-sd">分散・標準偏差の問題</a><a class="btn sm ghost" href="#/practice/k/k-outlier-effect">外れ値の問題</a></div>`;
    flow.appendChild(rel); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  drawAxis(); draw(0);
  return { destroy() { dead = true; stage.destroy(); } };
}

// knowledge ids:
// k-mean-median-mode  代表値（平均値・中央値・最頻値）の求め方と使い分け
// k-variance-sd       分散＝偏差の二乗の平均（÷n）、標準偏差＝√分散。散らばりの大きさ
// k-outlier-effect    外れ値は平均値・分散を大きく動かすが、中央値への影響は小さい
// k-deviation         偏差＝値−平均値。偏差の合計は常に0（新規）
