// プログラミング系シミュ（prog-*）の共通表示部品。シミュ本体ではない（#/sim/_progui は開けない）。
// コード表示（｜⎿ 付き・実行行・ジッコウ・真偽バッジ・実行回数）、変数の箱、配列のマス、表示（出力）欄。
import { char } from "../core/chars.js";
import { tween } from "../core/stage.js";
import { fmt } from "./_dncl.js";
import { stat } from "../core/hud.js";

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const pad2 = n => String(n + 1).padStart(2, "0");

let styled = false;
export function injectStyle() {
  if (styled) return; styled = true;
  const s = document.createElement("style");
  s.textContent = `
.pv-code{position:relative;padding:8px 0}
.pv-code .ln{padding:2px 10px 2px 38px;align-items:center;min-height:26px;transition:background .15s}
.pv-code .ln .n{width:3em}
.pv-code .bars{color:#8b949e}
.pv-code .kw{color:#ffb86c}.pv-code .st{color:#a5d6a7}.pv-code .cm{color:#7d8590}.pv-code .fn{color:#9ecbff}
.pv-code .ln.tgt{box-shadow:inset 3px 0 0 #7aa2ff}
.pv-code .bdg{margin-left:10px;font-family:var(--font);font-size:12px;padding:1px 8px;border-radius:99px;white-space:nowrap}
.pv-code .bdg.t{background:#1f6f3d;color:#d6ffe2}.pv-code .bdg.f{background:#7a1f1f;color:#ffdede}.pv-code .bdg.i{background:#2b3a55;color:#dfe8ff}
.pv-code .cnt{margin-left:auto;padding-left:12px;font-family:var(--font);font-size:12px;color:#ffe58a;white-space:nowrap}
.pv-code .runner{position:absolute;left:4px;top:0;width:28px;height:28px;pointer-events:none}
.pv-code .preline{color:#7d8590;padding-left:38px;font-size:12.5px;white-space:pre}
.pv-mem{display:grid;gap:10px;margin-top:8px}
.pv-arr{display:flex;align-items:flex-end;gap:8px;flex-wrap:nowrap;overflow-x:auto;padding-bottom:2px}
.pv-arr .an{font-family:var(--mono);font-weight:700;min-width:3.2em;padding-bottom:20px}
.pv-cells{display:flex;gap:3px;padding-top:26px;position:relative}
.pv-cell{position:relative;min-width:40px;text-align:center}
.pv-cell .v{border:1.5px solid var(--line);border-radius:6px;padding:6px 4px;background:var(--surface);font-family:var(--mono);min-height:1.4em;transition:background .2s}
.pv-cell .i{font-size:11px;color:var(--ink2);font-family:var(--mono)}
.pv-cell.rd .v{border-color:var(--info);background:var(--info-soft)}
.pv-cell.wr .v{border-color:var(--warm);background:var(--warm-soft);font-weight:700}
.pv-cell .mk{white-space:nowrap;position:absolute;top:-30px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;font-size:10.5px;line-height:1;color:var(--ink2)}
.pv-out{background:var(--surface2);border:1px solid var(--line);border-radius:8px;padding:8px 12px;font-family:var(--mono);min-height:2.2em;white-space:pre-wrap}
.pv-out .new{background:var(--hl)}
.pv-cond{font-size:14px;margin:6px 0;min-height:1.6em}
.pv-ed{width:100%;min-height:220px;font-family:var(--mono);font-size:14px;line-height:1.55;border:1px solid var(--line);border-radius:8px;padding:8px;background:var(--surface);color:var(--ink);tab-size:2}
.pv-tt{border-collapse:collapse;font-size:13.5px;width:100%}
.pv-tt th,.pv-tt td{border:1px solid var(--line);padding:3px 6px;text-align:center}
.pv-tt input{width:4.2em;min-height:32px;font-family:var(--mono);text-align:center;border:1px solid var(--line);border-radius:5px;background:var(--surface);color:var(--ink)}
.pv-tt td.ok{background:var(--ok-soft)} .pv-tt td.ng{background:var(--ng-soft)}
.pv-wrap{overflow-x:auto}
.pv-col{min-width:0}
@media (max-width:600px){.pv-code{font-size:12.5px}.pv-code .ln{padding-left:32px}.pv-code .ln .n{width:2.6em}.pv-cell{min-width:34px}}
.pv-stat{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0}
.pv-stat .kp{border:1px solid var(--line);border-radius:8px;padding:4px 10px;background:var(--surface);font-size:13px}
.pv-stat .kp b{font-size:1.25rem;font-family:var(--mono);margin-left:4px}
`;
  document.head.appendChild(s);
}

