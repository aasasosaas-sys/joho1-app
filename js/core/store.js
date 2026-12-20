// 学習データの永続化。localStorage（主）＋ IndexedDB（バックアップ）。エクスポート/インポート可。
const KEY = "joho1-v1";
const DEF = () => ({
  ver: 1,
  created: Date.now(),
  attempts: [],          // {t, q, k:[...], s:[...], ok, conf:'sure'|'maybe'|'guess', ms, hints, explainOk:null|bool, first:bool, pattern, cause:null|string}
  sims: {},              // simId -> {runs, predicts:[{t,ok}], explains:[{t,ok}], last}
  diag: [],              // {t, q, step, cause, confirmed:bool}
  cards: {},             // cardId -> {box, due, n, ok}
  mock: [],              // {t, set, score, max, ms, detail}
  settings: { quality: "auto", reduceMotion: null, speed: 1, assist: "auto", fontScale: 1, theme: "" },
  resume: null,          // 続きから
  streak: { last: "", days: 0 },
});

let S = null;
const subs = new Set();

export function load() {
  if (S) return S;
  try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || "null") || {}); }
  catch { S = DEF(); }
  S.settings = Object.assign(DEF().settings, S.settings || {});
  return S;
}
export function get() { return load(); }

let timer = null;
export function save() {
  load();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn("save failed", e); }
  clearTimeout(timer); timer = setTimeout(backupIDB, 1500);
  subs.forEach(f => { try { f(S); } catch {} });
}
export function onChange(f) { subs.add(f); return () => subs.delete(f); }

export function today() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function touchStreak() {
  const t = today(); if (S.streak.last === t) return;
  const y = new Date(Date.now() - 864e5); const ys = y.getFullYear() + "-" + String(y.getMonth() + 1).padStart(2, "0") + "-" + String(y.getDate()).padStart(2, "0");
  S.streak = { last: t, days: S.streak.last === ys ? S.streak.days + 1 : 1 };
}

export function addAttempt(a) {
  load(); a.t = a.t || Date.now();
  a.first = !S.attempts.some(x => x.q === a.q);
  S.attempts.push(a); touchStreak(); save(); return a;
}
export function simEvent(id, type, data = {}) {
  load(); const r = S.sims[id] || (S.sims[id] = { runs: 0, predicts: [], explains: [], last: 0 });
  r.last = Date.now();
  if (type === "start") r.runs++;
  if (type === "predict" && data.ok != null) r.predicts.push({ t: Date.now(), ok: !!data.ok });
  if (type === "explain" && data.ok != null) r.explains.push({ t: Date.now(), ok: !!data.ok, k: data.k || [] });
  touchStreak(); save();
}
export function setting(k, v) { load(); if (v === undefined) return S.settings[k]; S.settings[k] = v; save(); }

export function exportJSON() { load(); return JSON.stringify(S); }
export function importJSON(txt) {
  const d = JSON.parse(txt); if (!d || d.ver !== 1 || !Array.isArray(d.attempts)) throw new Error("形式が違います");
  S = Object.assign(DEF(), d); save();
}
export function resetAll() { S = DEF(); save(); }
/** 同期用：別の端末のデータと合わせた結果で置き換える（保存はするが同期の通知は出さない） */
export function replaceState(d, notify = true) {
  S = Object.assign(DEF(), d); S.settings = Object.assign(DEF().settings, S.settings || {});
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  if (notify) subs.forEach(f => { try { f(S, "sync"); } catch {} });
}

// ---- IndexedDB backup (localStorage が消えた時の復元用) ----
function idb() {
  return new Promise((res, rej) => { const r = indexedDB.open("joho1", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
}
async function backupIDB() {
  try { const db = await idb(); db.transaction("kv", "readwrite").objectStore("kv").put(JSON.stringify(S), KEY); } catch {}
}
export async function restoreIfEmpty() {
  if (localStorage.getItem(KEY)) return false;
  // IndexedDB が応答しない環境でも起動を止めない
  return Promise.race([restoreIDB(), new Promise(r => setTimeout(() => r(false), 800))]);
}
async function restoreIDB() {
  try {
    const db = await idb();
    const v = await new Promise(res => { const r = db.transaction("kv").objectStore("kv").get(KEY); r.onsuccess = () => res(r.result); r.onerror = () => res(null); });
    if (v) { localStorage.setItem(KEY, v); S = null; load(); return true; }
  } catch {}
  return false;
}
