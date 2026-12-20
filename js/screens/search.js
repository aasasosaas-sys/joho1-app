// 検索：#/search/<語>。入力が止まって 0.6 秒後に検索。知識（解説）・体験・問題を横断して出す。
import { allQuestions } from "../../data/questions/index.js";
import { esc } from "../ui/kn.js";
import { canon, hasK } from "../core/kcanon.js";
import { get, save } from "../core/store.js";

const WAIT = 600;
// ゆれを吸収：全角/半角・大文字小文字・カタカナ→ひらがな・空白除去
const norm = s => String(s || "").normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/<[^>]+>/g, " ").replace(/\s+/g, "");
const plain = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const cut = (s, n) => (s = plain(s)).length > n ? s.slice(0, n) + "…" : s;
function hl(text, words) {
  let h = esc(text);
  words.forEach(w => { if (w) { const re = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"); h = h.replace(re, m => `<mark>${m}</mark>`); } });
  return h;
}
const CSS = `.sr-box{position:sticky;top:0;z-index:5;background:var(--bg);padding:6px 0 10px}
.sr-in{width:100%;font-size:17px;padding:12px 44px 12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}
.sr-wrap{position:relative} .sr-x{position:absolute;right:6px;top:50%;transform:translateY(-50%);min-width:36px;min-height:36px;border:0;background:none;color:var(--ink2);font-size:18px}
.sr-st{font-size:12.5px;color:var(--ink2);margin-top:6px;min-height:1.2em}
.sr-kn{padding:14px 16px;border:1px solid var(--line);border-radius:var(--r);background:var(--surface);margin:10px 0}
.sr-kn h3{margin:0 0 6px;font-size:1.12rem} .sr-kn .def{line-height:1.75}
.sr-kn ul{margin:6px 0 0;padding-left:1.2em;line-height:1.7} .sr-sub{font-size:12px;font-weight:700;color:var(--accent);margin-top:10px}
.sr-q{display:block;padding:10px 12px;border-radius:10px;background:var(--surface2);margin:6px 0;color:inherit;text-decoration:none;line-height:1.6}
.sr-q small{color:var(--ink2)} mark{background:var(--warm-soft);color:inherit;border-radius:3px;padding:0 1px}
.sr-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}`;

let IDX = null;
async function index() {
  if (IDX) return IDX;
  const [{ NODES = [] }, { SIM_META = {} }, qs] = await Promise.all([import("../../data/knowledge.js"), import("../../data/sim_meta.js").catch(() => ({})), allQuestions()]);
  const nodes = NODES.filter(n => n.def || n.title).map(n => ({ n, t: norm(n.title), a: (n.aliases || []).map(norm), d: norm([n.def, ...(n.facts || []), ...(n.contrast || []), ...(n.misconceptions || [])].join(" ")) }));
  const sims = Object.entries(SIM_META).map(([id, m]) => ({ id, m, s: norm(m.title + " " + (m.summary || "")), k: (m.knowledge || []).map(canon) }));
  const ques = qs.map(q => ({ q, s: norm(q.stem + " " + (q.choices || []).join(" ") + " " + q.explain) }));
  const lessons = await import("../../data/lessons/index.js").then(m => m.allLessons()).catch(() => []);
  const lessonsOf = kid => lessons.filter(L => L.k.some(k => canon(k) === kid));
  return (IDX = { nodes, sims, ques, qs, lessonsOf });
}

function search(I, raw) {
  const words = raw.split(/[\s　]+/).map(norm).filter(Boolean);
  if (!words.length) return null;
  const all = (s, f) => words.every(w => f(s, w));
  const kn = I.nodes.map(x => {
    let sc = 0;
    words.forEach(w => { sc += x.t === w ? 100 : x.t.startsWith(w) ? 60 : x.t.includes(w) ? 40 : x.a.some(a => a.includes(w)) ? 30 : x.d.includes(w) ? 8 : -999; });
    sc += x.n.id.startsWith("k-") ? 3 : 0;   // 個別知識を先に
    return { x, sc };
  }).filter(r => r.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 8).map(r => r.x.n);
  const kid = new Set(kn.map(n => n.id));
  const sims = I.sims.filter(s => all(s.s, (t, w) => t.includes(w)) || s.k.some(k => kid.has(k))).slice(0, 8);
  const ques = I.ques.filter(x => all(x.s, (t, w) => t.includes(w)) || (x.q.k || []).some(k => kid.has(canon(k)))).map(x => x.q);
  return { words: raw.split(/[\s　]+/).filter(Boolean), kn, sims, ques };
}

export default {
  title: "検索",
  async render(el, arg) {
    if (!document.getElementById("sr-css")) { const s = document.createElement("style"); s.id = "sr-css"; s.textContent = CSS; document.head.appendChild(s); }
    const init = decodeURIComponent(arg || "");
    el.innerHTML = `<h1>検索</h1>
      <div class="sr-box"><div class="sr-wrap"><input class="sr-in" id="q" type="text" inputmode="search" enterkeyhint="search" placeholder="用語・キーワード（例：公開鍵、相関係数、量子化）" value="${esc(init)}" aria-label="検索語"><button class="sr-x" id="clr" aria-label="消す">✕</button></div>
      <div class="sr-st" id="st"></div></div><div id="out"></div>`;
    const inp = el.querySelector("#q"), out = el.querySelector("#out"), st = el.querySelector("#st");
    let timer = 0, seq = 0;
    const last = get().searchHist || [];
    const showIdle = () => { out.innerHTML = last.length ? `<div class="sr-sub">最近の検索</div><div class="sr-chips">${last.map(w => `<button class="btn sm ghost" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>` : `<p class="muted">用語を入れると、その解説・体験・関連問題が出ます。</p>`; out.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { inp.value = b.dataset.w; run(); }); };
    const run = async () => {
      const v = inp.value.trim(), my = ++seq;
      history.replaceState(null, "", "#/search" + (v ? "/" + encodeURIComponent(v) : ""));
      if (!v) { st.textContent = ""; showIdle(); return; }
      st.textContent = "検索中…";
      const I = await index(); if (my !== seq) return;
      const r = search(I, v);
      st.textContent = `知識 ${r.kn.length}件・体験 ${r.sims.length}件・問題 ${r.ques.length}問`;
      if (v.length >= 2) { const S = get(); S.searchHist = [v, ...(S.searchHist || []).filter(x => x !== v)].slice(0, 8); save(); }
      if (!r.kn.length && !r.sims.length && !r.ques.length) { out.innerHTML = `<div class="callout">「${esc(v)}」は見つかりませんでした。別の言い方（ひらがな・略さない形など）でも試してください。</div>`; return; }
      const qOf = n => I.qs.filter(q => hasK(q.k, n.id));
      out.innerHTML = r.kn.map((n, i) => {
        const qs = qOf(n), sm = I.sims.filter(s => s.k.includes(n.id));
        const li = (t, xs) => xs && xs.length ? `<div class="sr-sub">${t}</div><ul>${xs.slice(0, 4).map(x => `<li>${hl(x, r.words)}</li>`).join("")}</ul>` : "";
        return `<section class="sr-kn"><h3>${hl(n.title, r.words)}</h3>
          <div class="def">${hl(n.def || "", r.words)}</div>
          ${i < 3 ? li("ポイント", n.facts) + li("まちがえやすい点", [...(n.contrast || []), ...(n.misconceptions || [])]) : ""}
          ${(ls => ls.length ? `<div class="sr-sub">解説スライド</div><div class="sr-chips">${ls.slice(0, 3).map(L => `<a class="btn sm" href="#/lesson/${encodeURIComponent(L.id)}">▶ 解説スライドを見る：${esc(L.title)}</a>`).join("")}</div>` : "")(I.lessonsOf(n.id))}
          ${sm.length ? `<div class="sr-sub">体験で確かめる</div><div class="sr-chips">${sm.map(s => `<a class="btn sm ghost" href="#/sim/${s.id}">${esc(s.m.title)}</a>`).join("")}</div>` : ""}
          <div class="sr-sub">関連する問題（${qs.length}問）</div>
          ${qs.slice(0, i < 3 ? 3 : 1).map(q => `<a class="sr-q" href="#/practice/ids/${q.id}">${esc(cut(q.stem, 70))}<br><small>この1問を解く →</small></a>`).join("") || '<p class="muted" style="margin:4px 0">まだありません。</p>'}
          ${qs.length ? `<a class="btn sm" href="#/practice/k/${n.id}" style="margin-top:6px">この知識の問題を解く（${Math.min(10, qs.length)}問）</a>` : ""}
        </section>`;
      }).join("") +
        (r.sims.length && !r.kn.length ? `<h2>体験</h2><div class="sr-chips">${r.sims.map(s => `<a class="btn sm ghost" href="#/sim/${s.id}">${esc(s.m.title)}</a>`).join("")}</div>` : "") +
        (r.ques.length ? `<h2>問題文に「${esc(v)}」を含む・関連する問題</h2>${r.ques.slice(0, 10).map(q => `<a class="sr-q" href="#/practice/ids/${q.id}">${hl(cut(q.stem, 80), r.words)}<br><small>解く →</small></a>`).join("")}
          ${r.ques.length > 10 ? `<a class="btn sm ghost" href="#/practice/ids/${r.ques.slice(0, 30).map(q => q.id).join(",")}">まとめて解く（${Math.min(30, r.ques.length)}問）</a>` : ""}` : "");
    };
    inp.addEventListener("input", () => { clearTimeout(timer); st.textContent = inp.value.trim() ? "…" : ""; timer = setTimeout(run, WAIT); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { clearTimeout(timer); run(); inp.blur(); } });
    el.querySelector("#clr").onclick = () => { inp.value = ""; clearTimeout(timer); run(); inp.focus(); };
    index();   // 先に読み込み開始
    if (init) run(); else { showIdle(); setTimeout(() => inp.focus(), 50); }
    return { destroy() { clearTimeout(timer); } };
  },
};
