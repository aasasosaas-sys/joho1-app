// 体験コンテンツ実行画面 #/sim/<id>
// ゲームモード（設定 gameMode。既定オン）：アプリの枠を隠し、タイトル画面→START→全画面のプレイ画面。
import { get, setting, onChange } from "../core/store.js";
import { char } from "../core/chars.js";
import { rank, xp } from "../ui/mission.js";
import { sfx } from "../core/sfx.js";
import { clearStats, setXp, applyHud } from "../core/hud.js";
import { reducedMotion } from "../core/stage.js";

// スマホ（ゲームモード）用：右列（問い・条件・ミッション）を下からのシートにして、体験（ステージ）を見ながら答えられるようにする。
// 各シミュは .split の左＝ステージ、右＝[学習の流れ, 条件パネル…, ミッション] という形なので、そこにだけ手を入れる。
const NARROW = "(max-width: 860px)";
function sheetLayout(host, meta = {}) {
  const split = [...host.querySelectorAll(".split")].filter(x => x.parentElement === host);
  if (split.length !== 1 || split[0].children.length < 2) return null;
  const [L, R] = split[0].children, flow = R.firstElementChild;
  // 問いは既定で全画面幅「下」のシート（体験を大きく見ながら答える）。設定で「横」を選ぶと広い画面では横並び
  // 3D は広い画面では横並びのまま（立体を大きく見せるため）
  const mq = matchMedia((get().settings.simLayout || "below") === "side" || meta.threeD ? NARROW : "all");
  // 左列にあるミッションも右へ（シートの「ミッション」でまとめて見られるように）
  if (mq.matches) [...L.children].filter(c => c.matches(".mission") || c.querySelector(".mission")).forEach(c => R.appendChild(c));
  const TABS = [["s", "体験"], ["q", "問い"], ["c", "条件"], ["m", "★ミッション"]];
  const head = document.createElement("div"); head.className = "sh-head"; head.setAttribute("role", "tablist"); head.setAttribute("aria-label", "表示の切り替え");
  head.innerHTML = TABS.map(([k, t]) => `<button type="button" role="tab" data-t="${k}">${t}<i class="sh-dot" aria-hidden="true"></i></button>`).join("")
    + `<button type="button" class="sh-size" aria-label="シートを大きく/小さく">⤢</button>`;
  let tab = "q", open = true, tall = false, focus = false;
  // 集中表示：▶を押す／⛶ で、説明やシートをたたんで体験を画面いっぱいに
  const fsb = document.createElement("button"); fsb.type = "button"; fsb.className = "fs-btn";
  // 図（SVG）がない体験（プログラム等）は、集中表示のとき空いた高さに合わせて全体を拡大
  function fit() {
    Object.assign(L.style, { transform: "", transformOrigin: "", width: "", marginBottom: "" });
    if (!(focus && mq.matches) || L.querySelector(":scope .canvas svg[viewBox]")) return;
    const top = L.getBoundingClientRect().top + window.scrollY, h = L.scrollHeight, avail = innerHeight - top - 90;
    let z = Math.max(1, Math.min(1.6, avail / h));
    // 幅を 1/z に狭めると折り返して高くなるので、縮めた幅で測り直して調整
    const ovs = () => [...L.querySelectorAll("*")].filter(e => e.clientWidth && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX !== "visible");
    const base = new Set(ovs()), over = () => ovs().some(e => !base.has(e));
    for (let k = 0; k < 14 && z > 1.04; k++) {
      L.style.width = (100 / z).toFixed(3) + "%";
      const zh = avail / L.scrollHeight;
      if (zh < z) z = Math.max(1, zh); else if (over()) z -= .05; else break;
    }
    L.style.width = "";
    // transform で拡大（zoom はブラウザで幅の扱いが違うため）。幅は 1/z にして、拡大後に元の幅ちょうどになるように
    if (z > 1.04) { L.style.width = (100 / z).toFixed(3) + "%"; const h2 = L.scrollHeight; Object.assign(L.style, { transform: `scale(${z.toFixed(3)})`, transformOrigin: "0 0", marginBottom: (h2 * (z - 1)).toFixed(0) + "px" }); }
  }
  let fitT = 0; addEventListener("resize", fit);
  function setFocus(v) { focus = v; if (v) open = false; paint(); if (v) { window.scrollTo(0, 0); let p = host; while (p) { if (p.scrollTop) p.scrollTop = 0; p = p.parentElement; } } }
  fsb.addEventListener("click", () => { sfx("click"); setFocus(!focus); });
  host.appendChild(fsb);
  host.addEventListener("click", e => { const b = e.target.closest('.sb.main[data-a="play"]'); if (b && mq.matches && !focus && b.textContent.trim() === "⏸") setFocus(true); });
  const cat = c => c === head ? "" : c === flow ? "q" : (c.matches(".mission") || c.querySelector(".mission")) ? "m" : "c";
  const tag = () => [...R.children].forEach(c => { const k = cat(c); if (k) c.dataset.sh = k; });
  const has = k => [...R.children].some(c => c.dataset.sh === k && !c.hidden && (k !== "q" || c.childElementCount));
  const badge = (k, on) => { const b = head.querySelector(`[data-t="${k}"]`); b && b.classList.toggle("new", on); };
  function paint() {
    const on = mq.matches; host.classList.toggle("sheet-mode", on);
    R.classList.toggle("sheet", on); R.classList.toggle("open", on && open); R.classList.toggle("tall", on && open && tall);
    R.dataset.tab = tab;
    head.hidden = !on;
    host.classList.toggle("sim-focus", on && focus); fsb.hidden = !on;
    fsb.textContent = focus ? "⤡ 元に戻す" : "⛶ 大きく"; fsb.setAttribute("aria-pressed", focus);
    clearTimeout(fitT); fitT = setTimeout(fit, 40);
    head.querySelectorAll("[role=tab]").forEach(b => {
      const k = b.dataset.t, sel = open ? k === tab : k === "s";
      b.setAttribute("aria-selected", sel); b.hidden = (k === "c" || k === "m") && !has(k);
      if (sel && k !== "s") badge(k, false);
    });
    host.style.paddingBottom = on ? (open ? (tall ? "88dvh" : "48dvh") : "64px") : "";
  }
  head.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("sh-size")) { if (!open) open = true; tall = !tall; paint(); return; }
    const k = b.dataset.t;
    if (k !== "s" && focus) focus = false;
    if (k === "s") open = false;
    else if (open && tab === k) open = false;
    else { tab = k; open = true; R.scrollTop = 0; }
    sfx("click"); paint();
  });
  R.prepend(head); tag();
  // 問いを下に出すときは、補足（登場キャラの意味・教育用モデル）は閉じておき、動きの見える部分を優先
  if (mq.matches) L.querySelectorAll("details.legend, details.model-note").forEach(d => { d.open = false; L.appendChild(d); });
  // 広い画面のプログラム系：左＝プログラムと再生ボタン、右＝メモリ・表示などの「実行のようす」に分ける
  if (mq.matches && matchMedia("(min-width: 861px)").matches && L.matches(".pv-col") && !L.querySelector(":scope>.canvas")) {
    const kids = [...L.children], cut = kids.findIndex((c, i) => i > 0 && c.matches(".panel"));
    if (cut > 0) {
      const A = document.createElement("div"), B = document.createElement("div"); A.className = "pv-a"; B.className = "pv-b";
      kids.slice(0, cut).forEach(c => A.appendChild(c)); kids.slice(cut).forEach(c => B.appendChild(c));
      L.append(A, B); L.classList.add("pv-2col");
    }
  }
  // 新しい問いが出たら：見えていればそこまでスクロール、見えていなければ印をつける
  let lastM = has("m");
  const mo = new MutationObserver(ms => {
    tag();
    const newQ = ms.some(m => m.target === flow && m.addedNodes.length);
    if (newQ) {
      if (open && tab === "q") { const last = flow.lastElementChild; last && requestAnimationFrame(() => { R.scrollTop = Math.max(0, last.offsetTop - head.offsetHeight - 8); }); }
      else badge("q", true);
    }
    const m = has("m"); if (m && !lastM && !(open && tab === "m")) badge("m", true); lastM = m;
    paint();
  });
  mo.observe(R, { childList: true, subtree: false });
  mo.observe(flow || R, { childList: true });
  R.querySelectorAll(":scope > [data-sh]").forEach(c => mo.observe(c, { attributes: true, attributeFilter: ["hidden"] }));
  let sig = "";
  const iv = setInterval(() => {
    const m = has("m"), s = m + "," + has("c");
    if (m && !lastM && !(open && tab === "m")) badge("m", true);
    lastM = m; if (s !== sig) { sig = s; paint(); }
  }, 800);
  mq.addEventListener("change", paint);
  paint();
  return { destroy() { fsb.remove(); removeEventListener("resize", fit); mo.disconnect(); clearInterval(iv); mq.removeEventListener("change", paint); }, active: () => mq.matches };
}

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export default {
  title: "体験",
  async render(el, id) {
    let mod;
    try { if (!/^[a-z0-9-]+$/.test(id)) throw 0; mod = await import(`../sims/${id}.js`); }
    catch { el.innerHTML = `<h1>見つかりません</h1><a href="#/explore">体験型学習エリアへ</a>`; return; }
    const meta = mod.meta;
    // 解説スライドから来たときは「もどる」でレッスンへ（lesson.js が sessionStorage に入れる）
    const RET = (() => { try { const r = JSON.parse(sessionStorage.getItem("joho1-sim-return") || "null"); return r && r.sim === id && /^#\/lesson\//.test(r.ret) ? r.ret : null; } catch { return null; } })();
    const BACK = RET || "#/explore";
    document.title = meta.title + " | 情報Ⅰラボ";
    clearStats();
    const game = setting("gameMode") !== false;
    let inst = null, iv = 0, chip = null, unsub = null, keyH = null, sheet = null;

    function mountSim(host) {
      inst = mod.mount(host, {});
      if (game) sheet = sheetLayout(host, meta);
      // ミッションが出現したら「★ ミッション」ボタン（長いページでも見つけやすく）
      chip = document.createElement("button"); chip.className = "btn ms-chip"; chip.textContent = "★ ミッション"; chip.hidden = true;
      chip.onclick = () => { const m = [...host.querySelectorAll(".mission")].find(x => x.offsetParent); if (m) m.scrollIntoView({ behavior: "smooth", block: "start" }); };
      document.body.appendChild(chip);
      iv = setInterval(() => {
        const m = [...host.querySelectorAll(".mission")].find(x => x.offsetParent);
        if (!m || (sheet && sheet.active())) { chip.hidden = true; return; }
        const r = m.getBoundingClientRect(); chip.hidden = r.top < innerHeight && r.bottom > 0;
      }, 700);
    }
    const cleanup = () => {
      clearInterval(iv); chip && chip.remove(); sheet && sheet.destroy(); unsub && unsub(); keyH && removeEventListener("keydown", keyH);
      try { inst && inst.destroy && inst.destroy(); } catch {}
      document.body.classList.remove("gamemode"); setXp(null); clearStats();
      document.querySelectorAll(".g-overlay").forEach(x => x.remove());
    };

    if (!game) {
      const back = document.createElement("a"); back.href = BACK; back.textContent = RET ? "← 解説スライドに戻る" : "← 体験型学習エリア"; back.className = "muted"; el.appendChild(back);
      const host = document.createElement("div"); el.appendChild(host); mountSim(host);
      return { destroy: cleanup };
    }

    // ---------- ゲームモード ----------
    document.body.classList.add("gamemode");
    const ms = (get().game && get().game.missions && get().game.missions[id]) || {};
    const stars = Object.values(ms).reduce((a, r) => a + (r.stars || 0), 0), nMs = Object.keys(ms).length;
    const runs = (get().sims[id] || {}).runs || 0;
    const R = rank();
    el.innerHTML = `<div class="g-title" role="dialog" aria-label="${esc(meta.title)}">
      <div class="g-bg" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
      <div class="g-card">
        <div class="g-area">${esc(typeof meta.unit === "string" ? meta.unit : (meta.unit && (meta.unit.middle || meta.unit.major)) || "体験")}${meta.threeD ? '<span class="g-3d">3D</span>' : ""}</div>
        <h1 class="g-name">${esc(meta.title)}</h1>
        <p class="g-sum">${esc(meta.summary || "")}</p>
        <div class="g-chars" id="gchars"></div>
        <div class="g-stats"><div><b>${"★".repeat(Math.min(stars, 9)) || "—"}</b><span>獲得した★${nMs ? `（${nMs}ミッション挑戦）` : ""}</span></div><div><b>${runs}</b><span>プレイ回数</span></div><div><b>${esc(R.name)}</b><span>${xp()} pt</span></div></div>
        <button class="btn g-start" id="gstart">▶ START</button>
        <div class="row" style="justify-content:center;gap:8px;margin-top:10px"><a class="btn ghost sm" href="${BACK}">${RET ? "← スライドに戻る" : "← もどる"}</a><button class="btn ghost sm" id="ghow">あそびかた</button></div>
        <div class="g-how" id="ghowbox" hidden><ol><li><b>予測</b>：動かす前に結果を予想（当たると +10pt）</li><li><b>操作・観察</b>：▶ やコマ送りで仕組みを見る</li><li><b>理由・説明</b>：根拠を答える（初回正解で +15〜20pt）</li><li><b>ミッション</b>：条件を変えて目標に挑戦。達成度で ★1〜3（★1つ +30pt）</li></ol><p class="muted">ポイントは理解の証拠にだけ入ります。何度押しても増えません。</p></div>
        <p class="muted g-key">Enter でスタート</p>
      </div></div>`;
    const gc = el.querySelector("#gchars");
    ["guide", "cpu", "packet", "ram"].forEach((k, i) => { const c = char(k, { size: 54, mood: i === 0 ? "happy" : "normal" }); c.style.setProperty("--d", i * .15 + "s"); gc.appendChild(c); });
    el.querySelector("#ghow").onclick = () => { const b = el.querySelector("#ghowbox"); b.hidden = !b.hidden; sfx("click"); };
    keyH = e => { if (e.key === "Enter" && el.querySelector("#gstart")) { e.preventDefault(); start(); } if (e.key === "Escape" && el.querySelector(".g-play")) togglePause(); };
    addEventListener("keydown", keyH);
    el.querySelector("#gstart").onclick = start;

    async function start() {
      const t = el.querySelector(".g-title"); if (!t || t.dataset.go) return; t.dataset.go = 1;
      sfx("start");
      if (!reducedMotion()) {
        const cd = document.createElement("div"); cd.className = "g-count"; t.appendChild(cd);
        for (const s of ["READY", "GO!"]) { cd.textContent = s; cd.classList.remove("pop"); void cd.offsetWidth; cd.classList.add("pop"); await new Promise(r => setTimeout(r, 520)); }
      }
      el.innerHTML = `<div class="g-play"><header class="g-bar">
          <a class="g-btn" href="${BACK}" aria-label="やめる">✕</a>
          <div class="g-ttl">${esc(meta.title)}</div>
          <div class="g-xp" id="gxp" aria-live="polite"></div>
          <button class="g-btn" id="gpause" aria-label="ポーズ">Ⅱ</button></header>
        <div class="g-host" id="ghost"></div></div>`;
      const upd = () => { const r = rank(); el.querySelector("#gxp") && (el.querySelector("#gxp").innerHTML = `<span>${esc(r.name)}</span><b>${xp()}</b><small>pt</small><i style="--f:${(r.frac * 100).toFixed(0)}%"></i>`); setXp(xp()); };
      let lastXp = xp(); upd();
      unsub = onChange(() => { const x = xp(); if (x !== lastXp) { const bx = el.querySelector("#gxp"); bx && bx.classList.remove("bump"); bx && void bx.offsetWidth; bx && bx.classList.add("bump"); lastXp = x; } upd(); });
      el.querySelector("#gpause").onclick = togglePause;
      mountSim(el.querySelector("#ghost"));
      window.scrollTo(0, 0);
    }
    function togglePause() {
      const ex = document.querySelector(".g-overlay"); if (ex) { ex.remove(); return; }
      sfx("click");
      const o = document.createElement("div"); o.className = "g-overlay"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "ポーズ");
      const s = get().settings;
      o.innerHTML = `<div class="g-menu"><h2>ポーズ</h2>
        <button class="btn" data-a="resume">再開</button>
        <button class="btn ghost" data-a="restart">最初からやり直す</button>
        <label class="g-tg"><input type="checkbox" data-s="hud" ${s.hud ? "checked" : ""}> 情報パネル（FPS・計測値）</label>
        <label class="g-tg"><input type="checkbox" data-s="sfx" ${s.sfx !== false ? "checked" : ""}> 効果音</label>
        <a class="btn ghost" href="#/settings">設定を開く</a>
        <a class="btn plain" href="${BACK}">${RET ? "スライドに戻る" : "やめる"}</a></div>`;
      o.addEventListener("click", e => {
        const a = e.target.dataset.a; if (a === "resume" || e.target === o) o.remove();
        if (a === "restart") { o.remove(); cleanup(); location.hash = "#/sim/" + id + "/"; setTimeout(() => location.hash = "#/sim/" + id, 30); }
      });
      o.addEventListener("change", async e => { const k = e.target.dataset.s; if (!k) return; const { setting: st } = await import("../core/store.js"); st(k, e.target.checked); applyHud(); });
      document.body.appendChild(o); o.querySelector("[data-a=resume]").focus();
    }
    return { destroy: cleanup };
  },
};
