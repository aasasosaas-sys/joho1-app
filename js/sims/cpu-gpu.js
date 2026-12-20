// CPUとGPUの処理方法の比較。少数の強いコア（CPU）と多数の単純なコア（GPU）で、同じ絵の全画素を塗る時間をくらべる。
import { createStage, tween } from "../core/stage.js";
import { stat } from "../core/hud.js";
import { char, legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import * as THREE from "three";
import { OrbitControls } from "three/addons/OrbitControls.js";
import { makePeg, makeAI, blockSwarm, diorama, roundedBoxGeo, toyMat, tickChar, face, overlay, isDarkTheme, AI_KINDS } from "../core/chars3d.js";
import { QUALITY, autoQuality, qualityPref, webglOK } from "./_pc3d.js";
import { reducedMotion } from "../core/stage.js";
import { setting } from "../core/store.js";
import { missionPanel } from "../ui/mission.js";

export const meta = {
  id: "cpu-gpu", title: "CPUとGPU：少数の強いコアと多数の単純なコア", unit: { major: "コンピュータとプログラミング", middle: "コンピュータの構成と動作" },
  knowledge: ["k-hw-gpu-parallel", "k-hw-cpu-core", "k-hw-parallel-limit"], level: 2, threeD: false,
  summary: "絵の全画素の色を計算する仕事を、CPU（強いコア4個）とGPU（単純なコア256個）にやらせて時間をくらべる。画素数や計算の種類を変えると、どちらが速いかが入れ替わる。",
};

// 教育用モデルの数値（単位時間）
const M = { cpuCores: 4, cpuCost: 1, gpuCores: 256, gpuCost: 4, send: 8, back: 8 };
const SIZES = { 4: [2, 2], 64: [8, 8], 768: [32, 24], 3072: [64, 48] };

export function plan(N, dep) {
  const cpu = dep ? N * M.cpuCost : Math.ceil(N / M.cpuCores) * M.cpuCost;
  const gpuCalc = dep ? N * M.gpuCost : Math.ceil(N / M.gpuCores) * M.gpuCost;
  return { cpu, gpu: M.send + gpuCalc + M.back, gpuCalc };
}
// 画素 i の完成時刻
const cpuDone = (i, dep) => dep ? (i + 1) * M.cpuCost : (Math.floor(i / M.cpuCores) + 1) * M.cpuCost;
const gpuDone = (i, dep) => M.send + (dep ? (i + 1) * M.gpuCost : (Math.floor(i / M.gpuCores) + 1) * M.gpuCost);

function pixColor(x, y, w, h) { // 夕焼けの絵（位置だけで色が決まる）
  const u = (x + 0.5) / w, v = (y + 0.5) / h;
  const dx = u - 0.68, dy = v - 0.42;
  if (dx * dx + dy * dy < 0.018) return [255, 214, 90];
  const mount = 0.62 + 0.12 * Math.sin(u * 7.0) + 0.05 * Math.sin(u * 17.0);
  if (v > mount) return [40 + 30 * u, 70 + 40 * (1 - v), 70];
  return [235 - 120 * v, 120 - 60 * v + 60 * u, 120 + 110 * v];
}

// ある時刻 t の様子（2D・3D 共通）
function stateAt(N, dep, t) {
  const P = plan(N, dep), calc = t > M.send && t < M.send + P.gpuCalc;
  const gpuBusy = calc ? (dep ? 1 : Math.min(M.gpuCores, N - Math.floor((t - M.send) / M.gpuCost) * M.gpuCores)) : 0;
  const cpuActive = t > 0 && t < P.cpu ? (dep ? 1 : Math.min(M.cpuCores, N)) : 0;
  const cpuPhase = t <= 0 ? "待機" : t >= P.cpu ? "完了" : dep ? "1個のコアだけが順番に計算（ほかは前の結果待ち）" : `${cpuActive}個のコアが1画素ずつ同時に計算`;
  const gpuPhase = t <= 0 ? "待機" : t < M.send ? "データをGPUへ転送中" : calc ? (dep ? "前の結果待ちで1個ずつしか計算できない" : `${gpuBusy}個のコアが同時に計算`) : t < P.gpu ? "結果をCPU側へ返す転送中" : "完了";
  return { P, calc, gpuBusy, cpuActive, cpuPhase, gpuPhase };
}
/** 絵（画素）を描く。2Dの図と3Dの壁のテクスチャで共通 */
function drawPic(g, N, dep, who, t, x0, y0, aw, ah, bg, line) {
  const [w, h] = SIZES[N], cell = Math.min(aw / w, ah / h), px = x0 + (aw - cell * w) / 2, py = y0 + (ah - cell * h) / 2;
  g.fillStyle = bg; g.fillRect(x0, y0, aw, ah);
  for (let i = 0; i < N; i++) {
    const x = i % w, y = Math.floor(i / w), dt = who === "cpu" ? cpuDone(i, dep) : gpuDone(i, dep);
    if (dt <= t) { const c = pixColor(x, y, w, h); g.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; g.fillRect(px + x * cell, py + y * cell, Math.ceil(cell), Math.ceil(cell)); }
  }
  if (cell >= 10) { g.strokeStyle = line; g.lineWidth = 1; for (let x = 0; x <= w; x++) { g.beginPath(); g.moveTo(px + x * cell, py); g.lineTo(px + x * cell, py + h * cell); g.stroke(); } for (let y = 0; y <= h; y++) { g.beginPath(); g.moveTo(px, py + y * cell); g.lineTo(px + w * cell, py + y * cell); g.stroke(); } }
}
function labelSprite(text, hh = 0.045) {
  const c = document.createElement("canvas"), x = c.getContext("2d"), font = '700 30px "BIZ UDPGothic","Hiragino Sans","Noto Sans JP",sans-serif';
  x.font = font; c.width = Math.ceil(x.measureText(text).width + 24); c.height = 50; x.font = font;
  x.fillStyle = "rgba(255,250,240,.92)"; x.beginPath(); x.roundRect(0, 0, c.width, c.height, 14); x.fill(); x.fillStyle = "#3b2f25"; x.textBaseline = "middle"; x.fillText(text, 12, 26);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, sizeAttenuation: false })); s.scale.set(hh * c.width / c.height, hh, 1); s.renderOrder = 10; return s;
}

