// アニメーション共通コントローラ。
// シミュは「ステップ列」を渡す。各ステップ = { label, apply(state) / do(dur) : Promise, note }。
// 再生 / 一時停止 / コマ送り / 1つ戻る / 最初から / 速度 / 繰り返し / 動きの低減 を提供する。
import { get, setting } from "./store.js";

export function reducedMotion() {
  const s = get().settings.reduceMotion;
  if (s === true || s === false) return s;
  return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// 表示の「1×」＝以前の 0.5×（1× が速すぎるとの指摘で 2026-12-20 に変更）
export const SPEED_BASE = 0.5;
export const sleep = ms => new Promise(r => setTimeout(r, ms));

// 補間ヘルパ: tween(dur, t => {...}) ; 動きの低減時は最後の状態だけ描く
export function tween(dur, fn, stage) {
  const sp = stage ? stage.speed : 1;
  if (reducedMotion() || dur <= 0) { fn(1); return Promise.resolve(); }
  return new Promise(res => {
    const t0 = performance.now(), D = dur / sp;
    const loop = now => {
      if (stage && stage._abort) { fn(1); return res(); }
      if (stage && stage.paused) { stage._resumeHooks.push(() => requestAnimationFrame(loop)); return; }
      const t = Math.min(1, (now - t0) / D);
      fn(ease(t));
      t < 1 ? requestAnimationFrame(loop) : res();
    };
    requestAnimationFrame(loop);
  });
}
export const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

/**
 * createStage(host, { steps, onStep, loop })
 * steps: [{ label, run: async (stage) => {}, snap?: () => void }]
 *   run: アニメ付きで実行（tween を使う）。snap: アニメ無しで「このステップ終了時の状態」にする（戻る/低減用）。
 * 戻る は「最初から snap を順に適用」して実現するので、snap は冪等にすること。
 */
export function createStage(host, opt = {}) {
  const st = {
    steps: opt.steps || [], i: 0, paused: true, playing: false, speed: (setting("speedView") || 1) * SPEED_BASE, loop: !!opt.loop,
    _abort: false, _resumeHooks: [], onStep: opt.onStep || (() => {}), reset: opt.reset || (() => {}),
  };
  const bar = document.createElement("div");
  bar.className = "stagebar";
  bar.innerHTML = `
    <div class="sbbtns" role="group" aria-label="再生の操作">
    <button class="sb" data-a="restart" title="最初から" aria-label="最初から">⏮</button>
    <button class="sb" data-a="back" title="1つ戻る" aria-label="1つ戻る">◀</button>
    <button class="sb main" data-a="play" title="再生/一時停止" aria-label="再生">▶</button>
    <button class="sb" data-a="step" title="コマ送り" aria-label="コマ送り">▶|</button></div>
    <span class="sbinfo" aria-live="polite"></span>
    <div class="sbopts">
    <label class="sbspeed"><span class="sbt">速さ</span><select data-a="speed" aria-label="速さ">${[0.5, 1, 2, 3, 4, 6].map(v => `<option value="${v}" ${v * SPEED_BASE == st.speed ? "selected" : ""}>${v}×</option>`).join("")}</select></label>
    <label class="sbloop" title="繰り返し"><input type="checkbox" data-a="loop" ${st.loop ? "checked" : ""}><span>繰り返し</span></label></div>`;
  host.appendChild(bar);
  const info = bar.querySelector(".sbinfo"), playBtn = bar.querySelector('[data-a="play"]');

  function paint() {
    const s = st.steps[st.i - 1];
    info.textContent = st.steps.length ? `${st.i}/${st.steps.length}${s ? "　" + s.label : ""}` : "";
    playBtn.textContent = st.playing && !st.paused ? "⏸" : "▶";
    playBtn.setAttribute("aria-label", st.playing && !st.paused ? "一時停止" : "再生");
  }
  async function runOne() {
    if (st.i >= st.steps.length) return false;
    const s = st.steps[st.i];
    st.i++; paint(); st.onStep(st.i, s);
    if (reducedMotion() && s.snap) s.snap(); else await s.run(st);
    return true;
  }
  async function play() {
    if (st.playing) { st.paused = !st.paused; if (!st.paused) { const h = st._resumeHooks; st._resumeHooks = []; h.forEach(f => f()); } paint(); return; }
    st.playing = true; st.paused = false; st._abort = false; paint();
    while (st.playing) {
      if (st.paused) { await sleep(60); continue; }
      const more = await runOne();
      if (st._abort) break;
      if (!more) { if (st.loop) { restart(true); await sleep(400); continue; } break; }
      await sleep(reducedMotion() ? 500 / st.speed : 120);
    }
    st.playing = false; st.paused = true; paint();
  }
  function stop() { st._abort = true; st.playing = false; st.paused = true; const h = st._resumeHooks; st._resumeHooks = []; h.forEach(f => f()); }
  function restart(keepPlaying) {
    if (!keepPlaying) stop();
    st.i = 0; st.reset(); paint(); st.onStep(0, null);
  }
  async function step() { if (st.playing) stop(); st._abort = false; await runOne(); paint(); }
  function back() {
    if (st.playing) stop();
    const target = Math.max(0, st.i - 1);
    st.reset(); st.i = 0;
    for (let k = 0; k < target; k++) { const s = st.steps[k]; s.snap ? s.snap() : null; st.i++; }
    paint(); st.onStep(st.i, st.steps[st.i - 1]);
  }
  bar.addEventListener("click", e => {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "play") play(); else if (a === "step") step(); else if (a === "back") back(); else if (a === "restart") restart();
  });
  bar.addEventListener("change", e => {
    const a = e.target.dataset.a;
    if (a === "speed") { st.speed = +e.target.value * SPEED_BASE; setting("speedView", +e.target.value); }
    if (a === "loop") st.loop = e.target.checked;
  });
  Object.assign(st, {
    el: bar, play, stop, step, back, restart,
    setSteps(steps) { stop(); st.steps = steps; st.i = 0; st.reset(); paint(); },
    destroy() { stop(); bar.remove(); },
  });
  paint();
  return st;
}
