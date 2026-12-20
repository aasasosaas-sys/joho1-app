// セキュリティ系シミュ（sec-*）の共通ヘルパ。シミュ本体ではない（#/sim/_sec は開けない）。
// すべて架空の隔離された教育用の世界で完結し、外部へ通信する機能は一切ない。
import { char } from "../core/chars.js";
import { tween } from "../core/stage.js";

export const NS = "http://www.w3.org/2000/svg";
export const svgEl = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/** SVG 内にキャラを置く。a.move(x,y,dur,stage) でアニメ移動、a.mood(m) で表情を変える */
export function actor(parent, kind, o = {}) {
  const size = o.size || 56, g = svgEl("g", { class: "actor" }, parent);
  let x = o.x || 0, y = o.y || 0, mood = o.mood || "normal";
  const draw = () => { g.innerHTML = ""; const c = char(kind, { size, mood, title: o.title }); c.setAttribute("x", -size / 2); c.setAttribute("y", -size); g.appendChild(c);
    if (o.label) svgEl("text", { x: 0, y: 14, "text-anchor": "middle", "font-size": 12, fill: "var(--ink2)" }, g).textContent = o.label; };
  const place = () => g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  draw(); place();
  return {
    g,
    get x() { return x; }, get y() { return y; },
    at(nx, ny) { x = nx; y = ny; place(); return this; },
    async move(nx, ny, dur, stage) { const x0 = x, y0 = y; await tween(dur, p => { x = x0 + (nx - x0) * p; y = y0 + (ny - y0) * p; place(); }, stage); },
    mood(m) { if (m !== mood) { mood = m; draw(); } return this; },
    show(v) { g.style.display = v ? "" : "none"; return this; },
  };
}

/** 観察（ステージ）が最後まで進むのを待つ */
export function waitStage(stage) {
  return new Promise(res => { const t = setInterval(() => { if (stage.steps.length && stage.i >= stage.steps.length) { clearInterval(t); res(); } }, 300); });
}

/** 架空世界の注記（全 sec シミュ共通） */
export function worldNote() {
  const d = document.createElement("p"); d.className = "muted"; d.style.fontSize = "12.5px";
  d.textContent = "この体験はアプリの中だけの架空の世界（隔離された教育用モデル）です。実在のシステムやネットワークには一切通信しません。";
  return d;
}

/** 関連問題リンク */
export function related(host, links) {
  const d = document.createElement("div"); d.className = "panel fade-in";
  d.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p><div class="row">${links.map(([k, t], i) => `<a class="btn sm ${i ? "ghost" : ""}" href="#/practice/k/${k}">${t}</a>`).join("")}</div>`;
  host.appendChild(d); return d;
}

/** 大きな数の表示（万・億・兆・京 / それ以上は 10 の累乗） */
export function bigJa(n) {
  if (typeof n === "bigint") n = Number(n);
  if (!isFinite(n)) return "∞";
  if (n < 1e4) return Math.round(n).toLocaleString();
  const u = [[1e16, "京"], [1e12, "兆"], [1e8, "億"], [1e4, "万"]];
  if (n >= 1e20) { const e = Math.floor(Math.log10(n)); return `約 ${(n / 10 ** e).toFixed(1)}×10<sup>${e}</sup>`; }
  for (const [v, s] of u) if (n >= v) return `約 ${(n / v).toLocaleString(undefined, { maximumFractionDigits: n / v < 100 ? 1 : 0 })}${s}`;
  return String(n);
}
/** 秒 → 人が読める時間 */
export function timeJa(sec) {
  if (sec < 1e-3) return "一瞬（0.001秒未満）";
  if (sec < 60) return `${sec < 1 ? sec.toFixed(3) : sec.toFixed(1)} 秒`;
  if (sec < 3600) return `${(sec / 60).toFixed(1)} 分`;
  if (sec < 86400) return `${(sec / 3600).toFixed(1)} 時間`;
  const yr = sec / (365.25 * 86400);
  if (yr < 1) return `${(sec / 86400).toFixed(1)} 日`;
  if (yr < 1e4) return `${yr.toLocaleString(undefined, { maximumFractionDigits: 1 })} 年`;
  return `${bigJa(yr)} 年`;
}

/** BigInt のべき乗剰余（おもちゃの公開鍵暗号・署名の計算用） */
export function modpow(b, e, m) {
  b = BigInt(b) % BigInt(m); e = BigInt(e); m = BigInt(m); let r = 1n;
  while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; }
  return Number(r);
}

/** おもちゃのハッシュ関数（32ビット: FNV-1a ＋ 攪拌）。実際の SHA-256 などとは別物 */
export function toyHash(str) {
  let h = 0x811c9dc5;
  for (const ch of new TextEncoder().encode(str)) { h ^= ch; h = Math.imul(h, 0x01000193) >>> 0; }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0; h ^= h >>> 16;
  return (h >>> 0).toString(16).padStart(8, "0");
}

/** 吹き出し（SVG 内） */
export function balloon(parent, x, y, text, o = {}) {
  const g = svgEl("g", { class: "balloon" }, parent);
  const w = o.w || Math.max(60, [...text].length * (o.fs || 13) * 0.95 + 18), h = o.h || 26;
  svgEl("rect", { x: x - w / 2, y: y - h, width: w, height: h, rx: 8, fill: o.fill || "var(--surface)", stroke: o.stroke || "var(--line)" }, g);
  const t = svgEl("text", { x, y: y - h / 2 + 4.5, "text-anchor": "middle", "font-size": o.fs || 13, fill: o.ink || "var(--ink)", "font-family": o.mono ? "var(--mono)" : "var(--font)" }, g);
  t.textContent = text; return g;
}

export function seg(host, name, opts, val, onChange) {
  const d = document.createElement("div"); d.className = "seg"; d.setAttribute("role", "group"); d.setAttribute("aria-label", name);
  const paint = () => [...d.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.v === String(val)));
  opts.forEach(([v, t]) => { const b = document.createElement("button"); b.type = "button"; b.dataset.v = v; b.textContent = t; b.style.minHeight = "44px"; b.onclick = () => { val = v; paint(); onChange(v); }; d.appendChild(b); });
  paint(); host.appendChild(d); return { el: d, set(v) { val = v; paint(); } };
}

/** 予測するまで観察（ステージ操作）をロックする。unlock() で解除 */
export function lockStage(obs) {
  const msg = document.createElement("p"); msg.className = "muted"; msg.style.cssText = "font-size:13px;margin:4px 0";
  msg.textContent = "先に右（スマホでは下）の「予測しよう」に答えると、観察を始められます。";
  obs.prepend(msg); obs.style.opacity = ".45"; obs.style.pointerEvents = "none"; obs.setAttribute("aria-disabled", "true");
  return () => { msg.remove(); obs.style.opacity = ""; obs.style.pointerEvents = ""; obs.removeAttribute("aria-disabled"); };
}