/* ---------- 3D のジオラマ（CPUの工房とGPUの工房） ---------- */
class Lab3D {
  constructor(host) {
    this.pref = qualityPref(); this.q = this.pref === "auto" ? autoQuality() : this.pref; this.seg = this.q === "low" ? 1 : 2;
    this.wrap = document.createElement("div"); this.wrap.style.cssText = "position:relative;width:100%;touch-action:none"; host.appendChild(this.wrap);
    const S = this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(38, 1.5, 0.1, 100); this.actors = []; this.active = 0; this.alive = true;
    this.dio = diorama(S, { dark: isDarkTheme(), radius: 8.6, y: -0.3, seg: this.seg === 1 ? 32 : 56 });
    const plat = (x, col) => { const m = new THREE.Mesh(roundedBoxGeo(4.6, 0.3, 3.9, 0.14, this.seg), toyMat(col)); m.position.set(x, -0.15, 0.1); m.receiveShadow = m.castShadow = true; S.add(m); };
    plat(-3.0, 0xf3e6cc); plat(3.0, 0xe3dbf3);
    const bridge = new THREE.Mesh(roundedBoxGeo(1.8, 0.14, 0.9, 0.05, 1), toyMat(0xc98b5e)); bridge.position.set(0, -0.1, 0.9); bridge.receiveShadow = true; S.add(bridge);
    this.pic = {}; this.tex = {};
    for (const [who, x] of [["cpu", -3.0], ["gpu", 3.0]]) {
      const fr = new THREE.Mesh(roundedBoxGeo(3.5, 2.6, 0.16, 0.08, this.seg), toyMat(0xf2e8d5)); fr.position.set(x, 1.45, -1.35); fr.castShadow = true; S.add(fr);
      const leg = new THREE.Mesh(roundedBoxGeo(0.18, 0.3, 0.18, 0.04, 1), toyMat(0x9c6b46)); leg.position.set(x, 0.1, -1.35); S.add(leg);
      const c = document.createElement("canvas"); c.width = 320; c.height = 240; this.pic[who] = c;
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; this.tex[who] = t;
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshBasicMaterial({ map: t })); pl.position.set(x, 1.45, -1.26); S.add(pl);
      const l = labelSprite(who === "cpu" ? "CPU：強いコア 4個" : "GPU：単純なコア 256個"); l.position.set(x, 3.0, -1.35); S.add(l);
    }
    this.cores = [0, 1, 2, 3].map(i => { const p = makePeg("cpu", { prop: "brush", seg: this.seg === 1 ? 6 : 10 }); p.scale.setScalar(0.95); p.position.set(-4.35 + i * 0.9, 0, 0.75); S.add(p); this.actors.push(p); return p; });
    this.swarm = blockSwarm(256, "gpu", { cols: 16, gap: 0.22, size: 0.17 }); this.swarm.position.set(3.0, 0, 0.45); S.add(this.swarm);
    this.carrier = makePeg("bus", { prop: "cart", seg: this.seg === 1 ? 6 : 10 }); this.carrier.scale.setScalar(0.8); this.carrier.position.set(-1.2, 0, 1.0); S.add(this.carrier); this.actors.push(this.carrier);
    this.guide = makeAI("image", { seg: this.seg }); this.guide.scale.setScalar(1.15); this.guide.position.set(0, -0.15, 2.7); S.add(this.guide); this.actors.push(this.guide);
    this.makeRenderer();
    this.ro = new ResizeObserver(() => { cancelAnimationFrame(this.rz); this.rz = requestAnimationFrame(() => this.alive && this.resize()); }); this.ro.observe(this.wrap);
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  makeRenderer() {
    const Q = QUALITY[this.q];
    if (this.renderer) { this.controls.dispose(); this.renderer.dispose(); this.renderer.domElement.remove(); }
    const r = new THREE.WebGLRenderer({ antialias: Q.aa }); r.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.pr)); r.shadowMap.enabled = Q.shadows; r.shadowMap.type = THREE.PCFShadowMap;
    r.domElement.style.cssText = "display:block;width:100%;border-radius:var(--r)"; r.domElement.setAttribute("aria-label", "CPUの工房とGPUの工房。ドラッグで回転"); this.wrap.prepend(r.domElement); this.renderer = r;
    this.dio.setQuality(this.q);
    const c = new OrbitControls(this.camera, r.domElement); c.enableDamping = !reducedMotion(); c.target.set(0, 0.9, 0); c.maxPolarAngle = Math.PI * 0.48; c.minDistance = 4; c.maxDistance = 24; this.controls = c;
    this.lastW = 0; this.resize();
  }
  setQuality(pref) { this.pref = pref; setting("quality", pref); const q = pref === "auto" ? autoQuality() : pref; if (q !== this.q) { this.q = q; this.makeRenderer(); } }
  resize() {
    const w = this.wrap.clientWidth || 600, h = Math.round(Math.max(300, Math.min(520, w < 480 ? w * 1.0 : w * 0.66)));
    if (w === this.lastW && h === this.lastH) return; this.lastW = w; this.lastH = h;
    this.renderer.setSize(w, h); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const k = w / h < 1.1 ? 1.75 : 1; this.camera.position.set(0, 5.4 * k, 9.2 * k); this.controls.target.set(0, 0.9, 0); this.camera.lookAt(0, 0.9, 0);
  }
  update(N, dep, t) {
    const A = stateAt(N, dep, t), P = A.P;
    for (const who of ["cpu", "gpu"]) { drawPic(this.pic[who].getContext("2d"), N, dep, who, t, 0, 0, 320, 240, "#fffaf0", "rgba(0,0,0,.12)"); this.tex[who].needsUpdate = true; }
    this.cores.forEach((p, i) => { const busy = i < A.cpuActive; p.userData.busy = busy; p.userData.setMood(t >= P.cpu && t > 0 ? "happy" : busy ? "think" : "normal"); });
    this.active = A.gpuBusy; this.swarm.userData.set(this.active, performance.now() / 1000, !reducedMotion());
    // ハコビ：行き（データ）と帰り（結果）の転送
    const back0 = M.send + P.gpuCalc; let x = -1.2, carry = null, walking = false, dir = 1;
    if (t > 0 && t < M.send) { x = -1.2 + 2.4 * (t / M.send); carry = 0x0984e3; walking = true; }
    else if (t >= M.send && t <= back0) { x = 1.2; }
    else if (t > back0 && t < P.gpu) { x = 1.2 - 2.4 * ((t - back0) / M.back); carry = 0x16a085; walking = true; dir = -1; }
    else if (t >= P.gpu) x = -1.2;
    this.carrier.position.x = x; this.carrier.userData.walking = walking; this.carrier.userData.setCarry(carry); face(this.carrier, dir, 0);
    if (!walking) this.carrier.rotation.y = 0;
    this.guide.userData.setMood(t <= 0 ? "normal" : t >= Math.max(P.cpu, P.gpu) ? "happy" : "think");
    return A;
  }
  loop(now) {
    if (!this.alive) return; this.raf = requestAnimationFrame(this.loop);
    if (document.hidden) return;
    const t = now / 1000;
    if (!reducedMotion()) { this.actors.forEach(a => tickChar(a, t, a.userData.walking ? "walk" : a.userData.busy ? "work" : "idle")); if (this.active) this.swarm.userData.set(this.active, t, true); }
    this.controls.update(); this.renderer.render(this.scene, this.camera);
  }
  destroy() { this.alive = false; cancelAnimationFrame(this.raf); this.ro.disconnect(); this.controls.dispose(); this.renderer.dispose(); this.wrap.remove(); }
}

