// 3D版「ビッツ」一族とジオラマ（おもちゃの箱庭風）の共通部品。three.js 用。
// - makePeg(role, {hat, glasses, prop, seg})   … こけし人形型（カプセルの体＋球の頭＋髪キャップ＋点の目）
// - makeBlock(role, {seg})                       … ずんぐりしたブロック生物（四角い目）
// - makeAI(kind, {mood})                         … AIの案内キャラ（会話AI/画像生成AI/音声アシスタント/おすすめAI/自動運転AI）。オリジナルデザイン
// - blockSwarm(n, role, {cols, gap})             … たくさんのブロック生物（InstancedMesh。GPUのコア等）
// - diorama(scene, {dark, radius, quality})      … やわらかい光・影・地面の島・背景グラデーション・霧
// - roundedBoxGeo(w,h,d,r,seg)                   … 角の丸い箱
// - overlay(host)                                … HUD（左上）と字幕（下）
// - tickChar(obj, t, state)                      … 待機の上下・歩く・作業・眠る アニメ（毎フレーム呼ぶ）
// 何を表すかは chars.js の ROLES[role].means（AIは AI_KINDS[kind].means）を凡例に出すこと。
import * as THREE from "three";
import { ROLES } from "./chars.js";

const matCache = new Map();
export function toyMat(color, o = {}) {
  const key = String(color) + "|" + (o.r ?? 0.78) + "|" + (o.m ?? 0) + "|" + (o.e || "");
  if (!o.unique && matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.78, metalness: o.m ?? 0, ...(o.e ? { emissive: o.e, emissiveIntensity: o.ei ?? 0.4 } : {}) });
  if (!o.unique) matCache.set(key, m); return m;
}
const shade = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return c; };
const SKIN = 0xf6d7b8, INK = 0x2b2420;

/** 角の丸い箱（上下の縁も面取り）。中心が原点 */
export function roundedBoxGeo(w, h, d, r = 0.08, seg = 2) {
  const b = Math.max(0.002, Math.min(r, h * 0.45, w * 0.45, d * 0.45));
  const iw = w - 2 * b, id = d - 2 * b, rr = Math.max(0.001, Math.min(r - b * 0.5, iw / 2 - 0.001, id / 2 - 0.001));
  const s = new THREE.Shape(), x0 = -iw / 2, y0 = -id / 2;
  s.moveTo(x0 + rr, y0); s.lineTo(x0 + iw - rr, y0); s.quadraticCurveTo(x0 + iw, y0, x0 + iw, y0 + rr);
  s.lineTo(x0 + iw, y0 + id - rr); s.quadraticCurveTo(x0 + iw, y0 + id, x0 + iw - rr, y0 + id);
  s.lineTo(x0 + rr, y0 + id); s.quadraticCurveTo(x0, y0 + id, x0, y0 + id - rr); s.lineTo(x0, y0 + rr); s.quadraticCurveTo(x0, y0, x0 + rr, y0);
  const depth = Math.max(0.001, h - 2 * b);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: seg, curveSegments: seg * 2 });
  g.rotateX(-Math.PI / 2); g.translate(0, -depth / 2, 0); g.computeVertexNormals();
  return g;
}
function mesh(geo, mat, cast = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; }
function at(o, x, y, z) { o.position.set(x, y, z); return o; }

