// 暗号化と復号：シーザー暗号・XOR暗号（おもちゃの暗号）と、鍵の長さ・総当たりの関係。
import { createStage, tween } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { svgEl, actor, waitStage, worldNote, related, bigJa, timeJa, balloon, seg, esc, lockStage } from "./_sec.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "sec-cipher", title: "暗号化と復号：鍵の長さと総当たり", unit: { major: "ネットワーク", middle: "情報セキュリティ（暗号）" },
  knowledge: ["k-sec-encryption", "k-sec-key-space", "k-sec-brute-force"], level: 1, threeD: false,
  summary: "平文を鍵で暗号文に変え、同じ鍵で復号する。途中で盗み見たアヤシイは鍵を総当たりで探す。鍵の候補数（鍵の長さ）で、総当たりにかかる時間がどう変わるかを確かめる。",
};

const W = 560, H = 330, AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const PK = { A: 122, mid: 312, B: 438 }, LY = 298, BX = 172, BY = 232;

export function mount(el, ctx = {}) {
  const st = { mode: "caesar", on: true, text: "HELLO", shift: 3, xbits: 4, xkey: 0b1011, kbits: 56, speed: 9 };
  el.innerHTML = `<div class="eyebrow">体験 · セキュリティ</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  el.appendChild(worldNote());
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---------- canvas ----------
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "平文・鍵・暗号文と、通信の途中を盗み見るアヤシイ" }, cv);
  const gRows = svgEl("g", {}, svg), gLane = svgEl("g", {}, svg), gAct = svgEl("g", {}, svg), gBal = svgEl("g", {}, svg);
  // 通信路と送受信者（キャラではなく端末を表す箱）
  gLane.innerHTML = `<line x1="82" x2="478" y1="${LY + 2}" y2="${LY + 2}" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>
    <text x="280" y="324" text-anchor="middle" font-size="12" fill="var(--ink2)">通信路（だれでも途中をのぞける）</text>
    <rect x="2" y="236" width="80" height="88" rx="8" fill="var(--surface2)" stroke="var(--line)"/><text x="42" y="258" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">送信者</text>
    <rect x="478" y="236" width="80" height="88" rx="8" fill="var(--surface2)" stroke="var(--line)"/><text x="518" y="258" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">受信者</text>`;
  const sendTxt = svgEl("text", { x: 42, y: 286, "text-anchor": "middle", "font-size": 14, "font-family": "var(--mono)", fill: "var(--ink)" }, gLane);
  const recvTxt = svgEl("text", { x: 518, y: 286, "text-anchor": "middle", "font-size": 14, "font-family": "var(--mono)", fill: "var(--ink)" }, gLane);
  const recvSub = svgEl("text", { x: 518, y: 308, "text-anchor": "middle", "font-size": 11, fill: "var(--ink2)" }, gLane);
  const thief = actor(gAct, "thief", { size: 60, x: 215, y: LY, title: "アヤシイ（盗み見る人）" });
  const pk = actor(gAct, "packet", { size: 52, x: PK.A, y: LY, title: "パケ（暗号文を運ぶ）" });
  const cargo = svgEl("text", { x: 0, y: -56, "text-anchor": "middle", "font-size": 15, "font-family": "var(--mono)", fill: "var(--ink)", "font-weight": 700 }, pk.g);

  const bfBox = document.createElement("div"); bfBox.className = "panel"; bfBox.style.display = "none"; left.appendChild(bfBox);

  // ---------- 暗号の計算 ----------
  const clean = s => st.mode === "caesar" ? s.toUpperCase().replace(/[^A-Z ]/g, "").slice(0, 10) : s.toUpperCase().replace(/[^A-Z ]/g, "").slice(0, 6);
  const caesar = (s, k) => [...s].map(c => c === " " ? " " : AZ[(AZ.indexOf(c) + k + 26 * 10) % 26]).join("");
  const keyBitAt = (i, bits = st.xbits, key = st.xkey) => (key >> (bits - 1 - (i % bits))) & 1; // 鍵のビット列を繰り返し並べる
  const toBits = s => [...s].map(c => c.charCodeAt(0).toString(2).padStart(8, "0")).join("");
  const xorBits = (bits, kb, kv) => [...bits].map((b, i) => (+b ^ keyBitAt(i, kb, kv))).join("");
  const bitsToBytes = b => b.match(/.{8}/g) || [];
  const bytesText = b => bitsToBytes(b).map(x => { const c = parseInt(x, 2); return c >= 32 && c < 127 ? String.fromCharCode(c) : "·"; }).join("");
  const bytesHex = b => bitsToBytes(b).map(x => parseInt(x, 2).toString(16).toUpperCase().padStart(2, "0")).join(" ");
  const cipherText = () => st.mode === "caesar" ? caesar(st.text, st.shift) : bytesHex(xorBits(toBits(st.text), st.xbits, st.xkey));
  const keySpace = () => st.mode === "caesar" ? 26 : 2 ** st.xbits;
  const readable = s => /^[A-Z ]+$/.test(s);
  function candidates() {
    if (st.mode === "caesar") { const c = caesar(st.text, st.shift); return Array.from({ length: 26 }, (_, k) => ({ k, t: caesar(c, -k) })); }
    const cb = xorBits(toBits(st.text), st.xbits, st.xkey);
    return Array.from({ length: 2 ** st.xbits }, (_, k) => ({ k, kb: k.toString(2).padStart(st.xbits, "0"), t: bytesText(xorBits(cb, st.xbits, k)) }));
  }

  // ---------- 描画（状態 → 画面。冪等） ----------
  const S0 = { enc: 0, pk: "A", peek: false, bf: 0, dec: false };
  function drawRows(s) {
    const T = st.text, L = Math.max(1, T.length), x0 = 64, bw = Math.min(54, 490 / L), xs = i => x0 + i * bw, bf = st.mode === "xor" ? 12 : 15;
    const box = (x, y, fill, stroke) => `<rect x="${x + 2}" y="${y}" width="${bw - 4}" height="40" rx="6" fill="${fill}" stroke="${stroke}"/>`;
    const big = (x, y, c) => `<text x="${x + bw / 2}" y="${y}" text-anchor="middle" font-size="24" font-family="var(--mono)" fill="var(--ink)">${c === " " ? "␣" : c}</text>`;
    let h = `<text x="4" y="54" font-size="15" fill="var(--ink2)">平文</text><text x="4" y="112" font-size="15" fill="var(--ink2)">鍵</text><text x="4" y="166" font-size="15" fill="var(--ink2)">${st.on ? "暗号文" : "送る文"}</text>`;
    const cb = st.mode === "xor" ? xorBits(toBits(T), st.xbits, st.xkey) : "";
    [...T].forEach((c, i) => {
      const x = xs(i), cur = s.enc === i + 1 && st.on;
      if (st.mode === "xor") h += box(x, 22, cur ? "var(--info-soft)" : "var(--surface)", cur ? "var(--info)" : "var(--line)") + `<text x="${x + bw / 2}" y="40" text-anchor="middle" font-size="16" font-family="var(--mono)" fill="var(--ink)">${c === " " ? "␣" : c}</text><text x="${x + bw / 2}" y="56" text-anchor="middle" font-size="${bf}" font-family="var(--mono)" fill="var(--ink2)">${toBits(c)}</text>`;
      else h += box(x, 26, cur ? "var(--info-soft)" : "var(--surface)", cur ? "var(--info)" : "var(--line)") + big(x, 55, c);
      if (!st.on) { h += box(x, 140, "var(--surface)", "var(--line)") + big(x, 169, c); return; }
      if (st.mode === "caesar") h += `<text x="${x + bw / 2}" y="112" text-anchor="middle" font-size="${c === " " ? 11 : 15}" font-family="var(--mono)" fill="var(--warm)">${c === " " ? "そのまま" : "+" + st.shift}</text>`;
      else h += `<text x="${x + bw / 2}" y="98" text-anchor="middle" font-size="${bf}" font-family="var(--mono)" fill="var(--warm)">${Array.from({ length: 8 }, (_, j) => keyBitAt(i * 8 + j)).join("")}</text><text x="${x + bw / 2}" y="118" text-anchor="middle" font-size="12" fill="var(--warm)">XOR↓</text>`;
      if (i < s.enc) {
        h += box(x, 140, "var(--warm-soft)", "var(--warm)");
        if (st.mode === "caesar") h += big(x, 169, c === " " ? " " : caesar(c, st.shift));
        else { const b = cb.slice(i * 8, i * 8 + 8); h += `<text x="${x + bw / 2}" y="157" text-anchor="middle" font-size="${bf}" font-family="var(--mono)" fill="var(--ink)">${b}</text><text x="${x + bw / 2}" y="174" text-anchor="middle" font-size="12" font-family="var(--mono)" fill="var(--ink2)">16進${parseInt(b, 2).toString(16).toUpperCase().padStart(2, "0")}</text>`; }
      }
    });
    if (st.on && st.mode === "caesar") h += `<text x="${x0}" y="200" font-size="13" fill="var(--ink2)">鍵の数だけ後ろへずらす（Zの次はA）。復号は同じ数だけ戻す。</text>`;
    if (st.on && st.mode === "xor") h += `<text x="${x0}" y="200" font-size="12.5" fill="var(--ink2)">鍵のビットとXOR（同じ→0・違う→1）。同じ鍵で再びXORすると戻る。</text>`;
    gRows.innerHTML = h;
  }
  function apply(s) {
    drawRows(s);
    stat("方式", st.on ? (st.mode === "caesar" ? "シーザー暗号" : "XOR " + st.xbits + "ビット鍵") : "暗号化なし");
    stat("暗号化した文字", `${st.on ? Math.min(s.enc, st.text.length) : 0} / ${st.text.length} 字`); stat("送るデータ量", st.text.length * 8 + " bit");
    stat("鍵の総数", (st.on ? keySpace() : 0) + " 通り"); stat("盗み見", s.peek || s.bf ? (st.on ? "読めない" : "読めた") : "—");
    stat("受信", s.pk === "B" ? (s.dec || !st.on ? "平文で読めた" : "暗号文が届いた") : "まだ");
    const sent = st.on ? cipherText() : st.text;
    sendTxt.textContent = st.text.length > 8 ? st.text.slice(0, 8) + "…" : st.text;
    pk.at(PK[s.pk], LY);
    cargo.textContent = s.enc >= st.text.length || !st.on ? (sent.length > 9 ? sent.slice(0, 8) + "…" : sent) : "";
    gBal.innerHTML = "";
    if (s.peek) {
      const msg = st.on ? `「${sent.length > 8 ? sent.slice(0, 7) + "…" : sent}」読めない…` : `「${st.text.length > 8 ? st.text.slice(0, 7) + "…" : st.text}」読めた！`;
      balloon(gBal, BX, BY, msg, { fs: 15, h: 30, fill: st.on ? "var(--surface)" : "var(--ng-soft)", stroke: st.on ? "var(--line)" : "var(--ng)" });
      thief.mood(st.on ? "think" : "happy");
    } else thief.mood("normal");
    if (s.bf) { thief.mood("happy"); balloon(gBal, BX, BY, `鍵を全部試して…見つけた！`, { fs: 15, h: 30, fill: "var(--ng-soft)", stroke: "var(--ng)" }); }
    recvTxt.textContent = s.pk === "B" ? (s.dec || !st.on ? st.text : (sent.length > 10 ? sent.slice(0, 10) + "…" : sent)) : "";
    recvSub.textContent = s.pk === "B" && st.on ? (s.dec ? "同じ鍵で復号" : "暗号文が届いた") : "";
    drawBF(s.bf);
  }
  function drawBF(n) {
    stat("試した鍵の数", (n && st.on ? Math.min(n, keySpace()) : 0) + " 個");
    if (!n || !st.on) { bfBox.style.display = "none"; return; }
    bfBox.style.display = "";
    const C = candidates(), total = C.length, show = st.mode === "caesar" || total <= 32 ? C : C.filter(c => readable(c.t) || c.k < 8);
    const shown = show.slice(0, n);
    bfBox.innerHTML = `<div class="eyebrow">アヤシイの総当たり（鍵の候補 ${total} 通りを全部試す）</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px;font-family:var(--mono);font-size:13px">${shown.map(c => {
        const ok = st.mode === "xor" && readable(c.t), right = st.mode === "caesar" ? c.k === st.shift : c.k === st.xkey;
        return `<div style="padding:3px 8px;border-radius:6px;border:1px solid ${right ? "var(--ng)" : "var(--line)"};background:${right ? "var(--ng-soft)" : ok ? "var(--warm-soft)" : "var(--surface)"}">鍵${st.mode === "caesar" ? c.k : c.kb}: ${esc(c.t)}</div>`; }).join("")}</div>
      ${show.length < total ? `<p class="muted" style="font-size:12.5px">（${total} 通りのうち一部だけ表示。読める文になる候補を抜き出しています）</p>` : ""}
      <p style="margin:.5em 0 0">試した回数は最大 <b>${total}</b> 回。1秒に1億回試せるなら ${timeJa(total / 1e8)}。意味の通る文になった候補（赤枠）が正しい鍵。${st.mode === "xor" ? "黄色は英字だけになった候補。" : ""}</p>`;
  }

  // ---------- ステージ ----------
  const obs = document.createElement("div"); left.insertBefore(obs, bfBox);
  const stage = createStage(obs, { reset() { apply(S0); }, steps: [] });
  function buildSteps() {
    const steps = [], L = st.text.length; let s = { ...S0 };
    const push = (label, ns, anim) => { const snapS = { ...ns }; steps.push({ label, run: async () => { if (anim) await anim(); apply(snapS); }, snap: () => apply(snapS) }); s = snapS; };
    if (st.on) {
      [...st.text].forEach((c, i) => push(st.mode === "caesar" ? `暗号化 ${i + 1}/${L}：「${c === " " ? "空白" : c}」を鍵（${st.shift}）の数だけずらす` : `暗号化 ${i + 1}/${L}：「${c}」の8ビットを鍵のビットとXOR`, { ...s, enc: i + 1 },
        () => tween(220, () => {}, stage)));
    }
    push(st.on ? "パケが暗号文を運ぶ" : "パケが平文のまま運ぶ（暗号化なし）", { ...s, enc: L, pk: "mid" }, () => pk.move(PK.mid, LY, 700, stage));
    push("通信の途中で、アヤシイが中身を盗み見る", { ...s, peek: true });
    if (st.on) push(`アヤシイが鍵の候補（${keySpace()}通り）を全部試す＝総当たり`, { ...s, peek: false, bf: 999 }, async () => { drawBF(0); for (let k = 1; k <= Math.min(26, keySpace()); k++) { await tween(60, () => {}, stage); drawBF(k); } });
    push("パケが受信者に届く", { ...s, peek: false, pk: "B" }, () => pk.move(PK.B, LY, 700, stage));
    if (st.on) push("受信者が同じ鍵で復号する（共通の鍵）", { ...s, dec: true });
    return steps;
  }
  let cycIdx = 0;
  const unlock = lockStage(obs);
  const rebuild = () => { stage.setSteps(buildSteps()); };

  const leg = legend(["packet", "thief"]); left.appendChild(leg);
  leg.querySelectorAll("span")[0].innerHTML = "<b>パケ</b> … 送るデータ（通信路を流れるもの）。背中の文字が実際に流れる中身";
  leg.querySelectorAll("span")[1].innerHTML = "<b>アヤシイ</b> … 通信路を盗み見る架空の攻撃者。見えるのは流れている中身だけで、鍵は持っていない";
  note(left, "シーザー暗号は昔の暗号で、今は使われません。短い鍵を繰り返すXORも弱い方式です。実際の暗号はもっと複雑な変換をくり返し、鍵も128ビット以上が一般的です。総当たりの時間は「1秒に何回試せるか」を仮定した最大時間の目安です。");

  // ---------- 操作パネル ----------
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3><div data-o="mode"></div>
    <label class="field" style="display:flex;gap:8px;align-items:center;min-height:44px"><input type="checkbox" data-k="on" checked style="width:22px;height:22px"> 暗号化する（オフ＝対策前）</label>
    <label class="field">平文（英大文字・空白）<input type="text" data-k="text" value="${st.text}" maxlength="10" style="width:12em;min-height:40px;font-family:var(--mono);font-size:16px" aria-label="平文"></label>
    <div data-o="key"></div>
    <div class="callout" data-o="space"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  seg(out("mode"), "暗号の方式", [["caesar", "シーザー暗号"], ["xor", "XOR暗号"]], st.mode, v => { st.mode = v; st.text = clean(st.text) || "HI"; ctl.querySelector('[data-k="text"]').value = st.text; paintKey(); changed("mode"); });
  function paintKey() {
    out("key").innerHTML = st.mode === "caesar"
      ? `<label class="field">鍵（ずらす数）：<b>${st.shift}</b><input type="range" min="0" max="25" value="${st.shift}" data-k="shift" aria-label="ずらす数"></label>`
      : `<label class="field">鍵の長さ：<b>${st.xbits}ビット</b><input type="range" min="1" max="8" value="${st.xbits}" data-k="xbits" aria-label="鍵のビット数"></label>
         <label class="field">鍵の値：<b class="mono">${st.xkey.toString(2).padStart(st.xbits, "0")}</b><input type="range" min="0" max="${2 ** st.xbits - 1}" value="${st.xkey}" data-k="xkey" aria-label="鍵の値"></label>`;
    out("space").innerHTML = st.mode === "caesar"
      ? `鍵の候補 ＝ ずらし方 <b>26 通り</b>（0〜25）。文字数が増えても同じ鍵で全部ずらすので、候補は増えない。`
      : `鍵の候補 ＝ 2<sup>${st.xbits}</sup> ＝ <b>${2 ** st.xbits} 通り</b>（1ビット増えるごとに2倍）`;
  }
  function changed(k) { rebuild(); if (cycIdx >= 1 && cycIdx < 2) { cyc.set(2); cycIdx = 2; } simEvent(meta.id, "operate", { k, v: st[k] }); }
  ctl.addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    if (k === "on") st.on = e.target.checked;
    else if (k === "text") { const v = clean(e.target.value); if (!v) return; st.text = v; }
    else { st[k] = +e.target.value; if (k === "xbits") st.xkey = Math.min(st.xkey, 2 ** st.xbits - 1); }
    if (k === "shift" || k === "xbits" || k === "xkey") paintKey();
    changed(k);
  });
  ctl.addEventListener("change", e => { if (e.target.dataset.k === "text") e.target.value = st.text; });
  paintKey();

  // ---------- 鍵の長さと総当たり時間 ----------
  const kp = document.createElement("div"); kp.className = "panel"; right.appendChild(kp);
  kp.innerHTML = `<h3 style="margin-top:0">鍵の長さと総当たりの時間</h3>
    <label class="field">鍵の長さ：<b data-o="kb"></b><input type="range" min="8" max="256" step="8" value="${st.kbits}" data-k="kbits" aria-label="鍵の長さ（ビット）"></label>
    <label class="field">アヤシイの計算機の速さ<select data-k="speed" style="min-height:40px">${[[6, "1秒に100万回"], [9, "1秒に10億回"], [12, "1秒に1兆回"]].map(([v, t]) => `<option value="${v}" ${v === st.speed ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    <div class="callout" data-o="kcalc"></div><div data-o="ktable"></div>`;
  const ko = k => kp.querySelector(`[data-o="${k}"]`);
  function paintK() {
    const n = st.kbits, sp = 10 ** st.speed, cand = 2 ** n, t = cand / sp;
    ko("kb").textContent = n + "ビット";
    ko("kcalc").innerHTML = `候補 ＝ 2<sup>${n}</sup> ＝ ${bigJa(cand)} 通り<br>最大時間 ＝ 候補数 ÷ 速さ ＝ <b>${timeJa(t)}</b>（平均はその半分）`;
    const rows = [[4.7, "シーザー（26通り）"], [8, ""], [16, ""], [32, ""], [56, ""], [64, ""], [128, ""], [256, ""]];
    const lg = x => Math.max(0, Math.log10(x / sp) + 4); const maxL = lg(2 ** 256);
    ko("ktable").innerHTML = `<div style="display:grid;gap:3px;font-size:12.5px">${rows.map(([b, lab]) => { const tt = 2 ** b / sp, cur = b === n;
      return `<div style="display:grid;grid-template-columns:5.5em 1fr 7.5em;gap:6px;align-items:center;${cur ? "font-weight:700" : ""}"><span>${lab || b + "ビット"}</span><div class="meter"><i style="width:${(lg(2 ** b) / maxL * 100).toFixed(1)}%;${cur ? "" : "opacity:.55"}"></i></div><span>${timeJa(tt)}</span></div>`; }).join("")}</div>
      <p class="muted" style="font-size:12px">棒の長さは時間の桁数（対数）。ビット数が「足し算」で増えると、時間は「掛け算」で増える。</p>`;
  }
  kp.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; st[k] = +e.target.value; paintK(); paintMk(); simEvent(meta.id, "operate", { k, v: st[k] }); if (cycIdx === 5) { cyc.set(6); cycIdx = 6; } });
  paintK();

  // ---------- ミッション（条件変更の段階から） ----------
  const msHost = document.createElement("div"); msHost.hidden = true; right.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "keylen", title: "ちょうどよい鍵の長さ", goal: "相手は1秒に<b>1兆回</b>試せる。<b>平均でも1000年以上</b>かかる、いちばん短い鍵（8ビット刻み）を上のスライダーで選んで「決定」。長すぎる鍵は処理が重くなる。（外れ1回−15・余分8ビットごと−20）", stars: [55, 85, 100] },
    { id: "xorkey", title: "XORの鍵を割り出せ", goal: "4ビットの鍵をくり返すXOR暗号。暗号文の1文字目と、その平文が分かっている。XORの性質（同じ鍵でもう一度XORすると戻る）を使って鍵を求めよう。（外れ1回−30）", stars: [40, 70, 100] },
  ]);
  const YEAR = 365.25 * 86400, NEED_B = (() => { for (let b = 8; b <= 256; b += 8) if (2 ** (b - 1) / 1e12 >= 1000 * YEAR) return b; })();
  const XP = "HIKMNRSTW"[Math.floor(Math.random() * 9)], XK = 1 + Math.floor(Math.random() * 15);
  const XC = (XP.charCodeAt(0) ^ (XK << 4 | XK)) & 255;
  const bin8 = v => v.toString(2).padStart(8, "0");
  let failK = 0, failX = 0, xg = 0;
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  mc.innerHTML = `<div class="eyebrow">ミッションの操作</div>
    <div class="row" style="gap:8px;align-items:center"><span>鍵の長さ：<b data-o="mkb"></b></span><button class="btn sm" data-m="keylen" style="min-height:44px">この長さで決定</button></div>
    <div style="margin-top:10px;font-size:14px">平文の1文字目「<b class="mono">${XP}</b>」＝ <span class="mono">${bin8(XP.charCodeAt(0))}</span><br>暗号文の1バイト目 ＝ <span class="mono">${bin8(XC)}</span>（16進 ${XC.toString(16).toUpperCase().padStart(2, "0")}）</div>
    <div class="row" style="gap:6px;align-items:center;margin-top:6px"><span>鍵（4ビット）</span><span data-o="xbits" class="row" style="gap:4px"></span><button class="btn sm" data-m="xorkey" style="min-height:44px">決定</button></div>`;
  const paintXb = () => { mc.querySelector('[data-o="xbits"]').innerHTML = [3, 2, 1, 0].map(i => `<button class="btn sm ghost mono" data-xb="${i}" style="min-width:44px;min-height:44px" aria-label="鍵のビット">${xg >> i & 1}</button>`).join(""); };
  const paintMk = () => { mc.querySelector('[data-o="mkb"]').textContent = st.kbits + "ビット"; };
  paintXb(); paintMk();
  mc.addEventListener("click", e => {
    const xb = e.target.closest("[data-xb]"); if (xb) { xg ^= 1 << +xb.dataset.xb; paintXb(); return; }
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return;
    if (m === "keylen") {
      const b = st.kbits, avgY = 2 ** (b - 1) / 1e12 / YEAR;
      if (b < NEED_B) { failK++; MS.report("keylen", 0, `${b}ビットは平均 ${timeJa(2 ** (b - 1) / 1e12)}で足りない`); }
      else MS.report("keylen", 100 - 20 * (b - NEED_B) / 8 - 15 * failK, `${b}ビット（平均 ${timeJa(2 ** (b - 1) / 1e12)}）・外れ${failK}回`);
    } else {
      const ok = xg === XK; if (!ok) failX++;
      MS.report("xorkey", ok ? 100 - 30 * (failX) : 0, ok ? `鍵 ${XK.toString(2).padStart(4, "0")}・外れ${failX}回` : `鍵 ${xg.toString(2).padStart(4, "0")} ではない`);
    }
    simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ---------- 学習サイクル ----------
  const flow = document.createElement("div"); right.insertBefore(flow, ctl);
  (async () => {
    guide(flow, "送信者がシーザー暗号（鍵＝ずらす数 3）で「HELLO」を暗号化して送る。途中のアヤシイは<b>鍵を知らない</b>。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "暗号文「KHOOR」を盗み見たアヤシイは、元の文を突き止められる？",
      choices: ["鍵を知らないので、絶対に分からない", "鍵の候補は26通りしかないので、全部試せばすぐ分かる", "26の5乗（約1188万）通り試さないと分からない", "文字数と同じ5回だけ試せば分かる"], answer: 1, k: ["k-sec-brute-force", "k-sec-key-space"] };
    await ask(flow, P1); unlock();
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で観察しよう。1文字ずつ暗号化→送信→盗み見→総当たり→復号 の順に進む。右の「暗号化する」をオフにすると<b>対策前</b>（平文のまま）も比べられる。");
    await waitStage(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "シーザー暗号の鍵は「何文字ずらすか」の1つだけ。全文字を同じ数でずらすので、文字数が増えても候補は26通りのまま。");
    await ask(flow, { simId: meta.id, type: "reason", q: "暗号化をオフにしたとき（対策前）と比べて、暗号化で何が変わった？",
      choices: ["アヤシイが通信をのぞけなくなった", "のぞかれても、鍵がなければ中身の意味が分からなくなった", "データが届くのが速くなった", "受信者は鍵がなくても読めるようになった"], answer: 1,
      why: "暗号化は盗み見そのものは防がない。のぞかれても意味が分からないようにする（機密性を守る）技術。受信者は同じ鍵で復号する。", k: ["k-sec-encryption"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "「鍵を長くすると安全性が高まる」理由として最も適切なものは？",
      choices: ["鍵が長いと暗号文が長くなり、盗み見できないから", "鍵が1ビット増えるごとに候補が2倍になり、総当たりに現実的でない時間がかかるから", "鍵が長いと受信者も復号できなくなるから", "鍵が長いと暗号化が速くなるから"], answer: 1,
      why: "nビットの鍵の候補は 2ⁿ 通り。ビット数が増えると候補は指数的に増えるので、総当たりで探すのにかかる時間が爆発的に長くなる。", k: ["k-sec-key-space"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：XOR暗号に切り替えて鍵の長さを1→8ビットにすると、総当たりの候補はどう増える？ 下の「鍵の長さと総当たりの時間」で56ビットと128ビットも比べよう。");
    await ask(flow, { simId: meta.id, type: "apply", q: "鍵の長さを 40ビット から 80ビット に変えた。総当たりで試す最大回数は何倍になる？",
      choices: ["2倍", "40倍", "2⁴⁰倍（約1兆倍）", "変わらない"], answer: 2,
      why: "2⁸⁰ ÷ 2⁴⁰ ＝ 2⁴⁰ ≒ 1.1×10¹²。長さを2倍にしても回数は2倍ではなく、2⁴⁰倍になる。", k: ["k-sec-key-space", "k-sec-brute-force"] });
    cyc.set(8); cycIdx = 8;
    related(flow, [["k-sec-encryption", "暗号化と復号の問題"], ["k-sec-key-space", "鍵の長さ・総当たりの問題"]]);
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  rebuild();
  return { destroy() { stage.destroy(); } };
}

// knowledge ids:
// k-sec-encryption  暗号化と復号（平文・暗号文・鍵）。暗号化は盗み見を防ぐのでなく、見られても意味を分からなくする（機密性） [textbook: k-encryption]
// k-sec-key-space   鍵の長さと候補数（nビット→2ⁿ通り、1ビット増で2倍）
// k-sec-brute-force 総当たり（ブルートフォース）攻撃：鍵やパスワードの候補を全部試す [textbook: k-password-cracking の一手法]