/** 1行のコードを色付きHTMLに（文字列・コメントを先に切り出す） */
function hl(code, comment) {
  let h = "", rest = code;
  const parts = rest.split(/("[^"]*")/);
  parts.forEach((p, i) => {
    if (i % 2) { h += `<span class="st">${esc(p)}</span>`; return; }
    let e = esc(p);
    e = e.replace(/(そうでなくもし|そうでなければ|もし|ならば|を|から|まで|ずつ|増やしながら|減らしながら|繰り返す|の間|のすべての値|にする|かつ|または|でない)/g, '<span class="kw">$1</span>');
    e = e.replace(/\b(and|or|not)\b/g, '<span class="kw">$1</span>');
    e = e.replace(/(表示する|要素数|整数|乱数|切り捨て)(?=\()/g, '<span class="fn">$1</span>');
    h += e;
  });
  if (comment) h += `<span class="cm">　# ${esc(comment)}</span>`;
  return h;
}

/** ｜と⎿ の制御範囲記号（共通テストの表記に合わせる） */
export function barsFor(lines) {
  return lines.map((x, i) => {
    const nx = lines[i + 1]; let s = "";
    for (let L = 1; L <= x.depth; L++) {
      const cont = nx && nx.depth === L - 1 && (nx.kind === "elif" || nx.kind === "else");
      const ends = !nx || nx.depth < L;
      s += ends && !cont ? "⎿" : "｜";
    }
    return s;
  });
}
/** 字下げ（エディタ用）のテキストに戻す */
export function toIndented(lines, unit = "  ") {
  return lines.map(x => (x.pre || []).map(c => unit.repeat(x.depth) + "# " + c).concat([unit.repeat(x.depth) + x.code + (x.comment ? "  # " + x.comment : "")]).join("\n")).join("\n");
}

/**
 * codeView(host, prog) → { el, setCur(line, badge), setCounts(arr), setTarget(lines), runnerTo(line, stage, anim), show({line, runner, cond}) }
 */
export function codeView(host, prog, o = {}) {
  injectStyle();
  const el = document.createElement("div"); el.className = "code pv-code"; el.setAttribute("aria-label", "プログラム");
  const bars = barsFor(prog.lines);
  el.innerHTML = prog.lines.map((x, i) => `${(x.pre || []).map(c => `<div class="preline">${esc("# " + c)}</div>`).join("")}<div class="ln" data-l="${i}"><span class="n">(${pad2(i)})</span><span class="tx"><span class="bars">${bars[i]}</span>${hl(x.code, x.comment)}</span><span class="bdg" hidden></span><span class="cnt"></span></div>`).join("");
  const rw = document.createElement("div"); rw.className = "runner"; rw.appendChild(char("runner", { size: 28, title: "ジッコウ" })); el.appendChild(rw);
  host.appendChild(el);
  const rows = [...el.querySelectorAll(".ln")];
  const mode = { line: true, runner: true, cond: true };
  let cur = -1, ry = 0;
  rw.style.opacity = 0;
  const rowTop = l => rows[l] ? rows[l].offsetTop + rows[l].offsetHeight / 2 - 14 : 0;
  function setCur(line, badge) {
    rows.forEach(r => { r.classList.remove("cur"); const b = r.querySelector(".bdg"); b.hidden = true; });
    cur = line;
    if (line >= 0 && rows[line]) {
      if (mode.line) rows[line].classList.add("cur");
      if (badge && mode.cond) { const b = rows[line].querySelector(".bdg"); b.hidden = false; b.className = "bdg " + badge.cls; b.innerHTML = badge.html; }
      if (o.scroll !== false) { const top = rows[line].offsetTop, h = el.clientHeight; if (el.scrollHeight > h && (top < el.scrollTop || top > el.scrollTop + h - 30)) el.scrollTop = top - h / 3; }
    }
  }
  function placeRunner(y) { ry = y; rw.style.transform = `translateY(${y}px)`; }
  async function runnerTo(line, stage, anim = true) {
    if (!mode.runner || line < 0) { rw.style.opacity = 0; return; }
    rw.style.opacity = 1; const y1 = rowTop(line), y0 = ry;
    if (!anim || y0 === y1) { placeRunner(y1); return; }
    await tween(Math.min(320, 90 + Math.abs(y1 - y0) * 2), p => placeRunner(y0 + (y1 - y0) * p), stage);
  }
  function setCounts(arr, label = "回") { rows.forEach((r, i) => { r.querySelector(".cnt").textContent = arr && arr[i] ? `${arr[i]}${label}` : ""; }); }
  function setTarget(ls) { rows.forEach((r, i) => r.classList.toggle("tgt", ls.includes(i))); }
  function show(m) { Object.assign(mode, m); if (!mode.runner) rw.style.opacity = 0; setCur(cur); }
  return { el, rows, setCur, setCounts, setTarget, runnerTo, show, get mode() { return mode; } };
}

/** 真偽バッジ（イベント → {cls, html}） */
export function badgeOf(e) {
  if (e.kind === "if" || e.kind === "elif" || e.kind === "while" || e.kind === "for") return { cls: e.cond ? "t" : "f", html: `${e.text || ""} → ${e.cond ? "真" : "偽"}` };
  if (e.kind === "else") return { cls: "i", html: "ここへ進む" };
  if (e.kind === "call" && e.out != null) return { cls: "i", html: "表示" };
  if (e.kind === "assign") return { cls: "i", html: esc(e.msg) };
  return null;
}

/**
 * memView(host) → { render(env, ev, {hide, order}) }  変数の箱と配列のマス
 */
export function memView(host, o = {}) {
  injectStyle();
  const el = document.createElement("div"); el.className = "pv-mem"; host.appendChild(el);
  function render(env, ev, opt = {}) {
    const hide = !!opt.hide, keys = Object.keys(env).filter(k => !(o.skip || []).includes(k));
    const ch = new Set(ev ? ev.changed : []);
    const rd = {}, wr = {};
    if (ev) { ev.reads.forEach(r => (rd[r.name] = rd[r.name] || []).push(r.path.join(","))); ev.writes.forEach(w => { if (w.path) (wr[w.name] = wr[w.name] || []).push(w.path.join(",")); }); }
    const scal = keys.filter(k => !Array.isArray(env[k])), arrs = keys.filter(k => Array.isArray(env[k]));
    const v = x => hide ? "?" : esc(fmt(x, true));
    let h = `<div class="vars" aria-label="変数">${scal.length ? scal.map(k => `<div class="var ${ch.has(k) && !hide ? "chg" : ""}"><span class="muted">${esc(k)}</span> <b>${v(env[k])}</b></div>`).join("") : `<span class="muted" style="font-size:13px">（まだ変数はありません）</span>`}</div>`;
    arrs.forEach(name => {
      const a = env[name];
      const flat = Array.isArray(a[0]) ? null : a;
      if (!flat) { h += `<div class="pv-arr"><span class="an">${esc(name)}</span><span class="var">${v(a)}</span></div>`; return; }
      h += `<div class="pv-arr" aria-label="配列${esc(name)}"><span class="an">${esc(name)}</span><div class="pv-cells">` + flat.map((x, i) => {
        const r = (rd[name] || []).includes(String(i)) && !hide, w = (wr[name] || []).includes(String(i)) && !hide;
        const mk = (r || w) && opt.runner !== false ? `<div class="mk" data-mk="${w ? "w" : "r"}"><span>${w ? "書く" : "読む"}</span></div>` : "";
        return `<div class="pv-cell ${r ? "rd" : ""} ${w ? "wr" : ""}">${mk}<div class="v">${v(x)}</div><div class="i">${i}</div></div>`;
      }).join("") + `</div></div>`;
    });
    el.innerHTML = h;
    // 配列を読み書きしているマスの上にジッコウ（同じ実行者の「手元」）
    el.querySelectorAll(".mk").forEach(m => m.insertBefore(char("runner", { size: 20, title: "ジッコウ（配列を" + (m.dataset.mk === "w" ? "書きかえ中）" : "読んでいる）") }), m.firstChild));
  }
  return { el, render };
}

/** 出力（表示する の結果） */
export function outView(host) {
  injectStyle();
  const d = document.createElement("div"); d.innerHTML = `<div class="eyebrow" style="margin-top:8px">表示（実行結果）</div><div class="pv-out" aria-live="polite"></div>`; host.appendChild(d);
  const box = d.querySelector(".pv-out");
  return { el: d, render(outputs, n, fresh) { box.innerHTML = outputs.slice(0, n).map((t, i) => `<div class="${fresh && i === n - 1 ? "new" : ""}">${esc(t) || "&nbsp;"}</div>`).join("") || `<span class="muted">（まだ何も表示されていません）</span>`; } };
}

/** 行ごとの実行回数（イベント 0..k） */
export function countsUpTo(events, k, nLines) {
  const c = new Array(nLines).fill(0);
  for (let i = 0; i <= k && i < events.length; i++) if (events[i].line >= 0) c[events[i].line]++;
  return c;
}

/** 情報パネル（HUD）へ実行の計測値を出す。k = 今のイベント番号（-1 = 実行前）。戻る/最初から でも k から数え直す */
export function hudProg(events, k, pre = "") {
  let lines = 0, conds = 0, cmpArr = 0, asg = 0, outs = 0;
  for (let i = 0; i <= k && i < events.length; i++) {
    const e = events[i]; if (e.line >= 0) lines++;
    if (e.text != null && /^(if|elif|while|for)$/.test(e.kind)) conds++;
    cmpArr += e.cmpArr || 0; asg += (e.writes || []).length; if (e.kind === "call" && e.out != null) outs++;
  }
  stat(pre + "実行行数", `${lines} / ${events.filter(e => e.line >= 0).length} 行`);
  stat(pre + "条件の判定", conds + " 回");
  stat(pre + "配列の比較", cmpArr + " 回");
  stat(pre + "代入", asg + " 回");
  stat(pre + "表示", outs + " 回");
  const env = k >= 0 && events[k] ? events[k].env : {};
  const vs = Object.keys(env).filter(n => !Array.isArray(env[n])).map(n => `${n}=${fmt(env[n], true)}`).join(" ");
  stat(pre + "変数", vs.length > 40 ? vs.slice(0, 39) + "…" : vs || "—");
}

/** stage が最後まで進むのを待つ（sound.js と同じ作法） */
export function waitEnd(stage) { return new Promise(res => { const t = setInterval(() => { if (stage.steps.length && stage.i >= stage.steps.length) { clearInterval(t); res(); } }, 300); }); }

/** seg（段階切替ボタン） */
export function seg(items, cur, onPick, label) {
  const d = document.createElement("div"); d.className = "seg"; d.setAttribute("role", "group"); if (label) d.setAttribute("aria-label", label);
  items.forEach((t, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-pressed", i === cur); b.onclick = () => { [...d.children].forEach((x, j) => x.setAttribute("aria-pressed", j === i)); onPick(i); }; d.appendChild(b); });
  d.set = i => [...d.children].forEach((x, j) => x.setAttribute("aria-pressed", j === i));
  return d;
}