/* ---------- 表情（目・口） ---------- */
function faceParts(g, o) { // o: {eyeY, eyeX, eyeZ, eyeR, rect}
  const eyeMat = toyMat(INK, { r: 0.4 });
  const eg = o.rect ? new THREE.BoxGeometry(o.eyeR * 1.3, o.eyeR * 2.2, o.eyeR) : new THREE.SphereGeometry(o.eyeR, 10, 8);
  const L = at(mesh(eg, eyeMat, false), -o.eyeX, o.eyeY, o.eyeZ), R = at(mesh(eg, eyeMat, false), o.eyeX, o.eyeY, o.eyeZ);
  const mouth = at(mesh(new THREE.TorusGeometry(o.eyeR * 1.4, o.eyeR * 0.35, 6, 12, Math.PI), eyeMat, false), 0, o.eyeY - o.eyeR * 3.2, o.eyeZ - o.eyeR * 0.3);
  mouth.rotation.z = Math.PI; g.add(L, R, mouth);
  return { L, R, mouth, base: o };
}
const MOODS = ["normal", "happy", "think", "sleep", "alert", "sad", "confused"];
function applyMood(f, mood, head) {
  const { L, R, mouth } = f; L.scale.set(1, 1, 1); R.scale.set(1, 1, 1); mouth.visible = true; mouth.scale.set(1, 1, 1); mouth.rotation.z = Math.PI; if (head) head.rotation.z = 0;
  if (mood === "happy") { L.scale.y = R.scale.y = 0.35; mouth.scale.set(1.3, 1.3, 1); }
  else if (mood === "think") { R.scale.set(0.7, 0.7, 0.7); mouth.scale.set(0.6, 0.3, 1); if (head) head.rotation.z = 0.18; }
  else if (mood === "sleep") { L.scale.y = R.scale.y = 0.15; mouth.scale.set(0.5, 0.5, 1); }
  else if (mood === "alert") { L.scale.setScalar(1.4); R.scale.setScalar(1.4); mouth.scale.set(0.6, 1.2, 1); }
  else if (mood === "sad") { mouth.rotation.z = 0; mouth.position.y = f.base.eyeY - f.base.eyeR * 4.2; return; }
  else if (mood === "confused") { L.scale.setScalar(1.3); R.scale.setScalar(0.75); mouth.scale.set(0.8, 0.35, 1); if (head) head.rotation.z = -0.2; }
  mouth.position.y = f.base.eyeY - f.base.eyeR * 3.2;
}

/* ---------- 小道具 ---------- */
function makeProp(kind, color) {
  const g = new THREE.Group(), wood = toyMat(0x9c6b46), grey = toyMat(0x9aa3ad, { m: 0.3, r: 0.5 }), cream = toyMat(0xf3e6cc);
  switch (kind) {
    case "wrench": g.add(at(mesh(new THREE.BoxGeometry(0.04, 0.24, 0.04), grey), 0, 0.12, 0), at(mesh(new THREE.TorusGeometry(0.05, 0.018, 6, 10), grey), 0, 0.27, 0)); break;
    case "abacus": { g.add(mesh(new THREE.BoxGeometry(0.22, 0.16, 0.03), wood)); const bead = toyMat(0xffd166); for (let i = 0; i < 6; i++) g.add(at(mesh(new THREE.SphereGeometry(0.022, 8, 6), bead), -0.06 + (i % 3) * 0.06, -0.04 + Math.floor(i / 3) * 0.08, 0.025)); break; }
    case "flag": g.add(at(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), wood), 0, 0.21, 0), at(mesh(new THREE.BoxGeometry(0.16, 0.1, 0.01), toyMat(0xffd166)), 0.08, 0.36, 0)); break;
    case "tray": g.add(mesh(new THREE.BoxGeometry(0.26, 0.025, 0.18), toyMat(0xd8dde2)), at(mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), cream), -0.05, 0.05, 0), at(mesh(new THREE.BoxGeometry(0.07, 0.05, 0.07), cream), 0.05, 0.04, 0)); break;
    case "box": g.add(mesh(roundedBoxGeo(0.2, 0.16, 0.18, 0.02, 1), toyMat(0xc99a68))); break;
    case "brush": g.add(at(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 6), wood), 0, 0.15, 0), at(mesh(new THREE.ConeGeometry(0.03, 0.07, 8), toyMat(color || 0xe76f9a)), 0, 0.33, 0)); break;
    case "cart": g.add(at(mesh(roundedBoxGeo(0.3, 0.1, 0.2, 0.03, 1), grey), 0, 0.09, 0)); for (const x of [-0.1, 0.1]) { const w = at(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 10), toyMat(INK)), x, 0.045, 0); w.rotation.x = Math.PI / 2; g.add(w); } break;
    case "parcel": g.add(mesh(roundedBoxGeo(0.2, 0.16, 0.18, 0.02, 1), toyMat(0xf5cba7))); break;
    case "book": g.add(mesh(new THREE.BoxGeometry(0.2, 0.03, 0.15), toyMat(0x2c3e50)), at(mesh(new THREE.BoxGeometry(0.19, 0.022, 0.14), cream), 0, 0.02, 0)); break;
    case "palette": g.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 16), cream)); [0xe63946, 0x2a9d8f, 0xffd166, 0x457b9d].forEach((c, i) => g.add(at(mesh(new THREE.SphereGeometry(0.025, 8, 6), toyMat(c)), Math.cos(i * 1.4) * 0.07, 0.02, Math.sin(i * 1.4) * 0.07))); break;
    case "cards": [0, 1, 2].forEach(i => { const c = at(mesh(new THREE.BoxGeometry(0.11, 0.15, 0.01), toyMat([0xffffff, 0xfff1c1, 0xffe0e0][i])), (i - 1) * 0.05, 0, i * 0.01); c.rotation.z = (i - 1) * 0.3; g.add(c); }); break;
    default: break;
  }
  return g;
}

