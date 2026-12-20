// 共通鍵暗号方式と公開鍵暗号方式：鍵の数・鍵の受け渡し・どの鍵で暗号化/復号するか。おもちゃの小さな数の公開鍵暗号つき。
import { createStage, tween } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { svgEl, actor, waitStage, worldNote, related, balloon, seg, lockStage, modpow } from "./_sec.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "sec-keys", title: "共通鍵暗号方式と公開鍵暗号方式", unit: { major: "ネットワーク", middle: "情報セキュリティ（暗号）" },
  knowledge: ["k-sec-symmetric-key", "k-sec-public-key", "k-sec-key-count", "k-sec-hybrid"], level: 2, threeD: false,
  summary: "共通鍵は「同じ鍵で閉めて開ける」ので、相手ごとに鍵を安全に渡す必要がある。公開鍵は「だれでも閉められる公開鍵」と「本人だけが開けられる秘密鍵」の組。人数と鍵の数、鍵の渡し方、どの鍵を使うかを動かして確かめる。",
};

const KC = { common: ["var(--warm)", "共通鍵"], pub: ["var(--ok)", "Bの公開鍵"], sec: ["var(--ng)", "Bの秘密鍵"] };
function keyIcon(x, y, kind, lab = true) {
  const [c, t] = KC[kind];
  return `<g transform="translate(${x} ${y})"><circle cx="-9" cy="0" r="6" fill="none" stroke="${c}" stroke-width="3.2"/><path d="M-3 0 h15 M8 0 v5 M12 0 v4" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>${lab ? `<text x="0" y="17" text-anchor="middle" font-size="11.5" fill="${c}" font-weight="700">${t}</text>` : ""}</g>`;
}
const TOY = [{ p: 5, q: 11, e: 3, d: 27 }, { p: 7, q: 13, e: 5, d: 29 }, { p: 11, q: 13, e: 7, d: 103 }];

