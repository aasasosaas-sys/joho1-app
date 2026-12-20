// ハッシュ値とデジタル署名：改ざんの検知・本人確認と、署名ではできないこと。
import { createStage, tween } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { svgEl, actor, waitStage, worldNote, related, balloon, seg, lockStage, modpow, toyHash, esc } from "./_sec.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "sec-sign", title: "ハッシュ値とデジタル署名：改ざんとなりすましを見抜く", unit: { major: "ネットワーク", middle: "情報セキュリティ（暗号）" },
  knowledge: ["k-sec-hash", "k-sec-digital-signature", "k-sec-sign-limits"], level: 2, threeD: false,
  summary: "文をハッシュ関数に通すと決まった長さの値になる。送信者の秘密鍵でハッシュ値から署名を作り、受信者は送信者の公開鍵で確かめる。アヤシイの書き換え・なりすましを、方式ごとに見抜けるか比べる。",
};

// おもちゃの鍵ペア（小さな数の RSA 型）。A＝本物の送信者、X＝アヤシイ自身の鍵
const KA = { n: 3233, e: 17, d: 2753 }, KX = { n: 2773, e: 17, d: 157 };
const hnum = h => parseInt(h, 16) % KA.n; // おもちゃ：ハッシュ値を n より小さくするため n で割った余りを使う
const METHODS = [["plain", "文だけ"], ["hash", "文＋ハッシュ値"], ["sign", "文＋デジタル署名"]];
const ATTACKS = [["none", "何もしない"], ["tamper", "文を書き換える"], ["retamper", "書き換え＋付け直し"], ["spoof", "Aになりすます"]];

function tamperText(m) {
  if (/10時/.test(m)) return m.replace("10時", "13時");
  const i = m.search(/[0-9]/); if (i >= 0) return m.slice(0, i) + ((+m[i] + 3) % 10) + m.slice(i + 1);
  return m + "（中止）";
}

