// 情報デザイン：可視化（目的に合う表・グラフ）・抽象化（ピクトグラム）・構造化（見出し・表）。
// 3つの表現手法をそれぞれ 予測→操作→観察→理由→説明→条件変更→関連問題→応用 で体験する。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "design-visual", title: "情報の可視化・抽象化・構造化", unit: { major: "情報デザイン", middle: "可視化・構造化" },
  knowledge: ["k-information-design", "k-visualization", "k-chart-choice", "k-graph-axis-trick", "k-pie-misuse", "k-abstraction", "k-pictogram", "k-structuring"],
  level: 1, threeD: false,
  summary: "同じ数値を表・棒・帯・円・折れ線に変えて「目的に合う見せ方」を確かめ、絵から細部を省いてピクトグラムを作り、ベタ書きの文章を見出し付きの表に整理して探しやすさを測る。",
};

const NSVG = "http://www.w3.org/2000/svg";
const W = 600, H = 360, L = 64, R = 580, T = 30, B = 290;
const DS = {
  A: { name: "分類別の貸出冊数（12月）", unit: "冊", labels: ["文学", "自然科学", "芸術", "社会科学", "歴史", "その他"], vals: [64, 58, 41, 34, 27, 16], whole: true, ordered: false },
  B: { name: "月別の貸出冊数（4〜9月）", unit: "冊", labels: ["4月", "5月", "6月", "7月", "8月", "9月"], vals: [182, 205, 214, 168, 141, 226], whole: false, ordered: true },
  C: { name: "図書室をよく使う目的（複数回答・回答者120人）", unit: "人", labels: ["自習", "本を借りる", "調べもの", "友人と話す", "休憩"], vals: [70, 62, 42, 25, 22], whole: false, ordered: false, multi: 120 },
};
const TYPES = { table: "表", bar: "棒グラフ", line: "折れ線グラフ", band: "帯グラフ", pie: "円グラフ" };
const col = i => `var(--dv${i % 6 + 1})`;
const sum = a => a.reduce((s, v) => s + v, 0);
const lerp = (a, b, p) => a + (b - a) * p;
// 正解の位置が毎回同じにならないよう、問いごとに決まった並べ替えをする（問題文から作る種で毎回同じ順）
function mix(o) {
  let h = 0; for (const ch of o.q) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const idx = o.choices.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  o.answer = idx.indexOf(o.answer); o.choices = idx.map(i => o.choices[i]); return o;
}
const askM = (host, o) => ask(host, mix(o));

const CSS = `
.dvroot{--dv1:#0072B2;--dv2:#E69F00;--dv3:#009E73;--dv4:#CC79A7;--dv5:#56B4E9;--dv6:#D55E00}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .dvroot{--dv1:#3d9be0;--dv5:#8fd0f5}}
:root[data-theme="dark"] .dvroot{--dv1:#3d9be0;--dv5:#8fd0f5}
.dv-sec{border-top:2px solid var(--line);padding-top:10px;margin-top:26px}
.dv-sec>h2{margin-top:.3em}
.dv-ctl{margin-top:10px}
@media (min-width:981px){.dv-left{position:sticky;top:8px;align-self:start;max-height:calc(100vh - 16px);overflow:auto}}
.dv-jump{display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 6px}
.dv-types{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.dv-types button{min-height:44px;padding:4px 0;font-size:13.5px;white-space:nowrap}
.dv-types button[aria-pressed="true"]{outline:3px solid var(--info);outline-offset:1px}
.dv-cap{font-weight:700;margin:2px 0 6px;font-size:15px}
.dv-warn:empty{display:none}
.dv-mini{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end;margin-top:8px}
.dv-mini figure{margin:0;text-align:center;font-size:12px;color:var(--ink2)}
.dv-figwrap{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:200px;padding:8px}
.dv-figwrap svg{display:block;max-width:100%;height:auto}
.dv-doc{border:1px solid var(--line);border-radius:8px;padding:12px 14px;background:var(--surface)}
.dv-doc h4{margin:0 0 6px;font-size:1.05rem}
.dv-p{line-height:2.5;margin:0}
.dv-chip{font:inherit;color:inherit;background:none;border:0;border-bottom:1px dashed var(--line);padding:6px 2px;cursor:pointer;text-align:left;border-radius:4px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.dv-p .dv-chip{display:inline}
.dv-chip:hover{background:var(--surface2)}
.dv-chip.hit{background:var(--ok-soft)} .dv-chip.miss{background:var(--ng-soft)}
.dv-lab{display:none;font-size:11px;padding:0 6px;margin-right:4px;border-radius:99px;background:var(--info-soft);color:var(--info);font-weight:700}
.dv-showlab .dv-lab{display:inline-block}
.dv-grp{margin:6px 0}
.dv-grp>b{display:block;font-size:13px;color:var(--accent)}
.dv-grp .dv-chip,.dv-tbl .dv-chip{display:block;width:100%;min-height:44px;padding:9px 6px;border-bottom:1px solid var(--line)}
.dv-tbl{display:grid;grid-template-columns:5.6em minmax(0,1fr);border:1px solid var(--line);border-radius:6px;overflow:hidden}
.dv-tbl>.th{background:var(--surface2);font-weight:700;padding:8px;border-bottom:1px solid var(--line);font-size:14px}
.dv-tbl>.td{border-bottom:1px solid var(--line);border-left:1px solid var(--line)}
.dv-tbl .dv-chip{border-bottom:0}
.dv-tbl .dv-chip+.dv-chip{border-top:1px dashed var(--line)}
.dv-res{width:100%;border-collapse:collapse;font-size:14px}
.dv-res th,.dv-res td{border-bottom:1px solid var(--line);padding:6px;text-align:right}
.dv-res th:first-child,.dv-res td:first-child{text-align:left}
.dv-taskbtns{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px;margin:8px 0}
`;

