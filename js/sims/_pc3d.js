// pc3d 用の 3D シーン（three.js）と、WebGL が使えないときの 2D 代替図。
// どちらも同じメソッド（setPower / packet / setRAM / setDisk / highlight / view …）を持つので、pc3d.js は表示方式を意識しない。
// 描画品質（高/中/低）の自動判定もここに置く（共通の js/core/quality.js ができたら置き換える）。
import * as THREE from "three";
import { OrbitControls } from "three/addons/OrbitControls.js";
import { char, ROLES } from "../core/chars.js";
import { tween, reducedMotion } from "../core/stage.js";
import { setting } from "../core/store.js";
import { makePeg, makeBlock, makeAI, diorama, roundedBoxGeo, tickChar, face, isDarkTheme } from "../core/chars3d.js";

/* ================= 描画品質 ================= */
export const QUALITY = {
  high: { label: "高", pr: 2, shadows: true, aa: true, map: 2048 },
  medium: { label: "中", pr: 1.5, shadows: true, aa: true, map: 1024 },
  low: { label: "低", pr: 1, shadows: false, aa: false, map: 512 },
};
export function webglOK() {
  try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch { return false; }
}
export function autoQuality() {
  const mobile = (window.matchMedia && matchMedia("(pointer:coarse)").matches) || /Mobi|Android|iPhone|iPad/.test(navigator.userAgent);
  const cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4;
  if (mobile) return cores >= 8 && mem >= 6 ? "medium" : "low";
  if (cores >= 8 && mem >= 8) return "high";
  return cores >= 4 ? "medium" : "low";
}
export function qualityPref() { const s = setting("quality"); return QUALITY[s] ? s : "auto"; }

/* ================= 共通の配置（基板座標） =================
   基板は x:-5.2..5.2, z:-3.6..3.6, 上面 y=0。top = データの出入り口（中身の表示板の上）、foot = 基板上の配線の端。 */
export const NODES = {
  cpu: { name: "CPU", foot: [-1.0, 0.1, -0.8], top: [-1.0, 0.55, -0.8] },
  ram: { name: "メモリ（RAM）", foot: [1.3, 0.1, -0.8], top: [1.3, 1.45, -0.8] },
  ssd: { name: "SSD", foot: [-3.0, 0.1, 2.3], top: [-3.0, 1.0, 2.3] },
  hdd: { name: "HDD", foot: [-7.0, 0.3, 1.0], top: [-7.0, 1.2, 1.0] },
  gpu: { name: "GPU", foot: [0.8, 0.1, 2.4], top: [0.8, 1.15, 2.4] },
  mon: { name: "ディスプレイ", foot: [3.4, 1.0, -5.5], top: [1.0, 1.7, -5.45] },
};
// 配線（foot→foot の経由点）。キーは "a-b"（a→b 向き）
const EDGES = {
  "cpu-ram": [[-1.0, 0.1, -0.8], [1.3, 0.1, -0.8]],
  "cpu-ssd": [[-1.0, 0.1, -0.8], [-3.0, 0.1, -0.8], [-3.0, 0.1, 2.3]],
  "cpu-hdd": [[-1.0, 0.1, -0.4], [-4.6, 0.1, -0.4], [-4.6, 0.1, 1.0], [-5.2, 0.1, 1.0], [-6.0, 0.3, 1.0], [-7.0, 0.3, 1.0]],
  "cpu-gpu": [[-1.0, 0.1, -0.8], [-0.7, 0.1, -0.8], [-0.7, 0.1, 2.4], [0.8, 0.1, 2.4]],
  "gpu-mon": [[2.6, 0.7, 2.4], [5.6, 0.7, 2.4], [5.6, 0.7, -5.5], [3.4, 1.0, -5.5]],
};
const BUSNAME = { "cpu-ram": "メモリバス", "cpu-ssd": "PCIe（SSD）", "cpu-hdd": "SATAケーブル（HDD）", "cpu-gpu": "PCIe（GPU）", "gpu-mon": "映像ケーブル" };
function edgePts(a, b) {
  if (EDGES[a + "-" + b]) return EDGES[a + "-" + b];
  if (EDGES[b + "-" + a]) return [...EDGES[b + "-" + a]].reverse();
  return [NODES[a].foot, NODES[b].foot];
}
/** 経路（ノード列）→ 折れ線の点列（各ノードでは top に一度上がる） */
export function routePts(route) {
  const pts = [NODES[route[0]].top];
  for (let i = 0; i < route.length - 1; i++) {
    const a = route[i], b = route[i + 1], e = edgePts(a, b);
    if (a === "gpu" && b === "mon") { pts.push(e[0], ...e.slice(1), NODES.mon.top); continue; }
    pts.push(e[0], ...e.slice(1, -1), e[e.length - 1], NODES[b].top);
  }
  return pts;
}
/** 歩く人用の経路（基板の上だけ。上の板には上がらない） */
export function routeFeet(route) {
  const pts = [];
  for (let i = 0; i < route.length - 1; i++) for (const q of edgePts(route[i], route[i + 1])) { const l = pts[pts.length - 1]; if (!l || Math.hypot(l[0] - q[0], l[1] - q[1], l[2] - q[2]) > 1e-6) pts.push([q[0], q[1] + 0.02, q[2]]); }
  return pts.length > 1 ? pts : [NODES[route[0]].foot, NODES[route[route.length - 1]].foot];
}
const lerp = (a, b, t) => a + (b - a) * t;
function polyAt(pts, u) { // 折れ線を長さで等速に補間
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  const d = u * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const t = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1);
  return [lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t), lerp(pts[i - 1][2], pts[i][2], t)];
}