export function mount(el, ctx = {}) {
  const st = { msg: "あした10時に体育館に集合", method: "hash", attack: "tamper" };
  const result = {}; // `${method}|${attack}` → "検知" / "見逃し" / "正常"
  el.innerHTML = `<div class="eyebrow">体験 · セキュリティ</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  el.appendChild(worldNote());
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);
  let cycIdx = 0;

  // ---------- 計算（1回の送信のシナリオ） ----------
  function scenario() {
    const M = st.method, A = st.attack, m0 = st.msg, h0 = toyHash(m0), sig0 = modpow(hnum(h0), KA.d, KA.n);
    let m1 = m0, att = "", tagH = h0, tagS = sig0;
    if (A === "tamper") { m1 = tamperText(m0); att = `文を「${m1}」に書き換えた（付いている値はそのまま）`; }
    if (A === "retamper") { m1 = tamperText(m0); att = M === "hash" ? `文を書き換え、ハッシュ値も計算し直して付け替えた` : M === "sign" ? `文を書き換えた。署名も作り直したいが、Aの秘密鍵を持っていないので作れない（自分の秘密鍵で作った署名を付けた）` : `文を書き換えた`;
      if (M === "hash") tagH = toyHash(m1); if (M === "sign") tagS = modpow(hnum(toyHash(m1)), KX.d, KX.n); }
    if (A === "spoof") { m1 = "連絡：集合は中止です（A）"; att = M === "hash" ? `Aのふりをして自分の文とそのハッシュ値を送った` : M === "sign" ? `Aのふりをして自分の文を送り、自分の秘密鍵で署名した` : `Aのふりをして自分の文を送った`;
      tagH = toyHash(m1); tagS = modpow(hnum(tagH), KX.d, KX.n); }
    const hr = toyHash(m1); let ok = null, vs = "";
    if (M === "hash") { ok = hr === tagH; vs = `届いた文のハッシュ値 ${hr} と 付いてきたハッシュ値 ${tagH}`; }
    if (M === "sign") { const back = modpow(tagS, KA.e, KA.n); ok = back === hnum(hr); vs = `届いた文のハッシュ値（おもちゃ用 ${hnum(hr)}）と 署名をAの公開鍵で戻した値 ${back}`; }
    const changed = m1 !== m0;
    const verdict = M === "plain" ? (changed ? "見逃し" : "正常") : ok ? (changed ? "見逃し" : "正常") : "検知";
    return { M, A, m0, h0, sig0, m1, att, tagH, tagS, hr, ok, vs, changed, verdict };
  }

  // ---------- canvas ----------
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = svgEl("svg", { viewBox: "0 0 560 300", role: "img", "aria-label": "署名付きの文が届くまで" }, cv);
  const gBg = svgEl("g", {}, svg), gAct = svgEl("g", {}, svg), gBal = svgEl("g", {}, svg);
  const LY = 170, PX = { A: 150, mid: 280, B: 378 };
  const thief = actor(gAct, "thief", { size: 58, x: 280, y: 292, title: "アヤシイ" });
  const pk = actor(gAct, "packet", { size: 50, x: PX.A, y: LY, title: "パケ" });
  const cargo = svgEl("g", {}, pk.g);
  const logBox = document.createElement("ol"); logBox.className = "panel"; logBox.style.cssText = "font-size:14px;padding-left:2.2em;margin-top:8px";
  const short = (t, n = 9) => [...t].length > n ? [...t].slice(0, n - 1).join("") + "…" : t;
  function render(s, S) {
    const M = S.M;
    const tag = (x, y, t, bad) => `<rect x="${x - 34}" y="${y}" width="68" height="20" rx="5" fill="${bad ? "var(--ng-soft)" : "var(--surface)"}" stroke="${bad ? "var(--ng)" : "var(--line)"}"/><text x="${x}" y="${y + 14.5}" text-anchor="middle" font-size="12" fill="var(--ink)" font-weight="700">${t}</text>`;
    const res = s.verdict ? (S.M === "plain" ? ["確かめる手段がない", "var(--warm)"] : S.ok ? ["一致 → 受け入れる", S.changed ? "var(--ng)" : "var(--ok)"] : ["不一致 → 改ざんかなりすまし！", "var(--ok)"]) : null;
    gBg.innerHTML = `<line x1="104" x2="456" y1="${LY + 2}" y2="${LY + 2}" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>
      <rect x="4" y="50" width="100" height="150" rx="10" fill="var(--surface2)" stroke="var(--line)"/><text x="54" y="72" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Aさん</text>
      <text x="54" y="96" text-anchor="middle" font-size="12" fill="var(--ink)">${esc(short(S.m0, 7))}</text>
      ${s.hashA ? `<text x="54" y="122" text-anchor="middle" font-size="11" fill="var(--ink2)">ハッシュ値</text><text x="54" y="138" text-anchor="middle" font-size="13" font-family="var(--mono)" fill="var(--info)">${S.h0}</text>` : ""}
      ${s.signA ? `<text x="54" y="160" text-anchor="middle" font-size="11" fill="var(--ink2)">秘密鍵で署名</text><text x="54" y="178" text-anchor="middle" font-size="14" font-family="var(--mono)" fill="var(--warm)">${S.sig0}</text>` : ""}
      <rect x="456" y="50" width="100" height="150" rx="10" fill="var(--surface2)" stroke="var(--line)"/><text x="506" y="72" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Bさん</text>
      ${s.pk === "B" ? `<text x="506" y="96" text-anchor="middle" font-size="12" fill="${S.changed ? "var(--ng)" : "var(--ink)"}">${esc(short(S.m1, 7))}</text>` : ""}
      ${s.hashB ? `<text x="506" y="122" text-anchor="middle" font-size="11" fill="var(--ink2)">届いた文のハッシュ</text><text x="506" y="138" text-anchor="middle" font-size="13" font-family="var(--mono)" fill="var(--info)">${S.hr}</text>` : ""}
      ${s.backB ? `<text x="506" y="160" text-anchor="middle" font-size="11" fill="var(--ink2)">公開鍵で戻すと</text><text x="506" y="178" text-anchor="middle" font-size="14" font-family="var(--mono)" fill="var(--warm)">${modpow(S.tagS, KA.e, KA.n)}</text>` : ""}
      ${res ? `<rect x="330" y="8" width="226" height="34" rx="8" fill="var(--surface)" stroke="${res[1]}" stroke-width="2"/><text x="443" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="${res[1]}">${res[0]}</text>` : ""}`;
    stat("送り方", METHODS.find(m => m[0] === M)[1]); stat("アヤシイ", ATTACKS.find(a => a[0] === S.A)[1]);
    stat("送ったハッシュ値", s.hashA ? S.h0 : "—"); stat("届いた文のハッシュ", s.hashB ? S.hr : "—");
    stat("文の改ざん", s.hit ? (S.changed ? "あり" : "なし") : "—"); stat("ハッシュ一致", s.verdict && M !== "plain" ? (S.ok ? "一致" : "不一致") : "—");
    stat("判定", s.verdict ? (S.verdict === "検知" ? "見抜いた" : S.verdict === "見逃し" ? "だまされた" : "正常") : "—");
    stat("試した組み合わせ", `${Object.keys(result).length} / ${METHODS.length * ATTACKS.length}`);
    pk.at(PX[s.pk], LY);
    const bad = s.hit && S.changed;
    cargo.innerHTML = s.pk === "A" && !s.sent ? "" : tag(M === "plain" ? 0 : -36, -78, "文", bad) + (M === "hash" ? tag(36, -78, "ハッシュ値", s.hit && S.tagH !== S.h0) : M === "sign" ? tag(36, -78, "署名", s.hit && S.tagS !== S.sig0) : "");
    gBal.innerHTML = ""; thief.mood(s.say ? (S.A === "none" ? "normal" : "happy") : "normal");
    if (s.say) balloon(gBal, 140, 292, s.say, { fs: 13, h: 28, fill: S.A === "none" ? "var(--surface)" : "var(--ng-soft)", stroke: S.A === "none" ? "var(--line)" : "var(--ng)" });
    logBox.innerHTML = s.log.map(l => `<li style="margin:2px 0">${l}</li>`).join("");
    logBox.style.display = s.log.length ? "" : "none";
  }
  const S0 = { pk: "A", sent: false, hashA: false, signA: false, hit: false, say: null, hashB: false, backB: false, verdict: false, log: [] };
  const obs = document.createElement("div"); left.appendChild(obs); left.appendChild(logBox);
  let SC = scenario();
  const stage = createStage(obs, { reset() { render(S0, SC); }, steps: [] });
  function buildSteps() {
    SC = scenario(); const S = SC, steps = []; let s = { ...S0, log: [] };
    const push = (label, ns, line, anim) => { const z = { ...s, say: null, ...ns, log: line ? [...s.log, line] : s.log }; steps.push({ label, run: async () => { if (anim) await anim(); render(z, S); if (z.verdict) record(S); }, snap: () => { render(z, S); if (z.verdict) record(S); } }); s = z; };
    if (S.M !== "plain") push("Aさん：文をハッシュ関数に入れてハッシュ値を求める", { hashA: true }, `Aさん：「${esc(S.m0)}」→ ハッシュ値 <b class="mono">${S.h0}</b>`);
    if (S.M === "sign") push("Aさん：ハッシュ値をAの秘密鍵で変換 → デジタル署名", { signA: true }, `Aさん：ハッシュ値（おもちゃ用に ${hnum(S.h0)}）を<b>Aの秘密鍵</b>で変換 → 署名 <b class="mono">${S.sig0}</b>`);
    push(`パケが「${S.M === "plain" ? "文" : S.M === "hash" ? "文＋ハッシュ値" : "文＋署名"}」を運ぶ`, { sent: true, pk: "mid" }, null, () => { render({ ...s, sent: true }, S); return pk.move(PX.mid, LY, 700, stage); });
    const say = S.A === "none" ? `中身は読める…「${short(S.m0, 7)}」` : S.A === "spoof" ? "Aのふりをしてやる" : "書き換えてやる";
    push(`アヤシイ：${S.A === "none" ? "中身を読むだけ（書き換えない）" : S.att}`, { hit: true, say }, `アヤシイ：${S.A === "none" ? "中身を読んだ（署名があっても読める）" : S.att}`);
    push("パケがBさんに届く", { pk: "B" }, `Bさんに届いた文：「${esc(S.m1)}」`, () => pk.move(PX.B, LY, 700, stage));
    if (S.M !== "plain") push("Bさん：届いた文をハッシュ関数に入れる", { hashB: true }, `Bさん：届いた文 → ハッシュ値 <b class="mono">${S.hr}</b>${S.M === "sign" ? `（おもちゃ用 ${hnum(S.hr)}）` : ""}`);
    if (S.M === "sign") push("Bさん：署名をAの公開鍵で元のハッシュ値に戻す", { backB: true }, `Bさん：署名 ${S.tagS} を<b>Aの公開鍵</b>で戻す → <b class="mono">${modpow(S.tagS, KA.e, KA.n)}</b>`);
    push("Bさん：突き合わせて判定", { verdict: true }, S.M === "plain" ? `Bさん：比べるものがないので、届いた文をそのまま信じるしかない → <b>${S.verdict === "見逃し" ? "だまされた" : "受け入れた"}</b>` : `Bさん：${S.vs} → <b>${S.ok ? "一致" : "不一致"}</b> → <b>${S.verdict === "検知" ? "改ざん・なりすましに気づいた" : S.verdict === "見逃し" ? "気づけなかった（だまされた）" : "正しく受け入れた"}</b>`);
    return steps;
  }

  // ---------- 結果の表（対策前後の比較） ----------
  const tbl = document.createElement("div"); tbl.className = "panel"; left.appendChild(tbl);
  function record(S) { const k = S.M + "|" + S.A; if (result[k] !== S.verdict) { result[k] = S.verdict; paintTable(); } stat("試した組み合わせ", `${Object.keys(result).length} / ${METHODS.length * ATTACKS.length}`); }
  function paintTable() {
    const cell = v => !v ? `<td style="color:var(--ink2)">未</td>` : `<td><span class="tag ${v === "検知" ? "ok" : v === "見逃し" ? "ng" : "info"}">${v === "検知" ? "見抜いた" : v === "見逃し" ? "だまされた" : "正常に受信"}</span></td>`;
    tbl.innerHTML = `<div class="eyebrow">結果の表（試した組み合わせが埋まる）</div><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:13px;text-align:center">
      <tr><th style="text-align:left">送り方＼アヤシイ</th>${ATTACKS.map(a => `<th>${a[1]}</th>`).join("")}</tr>
      ${METHODS.map(m => `<tr style="border-top:1px solid var(--line)"><th style="text-align:left;padding:6px 4px">${m[1]}</th>${ATTACKS.map(a => cell(result[m[0] + "|" + a[0]])).join("")}</tr>`).join("")}</table></div>`;
  }
  paintTable();

  const leg = legend(["packet", "thief"]); left.appendChild(leg);
  leg.querySelectorAll("span")[0].innerHTML = "<b>パケ</b> … 送られるデータ。背中のタグが実際に送られるもの（文・ハッシュ値・署名）";
  leg.querySelectorAll("span")[1].innerHTML = "<b>アヤシイ</b> … 通信の途中で中身を読み、書き換えたり、他人のふりをしたりする架空の攻撃者。ただしAさんの秘密鍵は持っていない";
  note(left, "ハッシュ関数は32ビットのおもちゃ（実際は SHA-256 など256ビット以上）。署名の計算も小さな数のおもちゃで、ハッシュ値を n＝3233 で割った余りを使っています。流れは教科書で紹介される代表的な方式（ハッシュ値を秘密鍵で署名→公開鍵で戻して比べる）に合わせています。署名は内容を隠さない（暗号化ではない）ので、盗み見は防げません。また、署名ごとそっくりコピーされた複製は「本物」として検証に通ります。");

  // ---------- 操作パネル ----------
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div style="margin:4px 0">送り方（対策）</div><div data-o="m"></div>
    <div style="margin:10px 0 4px">アヤシイの行動</div><div data-o="a"></div>
    <label class="field" style="margin-top:10px">送る文<input type="text" data-k="msg" value="${st.msg}" maxlength="24" style="width:100%;min-height:40px;font-size:16px" aria-label="送る文"></label>`;
  const rebuild = k => { stage.setSteps(buildSteps()); simEvent(meta.id, "operate", { k, v: st[k] }); if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } };
  const segM = seg(ctl.querySelector('[data-o="m"]'), "送り方", METHODS, st.method, v => { st.method = v; rebuild("method"); });
  const segA = seg(ctl.querySelector('[data-o="a"]'), "アヤシイの行動", ATTACKS, st.attack, v => { st.attack = v; rebuild("attack"); });
  [segM, segA].forEach(x => { x.el.style.flexWrap = "wrap"; });
  ctl.addEventListener("change", e => { if (e.target.dataset.k === "msg") { st.msg = e.target.value.trim().slice(0, 24) || "こんにちは"; rebuild("msg"); } });

  // ハッシュの実験台
  const hp = document.createElement("div"); hp.className = "panel"; right.appendChild(hp);
  hp.innerHTML = `<h3 style="margin-top:0">ハッシュ関数の実験台</h3>
    <label class="field">文1<input type="text" data-h="1" value="あした10時に集合" style="width:100%;min-height:40px;font-size:16px"></label>
    <label class="field">文2（1文字だけ変えてみよう）<input type="text" data-h="2" value="あした11時に集合" style="width:100%;min-height:40px;font-size:16px"></label>
    <div class="callout" data-o="h"></div>`;
  function paintH() {
    const a = hp.querySelector('[data-h="1"]').value, b = hp.querySelector('[data-h="2"]').value, ha = toyHash(a), hb = toyHash(b);
    const diff = [...ha].filter((c, i) => c !== hb[i]).length;
    hp.querySelector('[data-o="h"]').innerHTML = `<span class="mono">文1 → <b>${ha}</b><br>文2 → <b>${[...hb].map((c, i) => c !== ha[i] ? `<span style="color:var(--ng)">${c}</span>` : c).join("")}</b></span><br>
      8けた中 <b>${diff}</b> けたが違う。${a === b ? "同じ文なら必ず同じ値。" : "少し変えるだけで全く違う値になる。"}文の長さに関係なく、値の長さはいつも同じ（ここでは16進8けた）。値から元の文には戻せない。`;
  }
  hp.addEventListener("input", () => { paintH(); simEvent(meta.id, "operate", { k: "hash" }); });
  paintH();

  // ---------- ミッション（条件変更の段階から） ----------
  const msHost = document.createElement("div"); msHost.hidden = true; right.insertBefore(msHost, hp);
  const MS = missionPanel(msHost, meta.id, [
    { id: "scope", title: "署名の守備範囲", goal: "6つの場面で、「文＋デジタル署名」で<b>気づける（○）</b>か<b>気づけない・防げない（×）</b>かを判定。（正解1つ＝約17点・やり直し1回−15）", stars: [50, 83, 100] },
    { id: "keys", title: "鍵の使い分け", goal: "署名と暗号化で、だれのどの鍵を使う？ 4つ選んで「決定」。（1回目で全問正解なら100点・やり直し1回−20）", stars: [40, 80, 100] },
  ]);
  const SCN = [
    ["途中で文の1文字を書き換えられた", 1], ["アヤシイがAになりすまし、自分の秘密鍵で署名して送った", 1], ["途中で文の中身を読まれた", 0],
    ["署名ごとそっくり複製され、同じものが2回届いた", 0], ["Aの秘密鍵が盗まれ、アヤシイがその鍵で偽の文に署名した", 0], ["書き換えそのものを途中で止める", 0],
  ].sort(() => Math.random() - .5);
  const KO = [["", "選ぶ"], ["ap", "Aの公開鍵"], ["as", "Aの秘密鍵"], ["bp", "Bの公開鍵"], ["bs", "Bの秘密鍵"]];
  const KQ = [["Aが署名を作る鍵", "as"], ["Bが署名を確かめる鍵", "ap"], ["AがBに読まれたくない文を暗号化する鍵", "bp"], ["Bがそれを復号する鍵", "bs"]];
  const ans = SCN.map(() => null); let tryS = 0, tryK = 0;
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  const paintMc = () => {
    mc.innerHTML = `<div class="eyebrow">署名の守備範囲</div>${SCN.map(([t], i) => `<div class="row" style="justify-content:space-between;gap:6px;border-top:1px solid var(--line);padding:4px 0"><span style="font-size:13.5px;flex:1 1 12em">${t}</span><span class="row" style="gap:4px">${[1, 0].map(v => `<button class="btn sm ${ans[i] === v ? "" : "ghost"}" data-sc="${i}" data-v="${v}" style="min-width:44px;min-height:44px" aria-pressed="${ans[i] === v}">${v ? "○" : "×"}</button>`).join("")}</span></div>`).join("")}
      <button class="btn sm" data-m="scope" style="min-height:44px;margin-top:6px" ${ans.includes(null) ? "disabled" : ""}>判定する</button>
      <div class="eyebrow" style="margin-top:12px">鍵の使い分け</div><div style="display:grid;gap:6px">${KQ.map(([q], i) => `<label class="field" style="font-size:14px">${q}<select data-kq="${i}" style="min-height:44px;display:block">${KO.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`).join("")}</div>
      <button class="btn sm" data-m="keys" style="min-height:44px;margin-top:6px">決定</button>`;
  };
  paintMc();
  mc.addEventListener("click", e => {
    const b = e.target.closest("[data-sc]");
    if (b) { const keep = KQ.map((_, i) => mc.querySelector(`[data-kq="${i}"]`).value); ans[+b.dataset.sc] = +b.dataset.v; paintMc(); keep.forEach((v, i) => mc.querySelector(`[data-kq="${i}"]`).value = v); return; }
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return;
    if (m === "scope") { const ok = SCN.filter(([, v], i) => ans[i] === v).length; MS.report("scope", Math.round(ok / 6 * 100) - 15 * tryS, `${ok}/6 正しい（${tryS + 1}回目）`); tryS++; }
    else {
      const sel = KQ.map((_, i) => mc.querySelector(`[data-kq="${i}"]`).value); if (sel.some(v => !v)) return;
      const ok = sel.filter((v, i) => v === KQ[i][1]).length;
      MS.report("keys", ok === 4 ? 100 - 20 * tryK : Math.round(ok * 10 - 10 * tryK), `${ok}/4 正しい（${tryK + 1}回目）`); tryK++;
    }
    simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ---------- 学習サイクル ----------
  const flow = document.createElement("div"); right.insertBefore(flow, ctl);
  const unlock = lockStage(obs);
  (async () => {
    guide(flow, "Aさんは「文＋ハッシュ値」を送る。アヤシイは途中で文の<b>1文字</b>（10時→13時）だけ書き換える。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "文を1文字だけ書き換えると、その文のハッシュ値はどうなる？",
      choices: ["1けただけ変わる", "ほぼ全体が別の値になる", "変わらない", "文が長くなった分、長くなる"], answer: 1, k: ["k-sec-hash"] };
    await ask(flow, P1); unlock();
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で観察。Bさんが届いた文のハッシュ値を計算して、付いてきた値と比べる。下の計算ログで値を見比べよう。");
    await waitStage(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "ハッシュ値は少しの違いで全く別の値になる。だから付いてきた値と比べれば、1文字の改ざんでも気づける。右の「実験台」でも確かめられる。");
    await ask(flow, { simId: meta.id, type: "reason", q: "では、アヤシイが文を書き換え、<b>ハッシュ値も計算し直して付け替えたら</b>（「書き換え＋付け直し」）、文＋ハッシュ値の方式で気づける？ 試してから答えよう。",
      choices: ["気づける。ハッシュ値は元に戻せないから", "気づけない。ハッシュ関数はだれでも計算できるので、つじつまの合う値を付け直せるから", "気づける。ハッシュ値の長さが変わるから", "気づけない。ハッシュ値は毎回ランダムだから"], answer: 1,
      why: "ハッシュ値だけでは「だれが付けた値か」が分からない。文とハッシュ値の両方を作り直されると一致してしまう。そこで送信者だけが持つ秘密鍵を使うデジタル署名が必要になる。", k: ["k-sec-hash", "k-sec-digital-signature"] });
    cyc.set(4); cycIdx = 4;
    guide(flow, "送り方を「文＋デジタル署名」にして、アヤシイの行動を全部試そう。結果の表で「文だけ」「文＋ハッシュ値」（対策前）と比べよう。");
    await new Promise(res => { const t = setInterval(() => { if (result["sign|retamper"] && result["sign|spoof"]) { clearInterval(t); res(); } }, 300); });
    await ask(flow, { simId: meta.id, type: "explain", q: "デジタル署名で確かめられることの組み合わせとして正しいものは？",
      choices: ["送信者が本人であること と 内容が改ざんされていないこと", "内容が盗み見られていないこと と 送信者が本人であること", "内容が改ざんされていないこと と 内容が複製されていないこと", "通信が速いこと と 内容が暗号化されていること"], answer: 0,
      why: "署名はAさんの秘密鍵でしか作れず、Aさんの公開鍵で戻した値が届いた文のハッシュ値と一致すれば「Aさん本人が」「この内容のまま」送ったと分かる。盗み見の防止（機密性）は暗号化の役割。", k: ["k-sec-digital-signature"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：送る文を自分で変えたり、ハッシュの実験台で1文字・1字の空白を変えたりしてみよう。");
    await ask(flow, { simId: meta.id, type: "apply", q: "Aさんが成績の連絡ファイルにデジタル署名を付けてメールで送った。この署名だけでは<b>防げない</b>ことは？",
      choices: ["途中で内容を書き換えられても気づかないこと", "Aさんになりすました偽のファイルを信じてしまうこと", "通信の途中で内容を第三者に読まれること", "署名後に1文字でも変えられたのを見逃すこと"], answer: 2,
      why: "署名は内容を隠さない。読まれたくないなら暗号化（機密性の対策）を別に行う。改ざん・なりすましは署名の検証で気づける。", k: ["k-sec-sign-limits"] });
    cyc.set(8); cycIdx = 8;
    related(flow, [["k-sec-digital-signature", "デジタル署名の問題"], ["k-sec-hash", "ハッシュ値の問題"]]);
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  stage.setSteps(buildSteps());
  return { destroy() { stage.destroy(); } };
}

// knowledge ids:
// k-sec-hash              ハッシュ値（メッセージダイジェスト）：同じ入力→同じ値、少し変えると全く違う値、元に戻せない、長さ一定。改ざん検知に使う [textbook: k-hash]
// k-sec-digital-signature デジタル署名：送信者の秘密鍵で署名、受信者は送信者の公開鍵で検証。本人確認＋改ざん検知 [textbook: k-digital-signature]
// k-sec-sign-limits       デジタル署名でできないこと：盗み見の防止（機密性）、複製の検出、改ざんそのものの阻止（できるのは検知）
