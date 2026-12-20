// アクセス権（アクセス制御）と最小権限：認証のあとで「何をしてよいか」を決める。権限の与えすぎ・絞りすぎを比べる。
import { createStage, tween } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { svgEl, actor, worldNote, related, balloon, lockStage, seg } from "./_sec.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "sec-access", title: "アクセス権と最小権限：乗っ取られても被害を広げない", unit: { major: "ネットワーク", middle: "情報セキュリティ（アクセス制御）" },
  knowledge: ["k-sec-access-right", "k-sec-least-privilege", "k-sec-auth-vs-access"], level: 1, threeD: false,
  summary: "認証（本人確認）を通った人に、どのファイルを読む・書く・実行するかを決めるのがアクセス権。権限を与えすぎると乗っ取りやミスの被害が広がり、絞りすぎると仕事が止まる。架空の学校の1日で比べる。",
};

const USERS = [["sa", "生徒A"], ["sb", "生徒B"], ["tc", "先生"], ["of", "事務職員"]];
const RES = [["grade", "成績表"], ["time", "時間割"], ["roster", "生徒名簿（個人情報）"], ["prog", "成績処理プログラム"]];
const OPS = { grade: ["r", "w"], time: ["r", "w"], roster: ["r", "w"], prog: ["x"] };
const OPN = { r: "読み取り", w: "書き込み", x: "実行" };
// 1日の出来事。need=true は本来必要な仕事、false は不正・ミス
const EVENTS = [
  { u: "sa", res: "time", op: "r", need: true, t: "生徒Aが時間割を見る" },
  { u: "tc", res: "grade", op: "w", need: true, t: "先生が成績を入力する" },
  { u: "of", res: "roster", op: "w", need: true, t: "事務職員が名簿の住所を更新する" },
  { u: "sb", res: "grade", op: "w", need: false, t: "生徒Bがいたずらで成績表を書き換えようとする", harm: "改ざん" },
  { u: "sa", res: "roster", op: "r", need: false, thief: true, t: "生徒Aのアカウントを乗っ取ったアヤシイが名簿を読み出す", harm: "漏えい" },
  { u: "sa", res: "grade", op: "w", need: false, thief: true, t: "乗っ取ったアヤシイが成績表を書き換える", harm: "改ざん" },
  { u: "tc", res: "prog", op: "x", need: true, t: "先生が成績処理プログラムを実行する" },
  { u: "of", res: "prog", op: "x", need: false, t: "事務職員が操作をまちがえて成績処理プログラムを実行してしまう", harm: "誤処理" },
];
const P_ALL = () => Object.fromEntries(USERS.map(([u]) => [u, Object.fromEntries(RES.flatMap(([r]) => OPS[r].map(o => [r + o, true])))]));
const P_NONE = () => Object.fromEntries(USERS.map(([u]) => [u, Object.fromEntries(RES.flatMap(([r]) => OPS[r].map(o => [r + o, false])))]));
function P_MIN() {
  const p = P_NONE();
  p.sa.timer = p.sb.timer = true;
  Object.assign(p.tc, { gradew: true, grader: true, timer: true, rosterr: true, progx: true });
  Object.assign(p.of, { rosterr: true, rosterw: true, timer: true, timew: true });
  return p;
}
const PRESETS = [["all", "全員に全部（対策前）"], ["min", "必要最小限"], ["none", "全部禁止"]];