/* ================= キャラ（2D SVG → テクスチャ） ================= */
const texCache = new Map();
function charTexture(kind, mood = "normal", onload) {
  const key = kind + ":" + mood;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const svg = char(kind, { size: 128, mood }); svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const img = new Image();
  img.onload = () => { c.getContext("2d").drawImage(img, 0, 0, 128, 128); tex.needsUpdate = true; onload && onload(); };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  texCache.set(key, tex); return tex;
}
function textCanvas(text, o = {}) {
  const fs = o.fs || 30, pad = 10, c = document.createElement("canvas"), g = c.getContext("2d");
  const font = `700 ${fs}px "BIZ UDPGothic","Hiragino Sans","Noto Sans JP","Yu Gothic UI",sans-serif`;
  g.font = font; const lines = String(text).split("\n"); const w = Math.max(...lines.map(l => g.measureText(l).width));
  c.width = Math.ceil(w + pad * 2); c.height = Math.ceil(lines.length * fs * 1.25 + pad * 1.4);
  g.font = font; g.fillStyle = o.bg || "rgba(20,24,32,.82)"; roundRect(g, 0, 0, c.width, c.height, 12); g.fill();
  g.fillStyle = o.color || "#fff"; g.textBaseline = "top"; lines.forEach((l, i) => g.fillText(l, pad, pad * 0.7 + i * fs * 1.25));
  return c;
}
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/* ================= 3D シーン ================= */
export class PCScene {
  constructor(host, opts = {}) {
    this.host = host; this.opts = opts; this.onPick = opts.onPick || (() => {});
    this.pref = qualityPref(); this.q = this.pref === "auto" ? autoQuality() : this.pref;
    this.parts = {}; this.exploded = false; this.power = false; this.present = { cpu: 1, ram: 1, ssd: 1, hdd: 1, gpu: 1 };
    this.boot = "ssd"; this.anims = new Set(); this.dirty = true; this.frames = []; this.alive = true; this.labelsOn = true;
    this.wrap = document.createElement("div"); this.wrap.className = "pc3d-wrap"; this.wrap.style.cssText = "position:relative;width:100%;touch-action:none";
    host.appendChild(this.wrap);
    this.seg = this.q === "low" ? 1 : 2; this.actors = [];
    this.narrow = (host.clientWidth || innerWidth) < 560; // スマホ：名前を短くし、重なるものは隠す
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1.6, 0.1, 200);
    this.build();
    this.makeRenderer();
    this.view("all", true);
    this.ro = new ResizeObserver(() => { cancelAnimationFrame(this.rzRaf); this.rzRaf = requestAnimationFrame(() => this.alive && this.resize()); }); this.ro.observe(this.wrap);
    this.io = new IntersectionObserver(es => { this.visible = es[0].isIntersecting; }, {}); this.io.observe(this.wrap); this.visible = true;
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  /* ---------- renderer（品質を変えたら作り直す） ---------- */
  makeRenderer() {
    const Q = QUALITY[this.q];
    if (this.renderer) { this.controls.dispose(); this.renderer.dispose(); this.renderer.domElement.remove(); }
    const r = new THREE.WebGLRenderer({ antialias: Q.aa, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.pr));
    r.shadowMap.enabled = Q.shadows; r.shadowMap.type = THREE.PCFShadowMap;
    r.domElement.style.cssText = "display:block;width:100%;border-radius:var(--r)"; r.domElement.setAttribute("aria-label", "3Dのパソコン内部。ドラッグで回転、ホイール/ピンチで拡大");
    r.domElement.tabIndex = 0;
    this.wrap.prepend(r.domElement); this.renderer = r;
    this.dio.setQuality(this.q);
    const target = this.controls ? this.controls.target.clone() : new THREE.Vector3();
    const c = new OrbitControls(this.camera, r.domElement); c.enableDamping = !reducedMotion(); c.dampingFactor = 0.12; c.target.copy(target);
    c.maxDistance = 40; c.minDistance = 2.5; c.maxPolarAngle = Math.PI * 0.49;
    c.addEventListener("change", () => { this.dirty = true; });
    this.controls = c;
    // クリックで部品を選ぶ（ドラッグ＝回転とは区別）
    let down = null;
    r.domElement.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; });
    r.domElement.addEventListener("pointerup", e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) this.pick(e); down = null; });
    this.lastW = 0; this.resize(); this.frames = []; this.dirty = true;
  }
  setQuality(pref) {
    this.pref = pref; setting("quality", pref);
    const q = pref === "auto" ? autoQuality() : pref;
    if (q !== this.q) { this.q = q; this.makeRenderer(); }
    this.autoChecked = false; this.dirty = true;
  }
  resize() {
    const w = this.wrap.clientWidth || 600, h = Math.round(Math.max(300, Math.min(560, w < 480 ? w * 0.95 : w * 0.72)));
    if (this.lastW === w && this.lastH === h) return; this.lastW = w; this.lastH = h;
    this.renderer.setSize(w, h); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.dirty = true;
  }
  /* ---------- シーン構築 ---------- */
  mat(color, o = {}) { return new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.7, metalness: o.m ?? 0.05, transparent: o.opacity != null, opacity: o.opacity ?? 1, ...(o.map ? { map: o.map } : {}) }); }
  put(m, x, y, z) { m.position.set(x, y, z); return m; }
  box(w, h, d, color, o) { const m = new THREE.Mesh(Array.isArray(color) ? new THREE.BoxGeometry(w, h, d) : roundedBoxGeo(w, h, d, Math.min(0.12, Math.min(w, h, d) * 0.3), this.seg), Array.isArray(color) ? color : this.mat(color, o)); m.castShadow = m.receiveShadow = true; return m; }
  label(text, o = {}) {
    const c = textCanvas(text, o), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: o.depthTest ?? false, sizeAttenuation: false }));
    const hh = 0.042 * (o.size || 0.32) / 0.22 * (c.height / ((o.fs || 30) * 1.25 + 14)); s.scale.set(hh * c.width / c.height, hh, 1); // 画面に対して一定の大きさ
    s.renderOrder = 10; s.userData.isLabel = true; return s;
  }
  actor(obj, scale) { obj.scale.setScalar(scale); obj.traverse(o => { o.userData.actor = true; }); this.actors.push(obj); return obj; }
  peg(kind, scale, o = {}) { return this.actor(makePeg(kind, { seg: this.seg === 1 ? 6 : 10, ...o }), scale); }
  mood(s, mood) { if (s && s.userData.setMood) s.userData.setMood(mood); this.dirty = true; }
  partGroup(key, pos, explode) {
    const g = new THREE.Group(); g.position.set(...pos); g.userData = { part: key, home: new THREE.Vector3(...pos), off: new THREE.Vector3(...explode) };
    this.scene.add(g); this.parts[key] = g; return g;
  }
  build() {
    const S = this.scene;
    this.dio = diorama(S, { dark: isDarkTheme(), radius: 11.5, y: -0.25, seg: this.seg === 1 ? 32 : 56 }); this.sun = this.dio.key;
    // マザーボード
    const board = this.partGroup("board", [0, -0.08, 0], [0, 0, 0]);
    board.add(this.box(10.4, 0.16, 7.2, 0x3f8f5a, { r: 0.85 }));
    for (const [x, z] of [[-4.9, -3.3], [4.9, -3.3], [-4.9, 3.3], [4.9, 3.3]]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.17, 12), this.mat(0xc9b26a, { m: 0.6, r: 0.4 })); h.position.set(x, 0.01, z); board.add(h); }
    const bl = this.label(this.narrow ? "マザーボード" : "マザーボード（部品をつなぐ基板）", { size: 0.26 }); bl.position.set(3.0, 0.35, 3.3); board.add(bl);
    // CPU
    const cpu = this.partGroup("cpu", [-1.0, 0, -0.8], [0, 2.6, 0]);
    cpu.add(this.put(this.box(1.9, 0.12, 1.9, 0x3b3b44), 0, 0.06, 0));
    this.cpuTopC = document.createElement("canvas"); this.cpuTopC.width = 256; this.cpuTopC.height = 256;
    this.cpuTopT = new THREE.CanvasTexture(this.cpuTopC); this.cpuTopT.colorSpace = THREE.SRGBColorSpace;
    const metal = this.mat(0xd9d4c7, { m: 0.3, r: 0.45 }), top = new THREE.MeshStandardMaterial({ map: this.cpuTopT, metalness: 0.4, roughness: 0.4 });
    const chip = this.box(1.5, 0.1, 1.5, [metal, metal, top, metal, metal, metal]); chip.position.y = 0.17; cpu.add(chip);
    this.coreGroup = new THREE.Group(); this.coreGroup.position.y = 0.22; cpu.add(this.coreGroup);
    // RAM（2枚）＋中身の表示板
    const ram = this.partGroup("ram", [1.3, 0, -0.8], [1.4, 2.4, -1.4]);
    for (const dx of [-0.22, 0.22]) {
      const slot = this.box(0.22, 0.16, 3.2, 0x3b3b44); slot.position.set(dx, 0.08, 0); ram.add(slot);
      const st = this.box(0.1, 0.75, 3.0, 0x2a9d8f); st.position.set(dx, 0.5, 0); ram.add(st);
      for (let k = 0; k < 6; k++) { const ch = this.box(0.14, 0.3, 0.36, 0x264653); ch.position.set(dx, 0.5, -1.2 + k * 0.48); ram.add(ch); }
    }
    this.ramPlate = new THREE.Group(); this.ramPlate.position.set(0, 1.0, 0); ram.add(this.ramPlate);
    this.ramChar = this.peg("ram", 0.9); this.ramChar.position.set(0.85, 0.0, 1.3); this.ramChar.rotation.y = 0.5; ram.add(this.ramChar);
    // SSD (M.2)
    const ssd = this.partGroup("ssd", [-3.0, 0, 2.3], [-1.6, 2.0, 1.6]);
    const ssdT = new THREE.CanvasTexture(textCanvas("SSD  NVMe", { fs: 40, bg: "#e07a5f" })); ssdT.colorSpace = THREE.SRGBColorSpace;
    const sm = this.mat(0xe07a5f), stop = new THREE.MeshStandardMaterial({ map: ssdT, roughness: 0.6 });
    const ssdb = this.box(0.8, 0.07, 2.4, [sm, sm, stop, sm, sm, sm]); ssdb.position.y = 0.06; ssd.add(ssdb);
    // HDD（基板の外、SATA ケーブルでつなぐ）
    const hdd = this.partGroup("hdd", [-7.0, 0, 1.0], [-1.6, 1.4, 0]);
    hdd.add(this.put(this.box(2.0, 0.42, 2.8, 0xefe6d2, { m: 0.15, r: 0.6 }), 0, 0.21, 0)); hdd.add(this.put(this.box(1.8, 0.2, 2.6, 0xc98b5e), 0, -0.1, 0));
    this.platter = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.04, 40), this.mat(0xdfe3e8, { m: 0.9, r: 0.15 })); this.platter.position.set(0, 0.45, -0.3); hdd.add(this.platter);
    const spoke = this.box(0.06, 0.02, 1.5, 0x8899aa); spoke.position.y = 0.03; this.platter.add(spoke);
    this.arm = this.box(0.12, 0.05, 1.1, 0x5c4b51); this.arm.position.set(0.55, 0.5, 0.45); this.arm.rotation.y = 0.5; hdd.add(this.arm);
    // GPU
    const gpu = this.partGroup("gpu", [0.8, 0, 2.4], [0.4, 2.0, 2.6]);
    gpu.add(this.put(this.box(0.15, 0.5, 1.0, 0x3b3b44), 0, 0.25, 0));
    gpu.add(this.put(this.box(3.6, 0.32, 1.25, 0x7b5ea7, { m: 0.1 }), 0, 0.7, 0));
    this.fans = [];
    for (const dx of [-0.9, 0.9]) {
      const f = new THREE.Group(); f.position.set(dx, 0.88, 0); gpu.add(f);
      f.add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.03, 28), this.mat(0x3d3550)));
      for (let b = 0; b < 5; b++) { const bl2 = this.box(0.1, 0.02, 0.44, 0xb8a9d9); bl2.position.set(Math.sin(b * 1.256) * 0.22, 0.03, Math.cos(b * 1.256) * 0.22); bl2.rotation.y = b * 1.256 + 0.4; f.add(bl2); }
      this.fans.push(f);
    }
    gpu.add(this.put(this.box(0.08, 0.9, 1.3, 0xc9c9c9, { m: 0.4 }), 1.82, 0.6, 0));
    this.gpuChars = [-1.55, 0, 1.55].map(x => { const b = this.actor(makeBlock("gpu", { seg: this.seg }), 0.75); b.position.set(x, 0.86, 0.1); gpu.add(b); return b; });
    // 電源ユニット
    const psu = this.partGroup("psu", [4.0, 0, 0.4], [2.2, 1.6, 0]);
    psu.add(this.put(this.box(1.8, 1.0, 1.4, 0xc8694b, { m: 0.1 }), 0, 0.5, 0));
    this.led = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({ color: 0x333333 })); this.led.position.set(0, 1.05, 0.5); psu.add(this.led);
    // ディスプレイ
    const mon = this.partGroup("mon", [1.0, 0, -5.6], [0, 0, -1.0]);
    mon.add(this.put(this.box(0.3, 1.0, 0.3, 0xf2e8d5), 0, 0.5, 0)); mon.add(this.put(this.box(1.5, 0.2, 0.9, 0xf2e8d5), 0, -0.1, 0));
    mon.add(this.put(this.box(4.7, 2.9, 0.14, 0xf2e8d5), 0, 2.25, 0));
    this.monC = document.createElement("canvas"); this.monC.width = 512; this.monC.height = 300;
    this.monT = new THREE.CanvasTexture(this.monC); this.monT.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.58), new THREE.MeshBasicMaterial({ map: this.monT })); scr.position.set(0, 2.25, 0.075); mon.add(scr);
    // バス（配線）
    this.busG = new THREE.Group(); S.add(this.busG); this.busMeshes = {};
    for (const k in EDGES) {
      const cp = new THREE.CurvePath(); const P = EDGES[k].map(p => new THREE.Vector3(...p));
      for (let i = 1; i < P.length; i++) cp.add(new THREE.LineCurve3(P[i - 1], P[i]));
      const m = new THREE.Mesh(new THREE.TubeGeometry(cp, 24 * P.length, k === "cpu-hdd" || k === "gpu-mon" ? 0.07 : 0.05, 6, false), new THREE.MeshStandardMaterial({ color: k === "cpu-hdd" || k === "gpu-mon" ? 0x5c4b51 : 0xe9c46a, metalness: 0.2, roughness: 0.5, emissive: 0x000000 }));
      this.busG.add(m); this.busMeshes[k] = m;
    }
    const busL = this.label(this.narrow ? "バス" : "バス（データの通り道）", { size: 0.24 }); busL.position.set(0.2, 0.35, -0.8); this.busG.add(busL);
    // CPU 内部（拡大模型）。「CPUの中」で表示
    this.die = new THREE.Group(); this.die.position.set(-1.0, 3.2, -0.8); this.die.visible = false; S.add(this.die);
    this.die.add(this.box(4.8, 0.12, 2.7, 0x3d405b, { m: 0.1 }));
    const dc = (w, d, x, z, col, name) => { const b = this.box(w, 0.32, d, col); b.position.set(x, 0.2, z); this.die.add(b); const l = this.label(name, { size: 0.2 }); l.position.set(x, 0.62, z + 0.15); this.die.add(l); return b; };
    this.dieParts = {
      ctrl: dc(1.3, 0.9, -1.55, -0.6, 0xc0392b, "制御装置"), alu: dc(1.3, 0.9, 0, -0.6, 0xf3a712, "演算装置"), cache: dc(1.3, 0.9, 1.55, -0.6, 0x2e86ab, "キャッシュ"),
      pc: dc(0.85, 0.55, -1.65, 0.75, 0x2a9d8f, "PC"), ir: dc(0.85, 0.55, -0.55, 0.75, 0x2a9d8f, "IR"), a: dc(0.85, 0.55, 0.55, 0.75, 0x2a9d8f, "A"), b: dc(0.85, 0.55, 1.65, 0.75, 0x2a9d8f, "B"),
    };
    const dl = this.label("CPUの中（拡大した模型）", { size: 0.24 }); dl.position.set(0, 1.05, -1.3); this.die.add(dl);
    const g2 = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.4, -0.05, 1.35), new THREE.Vector3(-0.75, -2.95, 0.75), new THREE.Vector3(2.4, -0.05, 1.35), new THREE.Vector3(0.75, -2.95, 0.75)]);
    const ln = new THREE.LineSegments(g2, new THREE.LineDashedMaterial({ color: 0x888888, dashSize: 0.15, gapSize: 0.1 })); ln.computeLineDistances(); this.die.add(ln);
    this.ctrlChar = this.peg("ctrl", 0.42); this.ctrlChar.position.set(-1.55, 0.36, -0.35); this.die.add(this.ctrlChar);
    this.aluChar = this.peg("alu", 0.42); this.aluChar.position.set(0, 0.36, -0.35); this.die.add(this.aluChar);
    // 案内役（会話AIのキャラ「トーク」）。コンピュータの部品ではない
    this.guide = this.actor(makeAI("chat", { seg: this.seg }), 1.4); this.guide.position.set(-2.2, -0.19, 4.35); this.guide.rotation.y = 0.35; S.add(this.guide);
    // 名前ラベル
    this.labels = new THREE.Group(); S.add(this.labels);
    this.partLabels = {};
    const PL = { cpu: ["CPU（中央処理装置）", [0, 1.3, 0]], ram: ["メモリ（RAM・主記憶）", [0, 2.05, -1.6]], ssd: ["SSD（補助記憶）", [0, 0.45, 0.9]], hdd: ["HDD（補助記憶）", [0, 1.0, 1.4]], gpu: ["GPU（画像処理装置）", [0, 1.85, 0.4]], psu: ["電源ユニット", [0, 1.4, 0]], mon: ["ディスプレイ（出力装置）", [0, 4.0, 0]] };
    const SHORT = { cpu: "CPU", ram: "メモリ", ssd: "SSD", hdd: "HDD", gpu: "GPU", psu: "電源", mon: "ディスプレイ" };
    for (const k in PL) { const l = this.label(this.narrow ? SHORT[k] : PL[k][0], { size: 0.22 }); l.userData.pri = 2; l.position.set(...PL[k][1]); this.parts[k].add(l); this.partLabels[k] = l; }
    // 補助記憶の中身表示板（起動ドライブの上に載せる）
    this.diskPlate = new THREE.Group(); this.storeChar = this.peg("ssd", 0.9);
    this.setCPU(3.0, 4); this.setBoot("ssd"); this.setRAM([], 8); this.setDisk([]); this.monitor(null);
  }
  /* ---------- 状態の反映 ---------- */
  setCPU(ghz, cores) {
    const g = this.cpuTopC.getContext("2d"); g.fillStyle = "#c9ccd2"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#8a8f98"; g.lineWidth = 6; g.strokeRect(14, 14, 228, 228);
    g.fillStyle = "#222"; g.font = '700 46px "BIZ UDPGothic",sans-serif'; g.textAlign = "center"; g.fillText("CPU", 128, 92);
    g.font = '700 30px "BIZ UDPGothic",sans-serif'; g.fillText(ghz.toFixed(1) + " GHz", 128, 150); g.fillText(cores + " コア", 128, 196);
    this.cpuTopT.needsUpdate = true;
    this.coreGroup.clear(); const oldCores = this.cores || []; this.actors = this.actors.filter(a => !oldCores.includes(a)); this.cores = [];
    const n = Math.min(cores, 8), cols = n <= 2 ? n : n <= 4 ? 2 : 4, rows = Math.ceil(n / cols), sz = n > 4 ? 0.36 : 0.48;
    for (let i = 0; i < n; i++) { const s = this.peg("cpu", sz * 1.15); s.userData.setMood(this.power ? "normal" : "sleep"); s.position.set((i % cols - (cols - 1) / 2) * 0.36 * (n > 4 ? 1 : 1.3), 0, (Math.floor(i / cols) - (rows - 1) / 2) * 0.5); s.userData.base = s.position.y; this.coreGroup.add(s); this.cores.push(s); }
    this.dirty = true;
  }
  setBoot(kind) {
    this.boot = kind; const g = this.parts[kind]; g.add(this.diskPlate); g.add(this.storeChar);
    this.diskPlate.position.set(kind === "hdd" ? 0 : 0, kind === "hdd" ? 0.75 : 0.55, kind === "hdd" ? -0.2 : 0);
    this.storeChar.position.set(kind === "hdd" ? 1.4 : 0.85, kind === "hdd" ? -0.19 : 0.08, kind === "hdd" ? 1.2 : 1.1); this.storeChar.rotation.y = -0.3;
    for (const k of ["ssd", "hdd"]) this.parts[k].traverse(o => { if (o.isMesh && o.material && !Array.isArray(o.material) && !o.userData.actor) { o.material.transparent = true; o.material.opacity = k === kind ? 1 : 0.45; } });
    this.partLabels.ssd && (this.partLabels.ssd.material.opacity = kind === "ssd" ? 1 : 0.5, this.partLabels.hdd.material.opacity = kind === "hdd" ? 1 : 0.5);
    this.dirty = true;
  }
  cell(color, empty, label) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, empty ? 0.04 : 0.14, 0.34), new THREE.MeshStandardMaterial({ color: empty ? 0x7f8790 : color, transparent: empty, opacity: empty ? 0.35 : 1, roughness: 0.5, emissive: color, emissiveIntensity: empty ? 0 : 0.15 }));
    m.userData.cellLabel = label; return m;
  }
  /** RAM の中身: items=[{id,label,color,gb}], cap=GB。1マス=1GB */
  setRAM(items, cap, hl = -1) {
    this.ramPlate.clear(); this.ramCap = cap;
    const cols = 4, rows = Math.ceil(cap / cols), list = [];
    items.forEach(it => { for (let i = 0; i < Math.max(1, Math.round(it.gb)); i++) list.push(it); });
    for (let i = 0; i < cap; i++) {
      const it = list[i], m = this.cell(it ? new THREE.Color(it.color) : 0, !it); const r = Math.floor(i / cols), c = i % cols;
      m.position.set((c - 1.5) * 0.4, it ? 0.07 : 0.02, (r - (rows - 1) / 2) * 0.4); if (i === hl) { m.scale.set(1.15, 2.2, 1.15); m.material.emissiveIntensity = 0.6; }
      this.ramPlate.add(m);
    }
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.03, rows * 0.4 + 0.12), new THREE.MeshStandardMaterial({ color: 0x2e86ab, transparent: true, opacity: 0.35 })); this.ramPlate.add(base);
    if (!this.ramPlateLabel) { this.ramPlateLabel = this.label("RAMの中身（1マス＝1GB）", { size: 0.22 }); }
    this.ramPlateLabel.position.set(0, 0.35, -(rows * 0.4) / 2 - 0.25); this.ramPlate.add(this.ramPlateLabel);
    this.dirty = true;
  }
  /** 補助記憶の中身: items=[{label,color,gb,swap}] */
  setDisk(items) {
    this.diskPlate.clear(); const cols = 6; let i = 0;
    items.forEach(it => { for (let k = 0; k < Math.max(1, Math.round(it.gb)); k++, i++) { const m = this.cell(new THREE.Color(it.color), false); m.position.set((i % cols - 2.5) * 0.4 * 0.75, 0.07, (Math.floor(i / cols)) * 0.3 - 0.4); m.scale.set(0.75, it.swap ? 0.6 : 1, 0.75); this.diskPlate.add(m); } });
    if (!this.diskLabel) this.diskLabel = this.label("保存されているもの", { size: 0.2 });
    this.diskLabel.position.set(0, 0.42, -0.75); this.diskPlate.add(this.diskLabel);
    this.dirty = true;
  }
  setPower(on) {
    this.power = on; this.led.material.color.set(on ? 0x22dd66 : 0x333333);
    this.cores.forEach(s => this.mood(s, on ? "normal" : "sleep")); this.mood(this.ramChar, on ? "normal" : "sleep"); this.gpuChars.forEach(b => this.mood(b, on ? "normal" : "sleep"));
    this.mood(this.storeChar, "normal");
    if (!on) this.monitor(null);
    this.dirty = true;
  }
  working(part, on) {
    const m = on ? "think" : this.power ? "normal" : "sleep";
    const who = part === "cpu" ? this.cores : part === "ram" ? [this.ramChar] : part === "gpu" ? this.gpuChars : part === "store" ? [this.storeChar] : part === "ctrl" ? [this.ctrlChar] : part === "alu" ? [this.aluChar] : [];
    who.forEach(a => { this.mood(a, part === "store" || part === "ctrl" || part === "alu" ? (on ? "think" : "normal") : m); a.userData.busy = on; });
    this.busy = this.busy || {}; this.busy[part] = on;
  }
  guideMood(m) { this.mood(this.guide, m); }
  /** モニタの表示: null=消灯 / {title, lines:[]} */
  monitor(o) {
    const g = this.monC.getContext("2d");
    if (!o) { g.fillStyle = "#050607"; g.fillRect(0, 0, 512, 300); this.monT.needsUpdate = true; this.dirty = true; return; }
    g.fillStyle = "#1e3a5f"; g.fillRect(0, 0, 512, 300); g.fillStyle = "#2a5384"; g.fillRect(0, 272, 512, 28);
    g.font = '700 18px "BIZ UDPGothic",sans-serif'; g.fillStyle = "#fff"; g.fillText(o.status || "", 10, 292);
    if (o.title) { g.fillStyle = "#f4f3ee"; g.fillRect(40, 30, 432, 220); g.fillStyle = "#0f766e"; g.fillRect(40, 30, 432, 34); g.fillStyle = "#fff"; g.font = '700 20px "BIZ UDPGothic",sans-serif'; g.fillText(o.title, 52, 54);
      g.fillStyle = "#1b2130"; g.font = '24px "BIZ UDPGothic",sans-serif'; (o.lines || []).forEach((l, i) => g.fillText(l, 56, 100 + i * 34)); }
    this.monT.needsUpdate = true; this.dirty = true;
  }
  highlight(keys) {
    const set = new Set(keys || []); this.focusKeys = set;
    for (const k in this.parts) this.parts[k].traverse(o => { if (o.isMesh && o.material && o.material.emissive && !o.userData.actor && !o.userData.cellLabel && o.parent !== this.ramPlate && o.parent !== this.diskPlate) { const mats = Array.isArray(o.material) ? o.material : [o.material]; mats.forEach(m => { if (m.emissive) { m.emissive.set(set.has(k) ? 0x2bb3a3 : 0x000000); m.emissiveIntensity = set.has(k) ? 0.28 : 0; } }); } });
    for (const k in this.dieParts) { const m = this.dieParts[k].material; m.emissive.set(set.has("die-" + k) ? 0xffffff : 0); m.emissiveIntensity = set.has("die-" + k) ? 0.35 : 0; }
    for (const k in this.busMeshes) this.busMeshes[k].material.emissive.set(set.has("bus") || set.has("bus-" + k) ? 0xffcc33 : 0);
    this.dirty = true;
  }
  showLabels(on) { this.labelsOn = on; this.scene.traverse(o => { if (o.userData.isLabel) o.visible = on; }); this.dirty = true; }
  showDie(on) { this.die.visible = on; for (const k in this.partLabels) this.partLabels[k].visible = this.labelsOn && !on; this.busG.children.forEach(o => { if (o.userData.isLabel) o.visible = this.labelsOn && !on; }); if (this.ramPlateLabel) this.ramPlateLabel.visible = this.labelsOn && !on; this.dirty = true; }
  async explode(on, stage) {
    this.exploded = on; const from = {}, to = {};
    for (const k in this.parts) { const g = this.parts[k]; if (k === "board" || k === "mon") continue; from[k] = g.position.clone(); to[k] = g.userData.home.clone().add(on ? g.userData.off : new THREE.Vector3()); if (!this.present[k]) to[k].add(g.userData.off.clone().multiplyScalar(2)); }
    this.busG.visible = true;
    await tween(800, p => { for (const k in to) this.parts[k].position.lerpVectors(from[k], to[k], p); this.busG.children.forEach(m => { if (m.material) { m.material.transparent = true; m.material.opacity = on ? 1 - p : p; } }); this.dirty = true; }, stage);
    this.busG.visible = !on;
  }
  /** アニメ無しで「分解/組み立て」「取り付け/取り外し」の状態にする（コマ戻し・動きの低減用） */
  placeAll(exploded, present) {
    this.exploded = exploded; Object.assign(this.present, present);
    for (const k in this.parts) { if (k === "board" || k === "mon") continue; const g = this.parts[k]; g.position.copy(g.userData.home).add(exploded ? g.userData.off : new THREE.Vector3()); g.visible = k === "psu" || !!this.present[k]; }
    this.busG.visible = !exploded; this.busG.children.forEach(m => { if (m.material) { m.material.transparent = true; m.material.opacity = 1; } });
    this.dirty = true;
  }
  async setPresent(key, on, stage) {
    const g = this.parts[key]; this.present[key] = on ? 1 : 0;
    const base = g.userData.home.clone().add(this.exploded ? g.userData.off : new THREE.Vector3()), far = base.clone().add(g.userData.off.clone().multiplyScalar(2.2)).add(new THREE.Vector3(0, 2, 0));
    if (on) g.visible = true;
    const a = on ? far : g.position.clone(), b = on ? base : far;
    await tween(650, p => { g.position.lerpVectors(a, b, p); this.dirty = true; }, stage);
    if (!on) g.visible = false; this.dirty = true;
  }
  async swapAnim(key, stage, mid) { // 交換: 外して→仕様を変えて→戻す
    const g = this.parts[key], a = g.position.clone(), b = a.clone().add(new THREE.Vector3(0, 2.2, 0));
    await tween(380, p => { g.position.lerpVectors(a, b, p); this.dirty = true; }, stage); mid && mid();
    await tween(380, p => { g.position.lerpVectors(b, a, p); this.dirty = true; }, stage);
  }
  /** データの移動: route=["ssd","cpu","ram"] / 色 / ラベル。ハコビ（バス係）が荷物（色つき箱）を運ぶ */
  async packet(route, o = {}, stage) {
    const flying = !!o.pts, col = o.color || "#0984e3";
    const pts = o.pts || routePts(route), walk = flying ? null : routeFeet(route);
    const cube = new THREE.Mesh(roundedBoxGeo(0.24, 0.24, 0.24, 0.05, 1), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.3, roughness: 0.6 }));
    cube.castShadow = true; this.scene.add(cube);
    const lab = o.label ? this.label(o.label, { size: 0.2 }) : null; if (lab) { lab.userData.pri = 1; this.scene.add(lab); }
    let w = null;
    if (!flying) { w = this.peg("bus", 0.7, { prop: "cart" }); w.position.set(...walk[0]); this.scene.add(w); w.userData.walking = true; }
    const keys = this.edgesOf(route); this.highlightBus(keys, true);
    const top0 = pts[0], top1 = pts[pts.length - 1], carryY = 0.3;
    await tween(o.ms || 900, p => {
      if (flying) { cube.position.set(...polyAt(pts, p)); if (lab) lab.position.copy(cube.position).add(new THREE.Vector3(0, 0.45, 0)); this.dirty = true; return; }
      const a = 0.14, b = 0.86;
      if (p < a) { const q = p / a, f = walk[0]; cube.position.set(lerp(top0[0], f[0], q), lerp(top0[1], f[1] + carryY, q) + Math.sin(q * Math.PI) * 0.3, lerp(top0[2], f[2] + 0.16, q)); w.userData.walking = false; }
      else if (p <= b) {
        const u = (p - a) / (b - a), here = polyAt(walk, u), nx = polyAt(walk, Math.min(1, u + 0.02));
        w.position.set(...here); w.userData.walking = true; face(w, nx[0] - here[0], nx[2] - here[2]);
        const fw = new THREE.Vector3(0, carryY, 0.24).applyAxisAngle(new THREE.Vector3(0, 1, 0), w.rotation.y); cube.position.set(here[0] + fw.x, here[1] + fw.y, here[2] + fw.z);
      } else { const q = (p - b) / (1 - b), f = walk[walk.length - 1]; cube.position.set(lerp(f[0], top1[0], q), lerp(f[1] + carryY, top1[1], q) + Math.sin(q * Math.PI) * 0.3, lerp(f[2], top1[2], q)); w.userData.walking = false; }
      if (lab) lab.position.copy(cube.position).add(new THREE.Vector3(0, 0.5, 0));
      this.dirty = true;
    }, stage);
    this.scene.remove(cube); cube.geometry.dispose(); cube.material.dispose(); if (lab) { this.scene.remove(lab); lab.material.map.dispose(); lab.material.dispose(); }
    if (w) { this.scene.remove(w); this.actors = this.actors.filter(x => x !== w); }
    this.highlightBus(keys, false); this.dirty = true;
  }
  edgesOf(route) { const r = []; if (!route) return r; for (let i = 0; i < route.length - 1; i++) { const k = EDGES[route[i] + "-" + route[i + 1]] ? route[i] + "-" + route[i + 1] : route[i + 1] + "-" + route[i]; if (this.busMeshes[k]) r.push(k); } return r; }
  highlightBus(keys, on) { keys.forEach(k => this.busMeshes[k].material.emissive.set(on ? 0xffcc33 : 0)); }
  /** CPU内部模型と RAM 表示板の間（命令・データの取り出し） */
  diePts(from, to) {
    const w = k => { if (k === "ram") return [1.3, 1.45, -0.8]; const p = this.dieParts[k].position; return [p.x - 1.0, p.y + 3.2 + 0.3, p.z - 0.8]; };
    const a = w(from), b = w(to); return from === "ram" || to === "ram" ? [a, [a[0], 3.0, a[2]], [b[0], 3.0, b[2]], b] : [a, [a[0], 3.75, a[2]], [b[0], 3.75, b[2]], b];
  }
  /* ---------- 視点 ---------- */
  view(name, instant) {
    const P = {
      all: [[3.8, 6.3, 7.9], [-1.4, 0.3, -0.5]], top: [[0, 15, 0.6], [-0.6, 0, -0.6]], cpu: [[1.6, 4.2, 3.6], [-0.1, 0.6, -0.8]],
      store: [[-3.0, 4.6, 6.8], [-4.8, 0.4, 1.4]], gpu: [[6.0, 4.8, 5.0], [1.6, 1.2, -1.2]], inside: [[0.4, 8.4, 6.4], [-0.6, 2.4, -0.9]],
    }[name] || null;
    if (!P) return;
    const narrow = this.camera.aspect < 1.1, k = narrow && name !== "top" ? 1.6 : narrow ? 1.3 : 1;
    const tgt = new THREE.Vector3(...P[1]), pos = new THREE.Vector3(...P[0]).sub(tgt).multiplyScalar(k).add(tgt);
    if (instant || reducedMotion()) { this.camera.position.copy(pos); this.controls && this.controls.target.copy(tgt); this.camera.lookAt(tgt); this.dirty = true; return Promise.resolve(); }
    const p0 = this.camera.position.clone(), t0 = this.controls.target.clone();
    return tween(700, p => { this.camera.position.lerpVectors(p0, pos, p); this.controls.target.lerpVectors(t0, tgt, p); this.dirty = true; });
  }
  /** 部品のいまの位置（分解中も）に寄る */
  focusPart(key, instant) {
    const g = this.parts[key]; if (!g) return Promise.resolve();
    const tgt = g.position.clone().add(new THREE.Vector3(0, 0.5, 0)), d = key === "hdd" || key === "gpu" ? 1.25 : 1, k = (this.camera.aspect < 1.1 ? 1.5 : 1) * d;
    const pos = tgt.clone().add(new THREE.Vector3(2.4 * k, 3.4 * k, 4.4 * k));
    if (instant || reducedMotion()) { this.camera.position.copy(pos); this.controls.target.copy(tgt); this.dirty = true; return Promise.resolve(); }
    const p0 = this.camera.position.clone(), t0 = this.controls.target.clone();
    return tween(700, p => { this.camera.position.lerpVectors(p0, pos, p); this.controls.target.lerpVectors(t0, tgt, p); this.dirty = true; });
  }
  pick(e) {
    const r = this.renderer.domElement.getBoundingClientRect(), v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(v, this.camera);
    const hits = ray.intersectObjects(Object.values(this.parts), true);
    for (const h of hits) { let o = h.object; while (o && !o.userData.part) o = o.parent; if (o && o.userData.part !== "board" && o.visible) { this.onPick(o.userData.part); return; } }
  }
  /* ---------- ループ ---------- */
  loop(now) {
    if (!this.alive) return;
    this.raf = requestAnimationFrame(this.loop);
    if (!this.visible || document.hidden) return;
    const moving = this.power && !reducedMotion();
    if (moving) {
      const t = now / 1000; this.fans.forEach(f => f.rotation.y = t * 6);
      if (this.boot === "hdd") this.platter.rotation.y = t * 9;
      this.dirty = true;
    }
    if (!reducedMotion()) {
      const t = now / 1000;
      for (const a of this.actors) { if (!a.visible) continue; const u = a.userData; tickChar(a, t, u.walking ? "walk" : u.busy ? "work" : u.kind !== "ai" && u.role !== "bus" && !this.power ? "sleep" : "idle"); }
      this.dirty = true;
    }
    if (this.controls) this.controls.update();
    if (!this.dirty) return;
    this.dirty = false;
    const hide = this.declutter();
    this.renderer.render(this.scene, this.camera);
    for (const o of hide) o.visible = true;
    this.autoTune(now);
  }
  /** 名前ラベルの重なりを画面上で判定し、優先度の低いものをこのフレームだけ隠す（動いている荷物＞選んだ部品＞部品名＞その他） */
  declutter() {
    const W = this.lastW, H = this.lastH, out = []; if (!W || !this.labelsOn) return out;
    this.scene.updateMatrixWorld(); this.camera.updateMatrixWorld();
    const k = H / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)), v = this._dv || (this._dv = new THREE.Vector3()), sc = this._ds || (this._ds = new THREE.Vector3());
    const focus = new Set(); if (this.focusKeys) for (const key of this.focusKeys) this.partLabels[key] && focus.add(this.partLabels[key]);
    const items = [];
    this.scene.traverseVisible(o => { if (!o.userData.isLabel) return;
      v.setFromMatrixPosition(o.matrixWorld).project(this.camera); if (v.z > 1) return;
      o.getWorldScale(sc); const w = sc.x * k, h = sc.y * k, x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H;
      items.push({ o, r: [x - w / 2, y - h / 2, x + w / 2, y + h / 2], p: o.userData.pri === 1 ? 0 : focus.has(o) ? 1 : o.userData.pri === 2 ? 2 : 3 }); });
    if (items.length < 2) return out;
    items.sort((a, b) => a.p - b.p);
    const kept = [], pad = this.narrow ? 3 : 2;
    for (const it of items) {
      const [a, b, c, d] = it.r;
      if (kept.some(q => a < q[2] + pad && c > q[0] - pad && b < q[3] + pad && d > q[1] - pad)) { it.o.visible = false; out.push(it.o); }
      else kept.push(it.r);
    }
    return out;
  }
  autoTune(now) { // 自動のとき、最初の約2秒のフレーム間隔を見て品質を下げる
    if (this.pref !== "auto" || this.autoChecked) return;
    // 連続して描いたフレームの間隔だけを数える（止まっている間の空白は除く）
    if (this.lastFrame && now - this.lastFrame < 250) this.frames.push(now - this.lastFrame); this.lastFrame = now;
    if (this.frames.length < 40) return;
    const dt = this.frames.slice(5).reduce((a, b) => a + b, 0) / (this.frames.length - 5); this.autoChecked = true; this.frames = [];
    if (dt > 30 && this.q !== "low") { this.q = this.q === "high" ? "medium" : "low"; this.makeRenderer(); this.autoChecked = false; this.opts.onQuality && this.opts.onQuality(this.q); }
  }
  destroy() {
    this.alive = false; cancelAnimationFrame(this.raf); this.ro.disconnect(); this.io.disconnect(); this.controls.dispose();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.map && !texCache.has(m.map) && m.map.dispose(); m.dispose(); }); });
    this.renderer.dispose(); this.wrap.remove();
  }
}

