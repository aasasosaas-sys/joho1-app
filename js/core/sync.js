// ログインと端末間同期（生物基礎アプリと同じ方式）。
// Supabase Auth の ID/パスワード（ID は内部で <id>@users.joho1.app というメール形式に変換）。
// 記録は joho1_progress に1ユーザー1行（RLS で本人だけ読み書き）。ログインしなくても今までどおり端末内だけで使える。
import { get, onChange, replaceState } from "./store.js";

const SB_URL = "https://vjragitztbvjctakkojv.supabase.co";
const SB_KEY = "sb_publishable_8uFxzZW5H216HNsNex7C4w_8JkK9j-0";   // 公開用キー（RLS で守られる）
const ID_DOMAIN = "users.joho1.app", AKEY = "joho1-account", TABLE = "joho1_progress";
const subs = new Set();

async function sbAuth(path, body) {
  const r = await fetch(`${SB_URL}/auth/v1/${path}`, { method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.msg || j.error_description || j.message || j.error || `エラー ${r.status}`);
  return j;
}
async function token() {
  const u = Sync.user; if (!u) return null;
  if (Date.now() < u.exp - 60000) return u.at;
  try { const j = await sbAuth("token?grant_type=refresh_token", { refresh_token: u.rt }); keep(j, u.id); return j.access_token; } catch { return null; }
}
async function rest(method, query, body, prefer) {
  const t = await token(); if (!t) throw Object.assign(new Error("ログインが切れました。もう一度ログインしてください"), { auth: true });
  const r = await fetch(`${SB_URL}/rest/v1/${TABLE}${query || ""}`, { method, headers: { apikey: SB_KEY, Authorization: `Bearer ${t}`, "Content-Type": "application/json", Prefer: prefer || "return=representation" }, body: body && JSON.stringify(body) });
  if (!r.ok) { const e = await r.json().catch(() => ({})); throw Object.assign(new Error(e.message || `通信エラー（${r.status}）`), { status: r.status }); }
  return r.status === 204 ? null : r.json().catch(() => null);
}
function keep(j, id) {
  Sync.user = { id, uid: j.user ? j.user.id : Sync.user && Sync.user.uid, at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  try { localStorage.setItem(AKEY, JSON.stringify(Sync.user)); } catch {}
}

// ---- 2つの端末の記録を合わせる（消えないように「和」をとる） ----
const byKey = (a, b, key) => { const m = new Map(); [...(a || []), ...(b || [])].forEach(x => { if (x) m.set(key(x), x); }); return [...m.values()].sort((x, y) => (x.t || 0) - (y.t || 0)); };
export function merge(L, R) {
  if (!R || R.ver !== 1) return L;
  const o = Object.assign({}, R, L);
  o.created = Math.min(L.created || Date.now(), R.created || Date.now());
  o.attempts = byKey(L.attempts, R.attempts, x => x.t + "|" + x.q);
  o.diag = byKey(L.diag, R.diag, x => x.t + "|" + x.q);
  o.mock = byKey(L.mock, R.mock, x => String(x.t));
  o.daimon = byKey(L.daimon, R.daimon, x => x.t + "|" + x.g);
  o.sims = {}; new Set([...Object.keys(L.sims || {}), ...Object.keys(R.sims || {})]).forEach(id => {
    const a = (L.sims || {})[id], b = (R.sims || {})[id]; if (!a || !b) { o.sims[id] = a || b; return; }
    o.sims[id] = Object.assign({}, b, a, { runs: Math.max(a.runs || 0, b.runs || 0), last: Math.max(a.last || 0, b.last || 0), predicts: byKey(a.predicts, b.predicts, x => String(x.t)), explains: byKey(a.explains, b.explains, x => String(x.t)) });
  });
  o.cards = Object.assign({}, R.cards); Object.entries(L.cards || {}).forEach(([k, c]) => { const r = o.cards[k]; if (!r || (c.n || 0) >= (r.n || 0)) o.cards[k] = c; });
  const gl = L.game, gr = R.game;
  if (gl && gr) {
    const g = Object.assign({}, (gl.xp || 0) >= (gr.xp || 0) ? gr : gl, (gl.xp || 0) >= (gr.xp || 0) ? gl : gr);
    g.answered = Object.assign({}, gr.answered, gl.answered);
    g.missions = Object.assign({}, gr.missions); Object.entries(gl.missions || {}).forEach(([k, m]) => { const r = g.missions[k]; g.missions[k] = !r ? m : Object.assign({}, r, m, { best: Math.max(m.best || 0, r.best || 0), stars: Math.max(m.stars || 0, r.stars || 0) }); });
    g.log = byKey(gl.log, gr.log, x => JSON.stringify(x)).slice(-200);
    o.game = g;
  } else o.game = gl || gr;
  o.settings = L.settings; o.resume = L.resume || R.resume; o.searchHist = L.searchHist || R.searchHist;
  // レッスン（解説スライド）の記録は和をとる（同じレッスンは新しい方）。コースは新しく作った方＋済の和。
  const newer = (a, b) => !a ? b : !b ? a : (a.t || 0) >= (b.t || 0) ? a : b;
  o.lessonLog = {}; new Set([...Object.keys(L.lessonLog || {}), ...Object.keys(R.lessonLog || {})]).forEach(id => { o.lessonLog[id] = newer((L.lessonLog || {})[id], (R.lessonLog || {})[id]); });
  if (L.course || R.course) {
    const c = Object.assign({}, (L.course && R.course) ? ((L.course.created || 0) >= (R.course.created || 0) ? L.course : R.course) : (L.course || R.course));
    c.done = {}; [L.course, R.course].forEach(x => Object.entries((x && x.done) || {}).forEach(([id, d]) => { c.done[id] = newer(c.done[id], d); }));
    o.course = c;
  }
  o.lessonPos = Object.assign({}, R.lessonPos, L.lessonPos);
  const sl = L.streak || {}, sr = R.streak || {}; o.streak = (sl.last || "") >= (sr.last || "") ? sl : sr;
  return o;
}

export const Sync = {
  user: null, available: /^https?:/.test(location.protocol), lastSync: 0, error: "", busy: false, timer: 0,
  on(f) { subs.add(f); return () => subs.delete(f); },
  emit() { subs.forEach(f => { try { f(this); } catch {} }); },
  init() {
    try { const a = JSON.parse(localStorage.getItem(AKEY) || "null"); if (a && a.id && a.rt) this.user = a; } catch {}
    onChange((S, why) => { if (why !== "sync") this.schedule(); });
    document.addEventListener("visibilitychange", () => { if (!this.user) return; if (document.visibilityState === "hidden") this.push(); else this.pull(); });
    if (this.user && this.available) this.pull();
    this.emit();
  },
  async auth(mode, id, pass) {
    this.error = ""; id = String(id || "").trim().toLowerCase();
    if (!/^[a-z0-9_-]{3,20}$/.test(id)) { this.error = "IDは半角の英小文字・数字（と _ -）で3〜20文字にしてください"; return false; }
    if (String(pass || "").length < 6) { this.error = "パスワードは6文字以上にしてください"; return false; }
    try {
      if (mode === "signup") {
        const r = await fetch(`${SB_URL}/rest/v1/rpc/joho1_create_account`, { method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_username: id, p_password: pass }) });
        if (!r.ok) { const e = await r.json().catch(() => ({})); throw new Error(e.message || `登録エラー ${r.status}`); }
      }
      const j = await sbAuth("token?grant_type=password", { email: `${id}@${ID_DOMAIN}`, password: pass });
      keep(j, id); await this.pull(); this.emit(); return true;
    } catch (e) {
      const t = String(e.message);
      this.error = /already|exists/i.test(t) ? "このIDはすでに使われています。別のIDにするか、ログインしてください" : /invalid/i.test(t) ? "IDかパスワードが違います" : "失敗しました：" + t;
      this.emit(); return false;
    }
  },
  async logout() {
    if (this.user) { try { await this.push(); } catch {} }
    this.user = null; try { localStorage.removeItem(AKEY); } catch {}
    this.emit();
  },
  lost(e) {
    if (e && e.auth) { this.error = e.message; this.user = null; try { localStorage.removeItem(AKEY); } catch {} }
    else this.error = "同期できませんでした：" + (e && e.message);
    this.emit();
  },
  async pull() {
    if (!this.user) return;
    try {
      const rows = await rest("GET", `?select=data&user_id=eq.${this.user.uid}`);
      const d = rows && rows[0] && rows[0].data;
      if (d && d.ver === 1) replaceState(merge(get(), d));
      await this.push();
    } catch (e) { this.lost(e); }
  },
  schedule() { if (!this.user) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 3000); },
  async push() {
    if (!this.user || this.busy) return; this.busy = true;
    try {
      await rest("POST", "", { user_id: this.user.uid, data: get(), updated_at: new Date().toISOString() }, "resolution=merge-duplicates,return=minimal");
      this.error = ""; this.lastSync = Date.now();
    } catch (e) { this.lost(e); }
    this.busy = false; this.emit();
  },
};
