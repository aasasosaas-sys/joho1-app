// 解説スライドの表示エンジン。形式は docs/LESSON_SCHEMA.md（data-s / data-a / data-hide）。
// mountSlide(stage, slide, {end, dir}) → { max, step, next(), prev(), destroy() }
// 前に進むときだけアニメーション。戻るときは状態だけを即座に切り替える。動きの低減設定では最終状態だけを出す。
import { reducedMotion } from "../core/stage.js";

let cssP = null;
export function ensureCSS() {
  if (cssP) return cssP;
  if (document.getElementById("slides-css")) return (cssP = Promise.resolve());
  cssP = new Promise(res => {
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "css/slides.css"; l.id = "slides-css";
    l.onload = l.onerror = () => res(); document.head.appendChild(l);
    setTimeout(res, 1500);
  });
  return cssP;
}
export function ensureDefs() {
  if (document.getElementById("sl-defs")) return;
  const d = document.createElement("div");
  d.innerHTML = `<svg id="sl-defs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
    <marker id="sl-ah" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse" markerUnits="strokeWidth"><path d="M0 0 L10 5 L0 10 z" fill="context-stroke" style="fill:var(--sl-ah, var(--accent))"/></marker>
  </defs></svg>`;
  document.body.appendChild(d.firstElementChild);
}