export function mount(el, ctx = {}) {
  let perm = P_ALL(), preset = "all";
  const results = {}; // preset名 → {harm, stop}
  el.innerHTML = `<div class="eyebrow">体験 · セキュリティ</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  el.appendChild(worldNote());
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);
  let cycIdx = 0;

  // ---------- canvas ----------
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = svgEl("svg", { viewBox: "0 0 560 300", role: "img", "aria-label": "ケイビがアクセス権を確かめて通す様子" }, cv);
  const gBg = svgEl("g", {}, svg), gAct = svgEl("g", {}, svg), gCard = svgEl("g", {}, svg), gBal = svgEl("g", {}, svg);
  const RY = i => 22 + i * 66;
  const clerk = actor(gAct, "clerk", { size: 46, x: 170, y: 210, title: "ウケツケ（認証）" });
  const guard = actor(gAct, "guard", { size: 60, x: 300, y: 200, title: "ケイビ（アクセス制御）" });
  const thief = actor(gAct, "thief", { size: 50, x: 50, y: 200, title: "アヤシイ" });
  const pos = { from: [60, 120], guard: [300, 110] };
  function render(s) {
    const e = s.ev != null ? EVENTS[s.ev] : null;
    let h = `<text x="60" y="24" text-anchor="middle" font-size="13" fill="var(--ink2)">依頼する人</text>
      <text x="170" y="236" text-anchor="middle" font-size="11.5" fill="var(--ink2)">認証済み</text><text x="300" y="232" text-anchor="middle" font-size="12" fill="var(--ink2)">権限表を確認</text>
      <line x1="300" x2="300" y1="40" y2="140" stroke="var(--line)" stroke-width="4" stroke-dasharray="4 6"/>`;
    RES.forEach(([r, n], i) => { const hit = e && e.res === r && s.done; const col = hit ? (s.ok ? (e.need ? "var(--ok)" : "var(--ng)") : "var(--line)") : "var(--line)";
      h += `<rect x="410" y="${RY(i)}" width="146" height="54" rx="8" fill="${hit && s.ok && !e.need ? "var(--ng-soft)" : "var(--surface2)"}" stroke="${col}" stroke-width="${hit ? 2.5 : 1}"/>
        <text x="483" y="${RY(i) + 23}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${n.replace("（個人情報）", "")}</text>
        <text x="483" y="${RY(i) + 42}" text-anchor="middle" font-size="11" fill="var(--ink2)">${r === "roster" ? "個人情報" : OPS[r].map(o => OPN[o]).join("・")}</text>`; });
    if (e) {
      const un = USERS.find(x => x[0] === e.u)[1];
      h += `<circle cx="60" cy="${e.thief ? 92 : 168}" r="12" fill="var(--info)"/><rect x="48" y="${e.thief ? 104 : 180}" width="24" height="24" rx="8" fill="var(--info)"/>
        <text x="60" y="${e.thief ? 76 : 152}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${un}${e.thief ? "のアカウント" : ""}</text>`;
    }
    gBg.innerHTML = h;
    thief.show(!!(e && e.thief)); thief.at(60, 260);
    guard.mood(s.done ? (s.ok ? (e.need ? "happy" : "sad") : (e.need ? "think" : "alert")) : s.ev != null ? "think" : "normal");
    gBal.innerHTML = "";
    if (s.done) balloon(gBal, 300, 66, s.ok ? "権限あり：通す" : "権限なし：止める", { fs: 13, h: 26, fill: s.ok ? "var(--surface)" : "var(--warm-soft)", stroke: s.ok ? "var(--line)" : "var(--warm)" });
    drawCard(s, s.pos || "from");
    paintMatrix(e && s.ev != null && s.check ? e : null);
    paintScore(s);
  }
  function drawCard(s, where, p = 1, from) {
    const e = s.ev != null ? EVENTS[s.ev] : null; gCard.innerHTML = ""; if (!e) return;
    const idx = RES.findIndex(r => r[0] === e.res), dest = { from: pos.from, guard: pos.guard, res: [370, RY(idx) + 27], back: [210, 60] }[where];
    const f = from ? { from: pos.from, guard: pos.guard }[from] : dest, x = f[0] + (dest[0] - f[0]) * p, y = f[1] + (dest[1] - f[1]) * p;
    const lab = `${RES[idx][1].replace("（個人情報）", "")}を${OPN[e.op]}`, w = Math.max(96, [...lab].length * 12 + 14);
    const bad = s.done && !s.ok;
    gCard.innerHTML = `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="6" fill="${bad ? "var(--warm-soft)" : "var(--surface)"}" stroke="${bad ? "var(--warm)" : "var(--info)"}" stroke-width="1.6"/><text x="0" y="5" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${lab}</text></g>`;
  }
  const scoreBox = document.createElement("div"); scoreBox.className = "panel"; scoreBox.style.marginTop = "8px";
  function paintScore(s) {
    const L = s.log || [];
    const harm = L.filter(x => !x.need && x.ok).length, stop = L.filter(x => x.need && !x.ok).length, good = L.filter(x => x.need && x.ok).length, block = L.filter(x => !x.need && !x.ok).length;
    stat("処理した依頼", `${L.length} / ${EVENTS.length} 件`); stat("被害数", harm + " 件"); stat("仕事が止まった", stop + " 件"); stat("止めた不正・ミス", block + " 件");
    stat("付与中の権限", `${USERS.reduce((a, [u]) => a + Object.values(perm[u]).filter(Boolean).length, 0)} / ${USERS.length * 7} 個`);
    scoreBox.innerHTML = `<div class="kpi"><div><b style="color:var(--ng)">${harm}</b><span>被害（不正・ミスが通った）</span></div><div><b style="color:var(--warm)">${stop}</b><span>仕事が止まった</span></div><div><b style="color:var(--ok)">${good}</b><span>仕事ができた</span></div><div><b>${block}</b><span>不正・ミスを止めた</span></div></div>
      <ol style="font-size:13px;margin:8px 0 0;padding-left:1.8em">${L.map(x => `<li>${EVENTS[x.i].t} → ${x.ok ? (x.need ? `<span class="tag ok">できた</span>` : `<span class="tag ng">被害：${EVENTS[x.i].harm}</span>`) : (x.need ? `<span class="tag warm">止められて困った</span>` : `<span class="tag info">止めた</span>`)}</li>`).join("")}</ol>`;
  }
  const obs = document.createElement("div"); left.appendChild(obs); left.appendChild(scoreBox);
  const S0 = { ev: null, log: [] };
  const stage = createStage(obs, { reset() { render(S0); }, steps: [] });
  function buildSteps() {
    const steps = [], P = JSON.parse(JSON.stringify(perm)), name = preset; let log = [], scored = false;
    EVENTS.forEach((e, i) => {
      const ok = !!P[e.u][e.res + e.op], prev = log, next = [...log, { i, ok, need: e.need }];
      steps.push({ label: `依頼${i + 1}：${e.t}`, run: async () => { render({ ev: i, log: prev, pos: "from" }); await tween(500, p => drawCard({ ev: i }, "guard", p, "from"), stage); render({ ev: i, log: prev, pos: "guard", check: true }); }, snap: () => render({ ev: i, log: prev, pos: "guard", check: true }) });
      const fin = () => { render({ ev: i, log: next, pos: ok ? "res" : "guard", check: true, done: true, ok }); if (i === EVENTS.length - 1) { finish(name, next); if (!scored) { scored = true; missionDay(name, P, next); } } };
      steps.push({ label: `ケイビ：${USERS.find(x => x[0] === e.u)[1]}の「${RES.find(r => r[0] === e.res)[1]}」の${OPN[e.op]}権限は${ok ? "ある → 通す" : "ない → 止める"}`,
        run: async () => { if (ok) await tween(450, p => drawCard({ ev: i, done: true, ok }, "res", p, "guard"), stage); fin(); }, snap: fin });
      log = next;
    });
    return steps;
  }
  function finish(name, L) {
    results[name] = { harm: L.filter(x => !x.need && x.ok).length, stop: L.filter(x => x.need && !x.ok).length };
    paintCompare();
  }

  const leg = legend(["guard", "clerk", "thief"]); left.appendChild(leg);
  leg.querySelectorAll("span")[0].innerHTML = "<b>ケイビ</b> … アクセス制御。依頼した利用者のアカウントに、その操作の権限があるかを権限表で確かめ、ある操作だけ通す";
  leg.querySelectorAll("span")[1].innerHTML = "<b>ウケツケ</b> … 認証（本人確認）。ここでは全員がすでに通過済み。乗っ取られたアカウントも正しいパスワードで通過している";
  leg.querySelectorAll("span")[2].innerHTML = "<b>アヤシイ</b> … 生徒Aのアカウントを乗っ取った架空の攻撃者。ケイビからは「生徒A」に見える";
  note(left, "ファイルやプログラムごとに、利用者ごとの権限（読み取り・書き込み・実行）を決める仕組みを単純化しています。実際のOSや学校のシステムでは、グループ単位の設定や管理者権限などもあります。");

  // ---------- 権限表（操作） ----------
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">権限表を設定する</h3><div data-o="pre" style="margin-bottom:8px"></div><div data-o="mx" style="overflow-x:auto"></div><div data-o="cmp"></div>`;
  const segP = seg(ctl.querySelector('[data-o="pre"]'), "権限のプリセット", PRESETS, preset, v => { preset = v; perm = v === "all" ? P_ALL() : v === "min" ? P_MIN() : P_NONE(); changed("preset"); });
  segP.el.style.flexWrap = "wrap";
  function paintMatrix(hl) {
    const mx = ctl.querySelector('[data-o="mx"]');
    mx.innerHTML = `<table style="border-collapse:collapse;font-size:12.5px;width:100%;text-align:center"><tr><th></th>${RES.map(([r, n]) => `<th colspan="${OPS[r].length}" style="padding:2px 4px">${n.replace("（個人情報）", "")}</th>`).join("")}</tr>
      <tr><th></th>${RES.map(([r]) => OPS[r].map(o => `<th style="font-weight:400;color:var(--ink2)">${OPN[o].slice(0, 2)}</th>`).join("")).join("")}</tr>
      ${USERS.map(([u, un]) => `<tr style="border-top:1px solid var(--line)"><th style="text-align:left;white-space:nowrap;padding:4px">${un}</th>${RES.map(([r]) => OPS[r].map(o => { const on = hl && hl.u === u && hl.res === r && hl.op === o;
        return `<td style="${on ? "outline:3px solid var(--hl);background:var(--hl);" : ""}"><input type="checkbox" data-u="${u}" data-p="${r + o}" ${perm[u][r + o] ? "checked" : ""} aria-label="${un} ${r} ${OPN[o]}" style="width:22px;height:22px;margin:4px"></td>`; }).join("")).join("")}</tr>`).join("")}</table>`;
  }
  function paintCompare() {
    const c = ctl.querySelector('[data-o="cmp"]'), names = Object.keys(results);
    if (!names.length) { c.innerHTML = ""; return; }
    const lab = n => (PRESETS.find(p => p[0] === n) || [n, "自分の設定"])[1];
    c.innerHTML = `<div class="eyebrow" style="margin-top:10px">1日を最後まで見た結果の比較</div><table style="border-collapse:collapse;width:100%;font-size:13px"><tr><th style="text-align:left">設定</th><th>被害</th><th>仕事が止まった</th></tr>
      ${names.map(n => `<tr style="border-top:1px solid var(--line)"><td>${lab(n)}</td><td style="text-align:center;color:var(--ng);font-weight:700">${results[n].harm}</td><td style="text-align:center;color:var(--warm);font-weight:700">${results[n].stop}</td></tr>`).join("")}</table>`;
  }
  ctl.addEventListener("change", e => { const u = e.target.dataset.u; if (!u) return; perm[u][e.target.dataset.p] = e.target.checked; preset = "custom"; segP.set("custom"); changed("cell"); });
  function changed(k) { stage.setSteps(buildSteps()); simEvent(meta.id, "operate", { k, v: preset }); if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } }

  // ---------- ミッション（条件変更の段階から） ----------
  const msHost = document.createElement("div"); msHost.hidden = true; right.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "least", title: "本当の最小権限", goal: "権限表を<b>自分で</b>設定して1日を最後まで見る。被害0・仕事が止まる0のまま、<b>チェックの数をできるだけ少なく</b>。（被害1件−30・停止1件−25・今日使わない権限1つ−4）", stars: [60, 85, 100] },
    { id: "patch", title: "応急処置", goal: "「全員に全部」の状態から、<b>外すチェックをできるだけ少なく</b>して、被害0・仕事が止まる0にする。どの権限が被害の入口かを見抜こう。（被害が1件でも残ると0点・止めた仕事1件−30・余分に外した1つ−12）", stars: [50, 80, 100] },
  ]);
  const need = new Set(EVENTS.filter(e => e.need).map(e => e.u + "." + e.res + e.op));
  function missionDay(name, P, L) {
    if (msHost.hidden) return;
    if (name !== "custom") { MS.report("least", 0, "プリセットのままでは採点しない（自分でチェックを変えよう）"); return; }
    const harm = L.filter(x => !x.need && x.ok).length, stop = L.filter(x => x.need && !x.ok).length;
    let on = 0, removed = 0, extra = 0;
    USERS.forEach(([u]) => Object.keys(P[u]).forEach(k => { if (P[u][k]) { on++; if (!need.has(u + "." + k)) extra++; } else removed++; }));
    MS.report("least", 100 - 30 * harm - 25 * stop - 4 * extra, `被害${harm}・停止${stop}・チェック${on}個（今日使わない権限 ${extra}）`);
    MS.report("patch", harm ? 0 : 100 - 30 * stop - 12 * Math.max(0, removed - 4), harm ? `被害が${harm}件残った` : `外したチェック${removed}個・停止${stop}`);
  }

  // ---------- 学習サイクル ----------
  const flow = document.createElement("div"); right.insertBefore(flow, ctl);
  const unlock = lockStage(obs);
  (async () => {
    guide(flow, "生徒Aのアカウントが乗っ取られた。アヤシイは正しいパスワードで<b>認証を通過</b>している。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "「全員に全部の権限」の設定と「必要最小限の権限」の設定。乗っ取られた生徒Aのアカウントによる名簿の漏えいは？",
      choices: ["どちらの設定でも漏えいする", "「全員に全部」では漏えいし、「必要最小限」では防げる", "どちらも防げる（認証を通っているから安全）", "「必要最小限」のほうが漏えいしやすい"], answer: 1, k: ["k-sec-least-privilege"] };
    await ask(flow, P1); unlock();
    cyc.set(1); cycIdx = 1;
    guide(flow, "まず「全員に全部（対策前）」のまま ▶ で1日を最後まで見よう。次に「必要最小限」に切り替えて、もう一度最後まで見て比べよう。");
    await new Promise(res => { const t = setInterval(() => { if (results.all && results.min) { clearInterval(t); res(); } }, 300); });
    cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, `全員に全部：被害 ${results.all.harm} 件 → 必要最小限：被害 ${results.min.harm} 件。生徒Aにはもともと名簿を読む権限が要らないので、最小限にしておけば乗っ取られても名簿は読めない。`);
    await ask(flow, { simId: meta.id, type: "reason", q: "乗っ取られたアカウントは認証を通過していたのに、最小権限で被害が減ったのはなぜ？",
      choices: ["最小権限にするとパスワードが変わるから", "アクセス制御は認証のあとで「何をしてよいか」を制限するので、乗っ取られても許可された範囲しか操作できないから", "最小権限にすると通信が暗号化されるから", "ケイビが本物の生徒Aかどうかを見分けたから"], answer: 1,
      why: "認証（ウケツケ）は「だれか」を確かめ、アクセス制御（ケイビ）は「何をしてよいか」を決める。ケイビには乗っ取られたアカウントも「生徒A」に見えるが、生徒Aに許された操作しか通らない。", k: ["k-sec-auth-vs-access"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "「最小権限」の考え方として最も適切な説明は？",
      choices: ["利用者には仕事に必要な権限だけを与え、それ以外は与えない", "利用者にはできるだけ少ない人数で全部の権限を与える", "だれにも権限を与えない", "管理者以外は読み取りだけにする"], answer: 0,
      why: "必要な仕事はできるように、不要な権限は与えない。そうすれば乗っ取り・いたずら・操作ミスの被害が及ぶ範囲を小さくできる。", k: ["k-sec-least-privilege"] });
    cyc.set(5); cycIdx = 5;
    msHost.hidden = false;
    guide(flow, "条件を変えて再実験：「全部禁止」も試そう。被害は0になるが、仕事はどうなる？ 権限表のチェックを自分で変えて、被害0・仕事が止まるのも0 を目指そう。");
    await new Promise(res => { const t = setInterval(() => { if (results.none || results.custom) { clearInterval(t); res(); } }, 300); });
    cyc.set(6); cycIdx = 6;
    await ask(flow, { simId: meta.id, type: "apply", q: "図書委員の生徒が、図書室のパソコンで貸出記録ファイルに貸出・返却を入力する。最小権限の考え方に合う設定は？",
      choices: ["貸出記録ファイルの読み取りと書き込みだけを許可する", "図書室のパソコンのすべてのファイルの読み書きを許可する", "貸出記録ファイルの読み取りだけを許可する", "管理者の権限を与える"], answer: 0,
      why: "入力（書き込み）は仕事に必要なので許可し、関係のないファイルや管理者権限は与えない。読み取りだけでは仕事ができず、全部許可では被害が広がる。", k: ["k-sec-least-privilege", "k-sec-access-right"] });
    cyc.set(8); cycIdx = 8;
    related(flow, [["k-sec-access-right", "アクセス権の問題"], ["k-sec-least-privilege", "最小権限の問題"], ["k-sec-auth-vs-access", "認証とアクセス制御の問題"]]);
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  paintMatrix(null); stage.setSteps(buildSteps());
  return { destroy() { stage.destroy(); } };
}

// knowledge ids:
// k-sec-access-right    アクセス権：ファイル等に利用者ごとに与える権限（読み取り・書き込み・実行） [textbook: k-access-right]
// k-sec-least-privilege 最小権限：仕事に必要な権限だけを与える。与えすぎ→被害拡大、絞りすぎ→業務停止
// k-sec-auth-vs-access  認証（だれか＝本人確認）とアクセス制御（何をしてよいか）の違い