/* ================= 2D 代替（WebGL が使えないとき） ================= */
const SV = "http://www.w3.org/2000/svg";
export class PCFlat {
  constructor(host) {
    this.wrap = document.createElement("div"); this.wrap.className = "canvas"; host.appendChild(this.wrap);
    const X = x => (x + 8.4) * 44, Y = z => (z + 6.6) * 44; this.X = X; this.Y = Y;
    const rect = (k, x, z, w, d, col) => `<g data-p="${k}"><rect x="${X(x - w / 2)}" y="${Y(z - d / 2)}" width="${w * 44}" height="${d * 44}" rx="6" fill="${col}" stroke="var(--ink2)" stroke-width="1.5"/><text x="${X(x)}" y="${Y(z - d / 2) - 6}" text-anchor="middle" font-size="15" fill="var(--ink)">${NODES[k] ? NODES[k].name : k}</text></g>`;
    this.wrap.innerHTML = `<svg viewBox="0 0 640 470" role="img" aria-label="パソコン内部の平面図（2D表示）">
      <rect x="${X(-5.2)}" y="${Y(-3.6)}" width="${10.4 * 44}" height="${7.2 * 44}" rx="10" fill="#1f5a3c" opacity=".25"/>
      <g class="bus">${Object.entries(EDGES).map(([k, p]) => `<polyline data-b="${k}" points="${p.map(q => X(q[0]) + "," + Y(q[2])).join(" ")}" fill="none" stroke="#c9a227" stroke-width="4"/>`).join("")}</g>
      ${rect("cpu", -1, -0.8, 1.6, 1.6, "#c9ccd2")}${rect("ram", 1.3, -0.8, 0.9, 3.0, "#cfe6ee")}${rect("ssd", -3.0, 2.3, 0.8, 2.4, "#cfe3cf")}${rect("hdd", -7.0, 1.0, 2.0, 2.8, "#e3e3e3")}${rect("gpu", 0.8, 2.4, 3.6, 1.25, "#e5d6ee")}${rect("mon", 1.0, -5.6, 4.6, 0.6, "#cdd6e0")}
      <g class="cells"></g><g class="dcells"></g><g class="pk"></g><text class="msg" x="320" y="462" text-anchor="middle" font-size="14" fill="var(--ink2)"></text></svg>`;
    this.svg = this.wrap.querySelector("svg"); this.boot = "ssd"; this.present = { cpu: 1, ram: 1, ssd: 1, hdd: 1, gpu: 1 }; this.exploded = false; this.power = false;
    const n = document.createElement("p"); n.className = "muted"; n.style.fontSize = "13px"; n.textContent = "この端末では3D表示（WebGL）が使えないため、上から見た平面図で表示しています。データの流れと中身の変化は同じように観察できます。"; host.appendChild(n); this.note = n;
  }
  placeAll(ex, pr) { this.exploded = ex; for (const k in pr) this.setPresent(k, pr[k]); }
  setCPU() {} setQuality() {} showLabels() {} showDie() {} working() {} explode(on) { this.exploded = on; return Promise.resolve(); } view() { return Promise.resolve(); } swapAnim(k, s, mid) { mid && mid(); return Promise.resolve(); }
  setBoot(k) { this.boot = k; this.svg.querySelector('[data-p="ssd"]').style.opacity = k === "ssd" ? 1 : 0.45; this.svg.querySelector('[data-p="hdd"]').style.opacity = k === "hdd" ? 1 : 0.45; }
  setPresent(k, on) { this.present[k] = on ? 1 : 0; const e = this.svg.querySelector(`[data-p="${k}"]`); if (e) e.style.opacity = on ? 1 : 0.12; return Promise.resolve(); }
  setPower(on) { this.power = on; this.svg.querySelector(".msg").textContent = on ? "電源オン" : "電源オフ"; if (!on) this.monitor(null); }
  monitor(o) { const r = this.svg.querySelector('[data-p="mon"] rect'); r.setAttribute("fill", o ? "#2a5384" : "#111"); }
  setRAM(items, cap, hl = -1) {
    const g = this.svg.querySelector(".cells"), list = []; items.forEach(it => { for (let i = 0; i < Math.max(1, Math.round(it.gb)); i++) list.push(it); });
    let h = ""; const cols = 4, s = 9; for (let i = 0; i < cap; i++) { const x = this.X(1.3) - 2 * (s + 2) + (i % cols) * (s + 2), y = this.Y(-2.2) + Math.floor(i / cols) * (s + 2); h += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${list[i] ? list[i].color : "none"}" stroke="${i === hl ? "var(--ng)" : "var(--ink2)"}" stroke-width="${i === hl ? 2.5 : .6}"/>`; }
    g.innerHTML = h;
  }
  setDisk(items) {
    const g = this.svg.querySelector(".dcells"); let h = "", i = 0; const bx = this.boot === "hdd" ? this.X(-7.0) : this.X(-3.0), by = this.boot === "hdd" ? this.Y(0) : this.Y(1.3);
    items.forEach(it => { for (let k = 0; k < Math.max(1, Math.round(it.gb)); k++, i++) h += `<rect x="${bx - 14 + (i % 3) * 10}" y="${by + Math.floor(i / 3) * 10}" width="8" height="8" fill="${it.color}"/>`; });
    g.innerHTML = h;
  }
  highlight(keys) { const s = new Set(keys || []); this.svg.querySelectorAll("[data-p]").forEach(e => e.querySelector("rect").setAttribute("stroke-width", s.has(e.dataset.p) ? 5 : 1.5)); }
  diePts() { return null; }
  async packet(route, o = {}, stage) {
    if (!route) return;
    const pts = routePts(route).map(p => [this.X(p[0]), this.Y(p[2])]);
    const c = document.createElementNS(SV, "circle"); c.setAttribute("r", 9); c.setAttribute("fill", o.color || "#0984e3"); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-width", 2);
    this.svg.querySelector(".pk").appendChild(c);
    await tween(o.ms || 900, p => { const q = polyAt(pts.map(a => [a[0], 0, a[1]]), p); c.setAttribute("cx", q[0]); c.setAttribute("cy", q[2]); }, stage);
    c.remove();
  }
  destroy() { this.wrap.remove(); this.note.remove(); }
}
export { ROLES };