export function mount(el, ctx = {}) {
  const st = { N: 768, dep: false, t: 0 };
  el.innerHTML = `<div class="eyebrow">体験 · コンピュータ（3D）</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- canvas ----
  const box = document.createElement("div"); box.className = "canvas"; left.appendChild(box);
  const cv = document.createElement("canvas"); cv.style.cssText = "display:block;width:100%;height:auto"; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "CPUとGPUが絵の画素を塗っていく様子"); box.appendChild(cv);
  const g = cv.getContext("2d");
  const imgs = {}; for (const k of ["cpu", "gpu"]) for (const m of ["normal", "think", "sleep", "happy"]) {
    const s = char(k, { size: 96, mood: m }); s.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const im = new Image(); im.onload = () => draw(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(s)); imgs[k + m] = im;
  }
  let vertical = false, W = 600, H = 420;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#888";
  function layout() { vertical = box.clientWidth < 520; W = vertical ? 380 : 600; H = vertical ? 700 : 420; const pr = Math.min(2, window.devicePixelRatio || 1); cv.width = W * pr; cv.height = H * pr; g.setTransform(pr, 0, 0, pr, 0, 0); draw(); }
  const ro = new ResizeObserver(() => { const v = box.clientWidth < 520; if (v !== vertical || !cv.width) layout(); }); ro.observe(box);
  let lab = null, ov = null;
  if (webglOK()) { try { const h3 = document.createElement("div"); h3.style.position = "relative"; left.insertBefore(h3, box); lab = new Lab3D(h3); ov = overlay(h3, { right: true }); box.hidden = true; } catch (e) { console.warn("3D表示に失敗。2D表示にします", e); lab = null; } }

  function panel(ox, oy, pw, ph, who, t) {
    const P = plan(st.N, st.dep), T = who === "cpu" ? P.cpu : P.gpu, [w, h] = SIZES[st.N], ink = css("--ink"), ink2 = css("--ink2");
    g.fillStyle = css("--surface2"); g.fillRect(ox, oy, pw, ph);
    g.fillStyle = ink; g.font = '700 16px "BIZ UDPGothic",sans-serif'; g.textBaseline = "top";
    g.fillText(who === "cpu" ? "CPU：強いコア 4個" : "GPU：単純なコア 256個", ox + 10, oy + 8);
    // コア
    const cy = oy + 32; let active = 0, phase = "";
    if (who === "cpu") {
      const busyAll = t < P.cpu;
      for (let c = 0; c < 4; c++) {
        const working = busyAll && (!st.dep || c === 0) && t > 0; if (working) active++;
        const im = imgs["cpu" + (t >= P.cpu && t > 0 ? "happy" : working ? "think" : "sleep")];
        if (im && im.complete) g.drawImage(im, ox + 10 + c * 54, cy, 50, 50); else { g.fillStyle = "#e4572e"; g.fillRect(ox + 20 + c * 54, cy + 10, 30, 30); }
      }
      phase = t <= 0 ? "待機" : t >= P.cpu ? "完了" : st.dep ? "1個のコアだけが順番に計算（ほかは前の結果待ち）" : "4個のコアが1画素ずつ同時に計算";
    } else {
      const calc = t > M.send && t < M.send + P.gpuCalc;
      const nowBusy = calc ? (st.dep ? 1 : Math.min(M.gpuCores, st.N - Math.floor((t - M.send) / M.gpuCost) * M.gpuCores)) : 0;
      active = nowBusy;
      const gx = ox + 62, s = Math.max(4, Math.floor((pw - 72) / 32));
      for (let i = 0; i < 256; i++) { g.fillStyle = i < nowBusy ? "#8e44ad" : css("--line"); g.fillRect(gx + (i % 32) * s, cy + Math.floor(i / 32) * Math.min(s, 6.5), s - 1, Math.min(s, 6.5) - 1); }
      const im = imgs["gpu" + (t >= P.gpu && t > 0 ? "happy" : calc ? "think" : "normal")]; if (im && im.complete) g.drawImage(im, ox + 6, cy, 50, 50);
      phase = t <= 0 ? "待機" : t < M.send ? "データをGPUへ転送中" : calc ? (st.dep ? "前の結果待ちで1個ずつしか計算できない" : `${nowBusy}個のコアが同時に計算`) : t < P.gpu ? "結果をCPU側へ返す転送中" : "完了";
    }
    // 絵
    const top = oy + 92, aw = pw - 20, ah = ph - 92 - 54, cell = Math.min(aw / w, ah / h), px = ox + 10 + (aw - cell * w) / 2;
    g.fillStyle = css("--surface"); g.fillRect(ox + 10, top, aw, ah);
    for (let i = 0; i < st.N; i++) {
      const x = i % w, y = Math.floor(i / w), dt = who === "cpu" ? cpuDone(i, st.dep) : gpuDone(i, st.dep);
      if (dt <= t) { const c = pixColor(x, y, w, h); g.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; g.fillRect(px + x * cell, top + y * cell, Math.ceil(cell), Math.ceil(cell)); }
    }
    if (cell >= 10) { g.strokeStyle = css("--line"); g.lineWidth = 1; for (let x = 0; x <= w; x++) { g.beginPath(); g.moveTo(px + x * cell, top); g.lineTo(px + x * cell, top + h * cell); g.stroke(); } for (let y = 0; y <= h; y++) { g.beginPath(); g.moveTo(px, top + y * cell); g.lineTo(px + w * cell, top + y * cell); g.stroke(); } }
    // 時間
    const by = oy + ph - 48, bw = pw - 20, Tm = Math.max(P.cpu, P.gpu);
    g.fillStyle = css("--line"); g.fillRect(ox + 10, by, bw, 10);
    g.fillStyle = t >= T ? css("--ok") : who === "cpu" ? "#e4572e" : "#8e44ad"; g.fillRect(ox + 10, by, bw * Math.min(t, T) / Tm, 10);
    g.fillStyle = ink2; g.fillRect(ox + 10 + bw * T / Tm - 1, by - 4, 2, 18);
    g.fillStyle = ink; g.font = '14px "BIZ UDPGothic",sans-serif';
    g.fillText(t >= T ? `完了：${T} 単位時間` : `経過 ${Math.min(t, T).toFixed(0)} / ${T} 単位時間`, ox + 10, by + 16);
    g.fillStyle = ink2; g.font = '13px "BIZ UDPGothic",sans-serif'; g.fillText(phase, ox + 10, by + 33);
  }
  function hudC() {
    const t = st.t, N = st.N, S0 = stateAt(N, st.dep, t), P = S0.P, cl = v => Math.max(0, Math.min(N, v));
    const cpuPx = cl(st.dep ? Math.floor(t / M.cpuCost) : Math.floor(t / M.cpuCost) * M.cpuCores);
    const gpuPx = cl(st.dep ? Math.floor((t - M.send) / M.gpuCost) : Math.floor((t - M.send) / M.gpuCost) * M.gpuCores);
    const sent = t <= 0 ? 0 : Math.min(1, t / M.send), back = t <= M.send + P.gpuCalc ? 0 : Math.min(1, (t - M.send - P.gpuCalc) / M.back);
    stat("経過時刻", Math.round(t) + " / " + Math.max(P.cpu, P.gpu) + " 単位時間");
    stat("CPUが塗った画素", cpuPx + " / " + N + " 画素"); stat("GPUが塗った画素", gpuPx + " / " + N + " 画素");
    stat("計算中のCPUコア", S0.cpuActive + " / " + M.cpuCores + " 個"); stat("計算中のGPUコア", S0.gpuBusy + " / " + M.gpuCores + " 個");
    stat("運んだデータ（画素）", Math.round(N * (sent + back)) + " / " + 2 * N + "（行き＋帰り）");
  }
  function draw() {
    hudC();
    if (lab) {
      const A = lab.update(st.N, st.dep, st.t), P = A.P, f = (t, T) => t >= T && t > 0 ? `完了 ${T}` : `${Math.min(t, T).toFixed(0)} / ${T}`;
      ov.hud([["CPU（単位時間）", f(st.t, P.cpu)], ["GPU（単位時間）", f(st.t, P.gpu)], ["計算中のGPUコア", A.gpuBusy + "個"]]);
      ov.caption(st.t <= 0 ? `${st.N}画素の絵を、CPUとGPUが同時に塗りはじめるよ。` : `CPU：${A.cpuPhase}　／　GPU：${A.gpuPhase}`, AI_KINDS.image.name);
      paintNums(); return;
    }
    if (!cv.width) return;
    g.clearRect(0, 0, W, H);
    if (vertical) { panel(0, 0, W, H / 2 - 4, "cpu", st.t); panel(0, H / 2 + 4, W, H / 2 - 4, "gpu", st.t); }
    else { panel(0, 0, W / 2 - 4, H, "cpu", st.t); panel(W / 2 + 4, 0, W / 2 - 4, H, "gpu", st.t); }
    paintNums();
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  let runDone = false, runsDep = false, runsSmall = false;
  const stage = createStage(obs, { reset() { st.t = 0; draw(); } });
  function buildSteps() {
    const P = plan(st.N, st.dep), T = Math.max(P.cpu, P.gpu);
    const marks = [...new Set([...Array(6).keys()].map(k => Math.round(T * (k + 1) / 6)).concat([M.send, P.cpu, P.gpu]).filter(x => x > 0 && x <= T))].sort((a, b) => a - b);
    let prev = 0;
    return marks.map((tk, k) => {
      const t0 = prev; prev = tk; const last = k === marks.length - 1;
      const lab = tk === P.cpu && tk === P.gpu ? "CPUとGPUが同時に完了" : tk === P.cpu ? "CPUが完了" : tk === P.gpu ? "GPUが完了" : tk === M.send ? "GPUへの転送が終わる" : `時刻 ${tk}`;
      const fin = () => { if (last) { runDone = true; if (st.dep) runsDep = true; if (st.N <= 64 && !st.dep) runsSmall = true; simEvent(meta.id, "operate", { N: st.N, dep: st.dep, cpu: P.cpu, gpu: P.gpu }); } };
      return { label: `${lab}（${tk} / ${T} 単位時間）`, run: async () => { await tween(Math.max(500, Math.min(1600, (tk - t0) / T * 5000)), p => { st.t = t0 + (tk - t0) * p; draw(); }, stage); st.t = tk; draw(); fin(); }, snap: () => { st.t = tk; draw(); fin(); } };
    });
  }
  const leg = legend(["cpu", "gpu"]); left.appendChild(leg);
  leg.querySelectorAll(".lg span")[0].innerHTML = "<b>コア（CPU）</b> … 1画素を1単位時間で計算できる強いコア。4個だけ" + (lab ? "（腕を動かしている＝計算中）" : "");
  leg.querySelectorAll(".lg span")[1].innerHTML = "<b>ナラブ（GPU）</b> … 1画素に4単位時間かかる単純なコア。256個" + (lab ? "（GPUの台の上の四角い子たち。明るく跳ねている＝いま計算中）" : "（紫の四角＝いま計算中のコア）");
  if (lab) { const r = document.createElement("div"); r.className = "lg"; r.innerHTML = `<span style="display:inline-block;width:28px;height:22px;border-radius:7px;background:#e76f9a;flex:none"></span><span><b>${AI_KINDS.image.name}</b>（${AI_KINDS.image.type}のキャラ）… 案内役。画像生成AIの計算も、GPUが得意な「大量の同じ計算」を使っている。<b>ハコビ</b>（台車の人形）＝CPUとGPUの間のデータ転送。後ろの絵＝それぞれが塗った画素</span>`; leg.appendChild(r); }
  note(left, `数値は仕組みを見るための模型です（CPUコア1画素＝1、GPUコア1画素＝4、GPUへの転送 行き${M.send}・帰り${M.back} 単位時間）。実際のGPUのコアは数千個あり、CPUにも複数のデータを同時に計算する仕組みがあります。「前の画素の結果を使う計算」は、前の結果が出るまで次を始められない計算の例として単純化しています。`);

  // ---- controls ----
  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <label class="field">絵の画素数<select data-k="N" style="width:100%;max-width:100%">${Object.keys(SIZES).map(n => `<option value="${n}" ${+n === st.N ? "selected" : ""}>${n}画素（${SIZES[n][0]}×${SIZES[n][1]}）</option>`).join("")}</select></label>
    <label class="field">計算の種類<select data-k="dep" style="width:100%;max-width:100%"><option value="0">各画素の色を、その位置だけから計算（互いに独立）</option><option value="1">各画素を、1つ前の画素の結果を使って計算（順番待ち）</option></select></label>
    <div class="callout" data-o="calc"></div>
    <label class="field" data-q-wrap>描画品質<select data-q style="width:100%"><option value="auto">自動</option><option value="high">高（影・なめらか）</option><option value="medium">中</option><option value="low">低（軽い）</option></select></label>`;
  function paintNums() {
    const P = plan(st.N, st.dep), o = ctl.querySelector('[data-o="calc"]'); if (!o) return;
    o.innerHTML = st.dep
      ? `CPU ＝ 画素数 × 1 ＝ ${st.N} × 1 ＝ <b>${P.cpu}</b><br>GPU ＝ 転送 ${M.send + M.back} ＋ 画素数 × 4 ＝ ${M.send + M.back} ＋ ${st.N} × 4 ＝ <b>${P.gpu}</b><br><span class="muted" style="font-size:13px">前の結果を待つので、コアが何個あっても1個ずつしか進まない。</span>`
      : `CPU ＝ ⌈画素数 ÷ 4⌉ × 1 ＝ ⌈${st.N} ÷ 4⌉ × 1 ＝ <b>${P.cpu}</b><br>GPU ＝ 転送 ${M.send + M.back} ＋ ⌈画素数 ÷ 256⌉ × 4 ＝ ${M.send + M.back} ＋ ${Math.ceil(st.N / 256)} × 4 ＝ <b>${P.gpu}</b><br><span class="muted" style="font-size:13px">⌈ ⌉は切り上げ。単位はモデルの単位時間。</span>`;
  }
  { const qs = ctl.querySelector("[data-q]"); qs.value = qualityPref(); if (!lab) ctl.querySelector("[data-q-wrap]").hidden = true; }
  ctl.addEventListener("change", e => {
    if (e.target.dataset.q !== undefined && lab) { lab.setQuality(e.target.value); return; }
    const k = e.target.dataset.k; if (!k) return;
    st[k] = k === "dep" ? e.target.value === "1" : +e.target.value; condChanged = true;
    simEvent(meta.id, "operate", { k, v: st[k] }); stage.setSteps(buildSteps()); draw();
  });

  // ---- ミッション：仕事の割り振り ----
  const JOBS = [{ name: "写真3072画素の明るさ補正（各画素は独立）", N: 3072, dep: false }, { name: "家計簿300行の残高計算（前の行の結果を使う）", N: 300, dep: true }, { name: "4画素のアイコンの色計算（独立）", N: 4, dep: false }];
  const msHost = document.createElement("div"); right.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [{ id: "assign", title: "仕事を割り振れ", goal: "3つの仕事を、それぞれCPUとGPUのどちらにやらせる？ 1つずつ順番に処理したときの合計時間が最短になるように。", stars: [40, 70, 100] }]);
  const msF = document.createElement("div"); msF.className = "panel"; msHost.appendChild(msF);
  msF.innerHTML = `<div class="eyebrow">ミッションに挑戦：仕事を割り振れ</div>${JOBS.map((j, i) => `<label class="field">${j.name}<select data-j="${i}" style="width:100%"><option value="cpu">CPUにやらせる</option><option value="gpu">GPUにやらせる</option></select></label>`).join("")}
    <button class="btn sm" data-go>決定する</button><div data-res style="font-size:13.5px"></div><p class="muted" style="font-size:12.5px;margin:.4em 0 0">時間は右上の式（このページのモデル）で計算。ポイントは最短に近い割り振りができたときだけ増えます。</p>`;
  msF.querySelector("[data-go]").addEventListener("click", () => {
    const ch = JOBS.map((j, i) => msF.querySelector(`[data-j="${i}"]`).value), times = JOBS.map((j, i) => plan(j.N, j.dep)[ch[i]]), tot = times.reduce((a, b) => a + b, 0);
    const opt = JOBS.reduce((a, j) => { const p = plan(j.N, j.dep); return a + Math.min(p.cpu, p.gpu); }, 0), sc = Math.round(100 * opt / tot);
    msF.querySelector("[data-res]").innerHTML = `<div class="callout ${sc >= 100 ? "ok" : "warm"}">${JOBS.map((j, i) => { const p = plan(j.N, j.dep), best = p.cpu <= p.gpu ? "cpu" : "gpu"; return `${i + 1}. ${ch[i].toUpperCase()}：${times[i]}${ch[i] === best ? " ✓" : `（${best.toUpperCase()}なら ${p[best]}）`}`; }).join("<br>")}<br>合計 <b>${tot}</b>（最短 ${opt}）。${sc >= 100 ? "大量で独立な計算はGPU、前の結果を使う計算や小さな仕事はCPU。" : "ヒント：前の結果を使う計算は並列にできない。小さな仕事は転送の手間が大きい。"}</div>`;
    MS.report("assign", sc, ch.map(c => c.toUpperCase()).join("・") + "・合計" + tot); simEvent(meta.id, "operate", { mission: ch.join(",") });
  });

  // ---- learning cycle ----
  let condChanged = false, dead = false;
  const wait = f => new Promise(res => { const t = setInterval(() => { if (dead) return clearInterval(t); if (f()) { clearInterval(t); res(); } }, 300); });
  (async () => {
    guide(flow, "まず予測。768画素の絵の全画素の色を計算する。1つのコアの速さは<b>CPUのほうが4倍速い</b>が、コアの数は<b>GPUが64倍</b>。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "768画素（各画素の色は位置だけで決まる）の絵を塗る。先に終わるのは？",
      choices: ["CPU（1つのコアが速いから）", "GPU（たくさんのコアで同時に計算できるから）", "同時に終わる", "GPUは絵を計算できない"], answer: 1, k: ["k-hw-gpu-parallel"] };
    await ask(flow, P1); if (dead) return;
    cyc.set(1);
    guide(flow, "▶ で再生（▶| で1コマずつ）。左右の絵が埋まっていく速さと、紫の四角（計算中のGPUコア）の数を見よう。");
    await wait(() => stage.i > 0); cyc.set(2);
    await wait(() => runDone); if (dead) return;
    cyc.set(3);
    revealPredict(flow, P1, `CPUは${plan(768, false).cpu}単位時間、GPUは転送を含めても${plan(768, false).gpu}単位時間。1つ1つは遅くても、256個が同時に計算するので速い。`);
    await ask(flow, { simId: meta.id, type: "reason", q: "GPUのコアは1画素に4倍の時間がかかるのに、GPUが先に終わった。いちばんの理由は？",
      choices: ["多数のコアが、互いに関係のない画素を同時に計算できたから", "GPUのクロック周波数がCPUより必ず高いから", "GPUは計算をせずに画像を保存しているだけだから", "転送の時間がかからないから"], answer: 0,
      why: "各画素の色は位置だけで決まり、ほかの画素の結果を待たなくてよい（独立）。だから256個のコアに分けて同時に進められる（並列処理）。", k: ["k-hw-gpu-parallel"] });
    cyc.set(4);
    await ask(flow, { simId: meta.id, type: "explain", q: "CPUとGPUの得意な処理を説明した文として最も適切なものは？",
      choices: ["CPUは少数の高性能なコアで複雑な処理や順番どおりの処理を速く行い、GPUは多数の単純なコアで同じ種類の大量の計算を同時に行うのが得意", "CPUもGPUも同じ仕組みで、コア数が多いほうが常に速い", "GPUは記憶装置の一種で、画像データを保存するための部品", "CPUは画像を扱えないので、画像処理はすべてGPUが行う"], answer: 0,
      why: "コア数が多いほど常に速いわけではない。並列にできる大量の同じ計算はGPU、順番に依存する処理や複雑な判断はCPUが得意。", k: ["k-hw-gpu-parallel", "k-hw-cpu-core"] });
    cyc.set(5);
    const P2 = { simId: meta.id, type: "predict", q: "条件変更：計算の種類を「1つ前の画素の結果を使って計算（順番待ち）」に変えると？",
      choices: ["GPUがさらに有利になる", "CPUのほうが先に終わる", "どちらも同じ時間になる", "GPUのコアがすべて同時に動く"], answer: 1, k: ["k-hw-parallel-limit"] };
    guide(flow, "条件を変えて再実験しよう。右の「計算の種類」を変える前に予測。");
    await ask(flow, P2); if (dead) return;
    runsDep = false; await wait(() => runsDep); if (dead) return;
    revealPredict(flow, P2, "前の結果を待つ計算では、同時に動けるコアは1個だけ。すると「1つのコアの速さ」の勝負になり、CPUが速い。");
    guide(flow, "もう1つ：計算の種類を「独立」に戻して、画素数を <b>4画素</b> や <b>64画素</b> にしてみよう。GPUの転送時間が効いてくる。");
    runsSmall = false; await wait(() => runsSmall); if (dead) return;
    await ask(flow, { simId: meta.id, type: "reason", q: "画素数が少ない（4画素）とCPUのほうが速かった。理由は？",
      choices: ["仕事が少ないと、GPUへのデータ転送の時間のほうが大きくなるから", "GPUのコアが壊れたから", "画素数が少ないとCPUのクロック周波数が上がるから", "GPUは64画素以上でないと動かないから"], answer: 0,
      why: "GPUを使うには、データを送って結果を受け取る手間（転送）がかかる。並列にできる仕事が少ないと、その手間を取り返せない。", k: ["k-hw-parallel-limit"] });
    cyc.set(6);
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><div class="row"><a class="btn sm" href="#/practice/k/k-hw-gpu-parallel">CPUとGPUの問題</a><a class="btn sm ghost" href="#/practice/k/k-hw-cpu-core">コア数・並列処理の問題</a><a class="btn sm ghost" href="#/sim/pc3d">3Dでパソコンの中を見る</a></div>`;
    flow.appendChild(rel);
    cyc.set(7);
    await ask(flow, { simId: meta.id, type: "apply", q: "次の処理のうち、GPUで速くなりやすいものはどれ？",
      choices: ["写真の全画素に、同じ明るさ補正の計算をする", "1行ずつ前の行の結果を使って計算する家計簿の残高計算", "キーボードから1文字入力されるたびに行う、かな漢字変換の判断", "1つのファイルをSSDに保存する処理"], answer: 0,
      why: "全画素に同じ計算をして、各画素の結果が互いに独立 → 大量の同じ計算を同時に行えるのでGPU向き。残高計算は前の結果に依存、保存は記憶装置への書き込み。", k: ["k-hw-gpu-parallel"] });
    await ask(flow, { simId: meta.id, type: "apply", q: "このモデルで、3072画素（独立）の絵を塗るとき、GPUにかかる時間は？（右の式で確かめてよい）",
      choices: ["16単位時間", "64単位時間", "768単位時間", "12288単位時間"], answer: 1,
      why: "転送 16 ＋ ⌈3072÷256⌉×4 ＝ 16＋12×4 ＝ 64。CPUは ⌈3072÷4⌉×1 ＝ 768 なので、画素が多いほどGPUの差が大きくなる。", k: ["k-hw-gpu-parallel"] });
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  layout(); stage.setSteps(buildSteps());
  return { destroy() { dead = true; ro.disconnect(); stage.destroy(); lab && lab.destroy(); } };
}

/* 使った knowledge id
 k-hw-gpu-parallel   GPU：多数の単純なコアで、互いに独立な大量の計算を同時に行う（並列処理）
 k-hw-cpu-core       CPUのコア：少数・高性能。コア数を増やすと別々の処理を同時に進められる
 k-hw-parallel-limit 並列化の限界：前の結果に依存する計算や、仕事が少なく転送の手間が大きい場合は速くならない
*/
