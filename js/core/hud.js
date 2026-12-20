// 常時表示できる情報パネル（FPS・フレーム時間・メモリ・シミュの計測値：パケット数など）。
// シミュ側からは  stat("送信パケット", 12)  /  bump("再送")  で値を出す（無効時は何もしない）。
import { setting } from "./store.js";

const S = new Map();           // シミュの計測値（画面遷移でクリア）
let el = null, raf = 0, frames = 0, last = performance.now(), fps = 0, worst = 0, prev = performance.now();
let gameXp = null, tick = 0, expanded = null;
// 狭い画面では小さな「60fps · 17ms」の札だけ出し、タップで表を開閉する（広い画面は表を開いた状態から）
const narrow = () => matchMedia("(max-width: 860px)").matches;
const isOpen = () => expanded ?? !narrow();

export function on() { const v = setting("hud"); return v === true; }
export function stat(k, v) { S.set(k, v); }
export function bump(k, n = 1) { S.set(k, (+S.get(k) || 0) + n); }
export function clearStats() { S.clear(); }
export function setXp(x) { gameXp = x; }
// カスタムイベントでも受け付ける（依存を増やしたくないシミュ用）
addEventListener("hud", e => { const d = e.detail || {}; if (d.bump) bump(d.k, d.n || 1); else stat(d.k, d.v); });

function loop(t) {
  frames++; const dt = t - prev; prev = t; if (dt > worst) worst = dt;
  if (t - last >= 500) {
    fps = frames * 1000 / (t - last); frames = 0; last = t;
    draw(); worst = 0;
  }
  raf = requestAnimationFrame(loop);
}
function row(k, v, cls = "") { return `<div class="hr ${cls}"><span>${k}</span><b>${v}</b></div>`; }
function draw() {
  if (!el) return;
  const open = isOpen(); el.classList.toggle("mini", !open); el.setAttribute("aria-expanded", open);
  if (!open) {
    const c = fps >= 50 ? "good" : fps >= 30 ? "mid" : "bad", items = setting("hudItems") || {};
    const first = items.perf !== false ? `<b>${fps.toFixed(0)}</b>fps · ${worst.toFixed(0)}ms` : `<b>${S.size}</b>項目`;
    el.innerHTML = `<span class="${items.perf !== false ? c : ""}">${first}</span><span class="hx" aria-hidden="true">▾</span>`;
    return;
  }
  const items = setting("hudItems") || { perf: true, sim: true };
  let h = "";
  if (items.perf !== false) {
    const c = fps >= 50 ? "good" : fps >= 30 ? "mid" : "bad";
    h += row("FPS", fps.toFixed(0), c) + row("フレーム最大", worst.toFixed(1) + " ms");
    const m = performance.memory; if (m) h += row("JSメモリ", (m.usedJSHeapSize / 1048576).toFixed(0) + " MB");
    const gl = document.querySelector("canvas"); if (gl) h += row("描画", gl.width + "×" + gl.height);
    h += row("DOM要素", document.getElementsByTagName("*").length);
  }
  if (items.sim !== false) {
    if (gameXp != null) h += row("研究pt", gameXp);
    if (S.size) h += `<div class="hsep"></div>` + [...S].map(([k, v]) => row(k, typeof v === "number" ? (Number.isInteger(v) ? v : v.toFixed(2)) : v)).join("");
  }
  el.innerHTML = h + `<div class="hclose">タップでたたむ ▴</div>`;
}
export function applyHud() {
  document.body.classList.toggle("hud-on", on());
  if (on()) {
    if (!el) {
      el = document.createElement("button"); el.id = "hud"; el.type = "button"; el.setAttribute("aria-label", "情報パネル（タップで開く・たたむ）");
      el.addEventListener("click", () => { expanded = !isOpen(); draw(); });
      document.body.appendChild(el);
    }
    el.dataset.pos = setting("hudPos") || "tr";
    draw();
    if (!raf) { last = prev = performance.now(); raf = requestAnimationFrame(loop); }
    if (!tick) tick = setInterval(() => { if (performance.now() - last > 1200) { fps = 0; draw(); } }, 1000); // 描画が止まっていても計測値は更新
  } else {
    if (el) { el.remove(); el = null; }
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (tick) { clearInterval(tick); tick = 0; }
  }
}