export function mount(el, ctx = {}) {
  const st = { n: 10, mode: "sym", via: "net", toy: 0, m: 9 };
  el.innerHTML = `<div class="eyebrow">体験 · セキュリティ</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  el.appendChild(worldNote());
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);
  let cycIdx = 0;

  // ================= ① 鍵の数（人数を増やす） =================
  const h1 = document.createElement("h3"); h1.textContent = "実験1：人数と必要な鍵の数"; h1.style.margin = "0 0 6px"; left.appendChild(h1);
  const cv1 = document.createElement("div"); cv1.className = "canvas"; left.appendChild(cv1);
  const s1 = svgEl("svg", { viewBox: "0 0 560 300", role: "img", "aria-label": "人数と鍵の数の比較" }, cv1);
  const NM = "ABCDEFGHIJKL";
  const pos = (cx, i, n) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [cx + 92 * Math.cos(a), 140 + 92 * Math.sin(a)]; };
  function render1(k, p = 1) {
    const n = st.n; let h = `<line x1="280" x2="280" y1="10" y2="290" stroke="var(--line)"/>
      <text x="140" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">共通鍵暗号方式</text><text x="420" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">公開鍵暗号方式</text>`;
    // 共通鍵：2人の組ごとに1本（1つの鍵）
    for (let i = 0; i < k; i++) for (let j = 0; j < i; j++) {
      const [x1, y1] = pos(140, j, n), [x2, y2] = pos(140, i, n), q = i === k - 1 ? p : 1;
      h += `<line x1="${x1}" y1="${y1}" x2="${x1 + (x2 - x1) * q}" y2="${y1 + (y2 - y1) * q}" stroke="var(--warm)" stroke-width="1.6" opacity=".8"/>`;
    }
    for (let i = 0; i < n; i++) { const [x, y] = pos(140, i, n); h += `<circle cx="${x}" cy="${y}" r="11" fill="${i < k ? "var(--info)" : "var(--surface2)"}" stroke="var(--line)"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12" fill="${i < k ? "#fff" : "var(--ink2)"}">${NM[i]}</text>`; }
    // 公開鍵：1人に鍵ペア（公開鍵は掲示板へ、秘密鍵は手元）
    h += `<rect x="378" y="112" width="84" height="56" rx="8" fill="var(--ok-soft)" stroke="var(--ok)"/><text x="420" y="128" text-anchor="middle" font-size="11.5" fill="var(--ok)" font-weight="700">公開鍵の掲示板</text>`;
    for (let i = 0; i < k; i++) { const bx = 386 + (i % 6) * 12.5, by = 142 + Math.floor(i / 6) * 14; const [x, y] = pos(420, i, n), q = i === k - 1 ? p : 1;
      h += `<g transform="translate(${x + (bx - x) * q} ${y + (by - y) * q}) scale(.55)">${keyIcon(0, 0, "pub", false)}</g>`; }
    for (let i = 0; i < n; i++) { const [x, y] = pos(420, i, n); h += `<circle cx="${x}" cy="${y}" r="11" fill="${i < k ? "var(--info)" : "var(--surface2)"}" stroke="var(--line)"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12" fill="${i < k ? "#fff" : "var(--ink2)"}">${NM[i]}</text>`;
      if (i < k) h += `<g transform="translate(${x + (x >= 420 ? 24 : -24)} ${y}) scale(.5)">${keyIcon(0, 0, "sec", false)}</g>`; }
    const c = k * (k - 1) / 2;
    stat("参加人数", `${k} / ${n} 人`); stat("共通鍵の数", c + " 個"); stat("公開鍵方式の鍵の数", 2 * k + " 個");
    h += `<text x="140" y="268" text-anchor="middle" font-size="14" fill="var(--ink)">鍵の数 ＝ ${k}×(${k}−1)÷2 ＝ <tspan font-weight="700" fill="var(--warm)">${c}</tspan></text>
      <text x="420" y="268" text-anchor="middle" font-size="14" fill="var(--ink)">鍵の数 ＝ 2×${k} ＝ <tspan font-weight="700" fill="var(--ok)">${2 * k}</tspan></text>
      <text x="140" y="288" text-anchor="middle" font-size="11.5" fill="var(--ink2)">線1本＝2人だけの共通鍵1つ</text><text x="420" y="288" text-anchor="middle" font-size="11.5" fill="var(--ink2)">1人に公開鍵1つ＋秘密鍵1つ</text>`;
    s1.innerHTML = h;
  }
  const obs1 = document.createElement("div"); left.appendChild(obs1);
  const stage1 = createStage(obs1, { reset() { render1(0); }, steps: [] });
  const steps1 = () => Array.from({ length: st.n }, (_, i) => ({
    label: `${NM[i]}さんが加わる：共通鍵は既にいる${i}人と1つずつ（＋${i}）、公開鍵は自分の鍵ペア（＋2）`,
    run: async () => { await tween(500, p => render1(i + 1, p), stage1); }, snap: () => render1(i + 1),
  }));
  const ctl1 = document.createElement("div"); ctl1.className = "panel"; left.appendChild(ctl1);
  ctl1.innerHTML = `<label class="field">人数：<b data-o="n"></b><input type="range" min="2" max="12" value="${st.n}" data-k="n" aria-label="人数"></label><div class="callout" data-o="big"></div>`;
  function paint1() {
    ctl1.querySelector('[data-o="n"]').textContent = st.n + "人";
    const r = m => `${m}人：共通鍵 <b>${(m * (m - 1) / 2).toLocaleString()}</b> 個 ／ 公開鍵方式 <b>${(2 * m).toLocaleString()}</b> 個`;
    ctl1.querySelector('[data-o="big"]').innerHTML = `${r(st.n)}<br><span class="muted">${r(100)}<br>${r(1000)}</span>`;
  }
  ctl1.addEventListener("input", e => { if (e.target.dataset.k !== "n") return; st.n = +e.target.value; paint1(); stage1.setSteps(steps1()); render1(st.n); simEvent(meta.id, "operate", { k: "n", v: st.n }); });
  const unlock1 = lockStage(obs1);

  // ================= ② A→B に秘密の文を送る =================
  const h2 = document.createElement("h3"); h2.textContent = "実験2：AさんからBさんへ秘密の文を送る"; h2.style.margin = "18px 0 6px"; left.appendChild(h2);
  const cv2 = document.createElement("div"); cv2.className = "canvas"; left.appendChild(cv2);
  const s2 = svgEl("svg", { viewBox: "0 0 560 280", role: "img", "aria-label": "鍵の受け渡しと暗号化・復号" }, cv2);
  const gBg = svgEl("g", {}, s2), gK = svgEl("g", {}, s2), gAct = svgEl("g", {}, s2), gMv = svgEl("g", {}, s2), gBal = svgEl("g", {}, s2);
  const LY = 160, PX = { A: 130, mid: 290, B: 430 };
  const thief = actor(gAct, "thief", { size: 56, x: 200, y: 262, title: "アヤシイ" });
  const pk = actor(gAct, "packet", { size: 48, x: PX.A, y: LY, title: "パケ" });
  const cargo = svgEl("g", {}, pk.g);
  const S0 = { a: [], b: [], t: [], pk: "A", cargo: "", aMsg: "平文", bMsg: "", say: null, sayBad: false, mood: "normal" };
  function render2(s) {
    gBg.innerHTML = `<path d="M96 60 C 200 20, 360 20, 464 60" fill="none" stroke="${st.mode === "sym" && st.via === "hand" ? "var(--ok)" : "var(--line)"}" stroke-width="2.5" stroke-dasharray="6 6"/>
      <text x="280" y="30" text-anchor="middle" font-size="12" fill="var(--ink2)">別の安全な方法（直接会って渡す など）</text>
      <line x1="96" x2="464" y1="${LY + 2}" y2="${LY + 2}" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/><text x="300" y="${LY + 22}" text-anchor="middle" font-size="12" fill="var(--ink2)">インターネット（途中をのぞける）</text>
      <rect x="4" y="66" width="92" height="140" rx="10" fill="var(--surface2)" stroke="var(--line)"/><text x="50" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Aさん</text><text x="50" y="104" text-anchor="middle" font-size="11" fill="var(--ink2)">送信者</text>
      <rect x="464" y="66" width="92" height="140" rx="10" fill="var(--surface2)" stroke="var(--line)"/><text x="510" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Bさん</text><text x="510" y="104" text-anchor="middle" font-size="11" fill="var(--ink2)">受信者</text>
      <text x="50" y="128" text-anchor="middle" font-size="13" fill="${s.aMsg === "暗号文" ? "var(--warm)" : "var(--ink)"}" font-weight="700">${s.aMsg}</text>
      <text x="510" y="128" text-anchor="middle" font-size="13" fill="${s.bMsg.startsWith("平文") ? "var(--ok)" : "var(--ink)"}" font-weight="700">${s.bMsg}</text>`;
    gK.innerHTML = s.a.map((k, i) => keyIcon(50, 150 + i * 30, k)).join("") + s.b.map((k, i) => keyIcon(510, 150 + i * 30, k)).join("")
      + (s.t.length ? `<text x="270" y="214" font-size="11.5" fill="var(--ink2)">アヤシイの手元：</text>` + s.t.map((k, i) => keyIcon(375 + i * 70, 210, k)).join("") : "");
    pk.at(PX[s.pk], LY);
    cargo.innerHTML = s.cargo ? (KC[s.cargo] ? keyIcon(0, -66, s.cargo) : `<rect x="-36" y="-76" width="72" height="20" rx="5" fill="var(--warm-soft)" stroke="var(--warm)"/><text x="0" y="-61" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${s.cargo}</text>`) : "";
    stat("実験2の方式", st.mode === "sym" ? (st.via === "net" ? "共通鍵（通信で送る）" : "共通鍵（直接渡す）") : "公開鍵");
    stat("アヤシイがコピーした鍵", (s.t.length ? s.t.map(k => KC[k][1]).join("・") : "なし")); stat("アヤシイが解読", s.t.includes("common") ? "できる" : "できない");
    stat("Bさんの受信", s.bMsg || "まだ");
    gBal.innerHTML = ""; thief.mood(s.mood);
    if (s.say) balloon(gBal, 330, 262, s.say, { fs: 13.5, h: 28, fill: s.sayBad ? "var(--ng-soft)" : "var(--surface)", stroke: s.sayBad ? "var(--ng)" : "var(--line)" });
    gMv.innerHTML = "";
  }
  // 鍵が上の道（安全な別ルート）を通って移動するアニメ
  const flyTop = (kind, fromA) => tween(900, p => { const t = fromA ? p : 1 - p, x = 96 + 368 * t, y = 60 - 4 * 35 * t * (1 - t) - 8; gMv.innerHTML = keyIcon(x, y, kind); }, stage2);
  const obs2 = document.createElement("div"); left.appendChild(obs2);
  const stage2 = createStage(obs2, { reset() { render2(S0); }, steps: [] });
  function steps2() {
    const steps = []; let s = { ...S0 };
    const push = (label, ns, anim) => { const z = { ...s, say: null, sayBad: false, mood: "normal", ...ns }; steps.push({ label, run: async () => { if (anim) await anim(); render2(z); }, snap: () => render2(z) }); s = z; };
    if (st.mode === "sym") {
      push("Aさんが共通鍵を作る", { a: ["common"] });
      if (st.via === "net") {
        push("共通鍵をインターネットでBさんへ送る", { pk: "mid", cargo: "common" }, () => { render2({ ...s, cargo: "common" }); return pk.move(PX.mid, LY, 700, stage2); });
        push("途中でアヤシイが共通鍵をコピーした！", { pk: "mid", cargo: "common", t: ["common"], say: "共通鍵をコピーしたぞ", sayBad: true, mood: "happy" });
        push("共通鍵がBさんに届く", { pk: "B", cargo: "common", t: ["common"] }, () => pk.move(PX.B, LY, 600, stage2));
        push("Bさんが共通鍵を受け取る", { pk: "A", cargo: "", b: ["common"], t: ["common"] });
      } else {
        push("共通鍵を別の安全な方法でBさんへ渡す（手間がかかる）", { b: ["common"] }, () => flyTop("common", true));
      }
      push("Aさんが共通鍵で暗号化する", { aMsg: "暗号文" });
      push("パケが暗号文を運ぶ", { pk: "mid", cargo: "暗号文", aMsg: "" }, () => { render2({ ...s, cargo: "暗号文", aMsg: "" }); return pk.move(PX.mid, LY, 700, stage2); });
      const has = s.t.includes("common");
      push(has ? "アヤシイがコピーした共通鍵で復号できてしまう！" : "アヤシイが盗み見るが、共通鍵がないので読めない",
        { say: has ? "同じ鍵だから読める！" : "鍵がない…読めない", sayBad: has, mood: has ? "happy" : "sad" });
      push("暗号文がBさんに届く", { pk: "B", cargo: "暗号文" }, () => pk.move(PX.B, LY, 600, stage2));
      push("Bさんが同じ共通鍵で復号する", { pk: "B", cargo: "", bMsg: "平文に復号" });
    } else {
      push("Bさんが鍵ペア（公開鍵と秘密鍵）を作る", { b: ["pub", "sec"] });
      push("Bさんが公開鍵を公開する（インターネットで送る）", { pk: "mid", cargo: "pub" }, () => { render2({ ...s, pk: "B", cargo: "pub" }); return pk.move(PX.mid, LY, 700, stage2); });
      push("アヤシイも公開鍵を手に入れた（公開しているので問題ない）", { pk: "mid", cargo: "pub", t: ["pub"], say: "公開鍵を手に入れたぞ", mood: "happy" });
      push("Aさんが「Bの公開鍵」を受け取る", { pk: "A", cargo: "", a: ["pub"], t: ["pub"] }, () => pk.move(PX.A, LY, 600, stage2));
      push("AさんがBの公開鍵で暗号化する", { aMsg: "暗号文" });
      push("パケが暗号文を運ぶ", { pk: "mid", cargo: "暗号文", aMsg: "" }, () => { render2({ ...s, cargo: "暗号文", aMsg: "" }); return pk.move(PX.mid, LY, 700, stage2); });
      push("アヤシイは公開鍵で開けようとするが、復号できない", { say: "公開鍵では開かない…", mood: "sad" });
      push("暗号文がBさんに届く", { pk: "B", cargo: "暗号文" }, () => pk.move(PX.B, LY, 600, stage2));
      push("Bさんが自分の秘密鍵で復号する（秘密鍵は一度も外に出ていない）", { pk: "B", cargo: "", bMsg: "平文に復号" });
    }
    return steps;
  }
  const ctl2 = document.createElement("div"); ctl2.className = "panel"; left.appendChild(ctl2);
  ctl2.innerHTML = `<div class="row"><span>方式</span><span data-o="mode"></span></div><div class="row" data-o="viaRow" style="margin-top:8px"><span>共通鍵の渡し方</span><span data-o="via"></span></div>`;
  const reb2 = k => { stage2.setSteps(steps2()); ctl2.querySelector('[data-o="viaRow"]').style.display = st.mode === "sym" ? "" : "none"; simEvent(meta.id, "operate", { k, v: st[k] }); };
  seg(ctl2.querySelector('[data-o="mode"]'), "方式", [["sym", "共通鍵"], ["pub", "公開鍵"]], st.mode, v => { st.mode = v; reb2("mode"); });
  seg(ctl2.querySelector('[data-o="via"]'), "渡し方", [["net", "通信で送る"], ["hand", "直接渡す"]], st.via, v => { st.via = v; reb2("via"); });
  const unlock2 = lockStage(obs2);

  const leg = legend(["packet", "thief"]); left.appendChild(leg);
  leg.querySelectorAll("span")[0].innerHTML = "<b>パケ</b> … インターネットを流れるデータ。背中に乗っているものが実際に流れる中身（鍵や暗号文）";
  leg.querySelectorAll("span")[1].innerHTML = "<b>アヤシイ</b> … 通信路を盗み見てコピーする架空の攻撃者。流れたものは何でもコピーできるが、流れていないもの（秘密鍵）は手に入らない";
  note(left, "鍵の形の絵は「暗号化・復号に使うデータ（数値）」を表します。現実の鍵と違い、コピーしても元の鍵は手元に残るので、盗まれたことに気づきにくい点に注意。公開鍵暗号方式では、公開鍵が本人のものかを確かめるために認証局（CA）のデジタル証明書も使われます（ここでは省略）。");

  // ================= おもちゃの公開鍵暗号（右列） =================
  const toyP = document.createElement("div"); toyP.className = "panel"; right.appendChild(toyP);
  toyP.innerHTML = `<h3 style="margin-top:0">おもちゃの数で見る公開鍵暗号 <span class="tag warm">教育用のおもちゃ</span></h3>
    <p class="muted" style="font-size:13px;margin:.2em 0">RSA暗号という方式の考え方を、とても小さな数でまねたもの。共通テストでこの計算は出ません。「公開鍵で閉じた（暗号化した）ものは秘密鍵でしか開かない」ことを数で確かめるためのものです。</p>
    <label class="field">鍵ペアの例<select data-k="toy" style="min-height:40px">${TOY.map((t, i) => `<option value="${i}">p=${t.p}, q=${t.q}（n=${t.p * t.q}）</option>`).join("")}</select></label>
    <label class="field">送りたい数（平文）m：<b data-o="m"></b><input type="range" min="2" max="54" value="${st.m}" data-k="m" aria-label="平文の数"></label>
    <div class="callout" data-o="calc"></div>`;
  function paintToy() {
    const t = TOY[st.toy], n = t.p * t.q, sl = toyP.querySelector('[data-k="m"]'); sl.max = n - 1; if (st.m > n - 1) st.m = n - 1; sl.value = st.m;
    const c = modpow(st.m, t.e, n), back = modpow(c, t.d, n), wrong = modpow(c, t.e, n);
    stat("おもちゃRSA m→c→復号", `${st.m} → ${c} → ${back}`);
    toyP.querySelector('[data-o="m"]').textContent = st.m;
    toyP.querySelector('[data-o="calc"]').innerHTML = `<span style="color:var(--ok);font-weight:700">Bの公開鍵</span>（e, n）＝（${t.e}, ${n}） … みんなに公開<br>
      <span style="color:var(--ng);font-weight:700">Bの秘密鍵</span>（d, n）＝（${t.d}, ${n}） … Bだけが持つ<br>
      <span class="mono">暗号化（Aが公開鍵で）：${st.m}<sup>${t.e}</sup> を ${n} で割った余り ＝ <b>${c}</b></span><br>
      <span class="mono">復号（Bが秘密鍵で）：${c}<sup>${t.d}</sup> を ${n} で割った余り ＝ <b style="color:var(--ok)">${back}</b> ${back === st.m ? "← 元に戻った" : ""}</span><br>
      <span class="mono">アヤシイが公開鍵で開けようとすると：${c}<sup>${t.e}</sup> を ${n} で割った余り ＝ <b style="color:var(--ng)">${wrong}</b>${wrong === st.m ? "（この数ではたまたま一致。ほかの数でも試そう）" : " ← 元に戻らない"}</span>
      <p class="muted" style="font-size:12.5px;margin:.4em 0 0">秘密鍵 d は、n を素因数分解して p＝${t.p}, q＝${t.q} を知ると計算できる。実際の n は600桁以上の数で、分解に現実的でない時間がかかるため秘密鍵を求められない。</p>`;
  }
  toyP.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; st[k] = +e.target.value; paintToy(); simEvent(meta.id, "operate", { k, v: st[k] }); if (cycIdx === 5) { cyc.set(6); cycIdx = 6; } });
  toyP.addEventListener("change", e => { if (e.target.dataset.k === "toy") { st.toy = +e.target.value; paintToy(); } });
  paintToy();

  // ================= ミッション（条件変更の段階から） =================
  const msHost = document.createElement("div"); msHost.hidden = true; right.insertBefore(msHost, toyP);
  const MS = missionPanel(msHost, meta.id, [
    { id: "count", title: "鍵の数を見積もれ", goal: "スライダーにない人数でも計算できる？ 下の人数で、<b>共通鍵方式</b>と<b>公開鍵方式</b>の鍵の数を答えよう。（外れ1回−25）", stars: [50, 75, 100] },
    { id: "hybrid", title: "https の鍵プラン", goal: "AさんがBさんに大きなファイルを速く安全に送る（SSL/TLS の考え方）。3つの場面で使う鍵を選んで「決定」。（1回目で全問正解なら100点・やり直し1回−20）", stars: [40, 80, 100] },
  ]);
  const NN = 15 + Math.floor(Math.random() * 46), KOPT = [["", "選ぶ"], ["c", "共通鍵"], ["ap", "Aの公開鍵"], ["as", "Aの秘密鍵"], ["bp", "Bの公開鍵"], ["bs", "Bの秘密鍵"]];
  const HQ = [["ファイル本体を暗号化する鍵", "c"], ["その共通鍵をBさんへ送るとき、共通鍵を暗号化する鍵", "bp"], ["Bさんが共通鍵を取り出す（復号する）鍵", "bs"]];
  let failC = 0, tryH = 0;
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  mc.innerHTML = `<div class="eyebrow">ミッションの操作</div>
    <div style="font-size:14px">人数 <b>${NN}人</b>（全員が互いに秘密のやりとりをする）</div>
    <div class="row" style="gap:8px;margin-top:4px"><label class="field">共通鍵 <input type="number" min="0" data-mc="sym" style="width:6em;min-height:44px" aria-label="共通鍵方式の鍵の数"> 個</label>
    <label class="field">公開鍵方式 <input type="number" min="0" data-mc="pub" style="width:6em;min-height:44px" aria-label="公開鍵方式の鍵の数"> 個</label><button class="btn sm" data-m="count" style="min-height:44px">決定</button></div>
    <div style="margin-top:10px;display:grid;gap:6px">${HQ.map(([q], i) => `<label class="field" style="font-size:14px">${i + 1}. ${q}<select data-hq="${i}" style="min-height:44px;display:block">${KOPT.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`).join("")}</div>
    <button class="btn sm" data-m="hybrid" style="min-height:44px;margin-top:6px">決定</button>`;
  mc.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return;
    if (m === "count") {
      const a = +mc.querySelector('[data-mc="sym"]').value, b = +mc.querySelector('[data-mc="pub"]').value, ok1 = a === NN * (NN - 1) / 2, ok2 = b === 2 * NN;
      if (ok1 && ok2) MS.report("count", 100 - 25 * failC, `${NN}人：共通鍵 ${a}・公開鍵方式 ${b}（外れ${failC}回）`);
      else { failC++; MS.report("count", 0, `${NN}人：${ok1 ? "共通鍵は正しい" : "共通鍵がちがう"}・${ok2 ? "公開鍵方式は正しい" : "公開鍵方式がちがう"}`); }
    } else {
      const sel = HQ.map((_, i) => mc.querySelector(`[data-hq="${i}"]`).value);
      if (sel.some(v => !v)) return;
      const ok = sel.filter((v, i) => v === HQ[i][1]).length;
      MS.report("hybrid", ok === 3 ? 100 - 20 * tryH : Math.round(ok * 15 - 10 * tryH), `${ok}/3 正しい（${tryH + 1}回目）`); tryH++;
    }
    simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ================= 学習サイクル =================
  const flow = document.createElement("div"); right.insertBefore(flow, msHost);
  (async () => {
    guide(flow, "クラスの<b>10人</b>が、だれとだれの間でも他の人に読まれずにやりとりしたい。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "共通鍵暗号方式で、10人全員が互いに秘密のやりとりをするのに必要な鍵の数は？",
      choices: ["10個", "20個", "45個", "100個"], answer: 2, k: ["k-sec-key-count", "k-sec-symmetric-key"] };
    await ask(flow, P1); unlock1();
    cyc.set(1); cycIdx = 1;
    guide(flow, "左の「実験1」で ▶ を押し、1人ずつ加わるたびに鍵がいくつ増えるか見よう。");
    stage1.setSteps(steps1());
    await waitStage(stage1); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "k人目が加わると、すでにいる k−1 人それぞれと別の鍵が要る。合計 0＋1＋2＋…＋9 ＝ 45 ＝ 10×9÷2。公開鍵方式は1人2個で 20個。");
    await ask(flow, { simId: meta.id, type: "reason", q: "共通鍵暗号方式で、相手ごとに別の鍵が必要なのはなぜ？",
      choices: ["同じ鍵を何人もで使い回すと、その鍵を持つ他の人にも中身を読まれてしまうから", "鍵は1回しか使えないから", "暗号化が遅くなるから", "公開鍵がないと送れないから"], answer: 0,
      why: "共通鍵は暗号化にも復号にも使える。2人だけの秘密にするには、その2人だけが持つ鍵が必要。だから組の数 n(n−1)/2 だけ鍵が要り、それぞれ安全に渡す必要がある。", k: ["k-sec-key-count"] });
    guide(flow, "次は「実験2」。共通鍵を<b>通信で送る</b>とどうなる？ 公開鍵方式も試す前に予測しよう。");
    const P2 = { simId: meta.id, type: "predict", q: "公開鍵暗号方式で AさんがBさんに秘密の文を送るとき、Aさんが暗号化に使う鍵は？",
      choices: ["Aさんの秘密鍵", "Aさんの公開鍵", "Bさんの公開鍵", "Bさんの秘密鍵"], answer: 2, k: ["k-sec-public-key"] };
    await ask(flow, P2); unlock2();
    stage2.setSteps(steps2());
    guide(flow, "「共通鍵・通信で送る」→「共通鍵・直接渡す」→「公開鍵」の順に ▶ で比べよう（方式を切り替えると最初から）。最後まで見ると次へ進む。");
    const seen = new Set(); await new Promise(res => { const t = setInterval(() => { if (stage2.steps.length && stage2.i >= stage2.steps.length) seen.add(st.mode); if (seen.has("pub")) { clearInterval(t); res(); } }, 300); });
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P2, "受信者Bさんの公開鍵で暗号化し、Bさんが自分の秘密鍵で復号する。秘密鍵は通信路を一度も流れないので、アヤシイは手に入れられない。");
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "公開鍵をだれに知られても（アヤシイに渡っても）問題ない理由として最も適切なものは？",
      choices: ["公開鍵は時間がたつと使えなくなるから", "公開鍵で暗号化したデータは、対応する秘密鍵でしか復号できないから", "公開鍵は暗号化にも復号にも使えるから", "公開鍵は共通鍵より長いから"], answer: 1,
      why: "公開鍵は「閉める専用」、秘密鍵は「開ける専用」の組。閉める鍵を持っていても開けられないので、公開鍵は安心して配れる＝鍵の受け渡しの問題が解決する。", k: ["k-sec-public-key"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：実験1の人数を変えたり、下の「おもちゃの数」で平文や鍵ペアを変えたりして、公開鍵で閉じたものが秘密鍵でだけ戻ることを確かめよう。");
    await ask(flow, { simId: meta.id, type: "apply", q: "Webの暗号化通信（https / SSL/TLS）では、データ本体は共通鍵暗号方式で暗号化し、その共通鍵を公開鍵暗号方式で相手に送る。このように組み合わせる理由として最も適切なものは？",
      choices: ["共通鍵暗号方式は処理が速く、公開鍵暗号方式は鍵を安全に受け渡せるから", "公開鍵暗号方式のほうが処理が速いから", "共通鍵暗号方式だけでは暗号化できないから", "2回暗号化すると鍵が不要になるから"], answer: 0,
      why: "共通鍵方式は高速だが鍵の受け渡しが課題。公開鍵方式は受け渡しが容易だが処理に時間がかかる。速い共通鍵で本体を、公開鍵で共通鍵だけを送れば両方の長所を使える。", k: ["k-sec-hybrid"] });
    cyc.set(8); cycIdx = 8;
    related(flow, [["k-sec-public-key", "公開鍵暗号方式の問題"], ["k-sec-symmetric-key", "共通鍵暗号方式の問題"], ["k-sec-key-count", "鍵の数の問題"]]);
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  paint1(); render1(0); stage1.setSteps(steps1()); render2(S0); stage2.setSteps(steps2());
  return { destroy() { stage1.destroy(); stage2.destroy(); } };
}

// knowledge ids:
// k-sec-symmetric-key 共通鍵暗号方式：暗号化と復号に同じ鍵。事前に安全な受け渡しが必要。高速 [textbook: k-symmetric-key]
// k-sec-public-key    公開鍵暗号方式：受信者の公開鍵で暗号化し、受信者の秘密鍵で復号。公開鍵は配ってよい [textbook: k-public-key]
// k-sec-key-count     必要な鍵の数：n人で共通鍵 n(n−1)/2 個、公開鍵方式 2n 個
// k-sec-hybrid        SSL/TLS などの組合せ：本体は共通鍵、共通鍵の受け渡しに公開鍵 [textbook: k-ssl-tls]