export function mount(el, ctx = {}) {
  const timers = [], stages = [];
  let alive = true;
  el.classList.add("dvroot");
  el.innerHTML = `<style>${CSS}</style>
    <div class="eyebrow">体験 · 情報デザイン</div>
    <h1>${meta.title}</h1>
    <p class="lead">${meta.summary}</p>
    <div class="dv-jump" role="navigation" aria-label="パートへ移動">
      <button class="btn sm plain" data-jump="dv-s1">① 可視化：目的に合うグラフ</button>
      <button class="btn sm plain" data-jump="dv-s2">② 抽象化：ピクトグラム</button>
      <button class="btn sm plain" data-jump="dv-s3">③ 構造化：見出しと表</button>
    </div>`;
  el.querySelector(".dv-jump").addEventListener("click", e => { const id = e.target.dataset.jump; if (id) el.querySelector("#" + id)?.scrollIntoView({ behavior: "smooth" }); });

  function section(id, title, sub) {
    const s = document.createElement("section"); s.className = "dv-sec"; s.id = id;
    s.innerHTML = `<h2>${title}</h2><p class="muted" style="margin-top:-.3em">${sub}</p>`;
    el.appendChild(s);
    const cyc = cycleBar(s);
    const grid = document.createElement("div"); grid.className = "split"; s.appendChild(grid);
    const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);
    const flow = document.createElement("div"), ctl = document.createElement("div"); ctl.className = "panel dv-ctl"; right.append(flow);
    left.classList.add("dv-left");
    return { s, cyc, left, right, flow, ctl };
  }
  const waitPlay = stage => new Promise(res => { const t = setInterval(() => { if (!alive) { clearInterval(t); return; } if (stage.i >= stage.steps.length && stage.steps.length) { clearInterval(t); res(); } }, 300); timers.push(t); });
  const linkPanel = (host, links) => { const d = document.createElement("div"); d.className = "panel"; d.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p><div class="row">${links.map(([k, t], i) => `<a class="btn sm ${i ? "ghost" : ""}" href="#/practice/k/${k}">${t}</a>`).join("")}</div>`; host.appendChild(d); };
  const finished = new Set();
  const finish = part => { finished.add(part); if (finished.size === 3) simEvent(meta.id, "done"); };

  /* =====================================================================
     ① 可視化：同じ数値を 表・棒・帯・円・折れ線 に
     ===================================================================== */
  const P1s = section("dv-s1", "① 可視化：目的に合う表・グラフを選ぶ", "同じ数値でも、見せ方によって読み取りやすい情報が変わる。");
  const g1 = { ds: "A", yMin: 0, view: "table" };
  P1s.left.insertAdjacentHTML("beforeend", `<div class="dv-cap" aria-live="polite"></div>
    <div class="canvas"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="表・グラフの表示"></svg></div>
    <div class="callout warm dv-warn" aria-live="polite"></div><div class="muted dv-ratio" style="font-size:13px"></div>`);
  const svg1 = P1s.left.querySelector("svg"), cap1 = P1s.left.querySelector(".dv-cap"), warn1 = P1s.left.querySelector(".dv-warn"), ratio1 = P1s.left.querySelector(".dv-ratio");

  function scale(ds) {
    const max = Math.max(...ds.vals), step = max > 150 ? 50 : 10;
    return { yMax: Math.ceil(max * 1.08 / step) * step, sliderMax: Math.floor(Math.min(...ds.vals) * 0.95 / 10) * 10 };
  }
  const geo = () => {
    const ds = DS[g1.ds], n = ds.vals.length, slot = (R - L) / n, bw = slot * 0.6, { yMax } = scale(ds), yMin = g1.yMin;
    const Y = v => B - (Math.max(v, yMin) - yMin) / (yMax - yMin) * (B - T);
    return { ds, n, slot, bw, yMax, yMin, Y, bx: i => L + slot * i + (slot - bw) / 2, cx: i => L + slot * (i + 0.5), total: sum(ds.vals) };
  };
  const niceStep = x => [5, 10, 20, 25, 50, 100].find(s => s >= x) || 100;
  function axisSVG(G, op = 1) {
    const ts = niceStep((G.yMax - G.yMin) / 5); let s = `<g opacity="${op}">`;
    for (let v = Math.ceil(G.yMin / ts) * ts; v <= G.yMax + 1e-9; v += ts) {
      const y = G.Y(v); s += `<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${L - 8}" y="${y + 5}" font-size="14" text-anchor="end" fill="var(--ink2)">${v}</text>`;
    }
    s += `<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="var(--ink2)" stroke-width="1.5"/><line x1="${L}" x2="${L}" y1="${T}" y2="${B}" stroke="var(--ink2)"/>`;
    s += `<text x="${L - 8}" y="${T - 12}" font-size="13" text-anchor="end" fill="var(--ink2)">（${G.ds.unit}）</text>`;
    if (G.yMin > 0) s += `<text x="${R}" y="${T - 12}" font-size="14" text-anchor="end" fill="var(--ng)" font-weight="700">縦軸の起点 ＝ ${G.yMin}（0ではない）</text>`;
    return s + "</g>";
  }
  const catSVG = (G, op = 1) => G.ds.labels.map((t, i) => `<text x="${G.cx(i)}" y="${B + 22}" font-size="${G.n > 5 ? 14 : 15}" text-anchor="middle" fill="var(--ink)" opacity="${op}">${t}</text>`).join("");
  const bandGeo = G => { let x = 40; return G.ds.vals.map(v => { const w = v / G.total * 520; const r = { x, y: 140, w, h: 60 }; x += w; return r; }); };
  const pct = (v, t) => Math.round(v / t * 100);
  function arcPath(cx, cy, r, a0, a1) {
    const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
    return `M${cx} ${cy} L${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}Z`;
  }

  function chart(mode, p = 1, o = {}) {
    const G = geo(), ds = G.ds; let s = "";
    if (mode === "table") {
      const pc = ds.multi ? "回答者に占める割合" : ds.whole ? "割合" : "";
      s += `<g opacity="${p}"><text x="70" y="44" font-size="15" font-weight="700" fill="var(--ink)">項目</text><text x="330" y="44" font-size="15" font-weight="700" text-anchor="end" fill="var(--ink)">${ds.unit === "人" ? "人数" : "冊数"}</text>${pc ? `<text x="540" y="44" font-size="15" font-weight="700" text-anchor="end" fill="var(--ink)">${pc}</text>` : ""}`;
      s += `<line x1="60" x2="550" y1="54" y2="54" stroke="var(--ink2)" stroke-width="1.5"/>`;
      ds.vals.forEach((v, i) => {
        const y = 80 + i * 32;
        s += `<text x="70" y="${y}" font-size="15" fill="var(--ink)">${ds.labels[i]}</text><text x="330" y="${y}" font-size="15" text-anchor="end" font-family="var(--mono)" fill="var(--ink)">${v}</text>`;
        if (pc) s += `<text x="540" y="${y}" font-size="15" text-anchor="end" font-family="var(--mono)" fill="var(--ink2)">${ds.multi ? (v / ds.multi * 100).toFixed(1) : (v / G.total * 100).toFixed(1)}%</text>`;
        s += `<line x1="60" x2="550" y1="${y + 10}" y2="${y + 10}" stroke="var(--line)"/>`;
      });
      const yT = 80 + ds.vals.length * 32;
      s += `<text x="70" y="${yT}" font-size="15" font-weight="700" fill="var(--ink)">合計</text><text x="330" y="${yT}" font-size="15" text-anchor="end" font-family="var(--mono)" font-weight="700" fill="var(--ink)">${G.total}</text>`;
      if (ds.multi) s += `<text x="540" y="${yT}" font-size="13" text-anchor="end" fill="var(--ng)">回答者${ds.multi}人より多い</text>`;
      s += "</g>";
    }
    if (mode === "bar" || mode === "diff") {
      s += axisSVG(G) + catSVG(G);
      ds.vals.forEach((v, i) => {
        const h = (B - G.Y(v)) * p;
        s += `<rect x="${G.bx(i)}" y="${B - h}" width="${G.bw}" height="${h}" fill="var(--accent)"/>`;
        s += `<text x="${G.cx(i)}" y="${B - h - 6}" font-size="14" text-anchor="middle" fill="var(--ink)" opacity="${p}">${v}</text>`;
      });
      if (mode === "diff") {
        const idx = ds.vals.map((v, i) => i).sort((a, b) => ds.vals[b] - ds.vals[a]).slice(0, 2), [a, b] = idx;
        const ya = G.Y(ds.vals[a]), yb = G.Y(ds.vals[b]), xr = Math.max(G.bx(a), G.bx(b)) + G.bw + 14;
        s += `<g opacity="${p}"><line x1="${G.bx(a)}" x2="${xr}" y1="${ya}" y2="${ya}" stroke="var(--warm)" stroke-dasharray="4 3" stroke-width="2"/><line x1="${G.bx(b)}" x2="${xr}" y1="${yb}" y2="${yb}" stroke="var(--warm)" stroke-dasharray="4 3" stroke-width="2"/>
          <line x1="${xr}" x2="${xr}" y1="${ya}" y2="${yb}" stroke="var(--warm)" stroke-width="3"/><text x="${xr + 6}" y="${(ya + yb) / 2 + 5}" font-size="15" font-weight="700" fill="var(--warm)">差 ${ds.vals[a] - ds.vals[b]}${ds.unit}</text></g>`;
      }
    }
    if (mode === "bar2band") {
      const bg = bandGeo(G);
      s += axisSVG(G, 1 - p) + catSVG(G, 1 - p);
      ds.vals.forEach((v, i) => {
        const h = B - G.Y(v), x = lerp(G.bx(i), bg[i].x, p), y = lerp(B - h, bg[i].y, p), w = lerp(G.bw, bg[i].w, p), hh = lerp(h, bg[i].h, p);
        s += `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${p < 0.5 ? "var(--accent)" : col(i)}" stroke="var(--surface)" stroke-width="2"/>`;
      });
    }
    if (mode === "band" || (mode === "pie" && o.fromBand && p < 1)) {
      const bg = bandGeo(G), op = mode === "band" ? 1 : 1 - p;
      s += `<g opacity="${op}">`;
      bg.forEach((r, i) => {
        const narrow = r.w < 74, up = narrow && i % 2 ? 26 : 0;
        s += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${col(i)}" stroke="var(--surface)" stroke-width="2"/>`;
        s += `<text x="${r.x + r.w / 2}" y="${r.y - 10 - up}" font-size="14" text-anchor="middle" fill="var(--ink)">${ds.labels[i]}</text>`;
        s += `<text x="${r.x + r.w / 2}" y="${r.y + r.h + 22 + up}" font-size="14" text-anchor="middle" fill="var(--ink2)" font-family="var(--mono)">${pct(ds.vals[i], G.total)}%</text>`;
        if (up) s += `<line x1="${r.x + r.w / 2}" x2="${r.x + r.w / 2}" y1="${r.y - 32}" y2="${r.y}" stroke="var(--ink2)"/>`;
      });
      s += `<text x="40" y="270" font-size="13" fill="var(--ink2)">帯全体 ＝ 合計 ${G.total}${ds.unit} ＝ 100%</text></g>`;
    }
    if (mode === "pie") {
      const cx = 300, cy = 160, r = 108; let a = -Math.PI / 2; const lim = -Math.PI / 2 + 2 * Math.PI * p;
      ds.vals.forEach((v, i) => {
        const a1 = a + v / G.total * 2 * Math.PI, e = Math.min(a1, lim);
        if (e > a) s += `<path d="${arcPath(cx, cy, r, a, e)}" fill="${col(i)}" stroke="var(--surface)" stroke-width="2"/>`;
        if (p >= 1) {
          const m = (a + a1) / 2, c = Math.cos(m), lx = cx + (r + 14) * c, ly = cy + (r + 14) * Math.sin(m) + 5;
          s += `<text x="${lx}" y="${ly}" font-size="14" text-anchor="${c > 0.15 ? "start" : c < -0.15 ? "end" : "middle"}" fill="var(--ink)">${ds.labels[i]} ${pct(v, G.total)}%</text>`;
        }
        a = a1;
      });
      if (o.calc && p >= 1) {
        const idx = ds.vals.map((v, i) => i).sort((x, y) => ds.vals[y] - ds.vals[x]).slice(0, 2);
        idx.forEach((i, k) => { s += `<text x="300" y="${312 + k * 22}" font-size="14" text-anchor="middle" fill="var(--ink)" font-family="var(--mono)">${ds.labels[i]}：${ds.vals[i]} ÷ ${G.total} × 360° ＝ ${(ds.vals[i] / G.total * 360).toFixed(0)}°</text>`; });
      }
      if (ds.multi && p >= 1) s += `<text x="300" y="${o.calc ? 356 : 320}" font-size="14" text-anchor="middle" fill="var(--ng)" font-weight="700">合計${G.total}人 ≠ 回答者${ds.multi}人（100%の内訳ではない）</text>`;
    }
    if (mode === "line") {
      s += axisSVG(G) + catSVG(G);
      if (o.fromBar) ds.vals.forEach((v, i) => { const h = B - G.Y(v); s += `<rect x="${G.bx(i)}" y="${B - h}" width="${G.bw}" height="${h}" fill="var(--accent)" opacity="${0.35 * (1 - p)}"/>`; });
      const pts = ds.vals.map((v, i) => [G.cx(i), G.Y(v)]), segs = p * (pts.length - 1), k = Math.floor(segs), f = segs - k;
      const shown = pts.slice(0, k + 1); if (k < pts.length - 1) shown.push([lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f)]);
      s += `<polyline points="${shown.map(q => q.join(",")).join(" ")}" fill="none" stroke="var(--accent)" stroke-width="3"/>`;
      pts.forEach((q, i) => { s += `<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="var(--accent)"/><text x="${q[0]}" y="${q[1] - 10}" font-size="14" text-anchor="middle" fill="var(--ink)">${ds.vals[i]}</text>`; });
      if (!ds.ordered && p >= 1) s += `<text x="${(L + R) / 2}" y="${T + 4}" font-size="14" text-anchor="middle" fill="var(--ng)" font-weight="700">項目に順序がないので、線の傾きに意味はない</text>`;
    }
    svg1.innerHTML = s;
    cap1.textContent = `データ：${ds.name}　表示：${TYPES[mode] || (mode === "diff" ? "棒グラフ" : mode === "bar2band" ? "棒→帯" : "")}`;
    if (p >= 1 && TYPES[mode === "diff" ? "bar" : mode]) { g1.view = mode === "diff" ? "bar" : mode; info1(); }
  }
  function warnings(type, ds) {
    const w = [];
    if ((type === "pie" || type === "band") && !ds.whole) w.push(ds.multi
      ? `複数回答なので合計（${sum(ds.vals)}人）が回答者数（${ds.multi}人）を超える。円グラフ・帯グラフは「全体＝100％の内訳」を表すので、この合計を100％にすると誤解を招く。`
      : "月ごとの値を「全体の内訳」として見せても意味が薄く、増えた・減ったの流れが読み取れない。時間の変化には折れ線グラフ。");
    if (type === "line" && !ds.ordered) w.push("分類（項目）には順序がない。点を線で結ぶと「増加・減少」があるように見えてしまう。");
    if (type === "bar" && g1.yMin > 0) w.push("縦軸が0から始まっていない。棒の長さが「値−起点」に比例するので、長さの比が値の比と一致せず、差が大きく見える。");
    if (type === "line" && g1.yMin > 0) w.push("縦軸の起点が0でないので、変化が実際より急に見える（折れ線では0から始めないこともあるが、必ず目盛りを確かめる）。");
    return w;
  }
  function info1() {
    const ds = DS[g1.ds], w = warnings(g1.view, ds);
    warn1.innerHTML = w.map(x => "⚠ " + x).join("<br>");
    if (g1.view === "bar") {
      const G = geo(), mx = Math.max(...ds.vals), mn = Math.min(...ds.vals), hMx = B - G.Y(mx), hMn = B - G.Y(mn);
      ratio1.innerHTML = `最大 ${mx} ÷ 最小 ${mn}：実際の値の比 <b>${(mx / mn).toFixed(1)}倍</b> ／ 見た目の棒の長さの比 <b>${hMn > 0.5 ? (hMx / hMn).toFixed(1) + "倍" : "測れない（最小の棒が消える）"}</b>`;
    } else ratio1.textContent = "";
    P1s.ctl.querySelectorAll("[data-type]").forEach(b => b.setAttribute("aria-pressed", b.dataset.type === g1.view));
    const G = geo(), mx = Math.max(...ds.vals), mn = Math.min(...ds.vals), hMn = B - G.Y(mn);
    stat("① 表し方", TYPES[g1.view]); stat("① 項目数 / 合計", ds.vals.length + " 項目 / " + sum(ds.vals) + " " + ds.unit);
    stat("① 縦軸の起点", g1.yMin + " " + ds.unit); stat("① 誤解の警告", w.length + " 件");
    stat("① 最大÷最小（値 / 棒の見た目）", (mx / mn).toFixed(1) + " 倍 / " + (hMn > 0.5 ? ((B - G.Y(mx)) / hMn).toFixed(1) + " 倍" : "—"));
  }

  P1s.ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <label class="field">データ<select data-k="ds">${Object.entries(DS).map(([k, d]) => `<option value="${k}">${d.name}</option>`).join("")}</select></label>
    <div class="field">表し方</div>
    <div class="dv-types" role="group" aria-label="表し方">${Object.entries(TYPES).map(([k, t]) => `<button class="btn plain sm" data-type="${k}" aria-pressed="false">${t.replace("グラフ", "")}</button>`).join("")}</div>
    <label class="field" style="margin-top:10px">縦軸の起点（棒・折れ線）：<b data-o="yMin"></b>
      <input type="range" min="0" max="10" step="10" value="0" data-k="yMin" aria-label="縦軸の起点"></label>
    <p class="muted" style="font-size:12.5px;margin:0">円・帯の色は色の見え方の違いがあっても区別しやすい組み合わせにし、さらに項目名と割合を直接書き込んでいる（カラーバリアフリー）。</p>`;
  const ySl = P1s.ctl.querySelector('[data-k="yMin"]');
  function syncSlider() { const m = scale(DS[g1.ds]).sliderMax; ySl.max = m; if (g1.yMin > m) g1.yMin = m; ySl.value = g1.yMin; P1s.ctl.querySelector('[data-o="yMin"]').textContent = g1.yMin; }
  P1s.ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    if (k === "ds") { g1.ds = e.target.value; syncSlider(); stage1.setSteps(steps1()); }
    if (k === "yMin") { g1.yMin = +e.target.value; syncSlider(); }
    chart(g1.view); simEvent(meta.id, "operate", { part: 1, k, v: g1[k] });
  });
  P1s.ctl.addEventListener("click", e => { const t = e.target.closest("[data-type]")?.dataset.type; if (t) { chart(t); simEvent(meta.id, "operate", { part: 1, type: t }); } });
  const setDS = k => { g1.ds = k; P1s.ctl.querySelector('[data-k="ds"]').value = k; syncSlider(); };

  const obs1 = document.createElement("div"); P1s.left.appendChild(obs1);
  const stage1 = createStage(obs1, { reset() { svg1.innerHTML = `<text x="${W / 2}" y="${H / 2}" font-size="16" text-anchor="middle" fill="var(--ink2)">▶ で、同じ数値が 表→棒→帯→円→折れ線 と姿を変える</text>`; cap1.textContent = `データ：${DS[g1.ds].name}`; warn1.innerHTML = ""; ratio1.textContent = ""; }, steps: [] });
  stages.push(stage1); P1s.left.appendChild(P1s.ctl);
  function steps1() {
    const ds = DS[g1.ds];
    return [
      { label: "表：数値そのものを並べる。正確な値を調べるのに向く", run: () => tween(500, p => chart("table", p), stage1), snap: () => chart("table") },
      { label: "棒グラフ：数値を、共通の基準線からの「高さ」に置き換える", run: () => tween(900, p => chart("bar", p), stage1), snap: () => chart("bar") },
      { label: "大小比較：上位2つの差も高さの差として見える", run: () => tween(500, p => chart("diff", p), stage1), snap: () => chart("diff") },
      { label: "帯グラフ：棒を横に積むと、長さ＝合計に対する割合", run: async () => { await tween(1100, p => chart("bar2band", p), stage1); chart("band"); }, snap: () => chart("band") },
      { label: "円グラフ：帯を丸めると、角度＝値÷合計×360°", run: async () => { await tween(1100, p => chart("pie", p, { fromBand: true }), stage1); chart("pie", 1, { calc: true }); }, snap: () => chart("pie", 1, { calc: true }) },
      { label: ds.ordered ? "折れ線グラフ：順に並んだ値の頂点を結ぶと、増減の流れが見える" : "折れ線グラフ：頂点を結んでも、順序のない分類では線の傾きに意味がない", run: () => tween(1000, p => chart("line", p, { fromBar: true }), stage1), snap: () => chart("line") },
    ];
  }
  stage1.setSteps(steps1()); syncSlider(); chart("table");
  // ---- ミッション（①③の条件変更の段階で表示）----
  const msHost1 = document.createElement("div"); msHost1.hidden = true; P1s.left.appendChild(msHost1);
  const msHost3 = document.createElement("div"); msHost3.hidden = true;
  const MDEF = [
    { id: "judge", title: "グラフ審査員", goal: "出された目的に合う表し方を<b>1回だけ</b>選ぶ（5問）。棒グラフは<b>縦軸の起点が0</b>でないと不合格。", stars: [60, 80, 100] },
    { id: "find", title: "最速で探せ", goal: "③のお知らせを<b>自分で整理した状態</b>で、3つの質問の答えを探す。平均2.5秒を超えると1秒ごとに −12点、まちがいタップ1回 −20点。", stars: [50, 75, 90] },
  ];
  const MS1 = missionPanel(msHost1, meta.id, MDEF.slice(0, 1)), jb = document.createElement("div"); jb.className = "panel"; msHost1.appendChild(jb);
  const JPOOL = [
    { ds: "A", q: "文学と芸術の冊数の<b>正確な差</b>を知りたい", ok: ["table"] },
    { ds: "A", q: "6つの分類の<b>大小</b>を一目で比べたい", ok: ["bar"] },
    { ds: "A", q: "貸出全体に<b>占める割合</b>を見せたい", ok: ["pie", "band"] },
    { ds: "B", q: "4〜9月の<b>増減の流れ</b>を見たい", ok: ["line"] },
    { ds: "B", q: "6月の貸出が<b>正確に何冊</b>かを調べたい", ok: ["table"] },
    { ds: "C", q: "目的ごとに「回答者の何人が選んだか」の<b>多い・少ない</b>を比べたい", ok: ["bar"] },
    { ds: "C", q: "複数回答の結果を、<b>全体を100%とした内訳のように</b>見せずに伝えたい（大小を比べる）", ok: ["bar"] },
  ];
  let JB = null;
  function paintJb(msg = "") {
    if (!JB) { jb.innerHTML = `<button class="btn sm" data-jb="start">「グラフ審査員」に挑戦</button>${msg ? `<p style="font-size:13px;margin:6px 0 0">${msg}</p>` : ""}`; return; }
    const t = JB.qs[JB.i];
    jb.innerHTML = `<div class="eyebrow">グラフ審査員 ${JB.i + 1}/5</div><p style="margin:.2em 0">データ：${DS[t.ds].name}<br>${t.q}</p>
      <div class="dv-taskbtns" role="group">${Object.entries(TYPES).map(([k, n]) => `<button class="btn plain sm" data-jpick="${k}">${n}</button>`).join("")}</div>
      <p class="muted" style="font-size:12.5px;margin:0">縦軸の起点は今 ${g1.yMin}（上の「条件を変える」で変えられる）。${msg}</p>`;
  }
  jb.addEventListener("click", e => {
    if (e.target.closest('[data-jb="start"]')) { const pool = JPOOL.slice().sort(() => Math.random() - .5); JB = { qs: pool.slice(0, 5), i: 0, n: 0 }; setDS(JB.qs[0].ds); chart("table"); paintJb(); return; }
    const k = e.target.closest("[data-jpick]")?.dataset.jpick; if (!k || !JB) return;
    const t = JB.qs[JB.i]; chart(k);
    const axisNG = k === "bar" && g1.yMin > 0, ok = t.ok.includes(k) && !axisNG; if (ok) JB.n++;
    simEvent(meta.id, "operate", { part: 1, k: "mission-judge", ok });
    const m = ok ? "前の問題：合格" : axisNG && t.ok.includes(k) ? "前の問題：棒は合っているが縦軸の起点が0でない → 不合格" : `前の問題：不合格（合うのは ${t.ok.map(x => TYPES[x]).join("・")}）`;
    if (JB.i < 4) { JB.i++; setDS(JB.qs[JB.i].ds); paintJb(m); return; }
    const n = JB.n; JB = null; MS1.report("judge", n * 20, `${n}/5問合格`); paintJb(`${m}<br>結果：${n}/5 → <b>${n * 20}点</b>`);
  });
  paintJb();
  note(P1s.left, "数値は架空の図書室のデータ。グラフは目盛り・単位・項目名を書き込んだ簡略版です。円グラフの角度と帯の長さは「値÷合計」に正確に比例させています。");

  (async () => {
    const { flow, cyc } = P1s;
    guide(flow, "図書室の貸出データを、目的に合わせて表やグラフにしよう。まず予測。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "文学（64冊）と自然科学（58冊）のどちらが多いかを見比べたい。同じ数値を使うとき、読み取りやすいのは？",
      choices: ["円グラフ（扇形の角度で比べる）", "棒グラフ（共通の基準線からの高さで比べる）", "どちらも同じくらい読み取りやすい", "折れ線グラフ（線の傾きで比べる）"], answer: 1, k: ["k-chart-choice"] };
    await askM(flow, P1); if (!alive) return;
    cyc.set(1);
    guide(flow, "操作：4つの目的それぞれに合う表し方を選ぼう。選ぶと図にその表し方が表示される。合わないときは理由が出る。");
    await purposeTasks(flow); if (!alive) return;
    cyc.set(2);
    guide(flow, "観察：図の下の ▶（またはコマ送り ▶|）で、同じ数値が 表→棒→帯→円→折れ線 と姿を変える様子を1つずつ見よう。");
    setDS("A"); stage1.setSteps(steps1());
    await waitPlay(stage1); if (!alive) return;
    cyc.set(3);
    revealPredict(flow, P1, "棒は同じ基準線から高さで比べるので、6冊の差も見える。円では 96° と 87°（差は9°）を角度で見比べることになり、近い値どうしの比較は難しい。");
    await askM(flow, { simId: meta.id, type: "reason", q: "4〜9月の貸出数の「増減の流れ」を伝えたいとき、円グラフが適さない理由は？",
      choices: ["円グラフは色を多く使うから", "円グラフは全体に対する各部分の割合を表す図で、時間の流れに沿った増減は表せないから", "円グラフでは正確な数値を計算できないから", "円グラフは項目が6つまでしか描けないから"], answer: 1,
      why: "円グラフ・帯グラフは「全体（100％）の内訳」を見る図。時間の変化（推移）は横軸に時間をとった折れ線グラフが向く。", k: ["k-chart-choice"] });
    cyc.set(4);
    guide(flow, "「条件を変える」の「データ」を<b>月別の貸出冊数</b>にし、表し方を「棒」にして、<b>縦軸の起点</b>スライダーを 0→130 に動かしてみよう。棒の長さの比はどう変わる？");
    await askM(flow, { simId: meta.id, type: "explain", q: "縦軸の起点を0から130に変えると、8月（141冊）と9月（226冊）の差がとても大きく見える。その根拠として正しいのは？",
      choices: ["データの値そのものが変わるから", "棒の長さが「値−130」に比例するようになり、長さの比が値の比と一致しなくなるから", "棒の本数が減るから", "目盛りの間隔が等しくなくなるから"], answer: 1,
      why: "実際の比は 226÷141 ≒ 1.6倍。起点130だと長さは 96 と 11 で約8.7倍に見える。グラフを読むときは縦軸の起点と目盛りを必ず確かめる。", k: ["k-graph-axis-trick"] });
    cyc.set(5); msHost1.hidden = false;
    guide(flow, "条件変更：データを<b>複数回答アンケート</b>に切り替え、円・帯グラフにしてみよう。表の「合計」にも注目。");
    await askM(flow, { simId: meta.id, type: "reason", q: "「図書室をよく使う目的（複数回答・回答者120人）」を円グラフにしてはいけない理由は？",
      choices: ["項目が5つしかないから", "1人が複数の目的を答えるので合計が221人になり、回答者全体（100％）の内訳にならないから", "人数の単位が「人」だから", "円グラフは数値が大きいと描けないから"], answer: 1,
      why: "円グラフは各部分の合計がちょうど全体になるときだけ使える。複数回答は回答者に占める割合を棒グラフで示すのが適切。", k: ["k-pie-misuse"] });
    cyc.set(6);
    linkPanel(flow, [["k-chart-choice", "グラフの選び方の問題"], ["k-visualization", "可視化の問題"], ["k-graph-axis-trick", "グラフの見せ方の問題"]]);
    cyc.set(7);
    await askM(flow, { simId: meta.id, type: "apply", q: "「ある市の1年間の月別平均気温」と「その市の世帯が使う電力会社の割合（各世帯1社）」を表すグラフの組合せとして最も適切なのは？",
      choices: ["気温：円グラフ　／　割合：折れ線グラフ", "気温：折れ線グラフ　／　割合：円グラフ（または帯グラフ）", "気温：帯グラフ　／　割合：折れ線グラフ", "どちらも円グラフ"], answer: 1,
      why: "気温の月ごとの変化＝時間による推移なので折れ線。各世帯1社なので合計＝全世帯＝100％となり、割合は円グラフ・帯グラフで表せる。", k: ["k-chart-choice"] });
    cyc.set(8); finish(1);
  })();

  function purposeTasks(host) {
    const tasks = [
      { ds: "A", q: "文学は自然科学より<b>正確に何冊</b>多いかを調べたい。", ok: ["table"], why: { table: "表なら 64 と 58 という値をそのまま読めるので、差（6冊）を正確に求められる。" }, hint: "グラフは目で見て比べやすいが、細かい数値を正確に読むのは苦手。" },
      { ds: "A", q: "6つの分類の<b>多い・少ない</b>を一目で比べたい。", ok: ["bar"], why: { bar: "棒グラフは共通の基準線からの高さで比べるので、大小の比較に向く。" }, hint: "大小を比べるには、同じ基準線からの長さで比べられる表し方がよい。" },
      { ds: "B", q: "4〜9月の貸出数の<b>増減の流れ（推移）</b>を見たい。", ok: ["line"], why: { line: "折れ線グラフは時間の順に点を結ぶので、増加・減少の流れ（傾き）が見える。" }, hint: "時間の順に並んだデータの変化を見るのに向く表し方は？" },
      { ds: "A", q: "12月の貸出全体のうち、文学が<b>何割を占めるか</b>を見せたい。", ok: ["pie", "band"], why: { pie: "円グラフは全体を100％とした内訳（割合）を角度で表す。", band: "帯グラフは全体を100％とした内訳を長さで表す。複数の帯を並べると割合の比較もしやすい。" }, hint: "「全体に占める割合」を表す表し方は？" },
    ];
    return new Promise(res => {
      const box = document.createElement("div"); box.className = "panel fade-in"; host.appendChild(box);
      let i = 0, first = 0, tries = 0;
      function show() {
        const t = tasks[i]; tries = 0; setDS(t.ds); chart("table");
        box.innerHTML = `<div class="eyebrow">操作 ${i + 1}/${tasks.length}</div><p style="margin:.2em 0">データ：${DS[t.ds].name}<br>${t.q}</p>
          <div class="dv-taskbtns" role="group">${Object.entries(TYPES).map(([k, n]) => `<button class="btn plain sm" data-pick="${k}">${n}</button>`).join("")}</div><div class="fb" aria-live="polite"></div>`;
        box.dataset.ans = t.ok[0];
      }
      box.addEventListener("click", e => {
        const k = e.target.closest("[data-pick]")?.dataset.pick; const t = tasks[i];
        if (k) {
          chart(k); tries++; simEvent(meta.id, "operate", { part: 1, task: i, pick: k });
          const fb = box.querySelector(".fb");
          if (t.ok.includes(k)) {
            if (tries === 1) first++;
            box.querySelectorAll("[data-pick]").forEach(b => b.disabled = true);
            fb.innerHTML = `<div class="callout ok">合う。${t.why[k]}</div><button class="btn sm" data-next>${i + 1 < tasks.length ? "次の目的へ" : "結果を見る"}</button>`;
          } else {
            const w = warnings(k, DS[t.ds]);
            fb.innerHTML = `<div class="callout ng">この目的には合わない。${w[0] ? w[0] : t.hint}</div>`;
          }
        }
        if (e.target.closest("[data-next]")) {
          i++; if (i < tasks.length) show();
          else { box.innerHTML = `<div class="eyebrow">操作の結果</div><p>1回目で合う表し方を選べた目的：<b>${first} / ${tasks.length}</b></p>`; delete box.dataset.ans; res(); }
        }
      });
      show();
    });
  }

  /* =====================================================================
     ② 抽象化：絵から細部を省いてピクトグラムにする
     ===================================================================== */
  const P2s = section("dv-s2", "② 抽象化：細部を省いてピクトグラムにする", "大事な特徴だけを残すと、言葉や大きさに頼らず伝わる。省きすぎると伝わらない。");
  const LV = ["0：写実的な絵", "1：飾り（影・ロゴ・反射板）を省く", "2：細部（スポーク・泥よけ・チェーン）を省く", "3：線の太さと色をそろえる", "4：ピクトグラム（特徴だけを太い線で）", "5：省きすぎ（円2つだけ）"];
  const g2 = { level: 0, size: 360, cap: "none" };
  const RH = [110, 180], FH = [290, 180], BBk = [188, 180], SC = [165, 104], HT = [262, 100];
  const ln = (a, b, w, c, x = "") => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
  const arcLine = (cx, cy, r, d0, d1) => { const a0 = d0 * Math.PI / 180, a1 = d1 * Math.PI / 180; return `M${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}`; };
  const spokes = c => Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return ln(c, [c[0] + 53 * Math.cos(a), c[1] + 53 * Math.sin(a)], 1.2, "var(--ink2)"); }).join("");
  const frame = (w, c) => ln(RH, BBk, w, c) + ln(RH, SC, w, c) + ln(SC, BBk, w, c) + ln(SC, HT, w, c) + ln(HT, BBk, w, c);
  const PARTS = [
    { r: [0, 0], s: `<ellipse cx="200" cy="248" rx="168" ry="8" fill="var(--ink)" opacity=".18"/>` },
    { r: [0, 0], s: `<text x="0" y="0" transform="translate(232 146) rotate(-47.5)" font-size="12" font-weight="700" fill="var(--ink2)" font-family="var(--mono)">SPEED-X 7</text>` },
    { r: [0, 0], s: `<rect x="46" y="150" width="10" height="7" rx="2" fill="var(--ng)" transform="rotate(-30 51 153)"/>` },
    { r: [0, 1], s: spokes(RH) + spokes(FH) },
    { r: [0, 1], s: `<path d="${arcLine(...RH, 68, 195, 300)}" fill="none" stroke="var(--ink2)" stroke-width="4"/><path d="${arcLine(...FH, 68, 220, 340)}" fill="none" stroke="var(--ink2)" stroke-width="4"/>` },
    { r: [0, 1], s: `<circle cx="${BBk[0]}" cy="${BBk[1]}" r="15" fill="none" stroke="var(--ink2)" stroke-width="3"/><circle cx="${RH[0]}" cy="${RH[1]}" r="7" fill="none" stroke="var(--ink2)" stroke-width="2"/>${ln([BBk[0], BBk[1] - 15], [RH[0], RH[1] - 7], 2, "var(--ink2)")}${ln([BBk[0], BBk[1] + 15], [RH[0], RH[1] + 7], 2, "var(--ink2)")}${ln(BBk, [204, 206], 4, "var(--ink2)")}<rect x="194" y="203" width="22" height="6" rx="2" fill="var(--ink)"/>` },
    { r: [0, 2], s: `<circle cx="${RH[0]}" cy="${RH[1]}" r="58" fill="none" stroke="var(--ink)" stroke-width="9"/><circle cx="${FH[0]}" cy="${FH[1]}" r="58" fill="none" stroke="var(--ink)" stroke-width="9"/><circle cx="${RH[0]}" cy="${RH[1]}" r="52" fill="none" stroke="var(--ink2)" stroke-width="2"/><circle cx="${FH[0]}" cy="${FH[1]}" r="52" fill="none" stroke="var(--ink2)" stroke-width="2"/><circle cx="${RH[0]}" cy="${RH[1]}" r="4" fill="var(--ink)"/><circle cx="${FH[0]}" cy="${FH[1]}" r="4" fill="var(--ink)"/>` },
    { r: [0, 2], s: frame(6, "var(--ng)") + ln(HT, FH, 5, "var(--ink2)") + ln(HT, [266, 116], 8, "var(--ng)") },
    { r: [0, 2], s: `${ln(SC, [160, 88], 4, "var(--ink2)")}<path d="M138 86 q22 -9 46 0 q-6 7 -23 7 q-17 0 -23 -7z" fill="var(--ink)"/>${ln(HT, [258, 80], 4, "var(--ink2)")}<path d="M244 80 q16 -8 32 0 q8 6 3 15" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>` },
    { r: [3, 3], s: `<circle cx="${RH[0]}" cy="${RH[1]}" r="56" fill="none" stroke="var(--ink)" stroke-width="8"/><circle cx="${FH[0]}" cy="${FH[1]}" r="56" fill="none" stroke="var(--ink)" stroke-width="8"/>` + frame(8, "var(--ink)") + ln(HT, FH, 8, "var(--ink)") + ln(SC, [160, 88], 8, "var(--ink)") + ln([140, 86], [182, 86], 8, "var(--ink)") + ln(HT, [258, 80], 8, "var(--ink)") + ln([246, 80], [280, 80], 8, "var(--ink)") },
    { r: [4, 4], s: `<path d="M${RH} L${SC} L${BBk} Z M${SC} L${HT} L${BBk} M${HT} L${FH} M${HT} L258 78 M244 78 L282 78 M${SC} L160 86 M138 86 L184 86" fill="none" stroke="var(--ink)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>` },
    { r: [4, 5], s: `<circle cx="${RH[0]}" cy="${RH[1]}" r="55" fill="none" stroke="var(--ink)" stroke-width="15"/><circle cx="${FH[0]}" cy="${FH[1]}" r="55" fill="none" stroke="var(--ink)" stroke-width="15"/>` },
  ];
  const inR = (r, l) => l >= r[0] && l <= r[1];
  function bikeSVG(from, to = from, p = 1) {
    return PARTS.map(pt => { const a = inR(pt.r, from), b = inR(pt.r, to); const op = a && b ? 1 : a ? 1 - p : b ? p : 0; return op > 0.001 ? `<g class="pt" opacity="${op.toFixed(3)}">${pt.s}</g>` : ""; }).join("");
  }
  const countEls = l => { const t = document.createElementNS(NSVG, "g"); t.innerHTML = bikeSVG(l); return [...t.querySelectorAll("*")].filter(x => x.tagName !== "g").length; };
  P2s.left.insertAdjacentHTML("beforeend", `<div class="dv-cap" aria-live="polite"></div><div class="canvas"><div class="dv-figwrap">
      <svg viewBox="20 40 360 215" role="img" aria-label="自転車の絵（抽象化の段階）"><g class="bike"></g></svg><div class="dv-capt" style="font-weight:700"></div></div></div>
    <div class="dv-mini" hidden></div>`);
  const svg2 = P2s.left.querySelector("svg"), gB = svg2.querySelector(".bike"), cap2 = P2s.left.querySelector(".dv-cap"), capt2 = P2s.left.querySelector(".dv-capt"), mini = P2s.left.querySelector(".dv-mini");
  function drawBike(from, to = from, p = 1) {
    gB.innerHTML = bikeSVG(from, to, p);
    if (p >= 1) { g2.level = to; cap2.textContent = `レベル ${LV[to]}　／　線・図形の数：${countEls(to)}`; stat("② 抽象化レベル", to + " / 5"); stat("② 線・図形の数", countEls(to) + " 個"); const sl = P2s.ctl.querySelector('[data-k="level"]'); if (sl) { sl.value = to; P2s.ctl.querySelector('[data-o="level"]').textContent = LV[to]; } }
  }
  function applySize() {
    svg2.style.width = g2.size + "px";
    capt2.textContent = g2.cap === "ja" ? "駐輪場" : g2.cap === "en" ? "Bicycle Parking" : "";
    capt2.style.fontSize = Math.max(9, g2.size * 0.08) + "px";
    stat("② 表示の大きさ", g2.size + " px");
  }
  function showMini(on) {
    mini.hidden = !on; if (!on) return;
    mini.innerHTML = [0, 4, 5].map(l => `<figure><svg viewBox="20 40 360 215" width="64" height="38" role="img" aria-label="レベル${l}を小さく表示">${bikeSVG(l)}</svg><figcaption>レベル${l}（小）</figcaption></figure>`).join("") +
      [0, 4].map(l => `<figure><svg viewBox="20 40 360 215" width="30" height="18" role="img" aria-label="レベル${l}をさらに小さく表示">${bikeSVG(l)}</svg><figcaption>レベル${l}（極小）</figcaption></figure>`).join("");
  }
  P2s.ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <label class="field">抽象化のレベル：<b data-o="level"></b><input type="range" min="0" max="5" step="1" value="0" data-k="level" aria-label="抽象化のレベル"></label>
    <label class="field">表示する大きさ（遠くから見る＝小さく見える）：<b data-o="size"></b><input type="range" min="40" max="360" step="10" value="360" data-k="size" aria-label="表示の大きさ"></label>
    <label class="field">添える文字<select data-k="cap"><option value="none">なし</option><option value="ja">日本語「駐輪場」</option><option value="en">英語「Bicycle Parking」</option></select></label>
    <p class="muted" style="font-size:12.5px;margin:0">「線・図形の数」は絵を作っている部品の数。抽象化で情報が減っていく様子の目安。</p>`;
  P2s.ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    if (k === "level") drawBike(+e.target.value);
    if (k === "size") { g2.size = +e.target.value; P2s.ctl.querySelector('[data-o="size"]').textContent = g2.size + "px"; applySize(); }
    if (k === "cap") { g2.cap = e.target.value; applySize(); }
    simEvent(meta.id, "operate", { part: 2, k, v: e.target.value });
  });
  const obs2 = document.createElement("div"); P2s.left.appendChild(obs2);
  const stage2 = createStage(obs2, { reset() { drawBike(0); showMini(false); }, steps: [
    ...[0, 1, 2, 3, 4].map(k => ({ label: `${k}→${k + 1}　${LV[k + 1].slice(2)}`, run: async () => { await tween(900, p => drawBike(k, k + 1, p), stage2); drawBike(k + 1); }, snap: () => drawBike(k + 1) })),
    { label: "小さく表示して比べる：遠くからでも分かるのはどれ？", run: async () => { drawBike(4); showMini(true); }, snap: () => { drawBike(4); showMini(true); } },
  ] });
  stages.push(stage2); P2s.left.appendChild(P2s.ctl);
  P2s.ctl.querySelector('[data-o="size"]').textContent = g2.size + "px"; applySize(); drawBike(0);
  note(P2s.left, "自転車の絵はこの体験のために作った簡略図です。実際に駅や公共施設で使われる案内用図記号（ピクトグラム）は JIS Z8210 で定められています。");

  (async () => {
    const { flow, cyc } = P2s;
    guide(flow, "ピクトグラムは「抽象化」の代表例。絵から何を省くと伝わりやすくなる？", "think");
    const P2 = { simId: meta.id, type: "predict", q: "遠くから（小さく）見たとき、一目で「自転車」と分かりやすいのはどれだと思う？",
      choices: ["細部まで描いた写実的な絵（レベル0）", "細部を省き、特徴だけを太い線で描いたピクトグラム（レベル4）", "円が2つだけの絵（レベル5）", "どれも同じ"], answer: 1, k: ["k-abstraction", "k-pictogram"] };
    await askM(flow, P2); if (!alive) return;
    cyc.set(1);
    guide(flow, "「条件を変える」の「抽象化のレベル」を動かして、線・図形の数がどう減るか見てみよう。");
    cyc.set(2);
    guide(flow, "観察：図の下の ▶ で、1段階ずつ何を省いたかを確かめよう。最後に小さく表示して比べる。");
    await waitPlay(stage2); if (!alive) return;
    cyc.set(3);
    revealPredict(flow, P2, "細い線（スポーク・チェーン）や文字は小さくするとつぶれて見えなくなる。特徴（2つの車輪・三角のフレーム・ハンドル・サドル）だけを太い線で描くと、小さくても形が残る。");
    await askM(flow, { simId: meta.id, type: "reason", q: "レベル5（円が2つだけ）が「自転車」と伝わりにくい理由は？",
      choices: ["線が太すぎるから", "自転車だと判断するための本質的な特徴（フレーム・ハンドル・サドル）まで省いたから", "色が1色だから", "文字が添えられていないから"], answer: 1,
      why: "抽象化は「何でも省く」ことではなく「目的に必要な本質を残して、それ以外を省く」こと。本質まで捨てると伝わらない。", k: ["k-abstraction"] });
    cyc.set(4);
    await askM(flow, { simId: meta.id, type: "explain", q: "「抽象化」の説明として最も適切なのは？",
      choices: ["情報を色や形で目立たせること", "大量の情報から、目的に必要な大事なところだけを抜き出すこと", "数値を表やグラフに変換して見えるようにすること", "情報どうしの関係や順序を整理すること"], answer: 1,
      why: "③は可視化、④は構造化の説明。ピクトグラムやアイコンは抽象化の例。", k: ["k-abstraction"] });
    cyc.set(5);
    guide(flow, "条件変更：「表示する大きさ」を小さくしたり、「添える文字」を日本語・英語に変えたりしよう。日本語が読めない人の立場でも見てみよう。");
    await askM(flow, { simId: meta.id, type: "reason", q: "日本語を読めない人にも、遠くからでも伝わりやすい表示はどれ？",
      choices: ["レベル0の写実的な絵＋日本語「駐輪場」", "レベル4のピクトグラム（文字が読めなくても形で伝わり、小さくてもつぶれにくい）", "日本語「駐輪場」の文字だけ", "レベル5の円2つ"], answer: 1,
      why: "ピクトグラムは言語に頼らず形で意味を伝えるので、外国から来た人や文字を読むのが難しい人にも伝わりやすい（文字を添えればさらに確実）。", k: ["k-pictogram"] });
    cyc.set(6);
    linkPanel(flow, [["k-abstraction", "抽象化の問題"], ["k-pictogram", "ピクトグラムの問題"]]);
    cyc.set(7);
    await askM(flow, { simId: meta.id, type: "apply", q: "校内の「AED（自動体外式除細動器）の設置場所」を示す図記号を自作する。方針として最も適切なのは？",
      choices: ["AED本体の写真をそのまま使い、ボタンや文字まで見せる", "AEDを表す本質的な特徴だけを単純な形と太い線で表し、必要に応じて文字を添える", "目立つように色を10色以上使う", "英語の説明文だけを書く"], answer: 1,
      why: "細部を省き本質的な特徴を残す（抽象化）と、遠くからでも言語に関係なく伝わりやすい。", k: ["k-abstraction", "k-pictogram"] });
    cyc.set(8); finish(2);
  })();

  /* =====================================================================
     ③ 構造化：ベタ書きの文章 → ラベル → グループ → 表
     ===================================================================== */
  const P3s = section("dv-s3", "③ 構造化：見出し・グループ・表に整理する", "同じ文でも、関係やまとまりを整理して見せると、探す時間が変わる。");
  const ITEMS = [
    { t: "4日14時から体育館で吹奏楽部の演奏があります。", c: "催し" },
    { t: "開催日は11月3日（月・祝）と4日（火）です。", c: "日時" },
    { t: "雨天でも実施します。", c: "注意" },
    { t: "上履きと生徒手帳を持ってきてください。", c: "持ち物" },
    { t: "入場には事前登録のQRコードが必要です。", c: "入場" },
    { t: "会場は本校の体育館と各教室です。", c: "会場" },
    { t: "時間は9時30分から15時までです。", c: "日時" },
    { t: "駐車場はないので、公共交通機関で来てください。", c: "注意" },
    { t: "問い合わせは文化祭実行委員会へ。", c: "問い合わせ" },
  ];
  const CATS_IMP = ["日時", "会場", "入場", "持ち物", "催し", "注意", "問い合わせ"];
  const CATS_ORIG = [...new Set(ITEMS.map(x => x.c))];
  const g3 = { layout: 0, order: "imp" };
  P3s.left.insertAdjacentHTML("beforeend", `<div class="dv-cap" aria-live="polite"></div><div class="dv-doc" aria-label="文化祭のお知らせ（架空）"></div><div class="dv-find"></div>`);
  const doc = P3s.left.querySelector(".dv-doc"), cap3 = P3s.left.querySelector(".dv-cap"), findHost = P3s.left.querySelector(".dv-find");
  // 文章の中に埋め込むため span（button は改行されて段落にならない）。キーボードでも選べるよう role/tabindex を付ける
  const chips = ITEMS.map((it, i) => { const b = document.createElement("span"); b.className = "dv-chip"; b.dataset.i = i; b.setAttribute("role", "button"); b.tabIndex = 0; b.innerHTML = `<span class="dv-lab">${it.c}</span>${it.t}`; return b; });
  doc.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("dv-chip")) { e.preventDefault(); e.target.click(); } });
  const LAYN = ["文章のまま", "種類のラベルを付けた", "種類ごとにまとめた", "見出し付きの表にした"];
  function layout(k) {
    g3.layout = k; doc.classList.toggle("dv-showlab", k === 1);
    const cats = g3.order === "imp" ? CATS_IMP : CATS_ORIG;
    doc.innerHTML = "";
    if (k <= 1) {
      const p = document.createElement("p"); p.className = "dv-p"; p.append("第42回 若葉祭のお知らせ。"); chips.forEach(c => { p.append(c, " "); }); doc.append(p);
    } else {
      const h = document.createElement("h4"); h.textContent = "第42回 若葉祭のお知らせ"; doc.append(h);
      if (k === 2) cats.forEach(c => { const d = document.createElement("div"); d.className = "dv-grp"; d.innerHTML = `<b>■ ${c}</b>`; chips.filter((_, i) => ITEMS[i].c === c).forEach(x => d.append(x)); doc.append(d); });
      else { const t = document.createElement("div"); t.className = "dv-tbl"; cats.forEach(c => { const th = document.createElement("div"); th.className = "th"; th.textContent = c; const td = document.createElement("div"); td.className = "td"; chips.filter((_, i) => ITEMS[i].c === c).forEach(x => td.append(x)); t.append(th, td); }); doc.append(t); }
    }
    stat("③ 整理の段階", k + " / 3（" + LAYN[k] + "）"); stat("③ 見出しの数", (k >= 2 ? cats.length : 0) + " 個");
    cap3.textContent = `状態：${LAYN[k]}${k >= 2 ? (g3.order === "imp" ? "（来場者が知りたい順）" : "（元の文に出てきた順）") : ""}`;
    P3s.ctl.querySelectorAll("[data-lay]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.lay === k));
    P3s.ctl.querySelectorAll("[data-ord]").forEach(b => b.setAttribute("aria-pressed", b.dataset.ord === g3.order));
  }
  async function flip(k, stage) { // 同じ文（要素）が新しい位置へ移動する様子を見せる
    const before = chips.map(c => c.getBoundingClientRect());
    layout(k);
    const after = chips.map(c => c.getBoundingClientRect());
    const d = chips.map((c, i) => [before[i].left - after[i].left, before[i].top - after[i].top]);
    chips.forEach(c => { c.style.position = "relative"; }); // inline のとき transform は効かない（段落へ戻るときは瞬時に切り替わる）
    await tween(900, p => chips.forEach((c, i) => { c.style.transform = `translate(${d[i][0] * (1 - p)}px,${d[i][1] * (1 - p)}px)`; }), stage);
    chips.forEach(c => { c.style.transform = ""; c.style.position = ""; });
  }
  P3s.ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div class="field">整理の段階</div><div class="dv-taskbtns" role="group" aria-label="整理の段階">${LAYN.map((n, k) => `<button class="btn plain sm" data-lay="${k}" aria-pressed="false">${["文章", "ラベル", "グループ", "表"][k]}</button>`).join("")}</div>
    <div class="field">並べる順（グループ・表）</div><div class="dv-taskbtns" role="group" aria-label="並べる順"><button class="btn plain sm" data-ord="imp">知りたい順</button><button class="btn plain sm" data-ord="orig">元の文の順</button></div>`;
  P3s.ctl.addEventListener("click", e => {
    const l = e.target.closest("[data-lay]"), o = e.target.closest("[data-ord]");
    if (l) { flip(+l.dataset.lay); simEvent(meta.id, "operate", { part: 3, layout: +l.dataset.lay }); }
    if (o) { g3.order = o.dataset.ord; flip(g3.layout); simEvent(meta.id, "operate", { part: 3, order: g3.order }); }
  });
  const obs3 = document.createElement("div"); P3s.left.appendChild(obs3);
  const stage3 = createStage(obs3, { reset() { layout(0); }, steps: [
    { label: "ラベル付け：1文ずつ「何についての情報か」を見分ける", run: () => flip(1, stage3), snap: () => layout(1) },
    { label: "グループ化：同じ種類の文を集め、見出しを付ける", run: () => flip(2, stage3), snap: () => layout(2) },
    { label: "表にする：見出し（項目）と内容を2列にそろえる", run: () => flip(3, stage3), snap: () => layout(3) },
  ] });
  stages.push(stage3); P3s.left.appendChild(P3s.ctl);
  P3s.left.appendChild(msHost3);
  const MS3 = missionPanel(msHost3, meta.id, MDEF.slice(1)), fb3 = document.createElement("div"); fb3.className = "panel"; msHost3.appendChild(fb3);
  const FPOOL = [{ q: "会場はどこ？", a: 5 }, { q: "持ってくる物は？", a: 3 }, { q: "車で来てもよい？", a: 7 }, { q: "何時から何時まで？", a: 6 }, { q: "入場に必要なものは？", a: 4 }, { q: "吹奏楽部の演奏はいつ？", a: 0 }, { q: "雨の日はどうなる？", a: 2 }, { q: "開催日は？", a: 1 }, { q: "問い合わせ先は？", a: 8 }];
  let finding = false;
  const paintFb = (msg = "") => { fb3.innerHTML = `<button class="btn sm" data-fb="go" ${finding ? "disabled" : ""}>「最速で探せ」を始める</button><span class="muted" style="font-size:12.5px"> 今の状態：${LAYN[g3.layout]}</span>${msg ? `<p style="font-size:13px;margin:6px 0 0">${msg}</p>` : ""}`; };
  fb3.addEventListener("click", async e => {
    if (!e.target.closest('[data-fb="go"]') || finding) return;
    finding = true; paintFb("お知らせの下に質問が出る。"); findHost.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const qs = FPOOL.slice().sort(() => Math.random() - .5).slice(0, 3);
    const r = await findTask("ミッション", qs); finding = false; if (!alive) return;
    const sc = Math.max(0, Math.round(100 - 12 * Math.max(0, r.avg - 2.5) - 20 * r.miss));
    MS3.report("find", sc, `${LAYN[g3.layout]}・平均${r.avg.toFixed(1)}秒・まちがい${r.miss}回`); paintFb(`平均 ${r.avg.toFixed(1)} 秒・まちがい ${r.miss} 回 → <b>${sc}点</b>`);
  });
  P3s.ctl.addEventListener("click", () => { if (!finding) paintFb(); });
  paintFb();
  layout(0);
  note(P3s.left, "お知らせは架空です。探す実験は「前」と「後」で別の質問を使っています（同じ質問だと2回目は答えの場所を覚えているため）。時間は目安で、人や質問によって変わります。");

  const results = {};
  function findTask(tag, qs) {
    return new Promise(res => {
      const box = document.createElement("div"); box.className = "panel fade-in"; findHost.innerHTML = ""; findHost.appendChild(box);
      let i = 0, t0 = 0, miss = 0; const times = []; stat("③ 探す実験：見つけた", "0 / " + qs.length + " 問"); stat("③ 探す実験：まちがい", "0 回"); stat("③ 探す実験：平均", "—");
      const show = () => { box.innerHTML = `<div class="eyebrow">探す実験（${tag}）${i + 1}/${qs.length}</div><p style="margin:.2em 0"><b>${qs[i].q}</b><br><span class="muted" style="font-size:13px">答えが書いてある文を、上のお知らせの中からタップ。</span></p>`; box.dataset.ans = qs[i].a; t0 = performance.now(); };
      const onClick = e => {
        const c = e.target.closest(".dv-chip"); if (!c || !box.isConnected) return;
        if (+c.dataset.i === qs[i].a) {
          times.push((performance.now() - t0) / 1000); stat("③ 探す実験：見つけた", times.length + " / " + qs.length + " 問"); stat("③ 探す実験：平均", (times.reduce((a, v) => a + v, 0) / times.length).toFixed(1) + " 秒"); c.classList.add("hit"); setTimeout(() => c.classList.remove("hit"), 600);
          i++; if (i < qs.length) show();
          else { doc.removeEventListener("click", onClick); const r = { avg: times.reduce((s, v) => s + v, 0) / times.length, miss }; results[tag] = r; box.innerHTML = `<div class="eyebrow">探す実験（${tag}）完了</div><p>平均 ${r.avg.toFixed(1)} 秒、まちがったタップ ${miss} 回</p>`; delete box.dataset.ans; simEvent(meta.id, "operate", { part: 3, find: tag, ...r }); res(r); }
        } else { miss++; stat("③ 探す実験：まちがい", miss + " 回"); c.classList.add("miss"); setTimeout(() => c.classList.remove("miss"), 600); }
      };
      doc.addEventListener("click", onClick);
      show();
    });
  }

  (async () => {
    const { flow, cyc } = P3s;
    guide(flow, "文化祭のお知らせ（架空）が、1つの段落にベタ書きされている。整理すると何が変わる？", "think");
    const P3 = { simId: meta.id, type: "predict", q: "同じ9つの文を、見出し付きの表に整理（構造化）すると、必要な情報を探す時間はどうなると思う？",
      choices: ["長くなる（表の線や見出しを読む手間が増える）", "短くなる", "変わらない（文字の量は同じだから）", "文が減るので、探せない情報が出てくる"], answer: 1, k: ["k-structuring"] };
    await askM(flow, P3); if (!alive) return;
    cyc.set(1);
    guide(flow, "操作：お知らせの下の「探す実験（前）」に答えよう。質問の答えが書かれた文をタップする。時間を測っている。");
    flip(0);
    await findTask("前", [{ q: "会場はどこ？", a: 5 }, { q: "持ってくる物は？", a: 3 }, { q: "車で来てもよい？", a: 7 }]); if (!alive) return;
    cyc.set(2);
    guide(flow, "観察：▶ で、同じ文が ラベル付け→グループ化→表 と整理されていく様子を見よう。文そのものは1つも増減しない。");
    stage3.restart();
    await waitPlay(stage3); if (!alive) return;
    guide(flow, "整理した後で、もう一度「探す実験（後）」をしよう。");
    await findTask("後", [{ q: "何時から何時まで？", a: 6 }, { q: "入場に必要なものは？", a: 4 }, { q: "吹奏楽部の演奏はいつ？", a: 0 }]); if (!alive) return;
    const a = results["前"], b = results["後"];
    const tbl = document.createElement("div"); tbl.className = "panel";
    tbl.innerHTML = `<div class="eyebrow">観察の結果（あなたの記録）</div><table class="dv-res"><thead><tr><th></th><th>平均時間</th><th>まちがったタップ</th></tr></thead>
      <tbody><tr><td>前（文章のまま）</td><td>${a.avg.toFixed(1)} 秒</td><td>${a.miss} 回</td></tr><tr><td>後（見出し付きの表）</td><td>${b.avg.toFixed(1)} 秒</td><td>${b.miss} 回</td></tr></tbody></table>
      <p class="muted" style="font-size:13px;margin:.4em 0 0">${b.avg < a.avg ? "整理した後のほうが速かった。" : "今回は整理した後のほうが速くならなかった。質問の違いや慣れでも変わるので、何度か試して比べよう。"}</p>`;
    flow.appendChild(tbl);
    cyc.set(3);
    revealPredict(flow, P3, "文の量は同じでも、見出し（項目名）があると全文を読まずに目的の場所へ直接たどり着ける。");
    await askM(flow, { simId: meta.id, type: "reason", q: "表にすると速く探せる主な理由は？",
      choices: ["文字が大きくなるから", "「会場」「持ち物」などの見出しが手がかりになり、全文を読まずに目的の項目へ直接たどり着けるから", "文の数が減るから", "色がたくさん使われるから"], answer: 1,
      why: "構造化で情報のまとまりと見出しが見えるようになると、読み手は見出しだけを拾い読みして目的の情報を探せる。", k: ["k-structuring"] });
    cyc.set(4);
    await askM(flow, { simId: meta.id, type: "explain", q: "「構造化」の説明として最も適切なのは？",
      choices: ["情報を図や記号に置き換えて直感的に伝えること", "情報どうしの関係・まとまり・順序を整理し、見出し・箇条書き・表などで構造が分かるようにすること", "不要な情報を捨てて本質だけを残すこと", "数値をグラフにして傾向を見えるようにすること"], answer: 1,
      why: "①③は抽象化、④は可視化。構造化は要素どうしの関係を整理して結び付ける手法（例：案内文を項目ごとの箇条書きにする、Webサイトの階層メニュー）。", k: ["k-structuring"] });
    cyc.set(5); msHost3.hidden = false;
    guide(flow, "条件変更：「条件を変える」の「並べる順」を<b>元の文の順</b>と<b>知りたい順</b>に切り替え、「グループ」「表」の段階でも比べよう。");
    await askM(flow, { simId: meta.id, type: "reason", q: "表の上のほうに「日時」「会場」を置く（来場者が知りたい順に並べる）ねらいとして最も適切なのは？",
      choices: ["表の行数を減らすため", "多くの人が最初に知りたい重要な情報を、視線が最初に向かう上のほうに置いて見つけやすくするため", "文字の量を均等にするため", "元の文の順番を守るため"], answer: 1,
      why: "構造化では、まとまりを作るだけでなく、情報の優先順位に合わせて並べる順も設計する。", k: ["k-structuring"] });
    cyc.set(6);
    linkPanel(flow, [["k-structuring", "構造化の問題"], ["k-information-design", "情報デザインの問題"]]);
    cyc.set(7);
    await askM(flow, { simId: meta.id, type: "apply", q: "全校の避難訓練のお知らせを作る。構造化として最も適切なのは？",
      choices: ["すべてを1つの段落に書き、重要な語だけ赤字にする", "「日時」「集合場所」「避難経路」「持ち物」などの見出しで分け、避難の手順は番号付きの箇条書きにする", "すべての文字を大きくする", "イラストを増やして文字を減らす"], answer: 1,
      why: "見出しでまとまりを分け、手順のように順序が大事な情報は番号付きで並べると、関係と順序が一目で分かる。", k: ["k-structuring"] });
    cyc.set(8); finish(3);
  })();

  simEvent(meta.id, "start");
  return { destroy() { alive = false; timers.forEach(clearInterval); stages.forEach(s => s.destroy()); } };
}

/* 使った knowledge id
 k-information-design : 情報デザイン（表現・機能・論理の側面。ここでは表現の手法）
 k-visualization      : 可視化。情報を視覚的に表し、特徴や傾向をつかみやすくする
 k-chart-choice       : 目的に合う表し方の選択（正確な値→表、大小→棒、推移→折れ線、割合→円・帯）
 k-graph-axis-trick   : 縦軸の起点を0以外にすると差が誇張されて見える
 k-pie-misuse         : 円・帯グラフは合計が全体（100%）になるときだけ使える（複数回答・時系列には不適）
 k-abstraction        : 抽象化。目的に必要な本質だけを抜き出す（省きすぎると伝わらない）
 k-pictogram          : ピクトグラム（案内用図記号）。言語に頼らず形で伝える。JIS Z8210
 k-structuring        : 構造化。情報の関係・まとまり・順序を整理し、見出し・箇条書き・表で示す
*/