/* ---------- こけし人形型 ---------- */
/** makePeg(role, {hat, glasses, prop, color, hair, seg}) → Group（足元が y=0、身長 約1.15） */
export function makePeg(role, o = {}) {
  const R = ROLES[role] || ROLES.data, c = o.color || R.color, seg = o.seg || 12;
  const g = new THREE.Group(); g.userData.kind = "peg"; g.userData.role = role;
  const body = at(mesh(new THREE.CapsuleGeometry(0.2, 0.3, 3, seg), toyMat(c)), 0, 0.42, 0);
  const legM = toyMat(shade(c, 0.6)), legs = [-0.08, 0.08].map(x => at(mesh(new THREE.CapsuleGeometry(0.06, 0.1, 2, 6), legM), x, 0.11, 0));
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.22, 0.58, 0); const m = at(mesh(new THREE.CapsuleGeometry(0.05, 0.16, 2, 6), toyMat(c)), 0, -0.1, 0); a.add(m); a.rotation.z = s * 0.25; return a; });
  const head = new THREE.Group(); head.position.y = 0.86; g.add(body, ...legs, ...arms, head);
  head.add(mesh(new THREE.SphereGeometry(0.2, seg + 4, seg), toyMat(SKIN)));
  const hairC = o.hair ?? shade(c, 0.55);
  const hatK = o.hat ?? R.hat;
  if (hatK !== "hood") { const cap = at(mesh(new THREE.SphereGeometry(0.212, seg + 4, seg, 0, Math.PI * 2, 0, Math.PI * 0.42), toyMat(hairC)), 0, 0.005, -0.01); cap.rotation.x = -0.25; head.add(cap); }
  if (hatK === "helmet") { head.add(at(mesh(new THREE.SphereGeometry(0.23, seg + 4, seg, 0, Math.PI * 2, 0, Math.PI * 0.38), toyMat(shade(c, 0.8), { r: 0.5 })), 0, 0.02, 0)); head.add(at(mesh(new THREE.TorusGeometry(0.2, 0.025, 6, seg + 8), toyMat(shade(c, 0.65))), 0, 0.09, 0)).children.at(-1).rotation.x = Math.PI / 2; }
  if (hatK === "cap") { head.add(at(mesh(new THREE.SphereGeometry(0.22, seg + 4, seg, 0, Math.PI * 2, 0, Math.PI * 0.35), toyMat(shade(c, 0.75))), 0, 0.03, 0)); head.add(at(mesh(new THREE.BoxGeometry(0.2, 0.025, 0.14), toyMat(shade(c, 0.6))), 0, 0.1, 0.2)); }
  if (hatK === "band") { const t = at(mesh(new THREE.TorusGeometry(0.205, 0.03, 6, seg + 8), toyMat(0xffffff)), 0, 0.08, 0); t.rotation.x = Math.PI / 2; head.add(t); }
  if (hatK === "hood") head.add(at(mesh(new THREE.SphereGeometry(0.25, seg + 4, seg, 0, Math.PI * 2, 0, Math.PI * 0.6), toyMat(0x3a3a3a)), 0, -0.02, -0.02));
  if (hatK === "beret") { const b = at(mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.06, seg + 4), toyMat(o.hatColor || 0x3d405b)), 0.03, 0.18, 0); b.rotation.z = -0.25; head.add(b); }
  const face = faceParts(head, { eyeY: 0.0, eyeX: 0.075, eyeZ: 0.185, eyeR: 0.028 });
  if (o.glasses ?? R.hat === "glasses") { const gm = toyMat(INK); [-0.075, 0.075].forEach(x => head.add(at(mesh(new THREE.TorusGeometry(0.05, 0.01, 6, 14), gm, false), x, 0, 0.19))); head.add(at(mesh(new THREE.BoxGeometry(0.05, 0.01, 0.01), gm, false), 0, 0, 0.2)); }
  const propK = o.prop ?? R.prop;
  if (propK && propK !== "none") { const p = makeProp(propK, c); if (propK === "cart") { p.position.set(0, 0, 0.32); g.add(p); } else { p.position.set(0, -0.2, 0.06); arms[1].add(p); } g.userData.prop = p; }
  // 運ぶ荷物（データ）。setCarry(color) で表示
  const carry = at(mesh(roundedBoxGeo(0.22, 0.22, 0.22, 0.04, 1), toyMat(0x0984e3, { unique: true, e: 0x0984e3, ei: 0.25 })), 0, propK === "cart" ? 0.3 : 0.62, propK === "cart" ? 0.32 : 0.25);
  carry.visible = false; g.add(carry);
  Object.assign(g.userData, { body, legs, arms, head, face, carry, mood: "normal", base: 0 });
  g.userData.setMood = m => { if (g.userData.mood === m) return; g.userData.mood = m; applyMood(face, m, head); };
  g.userData.setCarry = col => { if (col == null) { carry.visible = false; return; } carry.visible = true; carry.material.color.set(col); carry.material.emissive.set(col); };
  return g;
}

