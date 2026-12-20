// 情報セキュリティの3要素（機密性・完全性・可用性）：架空の学校システムで対策を入れ、1か月の出来事で効果を比べる。脆弱性が生じる原因も見る。
import { createStage, tween } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { svgEl, actor, worldNote, related, lockStage } from "./_sec.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "sec-cia", title: "機密性・完全性・可用性：対策の効き目を比べる", unit: { major: "情報社会", middle: "情報セキュリティ" },
  knowledge: ["k-sec-cia", "k-sec-countermeasure", "k-sec-vuln-cause"], level: 2, threeD: false,
  summary: "架空の「ミライ高校 学習ポータル」で1か月に起きる10の出来事を、対策なし・対策ありで比べる。どの対策が漏えい・改ざん・停止のどれを防ぐのか、そして被害の原因（脆弱性）がどこにあったのかを確かめる。",
};

const CM = [
  ["enc", "暗号化", "通信や保存データを暗号化する"],
  ["ac", "アクセス制御", "権限・公開範囲を正しく設定する"],
  ["mfa", "多要素認証", "強いパスワード＋所持・生体の要素"],
  ["upd", "更新プログラム", "OS・ソフトを最新にして脆弱性をふさぐ"],
  ["av", "ウイルス対策", "マルウェアを検出・駆除する"],
  ["filt", "フィルタリング", "不審なサイト・メールを遮断する"],
  ["fw", "ファイアウォール", "許可していない外部からの通信を拒否する"],
  ["edu", "セキュリティ教育", "だましの手口や扱い方を教える"],
  ["bk", "バックアップ", "定期的にデータの複製を別に保存する"],
  ["dup", "二重化・増強", "サーバを2台にする・処理能力を増やす"],
];
const CMN = Object.fromEntries(CM.map(c => [c[0], c[1]]));
const CIA = { C: ["機密性", "var(--info)", "漏えい"], I: ["完全性", "var(--warm)", "改ざん・破損"], A: ["可用性", "var(--ng)", "停止"] };
// who: thief=攻撃者 / human=人のミス / fail=故障・過負荷
const INC = [
  { t: "公衆Wi-Fiから送った成績データを盗聴される", cause: "暗号化していない通信", who: "thief", cia: "C", block: ["enc"], mit: [] },
  { t: "名簿ファイルが「だれでも閲覧可」になっていた", cause: "設定ミス", who: "human", cia: "C", block: ["ac"], mit: [] },
  { t: "先生のパスワード「1234」が破られ、成績を書き換えられる", cause: "弱いパスワード", who: "thief", cia: "I", block: ["mfa"], mit: ["bk"] },
  { t: "古いソフトの脆弱性からランサムウェアが侵入し、ファイルが使えなくなる", cause: "未更新のソフトウェア", who: "thief", cia: "A", block: ["upd", "av"], mit: ["bk"] },
  { t: "「システム管理者です」という電話で、事務職員がパスワードを教えてしまう", cause: "ソーシャルエンジニアリング（人の心理の隙）", who: "thief", cia: "C", block: ["edu", "mfa"], mit: [] },
  { t: "生徒が不審なサイトから、情報を盗むマルウェア入りのファイルを開く", cause: "人的ミス", who: "human", cia: "C", block: ["filt", "av"], mit: [] },
  { t: "外部から、使っていない通信の入口を通ってサーバへ侵入し、データを書き換える", cause: "不要な通信を許す設定", who: "thief", cia: "I", block: ["fw"], mit: ["bk"] },
  { t: "サーバのディスクが故障する", cause: "機器の故障（攻撃ではない）", who: "fail", cia: "A", block: ["dup"], mit: ["bk"] },
  { t: "先生が誤って成績ファイルを古い内容で上書き保存する", cause: "人的ミス", who: "human", cia: "I", block: [], mit: ["bk"] },
  { t: "合格発表の日にアクセスが集中し、サーバが応答しなくなる", cause: "処理能力の不足（過負荷）", who: "fail", cia: "A", block: ["dup"], mit: [] },
];
const outcome = (e, on) => { const b = e.block.find(k => on[k]); if (b) return { r: "block", by: b, dmg: 0 }; const m = e.mit.find(k => on[k]); if (m) return { r: "mit", by: m, dmg: 1 }; return { r: "hit", dmg: 3 }; };

