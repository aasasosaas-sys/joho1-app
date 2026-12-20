// 効果音（WebAudioで合成。音声ファイル不要）。設定 sfx が false なら鳴らさない。
import { setting } from "./store.js";
let ac = null;
const N = { ok: [[660, .07], [880, .12]], ng: [[220, .16]], point: [[784, .06], [1046, .06], [1318, .12]], rank: [[523, .1], [659, .1], [784, .1], [1046, .25]], start: [[392, .08], [523, .08], [784, .18]], click: [[1200, .02]], star: [[988, .08], [1318, .2]] };
export function sfx(kind) {
  if (setting("sfx") === false || !N[kind]) return;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // 操作前は鳴らさない（自動再生制限）
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    let t = ac.currentTime; const vol = (setting("sfxVol") ?? 0.25);
    for (const [f, d] of N[kind]) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = kind === "ng" ? "sawtooth" : "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * (kind === "ng" ? .5 : 1), t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02); t += d * .85;
    }
  } catch {}
}