/* ---------- ブロック生物 ---------- */
export function makeBlock(role, o = {}) {
  const R = ROLES[role] || ROLES.data, c = o.color || R.color, seg = o.seg || 2;
  const g = new THREE.Group(); g.userData.kind = "block"; g.userData.role = role;
  const head = new THREE.Group(); head.position.y = 0.26; g.add(head);
  head.add(mesh(roundedBoxGeo(0.44, 0.38, 0.38, 0.1, seg), toyMat(c)));
  const white = toyMat(0xffffff); [-0.1, 0.1].forEach(x => head.add(at(mesh(new THREE.BoxGeometry(0.11, 0.13, 0.02), white, false), x, 0.03, 0.19)));
  const face = faceParts(head, { eyeY: 0.03, eyeX: 0.1, eyeZ: 0.205, eyeR: 0.028, rect: true });
  const fm = toyMat(shade(c, 0.6)); [-0.12, 0.12].forEach(x => g.add(at(mesh(new THREE.BoxGeometry(0.12, 0.08, 0.16), fm), x, 0.04, 0.02)));
  Object.assign(g.userData, { head, face, legs: [], arms: [], mood: "normal" });
  g.userData.setMood = m => { if (g.userData.mood === m) return; g.userData.mood = m; applyMood(face, m, head); };
  g.userData.setCarry = () => {};
  return g;
}