export function mount(el, ctx = {}) {
  const on = Object.fromEntries(CM.map(c => [c[0], false]));
  let budget = false;
  const runs = []; // {label, keys, C, I, A}
  el.innerHTML = `<div class="eyebrow">体験 · セキュリティ</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  el.appendChild(worldNote());
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);
  let cycIdx = 0;

  // ---------- canvas ----------
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = svgEl("svg", { viewBox: "0 0 560 300", role: "img", "aria-label": "学校システムに起きる出来事と対策" }, cv);
  const gBg = svgEl("g", {}, svg), gAct = svgEl("g", {}, svg), gTok = svgEl("g", {}, svg);
  const thief = actor(gAct, "thief", { size: 54, x: 50, y: 200, title: "アヤシイ" });
  const guard = actor(gAct, "guard", { size: 46, x: 360, y: 262, title: "ケイビ" });
  function render(s) {
    const e = s.i != null ? INC[s.i] : null, o = e ? s.o : null;
    const dmg = s.dmg || { C: 0, I: 0, A: 0 }, mx = 12;
    let h = `<rect x="300" y="96" width="120" height="110" rx="12" fill="${o && s.res && o.r !== "block" ? "var(--ng-soft)" : "var(--surface2)"}" stroke="var(--line)" stroke-width="1.5"/>
      <text x="360" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">ミライ高校</text><text x="360" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">学習ポータル</text>
      <text x="360" y="160" text-anchor="middle" font-size="11" fill="var(--ink2)">成績・名簿・時間割</text>`;
    if (on.dup) h += `<rect x="306" y="186" width="108" height="14" rx="4" fill="var(--ok-soft)" stroke="var(--ok)"/><text x="360" y="197" text-anchor="middle" font-size="10" fill="var(--ok)">予備サーバあり</text>`;
    // CIA メーター
    Object.entries(CIA).forEach(([k, [n, c]], j) => { const y = 64 + j * 52, v = dmg[k];
      h += `<text x="440" y="${y}" font-size="12.5" font-weight="700" fill="${c}">${n}の被害</text><rect x="440" y="${y + 6}" width="112" height="12" rx="6" fill="var(--surface2)"/><rect x="440" y="${y + 6}" width="${Math.min(112, 112 * v / mx)}" height="12" rx="6" fill="${c}"/><text x="552" y="${y}" text-anchor="end" font-size="12" fill="var(--ink)">${v}</text>`; });
    if (e) {
      h += `<text x="8" y="22" font-size="13.5" font-weight="700" fill="var(--ink)">出来事 ${s.i + 1}/10</text><foreignObject x="8" y="28" width="420" height="44"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:13px;line-height:1.35;color:var(--ink)">${e.t}</div></foreignObject>
        <text x="8" y="90" font-size="12" fill="var(--ink2)">原因：<tspan fill="var(--warm)" font-weight="700">${e.cause}</tspan></text>`;
      // 防御ライン（この出来事に効く対策）
      const rel = [...e.block, ...e.mit];
      rel.forEach((k, j) => { const act = on[k], isB = e.block.includes(k), y = 112 + j * 30;
        h += `<rect x="190" y="${y}" width="98" height="24" rx="6" fill="${act ? (isB ? "var(--ok-soft)" : "var(--info-soft)") : "transparent"}" stroke="${act ? (isB ? "var(--ok)" : "var(--info)") : "var(--line)"}" stroke-dasharray="${act ? "" : "4 3"}"/><text x="239" y="${y + 16}" text-anchor="middle" font-size="11.5" fill="${act ? "var(--ink)" : "var(--ink2)"}">${CMN[k]}${act ? "" : "（なし）"}</text>`; });
      if (!rel.length) h += `<text x="239" y="130" text-anchor="middle" font-size="11" fill="var(--ink2)">直接防ぐ対策なし</text>`;
      if (s.res) {
        const [n, c, word] = CIA[e.cia];
        const txt = o.r === "block" ? `${CMN[o.by]}で防いだ（${n}を守った）` : o.r === "mit" ? `被害は出たが${CMN[o.by]}で${o.by === "bk" ? "正しいデータに戻せた" : "被害を小さくできた"}（${n}の被害 小）` : `${word}！（${n}が損なわれた）`;
        h += `<rect x="8" y="250" width="${Math.min(330, [...txt].length * 13.2 + 20)}" height="34" rx="8" fill="var(--surface)" stroke="${o.r === "hit" ? "var(--ng)" : o.r === "mit" ? "var(--info)" : "var(--ok)"}" stroke-width="2"/><text x="18" y="272" font-size="13" font-weight="700" fill="${o.r === "hit" ? "var(--ng)" : o.r === "mit" ? "var(--info)" : "var(--ok)"}">${txt}</text>`;
      }
    } else h += `<text x="8" y="24" font-size="13" fill="var(--ink2)">▶ で1か月を始める（左上に出来事、中央に効く対策が出る）</text>`;
    gBg.innerHTML = h;
    const tx = s.tx ?? 50;
    thief.show(!!e && e.who === "thief"); thief.at(tx, 214); thief.mood(s.res ? (o.r === "hit" ? "happy" : "sad") : "normal");
    gTok.innerHTML = e && e.who !== "thief" ? `<g transform="translate(${tx} 196)"><rect x="-40" y="-16" width="80" height="32" rx="16" fill="${e.who === "fail" ? "var(--surface2)" : "var(--warm-soft)"}" stroke="${e.who === "fail" ? "var(--ink2)" : "var(--warm)"}"/><text x="0" y="5" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${e.who === "fail" ? "故障・過負荷" : "人のミス"}</text></g>` : "";
    guard.show(on.ac || on.mfa); guard.mood(s.res && o.r === "block" && (o.by === "ac" || o.by === "mfa") ? "happy" : "normal");
  }
  const logBox = document.createElement("div"); logBox.className = "panel"; logBox.style.marginTop = "8px";
  function paintLog(L) {
    const cnt = r => L.filter(x => x.o.r === r).length, dm = k => L.reduce((a, x) => a + (INC[x.i].cia === k ? x.o.dmg : 0), 0);
    stat("出来事", `${L.length} / ${INC.length} 件`); stat("防いだ", cnt("block") + " 件"); stat("軽減", cnt("mit") + " 件"); stat("被害数", cnt("hit") + " 件");
    stat("被害 機密/完全/可用", `${dm("C")} / ${dm("I")} / ${dm("A")}`); stat("導入した対策", `${Object.values(on).filter(Boolean).length} / ${CM.length} 個`);
    logBox.innerHTML = L.length ? `<ol style="font-size:13px;margin:0;padding-left:1.8em">${L.map(x => { const e = INC[x.i], [n, c] = CIA[e.cia];
      return `<li style="margin:3px 0">${e.t} <span class="tag" style="color:${c}">${n}</span> <span class="tag warm">原因：${e.cause}</span> → ${x.o.r === "block" ? `<span class="tag ok">防いだ（${CMN[x.o.by]}）</span>` : x.o.r === "mit" ? `<span class="tag info">軽減（${CMN[x.o.by]}）</span>` : `<span class="tag ng">被害</span>`}</li>`; }).join("")}</ol>` : `<span class="muted">出来事の記録がここにたまる</span>`;
  }
  const obs = document.createElement("div"); left.appendChild(obs); left.appendChild(logBox);
  const stage = createStage(obs, { reset() { render({}); paintLog([]); }, steps: [] });
  function buildSteps() {
    const snap = { ...on }, keys = CM.map(c => c[0]).filter(k => snap[k]), steps = []; let scored = false;
    let dmg = { C: 0, I: 0, A: 0 }, L = [];
    INC.forEach((e, i) => {
      const o = outcome(e, snap), d0 = { ...dmg }, d1 = { ...dmg, [e.cia]: dmg[e.cia] + o.dmg }, L0 = L, L1 = [...L, { i, o }];
      const stopX = o.r === "block" ? 140 : 280;
      steps.push({ label: `出来事${i + 1}：${e.t}`, run: async () => { render({ i, o, dmg: d0, tx: 40 }); paintLog(L0); await tween(500, p => render({ i, o, dmg: d0, tx: 40 + 100 * p }), stage); }, snap: () => { render({ i, o, dmg: d0, tx: 140 }); paintLog(L0); } });
      const fin = () => { render({ i, o, dmg: d1, tx: stopX, res: true }); paintLog(L1); if (i === INC.length - 1) { record(keys, d1); if (!scored) { scored = true; missionMonth(keys, d1); } } };
      steps.push({ label: o.r === "block" ? `${CMN[o.by]}が防いだ` : o.r === "mit" ? `被害は出たが${CMN[o.by]}で軽減` : `対策がなく被害（${CIA[e.cia][2]}）`,
        run: async () => { if (o.r !== "block") await tween(400, p => render({ i, o, dmg: d0, tx: 140 + (stopX - 140) * p }), stage); fin(); }, snap: fin });
      dmg = d1; L = L1;
    });
    return steps;
  }
  function record(keys, d) {
    const label = keys.length ? keys.map(k => CMN[k]).join("・") : "対策なし";
    const ex = runs.find(r => r.label === label); if (ex) Object.assign(ex, d); else runs.push({ label, keys, ...d });
    paintCompare();
  }

  const leg = legend(["thief", "guard"]); left.appendChild(leg);
  leg.querySelectorAll("span")[0].innerHTML = "<b>アヤシイ</b> … 攻撃者による出来事（架空）。「人のミス」「故障・過負荷」の札は攻撃者がいない出来事";
  leg.querySelectorAll("span")[1].innerHTML = "<b>ケイビ</b> … アクセス制御・認証の対策を入れたときだけ立つ。許可のない操作を止める";
  note(left, "被害の点数は比べるための目安（防いだ0・軽減1・被害3）で、実際の損害額などではありません。1つの出来事は主に損なわれる要素1つで分類しています。バックアップは、壊れたり書き換えられたりしたデータを正しい状態に戻せる点で完全性の対策として扱っています（早く使える状態に戻す点では可用性にも役立ちます）。");

  // ---------- 対策パネル ----------
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">対策を入れる</h3>
    <label style="display:flex;gap:8px;align-items:center;min-height:40px;font-size:14px"><input type="checkbox" data-b="1" style="width:22px;height:22px"> 予算あり（対策は4つまで）</label>
    <div data-o="list" style="display:grid;gap:4px"></div><div data-o="cmp"></div>`;
  function paintList() {
    const n = Object.values(on).filter(Boolean).length;
    ctl.querySelector('[data-o="list"]').innerHTML = CM.map(([k, nm, d]) => `<label style="display:flex;gap:8px;align-items:center;min-height:44px;font-size:14px;border:1px solid var(--line);border-radius:8px;padding:4px 8px">
      <input type="checkbox" data-k="${k}" ${on[k] ? "checked" : ""} ${budget && !on[k] && n >= 4 ? "disabled" : ""} style="width:22px;height:22px;flex:none"><span><b>${nm}</b><br><span class="muted" style="font-size:12px">${d}</span></span></label>`).join("");
  }
  function paintCompare() {
    ctl.querySelector('[data-o="cmp"]').innerHTML = runs.length ? `<div class="eyebrow" style="margin-top:10px">1か月の結果の比較（被害の点数）</div><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:12.5px"><tr><th style="text-align:left">対策</th><th style="color:var(--info)">機密性</th><th style="color:var(--warm)">完全性</th><th style="color:var(--ng)">可用性</th><th>合計</th></tr>
      ${runs.map(r => `<tr style="border-top:1px solid var(--line)"><td>${r.label}</td>${["C", "I", "A"].map(k => `<td style="text-align:center">${r[k]}</td>`).join("")}<td style="text-align:center;font-weight:700">${r.C + r.I + r.A}</td></tr>`).join("")}</table></div>` : "";
  }
  ctl.addEventListener("change", e => {
    if (e.target.dataset.b) { budget = e.target.checked; if (budget) { let n = 0; CM.forEach(([k]) => { if (on[k] && ++n > 4) on[k] = false; }); } }
    else { const k = e.target.dataset.k; if (!k) return; on[k] = e.target.checked; }
    paintList(); stage.setSteps(buildSteps()); simEvent(meta.id, "operate", { k: e.target.dataset.k || "budget", v: e.target.checked });
    if (cycIdx === 1) { cyc.set(2); cycIdx = 2; }
  });
  paintList();

  // ---------- ミッション（条件変更の段階から） ----------
  const msHost = document.createElement("div"); msHost.hidden = true; right.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "budget4", title: "予算4つで最小被害", goal: "対策を<b>ちょうど4つ</b>選んで1か月を最後まで見る。被害の合計が少ないほど高得点。（理論上の最小との差1点ごと−12・やり直し1回−4）", stars: [50, 80, 100] },
    { id: "balance3", title: "3つでCIAを全部守る", goal: "対策を<b>ちょうど3つ</b>だけ。機密性・完全性・可用性の<b>いちばん大きい被害</b>をできるだけ小さく（どれか1つを見捨てない）。同じなら合計も小さく。（最大の差1点−15・合計の差1点−6・やり直し1回−4）", stars: [50, 80, 100] },
  ]);
  const KEYS = CM.map(c => c[0]);
  const evalSet = ks => { const o = Object.fromEntries(ks.map(k => [k, true])), d = { C: 0, I: 0, A: 0 }; INC.forEach(e => d[e.cia] += outcome(e, o).dmg); return d; };
  const combos = (n, st = 0, cur = [], out = []) => { if (cur.length === n) { out.push(cur); return out; } for (let i = st; i < KEYS.length; i++) combos(n, i + 1, [...cur, KEYS[i]], out); return out; };
  const tot = d => d.C + d.I + d.A, mxd = d => Math.max(d.C, d.I, d.A);
  const BEST4 = Math.min(...combos(4).map(ks => tot(evalSet(ks)))), cost3 = d => 15 * mxd(d) + 6 * tot(d), BEST3 = Math.min(...combos(3).map(ks => cost3(evalSet(ks))));
  const tries = { 4: 0, 3: 0 };
  function missionMonth(keys, d) {
    if (msHost.hidden) return;
    if (keys.length === 4) { MS.report("budget4", 100 - 12 * (tot(d) - BEST4) - 4 * tries[4], `合計 ${tot(d)}点（${keys.map(k => CMN[k]).join("・")}）`); tries[4]++; }
    else if (keys.length === 3) { MS.report("balance3", 100 - (cost3(d) - BEST3) - 4 * tries[3], `最大 ${mxd(d)}点・合計 ${tot(d)}点（機${d.C}・完${d.I}・可${d.A}）`); tries[3]++; }
  }

  // ---------- 学習サイクル ----------
  const flow = document.createElement("div"); right.insertBefore(flow, ctl);
  const unlock = lockStage(obs);
  const hasRun = f => runs.some(f);
  (async () => {
    guide(flow, "ミライ高校の学習ポータルには、まだ何の対策もない。校長先生は「とりあえず<b>暗号化</b>だけ入れれば安心だろう」と言っている。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "暗号化だけを入れた。10の出来事のうち、防げるようになるのはどれ？",
      choices: ["公衆Wi-Fiでの成績データの盗聴（漏えい）", "サーバのディスク故障（停止）", "ランサムウェアでファイルが使えなくなる（停止）", "誤って成績ファイルを上書き（破損）"], answer: 0, k: ["k-sec-cia", "k-sec-countermeasure"] };
    await ask(flow, P1); unlock();
    cyc.set(1); cycIdx = 1;
    guide(flow, "まず対策なしのまま ▶ で1か月を最後まで見よう（対策前）。次に「暗号化」だけにチェックを入れて、もう一度最後まで見て比べよう。");
    await new Promise(res => { const t = setInterval(() => { if (hasRun(r => !r.keys.length) && hasRun(r => r.keys.includes("enc"))) { clearInterval(t); res(); } }, 300); });
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "暗号化で防げたのは盗聴による漏えい（機密性）だけ。故障・ランサムウェア・誤上書きには効かない。");
    await ask(flow, { simId: meta.id, type: "reason", q: "暗号化を入れても、サーバ故障による停止は防げなかった。その理由として最も適切なものは？",
      choices: ["暗号化の鍵が短かったから", "暗号化は「許可のない人に読まれない」ようにする機密性の対策で、「使いたいときに使える」可用性は別の対策（二重化など）が必要だから", "暗号化するとサーバが重くなるから", "故障は攻撃ではないので、どんな対策も効かないから"], answer: 1,
      why: "対策にはそれぞれ守る要素がある。停止（可用性）には二重化・増強、改ざんや破損（完全性）にはアクセス制御・バックアップ、漏えい（機密性）には暗号化・アクセス制御など。", k: ["k-sec-cia"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "対策と、主に守る要素の組み合わせとして最も適切なものは？（シミュで試して確かめてよい）",
      choices: ["二重化 → 可用性　アクセス制御 → 機密性　バックアップ → 完全性", "二重化 → 機密性　アクセス制御 → 可用性　バックアップ → 完全性", "二重化 → 完全性　アクセス制御 → 機密性　バックアップ → 可用性", "二重化 → 可用性　アクセス制御 → 完全性　バックアップ → 機密性"], answer: 0,
      why: "二重化（予備のサーバ）は止まらず使い続けるため＝可用性。アクセス制御は許可された人だけが見られるようにする＝機密性。バックアップは壊れた・書き換えられたデータを正しい状態に戻す＝完全性。", k: ["k-sec-cia", "k-sec-countermeasure"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：「予算あり（4つまで）」にチェックし、被害の合計ができるだけ小さくなる4つを選ぼう。出来事の「原因」（脆弱性）を見ると選びやすい。");
    await new Promise(res => { const t = setInterval(() => { if (hasRun(r => r.keys.length >= 3)) { clearInterval(t); res(); } }, 300); });
    cyc.set(6); cycIdx = 6;
    await ask(flow, { simId: meta.id, type: "apply", q: "ある学校で、OSの更新を長い間止めていたパソコンが、すでに修正方法が公開されている脆弱性をつくマルウェアに感染した。原因と、最も根本的な対策の組み合わせは？",
      choices: ["原因：ソフトウェアの脆弱性が修正されないまま残っていた／対策：更新プログラムを適用する", "原因：通信が暗号化されていなかった／対策：暗号化する", "原因：バックアップがなかった／対策：バックアップを取る", "原因：サーバが1台だった／対策：二重化する"], answer: 0,
      why: "脆弱性（セキュリティホール）は修正プログラムを適用するまで残り続ける。更新で穴をふさぐのが根本対策。バックアップは被害後に戻す手段で、感染そのものは防がない。", k: ["k-sec-vuln-cause"] });
    cyc.set(8); cycIdx = 8;
    related(flow, [["k-sec-cia", "情報セキュリティの3要素の問題"], ["k-sec-countermeasure", "対策の選び方の問題"], ["k-sec-vuln-cause", "脆弱性・原因の問題"]]);
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  stage.setSteps(buildSteps());
  return { destroy() { stage.destroy(); } };
}

// knowledge ids:
// k-sec-cia            情報セキュリティの3要素：機密性（許可された人だけ）・完全性（改ざん・破壊されない）・可用性（いつでも使える） [textbook: k-cia, k-confidentiality, k-integrity, k-availability]
// k-sec-countermeasure 対策と要素の対応：暗号化・アクセス制御→機密性、バックアップ→完全性、二重化・増強→可用性 など [textbook: k-firewall, k-content-filtering, k-software-update]
// k-sec-vuln-cause     脆弱性・被害の原因：未更新ソフト、弱いパスワード、設定ミス、人的ミス・ソーシャルエンジニアリング、故障・過負荷 [textbook: k-social-engineering, k-malware]
