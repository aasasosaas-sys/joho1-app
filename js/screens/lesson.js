// 解説スライド：#/lesson/<id>（スライド） #/lesson/<id>/check（確認問題から）
// 全画面（サイドバー・タブバーを隠す）。▶／→／スペース／画面タップで次のステップ、左右スワイプでスライド移動。
import { allLessons, TIERS } from "../../data/lessons/index.js";
import { allQuestions } from "../../data/questions/index.js";
import { ensureCSS, ensureDefs, mountSlide } from "../ui/slides.js";
import { runSet } from "../ui/runner.js";
import { char } from "../core/chars.js";
import { sfx } from "../core/sfx.js";
import { reducedMotion } from "../core/stage.js";
import { course, markDone, savePos, posOf, nextId, statusOf, MIN_PER_Q } from "../core/course.js";

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const SIM_RET = "joho1-sim-return";
const IC_R = `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4 l6 6 l-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const IC_L = `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M13 4 l-6 6 l6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export default {
  title: "解説スライド",
  async render(el, arg) {
    const [id, mode] = String(arg || "").split("/");
    await ensureCSS(); ensureDefs();
    const lessons = await allLessons(), by = new Map(lessons.map(L => [L.id, L])), L = by.get(id);
    if (!L) {
      el.innerHTML = `<a class="muted" href="#/course">← コース</a><h1>レッスンが見つかりません</h1><div class="callout warm">「${esc(id)}」はまだ作成中か、名前が変わった可能性があります。</div><a class="btn" href="#/course">コースへ</a>`;
      return;
    }
    document.title = L.title + " | 情報Ⅰラボ";
    sessionStorage.removeItem(SIM_RET);
    document.body.classList.add("deckmode");
    const rm = reducedMotion();
    const deck = document.createElement("div"); deck.className = "deck" + (rm ? " sl-rm" : ""); deck.setAttribute("role", "dialog"); deck.setAttribute("aria-label", L.title);
    el.appendChild(deck);
    const N = L.slides.length, END = N;     // i === N は「おわり」カード
    let i = mode === "check" || mode === "end" ? END : Math.min(posOf(id), N - 1), cur = null, keyH = null, phase = "slides";
    const resumed = mode !== "check" && i > 0;
    const prevH = window.__prevHash || "";
    const back = course() && course().ids.includes(id) ? "#/course" : (prevH && !/^#\/(lesson|sim)\//.test(prevH) ? prevH : "#/course");
    let stage, bar, say;

    const $ = s => deck.querySelector(s);
    function frame() {
      deck.innerHTML = `<header class="dk-top">
          <a class="dk-x" href="${back}" aria-label="閉じる">✕</a>
          <div class="dk-ttl"><b>${esc(L.title)}</b><small>${esc(L.area)}・${esc((TIERS[L.tier] || {}).name || "")}・約${L.minutes}分</small></div>
          <div class="dk-dots" id="dots"></div><span class="dk-n" id="num"></span></header>
        <div class="dk-prog"><i id="prog"></i></div>
        <div class="dk-stage" id="stage" aria-live="polite"></div>
        <div class="dk-say" id="say"></div>
        <div class="dk-bar"><div class="in" id="bar"></div></div>`;
      stage = $("#stage"); bar = $("#bar"); say = $("#say");
    }
    frame();
    const small = () => innerWidth < 600 || innerHeight < 560;

    function chrome() {
      const atEnd = i >= END;
      $("#num").textContent = atEnd ? "まとめ" : `${i + 1} / ${N}`;
      $("#prog").style.width = (atEnd ? 100 : ((i + (cur && cur.max ? cur.step / cur.max : 1) * .999) / N) * 100) + "%";
      $("#dots").innerHTML = L.slides.map((_, j) => `<button class="${j === i ? "on" : j < i ? "done" : ""}" data-j="${j}" aria-label="${j + 1}枚目へ"></button>`).join("");
      $("#dots").querySelectorAll("button").forEach(b => b.onclick = e => { e.stopPropagation(); go(+b.dataset.j, 1); });
    }
    function setSay(html) {
      say.innerHTML = "";
      if (!html) return;
      const c = char("guide", { size: small() ? 34 : 48, mood: "happy" }); say.appendChild(c);
      const b = document.createElement("div"); b.className = "bubble"; b.innerHTML = html; say.appendChild(b);
      if (!rm) b.animate([{ opacity: 0, transform: "translateY(8px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 300, delay: 120, fill: "backwards", easing: "ease-out" });
    }
    function slideBar() {
      const s = L.slides[i], last = i === N - 1, full = !cur || cur.step >= cur.max;
      bar.innerHTML = `<button class="btn plain dk-prev" id="prev" ${i === 0 && (!cur || cur.step === 0) ? "disabled" : ""} aria-label="前へ">${IC_L}</button>
        <div class="dk-mid">${s.more ? `<button class="btn ghost" id="more">詳しく</button>` : ""}${s.sim ? `<button class="btn ghost" id="sim">体験で確かめる</button>` : ""}</div>
        <button class="btn dk-next" id="next">${last && full ? "おわり" : "次へ"}${IC_R}${!full ? `<span class="hint">${cur.step}/${cur.max}</span>` : ""}</button>`;
      $("#prev").onclick = prev; $("#next").onclick = next;
      if (s.more) $("#more").onclick = () => sheet(s.more);
      if (s.sim) $("#sim").onclick = () => toSim(s.sim);
    }
    function go(j, dir, end) {
      cur && cur.destroy(); cur = null;
      i = Math.max(0, Math.min(END, j));
      if (i >= END) return endCard();
      stage.className = "dk-stage";
      cur = mountSlide(stage, L.slides[i], { dir, end });
      setSay(L.slides[i].say); chrome(); slideBar(); savePos(id, i);
    }
    function next() {
      if (phase !== "slides") return;
      if (i >= END) return;
      if (cur && cur.next()) { sfx("click"); chrome(); slideBar(); return; }
      go(i + 1, 1);
    }
    function prev() {
      if (phase !== "slides") return;
      if (i >= END) return go(N - 1, -1, true);
      if (cur && cur.prev()) { chrome(); slideBar(); return; }
      if (i > 0) go(i - 1, -1, true);
    }
    function sheet(html) {
      const o = document.createElement("div"); o.className = "dk-sheet";
      o.innerHTML = `<div role="dialog" aria-label="詳しく"><div class="sh-h"><b style="flex:1">詳しく</b><button class="dk-x" aria-label="閉じる">✕</button></div><div class="sl-body">${html}</div></div>`;
      o.onclick = e => { if (e.target === o || e.target.closest(".dk-x")) o.remove(); };
      deck.appendChild(o);
    }
    function toSim(sim) {
      savePos(id, Math.min(i, N - 1));
      sessionStorage.setItem(SIM_RET, JSON.stringify({ sim, ret: "#/lesson/" + id }));
      location.hash = "#/sim/" + sim;
    }

    // ---- おわりカード ----
    let QS = null;
    async function checks() { if (!QS) { const all = await allQuestions(), m = new Map(all.map(q => [q.id, q])); QS = L.check.map(x => m.get(x)).filter(Boolean); } return QS; }
    async function endCard() {
      cur && cur.destroy(); cur = null; i = END; chrome(); savePos(id, N - 1);
      stage.className = "dk-stage plain"; setSay("");
      const qs = await checks();
      const d = statusOf(id);
      stage.innerHTML = `<div class="dk-end">
        <svg class="dk-check" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38"/><path d="M32 52 l12 12 l24 -27"/></svg>
        <h2>スライドを見終わりました</h2>
        ${L.goal ? `<div class="dk-sum"><div class="eyebrow">このレッスンのゴール</div><div style="margin-top:4px">${esc(L.goal)}</div></div>` : ""}
        <p class="muted" style="margin:6px 0">${qs.length ? `次は確認問題 ${qs.length}問（約${Math.ceil(qs.length * MIN_PER_Q)}分）。解けたらこのレッスンは「済」になります。` : "このレッスンの確認問題はまだ準備中です。"}${d === "review" ? "<br>前回は7割未満でした。もう一度ためそう。" : ""}</p>
        ${L.sims.length ? `<div class="row" style="justify-content:center;gap:6px;margin-top:8px">${L.sims.slice(0, 3).map(s => `<button class="btn sm ghost" data-sim="${esc(s)}">体験：${esc(s)}</button>`).join("")}</div>` : ""}
      </div>`;
      stage.querySelectorAll("[data-sim]").forEach(b => b.onclick = () => toSim(b.dataset.sim));
      say.innerHTML = ""; setSay(qs.length ? "すぐ解くと定着しやすいよ。迷ったら「自信」は正直に。" : "");
      const firstK = L.k[0];
      bar.innerHTML = `<button class="btn plain dk-prev" id="prev" aria-label="スライドに戻る">${IC_L}</button>
        <div class="dk-mid"><button class="btn ghost" id="again">最初から</button></div>
        ${qs.length ? `<button class="btn dk-next big" id="chk">確認問題へ${IC_R}</button>`
          : `${firstK ? `<a class="btn ghost" href="#/practice/k/${encodeURIComponent(firstK)}">この知識の問題</a>` : ""}<button class="btn dk-next" id="fin">完了にする</button>`}`;
      $("#prev").onclick = prev; $("#again").onclick = () => go(0, 1);
      if (qs.length) $("#chk").onclick = runCheck;
      else $("#fin").onclick = () => { markDone(id, null, 0); sfx("ok"); result([]); };
      if (!rm && qs.length) $("#chk").animate([{ transform: "scale(1)" }, { transform: "scale(1.05)" }, { transform: "scale(1)" }], { duration: 700, delay: 900, iterations: 2 });
    }

    // ---- 確認問題 ----
    async function runCheck() {
      phase = "check";
      const qs = await checks();
      deck.innerHTML = `<header class="dk-top"><button class="dk-x" id="cx" aria-label="スライドに戻る">✕</button>
          <div class="dk-ttl"><b>確認問題</b><small>${esc(L.title)}</small></div></header>
        <div class="dk-body" id="body"><div class="wrap" id="host"></div></div>`;
      deck.querySelector("#cx").onclick = () => { phase = "slides"; frame(); endCard(); };
      const host = deck.querySelector("#host");
      const res = await runSet(host, qs, { title: "確認問題" });
      const done = res.filter(r => !r.quit);
      if (phase !== "check") return;
      if (!done.length) { phase = "slides"; frame(); endCard(); return; }
      const score = done.filter(r => r.ok).length / done.length;
      markDone(id, score, done.length);
      sfx(score >= .7 ? "rank" : "ok");
      result(done, qs);
    }
    function result(done) {
      phase = "result";
      const n = done.length, ok = done.filter(r => r.ok).length, sc = n ? Math.round(ok / n * 100) : null;
      const c = course(), nx = c ? nextId(c, by, id) : null, NL = nx && by.get(nx);
      deck.innerHTML = `<header class="dk-top"><a class="dk-x" href="#/course" aria-label="閉じる">✕</a><div class="dk-ttl"><b>結果</b><small>${esc(L.title)}</small></div></header>
        <div class="dk-body"><div class="wrap dk-end">
          <svg class="dk-check" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" ${sc != null && sc < 70 ? 'style="stroke:var(--warm)"' : ""}/><path d="M32 52 l12 12 l24 -27" ${sc != null && sc < 70 ? 'style="stroke:var(--warm)"' : ""}/></svg>
          ${sc != null ? `<div class="dk-score"><span id="sc">${rm ? sc : 0}</span><small>%</small></div><p style="margin:2px 0">${ok} / ${n} 問正解</p>
            <div class="dk-qs">${done.map((r, j) => `<span class="${r.ok ? (r.conf === "sure" ? "o" : "m") : "x"}" title="${r.ok ? (r.conf === "sure" ? "正解" : "正解（自信なし）") : "不正解"}">${j + 1} ${r.ok ? "○" : "×"}</span>`).join("")}</div>
            <div class="callout ${sc >= 70 ? "ok" : "warm"}" style="text-align:left">${sc >= 70 ? "このレッスンは「済」になりました。" : "7割未満なので「復習推奨」にしました。スライドをもう一度見てから解き直すと定着します。"}${done.some(r => r.ok && r.conf !== "sure") ? "<br>黄色は自信なしの正解。日をあけてもう一度確かめよう。" : ""}</div>`
            : `<h2>完了にしました</h2>`}
          ${NL ? `<p class="muted" style="margin-top:10px">次のレッスン：<b>${esc(NL.title)}</b></p>` : c ? `<p class="muted">コースのレッスンはこれで全部です。</p>` : ""}
        </div></div>
        <div class="dk-bar"><div class="in">
          <a class="btn plain" href="#/lesson/${encodeURIComponent(id)}/" id="again">もう一度スライド</a>
          <div class="dk-mid">${NL ? `<a class="btn ghost" href="#/course">コースへ</a>` : ""}</div>
          ${NL ? `<a class="btn dk-next big" href="#/lesson/${encodeURIComponent(nx)}">次のレッスンへ${IC_R}</a>` : `<a class="btn dk-next" href="#/course">${c ? "コースへ" : "コースを作る"}${IC_R}</a>`}
        </div></div>`;
      deck.querySelector("#again").onclick = e => { e.preventDefault(); savePos(id, 0); location.hash = "#/lesson/" + id + "/r" + Date.now(); };
      if (sc != null && !rm) { const sp = deck.querySelector("#sc"), t0 = performance.now(); const f = t => { const e = Math.min(1, (t - t0) / 900); sp.textContent = Math.round(sc * (1 - Math.pow(1 - e, 3))); if (e < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
    }

    // ---- 操作：タップ・スワイプ・キー ----
    let px = 0, py = 0, pt = 0, down = false;
    deck.addEventListener("pointerdown", e => { if (!e.target.closest(".dk-stage") || phase !== "slides") return; down = true; px = e.clientX; py = e.clientY; pt = Date.now(); });
    deck.addEventListener("pointerup", e => {
      if (!down) return; down = false;
      if (phase !== "slides" || i >= END) return;
      const dx = e.clientX - px, dy = e.clientY - py;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) { if (i < N - 1) go(i + 1, 1); else go(END); } else if (i > 0) go(i - 1, -1, true); return; }
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && Date.now() - pt < 600 && !e.target.closest("a,button,input,select,textarea,summary,details,label")) next();
    });
    keyH = e => {
      if (phase !== "slides" || e.target.closest && e.target.closest("input,textarea,select") || deck.querySelector(".dk-sheet")) { if (e.key === "Escape") { const s = deck.querySelector(".dk-sheet"); s && s.remove(); } return; }
      if (["ArrowRight", " ", "PageDown", "Enter"].includes(e.key)) { if (e.key === "Enter" && i >= END) return; e.preventDefault(); if (i >= END) { const c = deck.querySelector("#chk"); c && c.click(); } else next(); }
      else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); prev(); }
      else if (e.key === "Escape") location.hash = back.startsWith("#") ? back : "#/course";
    };
    addEventListener("keydown", keyH);

    if (i >= END) { if (mode === "check") { chrome(); await endCard(); runCheck(); } else endCard(); }
    else {
      go(i, 1);
      if (resumed) { const t = document.createElement("div"); t.className = "toast"; t.textContent = `前回の続き（${i + 1}枚目）から`; document.body.appendChild(t); setTimeout(() => t.remove(), 2000); }
    }
    return {
      destroy() {
        cur && cur.destroy(); removeEventListener("keydown", keyH);
        document.body.classList.remove("deckmode");
      },
    };
  },
};