/* ---------- AI の案内キャラ（オリジナル） ---------- */
export const AI_KINDS = {
  chat: { name: "トーク", type: "会話AI", color: 0xf4c542, means: "会話AI（チャット型の生成AI）。文章で質問に答えたり説明したりする。もっともらしい間違いを言うこともある" },
  image: { name: "エガク", type: "画像生成AI", color: 0xe76f9a, means: "画像生成AI。文章の指示から絵を作る。学習したデータの傾向を組み合わせて作っている" },
  voice: { name: "キクミ", type: "音声アシスタント", color: 0xa78bfa, means: "音声アシスタント。声を聞き取って文字にし、意味を判断して答える" },
  recommend: { name: "スイセン", type: "おすすめAI", color: 0xf07167, means: "おすすめ（推薦）AI。利用者の履歴から好みそうなものを予測して並べる" },
  drive: { name: "ミハル", type: "自動運転AI", color: 0x4f9d69, means: "自動運転AI。カメラやセンサーで周りを認識し、進み方を判断する" },
};
/** makeAI(kind, {mood, seg}) → Group（足元 y=0、高さ 約0.9） */
export function makeAI(kind, o = {}) {
  const K = AI_KINDS[kind] || AI_KINDS.chat, c = K.color, seg = o.seg || 2, s12 = (o.seg || 2) * 6;
  const g = new THREE.Group(); g.userData.kind = "ai"; g.userData.ai = kind;
  const head = new THREE.Group(); head.position.y = 0.42; g.add(head);
  const white = toyMat(0xfffaf0), dark = toyMat(shade(c, 0.6));
  let face;
  if (kind === "chat") { // 吹き出し型の体＋画面の顔
    head.add(mesh(roundedBoxGeo(0.62, 0.46, 0.34, 0.14, seg), toyMat(c)));
    const tail = at(mesh(new THREE.ConeGeometry(0.08, 0.18, 4), toyMat(c)), -0.18, -0.27, 0.02); tail.rotation.z = 0.5; head.add(tail);
    head.add(at(mesh(roundedBoxGeo(0.46, 0.3, 0.04, 0.06, 1), toyMat(0x2b2d42)), 0, 0.01, 0.16));
    face = faceParts(head, { eyeY: 0.04, eyeX: 0.1, eyeZ: 0.19, eyeR: 0.03, rect: true });
    face.L.material = face.R.material = face.mouth.material = toyMat(0x9ef0c9, { e: 0x9ef0c9, ei: 0.6 });
    [-0.12, 0, 0.12].forEach((x, i) => head.add(at(mesh(new THREE.SphereGeometry(0.03, 8, 6), toyMat([0xffffff, 0xfff1c1, 0xffffff][i])), x, 0.3, 0.05))); // 「…」
  } else if (kind === "image") { // ベレー帽のブロック＋パレット
    head.add(mesh(roundedBoxGeo(0.5, 0.46, 0.4, 0.12, seg), toyMat(c)));
    const b = at(mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.07, s12), toyMat(0x3d405b)), 0.05, 0.27, 0); b.rotation.z = -0.25; head.add(b);
    [-0.11, 0.11].forEach(x => head.add(at(mesh(new THREE.BoxGeometry(0.13, 0.14, 0.02), white, false), x, 0.03, 0.205)));
    face = faceParts(head, { eyeY: 0.03, eyeX: 0.11, eyeZ: 0.215, eyeR: 0.03, rect: true });
    const p = makeProp("palette"); p.position.set(0.34, -0.12, 0.1); p.rotation.x = 1.2; head.add(p);
  } else if (kind === "voice") { // 丸いポッド＋耳の円盤＋音の波の輪
    head.add(mesh(new THREE.SphereGeometry(0.28, s12, s12), toyMat(c)));
    [-1, 1].forEach(sx => { const e = at(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, s12), dark), sx * 0.3, 0.02, 0); e.rotation.z = Math.PI / 2; head.add(e); });
    for (let i = 0; i < 2; i++) { const w = at(mesh(new THREE.TorusGeometry(0.1 + i * 0.08, 0.012, 6, 20, Math.PI * 0.6), white, false), 0.42 + i * 0.02, 0.05, 0); w.rotation.z = -Math.PI * 0.3; head.add(w); }
    head.add(at(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, s12), toyMat(0x2b2d42)), 0, 0.02, 0.27)).children.at(-1).rotation.x = Math.PI / 2;
    face = faceParts(head, { eyeY: 0.05, eyeX: 0.08, eyeZ: 0.29, eyeR: 0.028 });
    face.L.material = face.R.material = face.mouth.material = toyMat(0xffffff, { e: 0xffffff, ei: 0.5 });
  } else if (kind === "recommend") { // ブロック＋星のアンテナ＋カードを持つ
    head.add(mesh(roundedBoxGeo(0.5, 0.42, 0.38, 0.1, seg), toyMat(c)));
    head.add(at(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 6), dark), 0, 0.29, 0));
    const star = at(mesh(new THREE.OctahedronGeometry(0.07, 0), toyMat(0xffd166, { e: 0xffd166, ei: 0.4 })), 0, 0.39, 0); head.add(star); g.userData.spin = star;
    [-0.1, 0.1].forEach(x => head.add(at(mesh(new THREE.BoxGeometry(0.12, 0.13, 0.02), white, false), x, 0.03, 0.195)));
    face = faceParts(head, { eyeY: 0.03, eyeX: 0.1, eyeZ: 0.205, eyeR: 0.028, rect: true });
    const p = makeProp("cards"); p.position.set(0.3, -0.12, 0.12); head.add(p);
  } else { // drive: 車輪の足＋バイザーのセンサー目＋上にセンサードーム
    head.add(mesh(roundedBoxGeo(0.56, 0.36, 0.42, 0.1, seg), toyMat(c)));
    head.add(at(mesh(roundedBoxGeo(0.44, 0.13, 0.05, 0.05, 1), toyMat(0x1d3557)), 0, 0.04, 0.2));
    const dome = at(mesh(new THREE.SphereGeometry(0.08, s12, 8, 0, Math.PI * 2, 0, Math.PI / 2), toyMat(0x9ad1d4, { m: 0.2, r: 0.3 })), 0, 0.18, 0); head.add(dome); g.userData.spin = dome;
    face = faceParts(head, { eyeY: 0.045, eyeX: 0.1, eyeZ: 0.235, eyeR: 0.026, rect: true });
    face.L.material = face.R.material = toyMat(0x7cf3ff, { e: 0x7cf3ff, ei: 0.7 });
    face.mouth.position.y = -0.09;
  }
  if (kind === "drive") [-0.2, 0.2].forEach(x => { const w = at(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, s12), toyMat(INK)), x, 0.09, 0.05); w.rotation.z = Math.PI / 2; g.add(w); });
  else [-0.12, 0.12].forEach(x => g.add(at(mesh(roundedBoxGeo(0.12, 0.1, 0.16, 0.03, 1), dark), x, 0.05, 0.02)));
  // 「？」マーク（困ったとき）
  const q = makeTextSprite("？", 0.28); q.position.set(0.32, 0.92, 0); q.visible = false; g.add(q);
  Object.assign(g.userData, { head, face, legs: [], arms: [], mood: "normal", q });
  g.userData.setMood = m => { if (g.userData.mood === m) return; g.userData.mood = m; applyMood(face, m, head); q.visible = m === "confused"; };
  g.userData.setCarry = () => {};
  if (o.mood) g.userData.setMood(o.mood);
  return g;
}
function makeTextSprite(text, size) {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.beginPath(); x.arc(32, 32, 28, 0, 7); x.fill(); x.fillStyle = "#2b2420"; x.font = "700 40px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, 32, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); s.scale.set(size, size, 1); return s;
}