const ENTER = {
  fade: [{ opacity: 0 }, { opacity: 1 }],
  up: [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
  left: [{ opacity: 0, transform: "translateX(-28px)" }, { opacity: 1, transform: "none" }],
  pop: [{ opacity: 0, transform: "scale(.55)" }, { opacity: 1, transform: "scale(1.08)", offset: .65 }, { opacity: 1, transform: "none" }],
  zoom: [{ opacity: 0, transform: "scale(1.5)" }, { opacity: 1, transform: "none" }],
};
const GEOM = "path,line,polyline,polygon,circle,rect,ellipse";
const easeOut = t => 1 - Math.pow(1 - t, 3);

export function mountSlide(stage, slide, opt = {}) {
  const rm = reducedMotion();
  const inner = document.createElement("div"); inner.className = "sl-inner";
  inner.innerHTML = (slide.title ? `<h2 class="sl-title">${slide.title}</h2>` : "") + `<div class="sl-body">${slide.html || ""}</div>`;
  stage.innerHTML = ""; stage.appendChild(inner);
  const els = [...inner.querySelectorAll("[data-s],[data-hide],[data-a]")];
  els.forEach(el => {
    if (el.dataset.a === "type") el._full = textNodes(el).map(n => n.data);
    if (el.dataset.a === "count" && !el.dataset.to) el.dataset.to = el.textContent.trim();
  });
  const max = els.reduce((m, el) => Math.max(m, +el.dataset.s || 0, +el.dataset.hide || 0), 0);
  let step = 0, live = [];

  // data-s / data-hide が無い要素は、いちばん近い祖先の値を受け継ぐ（例：data-s の箱の中の count は箱と一緒に動く）
  const up = (el, attr) => { for (let x = el; x && x !== inner; x = x.parentElement) if (x.dataset && x.dataset[attr]) return +x.dataset[attr]; return null; };
  els.forEach(el => { el._s = up(el, "s") || 0; const h = up(el, "hide"); el._h = h == null ? Infinity : h; });
  const sOf = el => el._s, hOf = el => el._h;
  function finishAll() { const l = live; live = []; l.forEach(x => { try { x(); } catch {} }); }
  function apply(n) {
    els.forEach(el => { if (el.dataset.s) el.classList.toggle("sl-pre", n < sOf(el)); if (el.dataset.hide) el.classList.toggle("sl-gone", n >= hOf(el)); });
  }
  function setStep(n, animate) {
    finishAll(); step = n; apply(n);
    if (!animate || rm) { els.forEach(el => finalState(el, inner)); return; }
    let k = 0;
    els.forEach(el => {
      if (hOf(el) === n) { if (el.dataset.hide) { el.classList.remove("sl-gone"); hide(el); } return; }
      // 祖先から受け継いだだけの要素は、自分の data-a があるときだけ動かす（祖先と二重に動かさない）
      const own = el.dataset.s || el.dataset.a;
      const appear = own && sOf(el) === n && n < hOf(el) && (n > 0 || el.dataset.a) && (el.dataset.s || el.dataset.a);
      if (appear && !el.dataset.s && !el.dataset.a) { finalState(el, inner); return; }
      if (appear) play(el, k++ * 110); else finalState(el, inner);
    });
  }
  function hide(el) {
    const a = el.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(.96)" }], { duration: 240, easing: "ease-in" });
    const end = () => { a.cancel(); el.classList.add("sl-gone"); };
    a.onfinish = end; live.push(end);
  }
  function play(el, delay) {
    const kind = el.dataset.a || "up";
    const anims = [], timers = [], raf = { id: 0 };
    let ended = false;
    const end = () => { if (ended) return; ended = true; anims.forEach(a => a.cancel()); timers.forEach(clearTimeout); cancelAnimationFrame(raf.id); finalState(el, inner); };
    live.push(end);
    const A = (kf, o) => { const a = el.animate(kf, Object.assign({ duration: 520, delay, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }, o)); anims.push(a); return a; };
    if (ENTER[kind]) { A(ENTER[kind], kind === "pop" ? { duration: 560 } : {}); return; }
    if (kind === "draw") {
      const gs = el.matches(GEOM) ? [el] : [...el.querySelectorAll(GEOM)];
      if (!gs.length || !gs[0].getTotalLength) { A(ENTER.fade); return; }
      if (!el.matches(GEOM)) A(ENTER.fade, { duration: 160 });
      gs.forEach((g, i) => {
        let len = 0; try { len = g.getTotalLength(); } catch {}
        if (!len) return;
        const me = g.getAttribute("marker-end"), ms = g.getAttribute("marker-start"), da = g.style.strokeDasharray;
        if (me) g.removeAttribute("marker-end"); if (ms) g.removeAttribute("marker-start");
        g.style.strokeDasharray = len + " " + len;
        const a = g.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: Math.min(1100, 380 + len * 1.4), delay: delay + i * 140, easing: "ease-in-out", fill: "backwards" });
        anims.push(a);
        const restore = () => { g.style.strokeDasharray = da; if (me) g.setAttribute("marker-end", me); if (ms) g.setAttribute("marker-start", ms); };
        a.onfinish = restore; const c = a.cancel.bind(a); a.cancel = () => { c(); restore(); };
      });
      return;
    }
    if (kind === "flow") {
      const path = el.dataset.path && inner.querySelector(el.dataset.path);
      if (!path || !path.getPointAtLength) { A(ENTER.pop); return; }
      const len = path.getTotalLength(), loops = Math.max(1, +el.dataset.loop || 3), dur = +el.dataset.dur || Math.min(2200, 700 + len * 3);
      const isC = /^(circle|ellipse)$/i.test(el.tagName);
      A([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
      let t0 = 0;
      const frame = now => {
        if (!t0) t0 = now;
        const e = now - t0 - delay; if (e < 0) { raf.id = requestAnimationFrame(frame); return; }
        const loop = Math.floor(e / dur), f = loop >= loops ? 1 : (e % dur) / dur;
        place(el, path.getPointAtLength(len * (f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2)), isC);
        if (loop < loops) raf.id = requestAnimationFrame(frame); else end();
      };
      place(el, path.getPointAtLength(0), isC);
      raf.id = requestAnimationFrame(frame); return;
    }
    if (kind === "count") {
      const to = String(el.dataset.to), dec = (to.split(".")[1] || "").length, from = +(el.dataset.from || 0), tv = +to, dur = +el.dataset.dur || 1000;
      A(ENTER.fade, { duration: 200 });
      let t0 = 0; el.textContent = from.toFixed(dec);
      const frame = now => {
        if (!t0) t0 = now; const e = (now - t0 - delay) / dur;
        if (e < 0) { raf.id = requestAnimationFrame(frame); return; }
        if (e >= 1) { end(); return; }
        el.textContent = (from + (tv - from) * easeOut(e)).toFixed(dec); raf.id = requestAnimationFrame(frame);
      };
      raf.id = requestAnimationFrame(frame); return;
    }
    if (kind === "mark") {
      A(ENTER.fade, { duration: 150 });
      A([{ backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%" }], { duration: 650, delay: delay + 150, easing: "ease-out" });
      return;
    }
    if (kind === "pulse") {
      A(ENTER.pop, { duration: 480 });
      A([{ transform: "scale(1)" }, { transform: "scale(1.09)" }, { transform: "scale(1)" }], { duration: 520, delay: delay + 520, iterations: 3, easing: "ease-in-out", fill: "none", composite: "add" });
      return;
    }
    if (kind === "type") {
      const nodes = textNodes(el), full = el._full || nodes.map(n => n.data), total = full.reduce((a, s) => a + s.length, 0);
      if (!total) { A(ENTER.fade); return; }
      nodes.forEach(n => n.data = "");
      el.classList.add("sl-typing");
      const per = Math.max(14, Math.min(55, 1500 / total));
      let shown = 0;
      const tick = () => {
        shown++; let left = shown;
        nodes.forEach((n, i) => { const s = full[i] || ""; n.data = s.slice(0, Math.max(0, left)); left -= s.length; });
        if (shown < total) timers.push(setTimeout(tick, per)); else { el.classList.remove("sl-typing"); end(); }
      };
      timers.push(setTimeout(tick, delay + 60));
      return;
    }
    A(ENTER.up);
  }

  setStep(opt.end ? max : 0, !opt.end);
  if (!rm && !opt.end) inner.animate([{ opacity: 0, transform: `translateX(${(opt.dir || 1) * 26}px)` }, { opacity: 1, transform: "none" }], { duration: 320, easing: "ease-out", composite: "add" });
  else if (!rm && opt.end) inner.animate([{ opacity: 0, transform: "translateX(-26px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out", composite: "add" });

  // 画面に収める：文字・図ごと縮小（はみ出すときだけ）。data-hide で消える要素があるので、全ステップの最大の高さで決める。
  const ro = new ResizeObserver(() => fit()); ro.observe(stage);
  function heightAt(w) {
    inner.style.width = w + "px";
    const hides = els.filter(el => el.dataset.hide);
    if (!hides.length) return inner.offsetHeight;
    const keep = hides.map(el => el.classList.contains("sl-gone"));
    let h = 0;
    for (let n = 0; n <= max; n++) { hides.forEach(el => el.classList.toggle("sl-gone", n >= hOf(el))); h = Math.max(h, inner.offsetHeight); }
    hides.forEach((el, i) => el.classList.toggle("sl-gone", keep[i]));
    return h;
  }
  let lastWH = "";
  function fit() {
    const W = stage.clientWidth, H = stage.clientHeight; if (!W || !H) return;
    if (lastWH === W + "x" + H) return; lastWH = W + "x" + H;
    const fs = W >= 1100 && H >= 620 ? 22 : W >= 820 && H >= 520 ? 20 : W >= 560 ? 18 : 16.5;
    inner.style.fontSize = fs + "px";
    const MAXW = Math.min(980, W), padH = 8;
    const ok = s => heightAt(Math.min(MAXW / s, W / s)) * s <= H - padH;
    // まず図（SVG）の高さだけを縮めて収める → それでも無理なら全体を縮小
    const svgs = inner.querySelectorAll(".sl-body svg[viewBox]");
    inner.style.removeProperty("--svgmax");
    let s = 1;
    if (!ok(1) && svgs.length) {
      const setM = m => inner.style.setProperty("--svgmax", m + "px");
      const minM = Math.max(120, H * .38);
      setM(minM);
      if (ok(1)) { let lo = minM, hi = H; for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; setM(m); if (ok(1)) lo = m; else hi = m; } setM(lo); }
    }
    if (!ok(1)) { let lo = .5, hi = 1; for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; } s = lo; }
    const w = Math.min(MAXW / s, W / s), h = heightAt(w);
    stage.classList.toggle("sl-scroll", h * s > H);
    inner.style.transform = `scale(${s})`;
    inner.style.left = Math.max(0, (W - w * s) / 2) + "px";
    inner.style.top = Math.max(0, (H - h * s) * (W < 700 ? .12 : .3)) + "px";
    stage.style.setProperty("--fit", s);
    stage.dataset.scale = s.toFixed(2);
  }
  fit();
  // 画像・フォントの読み込みで高さが変わることがある
  const reFit = () => { lastWH = ""; fit(); };
  document.fonts && document.fonts.ready.then(reFit);

  return {
    get max() { return max; }, get step() { return step; }, inner,
    next() { if (step < max) { setStep(step + 1, true); return true; } finishAll(); return false; },
    prev() { if (step > 0) { setStep(step - 1, false); return true; } return false; },
    refit: reFit,
    destroy() { finishAll(); ro.disconnect(); },
  };
}

function textNodes(el) { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const a = []; while (w.nextNode()) a.push(w.currentNode); return a; }
function place(el, p, isC) {
  if (isC) { el.setAttribute("cx", p.x); el.setAttribute("cy", p.y); }
  else el.setAttribute("transform", `translate(${p.x} ${p.y})`);
}
function finalState(el, inner) {
  const kind = el.dataset.a;
  if (kind === "count" && el.dataset.to != null) el.textContent = el.dataset.to;
  else if (kind === "type" && el._full) { textNodes(el).forEach((n, i) => n.data = el._full[i] ?? n.data); el.classList.remove("sl-typing"); }
  else if (kind === "flow") {
    const path = el.dataset.path && inner.querySelector(el.dataset.path);
    if (path && path.getPointAtLength) { try { place(el, path.getPointAtLength(path.getTotalLength()), /^(circle|ellipse)$/i.test(el.tagName)); } catch {} }
  }
}