/* ---------- たくさんのブロック生物（GPUのコアなど） ---------- */
export function blockSwarm(n, role, o = {}) {
  const R = ROLES[role] || ROLES.data, cols = o.cols || Math.ceil(Math.sqrt(n)), gap = o.gap || 0.3, sz = o.size || 0.22;
  const g = new THREE.Group();
  const body = new THREE.InstancedMesh(roundedBoxGeo(sz, sz * 0.85, sz * 0.85, sz * 0.22, 1), new THREE.MeshStandardMaterial({ roughness: 0.75 }), n);
  const eyes = new THREE.InstancedMesh(new THREE.BoxGeometry(sz * 0.62, sz * 0.2, sz * 0.05), toyMat(INK), n);
  body.castShadow = true; body.receiveShadow = true; g.add(body, eyes);
  const rows = Math.ceil(n / cols), m4 = new THREE.Matrix4(), on = new THREE.Color(o.color || R.color), off = shade(o.color || R.color, 0.45).lerp(new THREE.Color(0x9a948a), 0.5);
  const pos = i => [((i % cols) - (cols - 1) / 2) * gap, 0, (Math.floor(i / cols) - (rows - 1) / 2) * gap];
  g.userData.set = (active, t = 0, bob = true) => {
    for (let i = 0; i < n; i++) {
      const [x, , z] = pos(i), a = i < active, y = sz * 0.42 + (a && bob ? Math.abs(Math.sin(t * 10 + i * 0.7)) * sz * 0.35 : 0);
      m4.makeTranslation(x, y, z); body.setMatrixAt(i, m4); body.setColorAt(i, a ? on : off);
      m4.makeTranslation(x, y + sz * 0.08, z + sz * 0.43); eyes.setMatrixAt(i, m4);
    }
    body.instanceMatrix.needsUpdate = true; eyes.instanceMatrix.needsUpdate = true; if (body.instanceColor) body.instanceColor.needsUpdate = true;
  };
  g.userData.set(0); return g;
}

/* ---------- アニメ ---------- */
/** tickChar(obj, t秒, state: "idle"|"walk"|"work"|"sleep") */
export function tickChar(obj, t, state = "idle") {
  const u = obj.userData, ph = (u.phase ??= Math.random() * 6);
  const { legs = [], arms = [], head } = u;
  let y = 0;
  if (state === "walk") { const s = Math.sin(t * 12 + ph); legs.forEach((l, i) => l.position.z = (i ? s : -s) * 0.05); arms.forEach((a, i) => a.rotation.x = (i ? -s : s) * 0.6); y = Math.abs(s) * 0.04; }
  else if (state === "work") { const s = Math.sin(t * 14 + ph); arms.forEach((a, i) => a.rotation.x = i ? -1.2 + s * 0.5 : -0.2); y = Math.abs(s) * 0.03; }
  else if (state === "sleep") { arms.forEach(a => a.rotation.x = 0); legs.forEach(l => l.position.z = 0); y = 0; }
  else { arms.forEach(a => a.rotation.x = Math.sin(t * 2 + ph) * 0.08); legs.forEach(l => l.position.z = 0); y = (Math.sin(t * 2.4 + ph) + 1) * 0.015; }
  if (head && u.kind !== "peg") head.position.y = (u.kind === "ai" ? 0.42 : 0.26) + y * (state === "work" ? 2 : 1.5);
  else if (u.body) { u.body.position.y = 0.42 + y; head.position.y = 0.86 + y * 1.1; }
  if (u.spin) u.spin.rotation.y = t * 1.5;
}
/** 進行方向を向く（x,z の差から） */
export function face(obj, dx, dz) { if (Math.abs(dx) + Math.abs(dz) > 1e-4) obj.rotation.y = Math.atan2(dx, dz); }

/* ---------- ジオラマ（光・地面・背景） ---------- */
export function diorama(scene, o = {}) {
  const dark = !!o.dark, Rd = o.radius || 12;
  const c = document.createElement("canvas"); c.width = 4; c.height = 256; const x = c.getContext("2d"), gr = x.createLinearGradient(0, 0, 0, 256);
  const top = dark ? "#2a3142" : "#cfe7ea", bot = dark ? "#17191f" : "#fbe7cc"; gr.addColorStop(0, top); gr.addColorStop(1, bot); x.fillStyle = gr; x.fillRect(0, 0, 4, 256);
  const bg = new THREE.CanvasTexture(c); bg.colorSpace = THREE.SRGBColorSpace; scene.background = bg;
  scene.fog = new THREE.Fog(new THREE.Color(bot), Rd * 2.4, Rd * 5);
  const hemi = new THREE.HemisphereLight(dark ? 0xc9d2ff : 0xfff3df, dark ? 0x3a3026 : 0x9b8569, dark ? 1.0 : 1.25); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe2b8, dark ? 1.7 : 2.1); key.position.set(Rd * 0.5, Rd * 0.95, Rd * 0.55);
  const sc = key.shadow.camera; sc.left = sc.bottom = -Rd; sc.right = sc.top = Rd; sc.near = 1; sc.far = Rd * 4; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; key.shadow.radius = 4; scene.add(key);
  const fill = new THREE.DirectionalLight(0xbcd8ff, 0.45); fill.position.set(-Rd, Rd * 0.4, -Rd * 0.6); scene.add(fill);
  const ground = new THREE.Group(), seg = o.seg || 48;
  const soil = mesh(new THREE.CylinderGeometry(Rd * 0.98, Rd * 0.9, 0.9, seg), toyMat(0xc98b5e), false); soil.position.y = -0.45; soil.receiveShadow = true;
  const grass = mesh(new THREE.CylinderGeometry(Rd, Rd, 0.16, seg), toyMat(dark ? 0x5f8f5a : 0x8cc084), false); grass.position.y = -0.02; grass.receiveShadow = true;
  ground.add(soil, grass); ground.position.y = o.y ?? -0.5; scene.add(ground);
  return {
    key, hemi, fill, ground,
    setQuality(q) { key.castShadow = q !== "low"; key.shadow.mapSize.set(q === "high" ? 2048 : 1024, q === "high" ? 2048 : 1024); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; } },
  };
}
export const isDarkTheme = () => document.documentElement.matches("[data-theme=dark]") || (matchMedia("(prefers-color-scheme: dark)").matches && !document.documentElement.matches("[data-theme=light]"));

/* ---------- HUD と字幕（DOM を 3D の上に重ねる） ---------- */
let styled = false;
export function overlay(host, o = {}) {
  if (!styled) {
    styled = true; const s = document.createElement("style");
    s.textContent = `.d3-hud{position:absolute;left:8px;top:8px;background:rgba(255,250,240,.9);color:#3b2f25;border-radius:12px;padding:5px 9px;font-size:12px;line-height:1.4;box-shadow:0 2px 10px rgba(60,40,20,.18);pointer-events:none;max-width:62%;z-index:2}
    .d3-hud b{font-variant-numeric:tabular-nums}.d3-hud .k{color:#7a6a5a;margin-right:4px}
    .d3-cap{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);width:max-content;max-width:94%;background:rgba(32,27,22,.8);color:#fff;border-radius:14px;padding:6px 14px;font-size:14px;line-height:1.5;text-align:center;pointer-events:none;z-index:2}
    .d3-cap:empty{display:none}.d3-cap .who{color:#ffd166;font-weight:700;margin-right:6px}
    @media (max-width:520px){.d3-hud{font-size:11.5px;padding:4px 8px}.d3-cap{font-size:12.5px;bottom:6px}}`;
    document.head.appendChild(s);
  }
  const hud = document.createElement("div"); hud.className = "d3-hud"; if (o.right) { hud.style.left = "auto"; hud.style.right = "8px"; } hud.setAttribute("aria-live", "off");
  const cap = document.createElement("div"); cap.className = "d3-cap"; cap.setAttribute("aria-live", "polite");
  host.append(hud, cap);
  return {
    hud(items) { hud.innerHTML = items.map(([k, v]) => `<div><span class="k">${k}</span><b>${v}</b></div>`).join(""); hud.hidden = !items.length; },
    caption(html, who) { cap.innerHTML = html ? (who ? `<span class="who">${who}</span>` : "") + html : ""; },
    remove() { hud.remove(); cap.remove(); },
  };
}
export { MOODS };
