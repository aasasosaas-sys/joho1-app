// 認証と多要素認証：知識・所持・生体の要素、盗まれたパスワードを多要素認証が止める様子、パスワードの強さと総当たり。
import { createStage, tween } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { svgEl, actor, waitStage, worldNote, related, balloon, lockStage, bigJa, timeJa } from "./_sec.js";
import { missionPanel } from "../ui/mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "sec-auth", title: "認証と多要素認証：盗まれたパスワードを止める", unit: { major: "ネットワーク", middle: "情報セキュリティ（認証）" },
  knowledge: ["k-sec-auth-factors", "k-sec-mfa", "k-sec-password-strength"], level: 1, threeD: false,
  summary: "認証の要素は「知識（知っていること）」「所持（持っているもの）」「生体（身体の特徴）」。種類の違う要素を組み合わせると、1つ盗まれただけでは突破できない。パスワードの強さと総当たりの時間も確かめる。",
};

const F = {
  pw: { name: "パスワード", kind: "知識", ask: "パスワードは？" },
  qa: { name: "秘密の質問", kind: "知識", ask: "秘密の質問の答えは？" },
  sms: { name: "スマホに届くコード", kind: "所持", ask: "スマホに届いたコードは？" },
  bio: { name: "指紋", kind: "生体", ask: "指紋を読み取ります" },
};
const ORDER = ["pw", "qa", "sms", "bio"];
const KCOL = { 知識: "var(--info)", 所持: "var(--warm)", 生体: "var(--accent)" };

export function mount(el, ctx = {}) {
  const st = { use: { pw: true, qa: false, sms: true, bio: false }, stolen: { pw: true, qa: false, sms: false }, cs: 26, len: 8, dict: false, speed: 10 };
  el.innerHTML = `<div class="eyebrow">体験 · セキュリティ</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  el.appendChild(worldNote());
  const cyc = cycleBar(el);
  const grid = document.createElement("div"); grid.className = "split"; el.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);
  let cycIdx = 0;
  const runs = new Set(); // 試した設定の記録（対策前後の比較用）

  // ---------- canvas ----------
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = svgEl("svg", { viewBox: "0 0 560 296", role: "img", "aria-label": "認証の関門を通ろうとする様子" }, cv);
  const gBg = svgEl("g", {}, svg), gAct = svgEl("g", {}, svg), gBal = svgEl("g", {}, svg);
  const LY = 236;
  const clerk = actor(gAct, "clerk", { size: 54, x: 300, y: 92, title: "ウケツケ（認証）" });
  const thief = actor(gAct, "thief", { size: 54, x: 40, y: LY, title: "アヤシイ" });
  // 本人（キャラではなく利用者本人を表す人型）
  const owner = svgEl("g", {}, gAct); owner.innerHTML = `<circle cx="0" cy="-42" r="11" fill="var(--info)"/><rect x="-12" y="-30" width="24" height="30" rx="9" fill="var(--info)"/><text x="0" y="14" text-anchor="middle" font-size="12" fill="var(--ink2)">本人</text>`;
  const bag = svgEl("g", {}, gAct);
  const gates = () => ORDER.filter(k => st.use[k]);
  const gx = i => 170 + i * (260 / Math.max(1, gates().length)) + 20;
  let wx = 40, who = "thief";
  const placeW = () => { const tx = who === "thief" ? thief : null; if (tx) { thief.at(wx, LY); thief.show(true); owner.style.display = "none"; } else { thief.show(false); owner.style.display = ""; owner.setAttribute("transform", `translate(${wx} ${LY})`); } bag.setAttribute("transform", `translate(${wx} ${LY - 70})`); };
  const has = (w, k) => w === "owner" ? true : k === "bio" ? false : !!st.stolen[k];
  function render(s) {
    const G = gates();
    let h = `<line x1="10" x2="550" y1="${LY + 2}" y2="${LY + 2}" stroke="var(--line)" stroke-width="4"/>
      <rect x="470" y="150" width="86" height="90" rx="10" fill="var(--surface2)" stroke="var(--line)"/><text x="513" y="178" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">学習</text><text x="513" y="196" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">ポータル</text><text x="513" y="216" text-anchor="middle" font-size="11" fill="var(--ink2)">（架空）</text>`;
    G.forEach((k, i) => { const x = gx(i), stt = s.g[i]; const col = stt === "ok" ? "var(--ok)" : stt === "ng" ? "var(--ng)" : "var(--ink2)";
      h += `<rect x="${x - 9}" y="${LY - 86}" width="18" height="88" rx="4" fill="${stt === "ok" ? "var(--ok-soft)" : stt === "ng" ? "var(--ng-soft)" : "var(--surface2)"}" stroke="${col}" stroke-width="2"/>
        <text x="${x}" y="${LY + 20}" text-anchor="middle" font-size="12" fill="var(--ink)" font-weight="700">${F[k].name.length > 6 ? F[k].name.slice(0, 5) + "…" : F[k].name}</text>
        <text x="${x}" y="${LY + 36}" text-anchor="middle" font-size="11.5" fill="${KCOL[F[k].kind]}">${F[k].kind}</text>
        ${stt ? `<text x="${x}" y="${LY - 92}" text-anchor="middle" font-size="16" font-weight="700" fill="${col}">${stt === "ok" ? "○" : "×"}</text>` : ""}`; });
    const kinds = [...new Set(G.map(k => F[k].kind))];
    h += `<text x="10" y="287" font-size="12.5" fill="var(--ink)">要素：${G.map(k => F[k].kind).join("＋")} → 種類 <tspan font-weight="700">${kinds.length}</tspan> 種類（${kinds.length >= 2 ? "多要素認証" : G.length >= 2 ? "二段階だが1要素" : "1要素"}）</text>`;
    if (s.res) h += `<rect x="350" y="${LY - 150}" width="200" height="34" rx="8" fill="var(--surface)" stroke="${s.res.c}" stroke-width="2"/><text x="450" y="${LY - 128}" text-anchor="middle" font-size="14" font-weight="700" fill="${s.res.c}">${s.res.t}</text>`;
    gBg.innerHTML = h;
    stat("認証の関門", G.length + " 個"); stat("要素の種類", kinds.length + " 種類"); stat("盗まれた要素", ["pw", "qa", "sms"].filter(k => st.stolen[k]).length + " 個");
    stat("通過した関門", `${s.g.filter(x => x === "ok").length} / ${G.length}`); stat("拒否", s.g.filter(x => x === "ng").length + " 回");
    stat("判定", s.res ? s.res.t : s.who ? (s.who === "thief" ? "アヤシイ挑戦中" : "本人挑戦中") : "—");
    who = s.who; wx = s.x; placeW();
    const items = who === "owner" ? ["PW", "答え", "スマホ", "指"] : ["pw", "qa", "sms"].filter(k => st.stolen[k]).map(k => ({ pw: "PW", qa: "答え", sms: "スマホ" })[k]);
    bag.innerHTML = s.who ? items.map((t, i) => `<rect x="${-62 + (i % 4) * 32}" y="-10" width="30" height="20" rx="4" fill="var(--surface)" stroke="var(--line)"/><text x="${-47 + (i % 4) * 32}" y="4.5" text-anchor="middle" font-size="11" fill="var(--ink)">${t}</text>`).join("") : "";
    if (!s.who) { thief.show(false); owner.style.display = "none"; }
    gBal.innerHTML = ""; clerk.mood(s.mood || "normal"); thief.mood(s.tm || "normal");
    if (s.say) balloon(gBal, 300, 34, s.say, { fs: 13, h: 26 });
  }
  const S0 = { who: null, x: 40, g: [], say: null, res: null };
  const obs = document.createElement("div"); left.appendChild(obs);
  const stage = createStage(obs, { reset() { render(S0); }, steps: [] });
  function buildSteps() {
    const G = gates(), steps = []; let s = { ...S0 };
    const push = (label, ns, anim) => { const z = { ...s, say: null, mood: "normal", tm: "normal", ...ns }; steps.push({ label, run: async () => { if (anim) await anim(z); render(z); }, snap: () => render(z) }); s = z; };
    const walk = (to) => { const x0 = s.x; return async z => { render({ ...z, x: x0 }); await tween(Math.abs(to - x0) * 4, p => { wx = x0 + (to - x0) * p; placeW(); }, stage); }; };
    for (const w of ["thief", "owner"]) {
      const nm = w === "thief" ? "アヤシイ" : "本人";
      const got = w === "thief" ? ["pw", "qa", "sms"].filter(k => st.stolen[k]).map(k => F[k].name).join("・") || "なし" : "全部";
      push(`${nm}がログインしようとする（持っているもの：${got}）`, { who: w, x: 40, g: [], res: null });
      let ok = true;
      for (let i = 0; i < G.length; i++) {
        const k = G[i], pass = has(w, k);
        push(`ウケツケ：「${F[k].ask}」（${F[k].kind}の要素）`, { x: gx(i) - 34, say: F[k].ask }, walk(gx(i) - 34));
        const g = [...s.g]; g[i] = pass ? "ok" : "ng";
        push(pass ? `${F[k].name}：一致 → 次へ` : `${F[k].name}：${w === "thief" ? (k === "bio" ? "指紋は盗めない" : "持っていない") : ""} → 拒否`, { g, x: s.x, mood: pass ? "happy" : "alert", tm: pass ? "happy" : "sad", say: pass ? "確認できました" : "認証できません" });
        if (!pass) { ok = false; break; }
      }
      if (ok) push(w === "thief" ? "全部の関門を通過 → 不正ログインされた！" : "本人は全部そろっているのでログインできる", { x: 500, res: w === "thief" ? { t: "不正ログインされた！", c: "var(--ng)" } : { t: "本人はログインできた", c: "var(--ok)" }, tm: "happy", mood: w === "thief" ? "sad" : "happy" }, walk(500));
      else push("アヤシイは入れない（パスワードは合っていたのに）", { res: { t: "アヤシイを止めた", c: "var(--ok)" }, tm: "sad", mood: "happy" });
    }
    return steps;
  }
  const leg = legend(["clerk", "thief"]); left.appendChild(leg);
  leg.querySelectorAll("span")[0].innerHTML = "<b>ウケツケ</b> … 認証の受付。設定された要素を1つずつ確かめ、全部そろった人だけ通す（何をしてよいかを決めるのは別のアクセス制御）";
  leg.querySelectorAll("span")[1].innerHTML = "<b>アヤシイ</b> … 他人のふりをしてログインしようとする架空の攻撃者。頭の上の札は手に入れたもの";
  note(left, "関門の絵は認証の手順を表します。実際のサービスでは要素の確認は画面上で行われ、順番もいろいろです。「二段階認証」は確認を2回行うこと（同じ種類の要素でもよい）、「二要素（多要素）認証」は異なる種類の要素を組み合わせることを指します。");

  // ---------- 操作パネル ----------
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  const cb = (grp, k, label, dis) => `<label style="display:flex;gap:8px;align-items:center;min-height:40px;font-size:14px"><input type="checkbox" data-g="${grp}" data-k="${k}" ${st[grp][k] ? "checked" : ""} ${dis ? "disabled" : ""} style="width:22px;height:22px">${label}</label>`;
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div style="font-weight:700">ログインに必要な要素（ウケツケが確かめるもの）</div>
    ${cb("use", "pw", "パスワード <span class='tag info'>知識</span>（常に使う）", true)}${cb("use", "qa", "秘密の質問 <span class='tag info'>知識</span>")}${cb("use", "sms", "スマホに届くコード <span class='tag warm'>所持</span>")}${cb("use", "bio", "指紋 <span class='tag ok'>生体</span>")}
    <div style="font-weight:700;margin-top:8px">アヤシイが手に入れたもの</div>
    ${cb("stolen", "pw", "パスワード（別のサイトから流出・使い回し）")}${cb("stolen", "qa", "秘密の質問の答え（SNSの投稿から推測）")}${cb("stolen", "sms", "本人のスマホ（盗難）")}`;
  ctl.addEventListener("change", e => { const g = e.target.dataset.g, k = e.target.dataset.k; if (!g) return; st[g][k] = e.target.checked; stage.setSteps(buildSteps()); simEvent(meta.id, "operate", { k: g + "." + k, v: e.target.checked }); if (cycIdx === 1) { cyc.set(2); cycIdx = 2; } });

  // パスワードの強さ
  const pp = document.createElement("div"); pp.className = "panel"; right.appendChild(pp);
  pp.innerHTML = `<h3 style="margin-top:0">パスワードの強さと総当たり</h3>
    <label class="field">使う文字の種類<select data-p="cs" style="min-height:40px">${[[10, "数字だけ（10種）"], [26, "英小文字だけ（26種）"], [52, "英大文字・小文字（52種）"], [62, "英大小＋数字（62種）"], [94, "英大小＋数字＋記号（94種）"]].map(([v, t]) => `<option value="${v}" ${v === st.cs ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    <label class="field">長さ：<b data-o="len"></b><input type="range" min="4" max="16" value="${st.len}" data-p="len" aria-label="パスワードの長さ"></label>
    <label style="display:flex;gap:8px;align-items:center;min-height:40px;font-size:14px"><input type="checkbox" data-p="dict" style="width:22px;height:22px"> 辞書の単語・名前・誕生日など推測しやすい文字列にした</label>
    <label class="field">アヤシイの計算機（架空）<select data-p="speed" style="min-height:40px"><option value="4">1秒に1万回</option><option value="10" selected>1秒に100億回</option></select></label>
    <div class="callout" data-o="pcalc"></div>
    <p class="muted" style="font-size:12.5px">ここに本物のパスワードを入力する欄はありません。自分のパスワードはどこにも入力しないこと。</p>`;
  function paintP() {
    pp.querySelector('[data-o="len"]').textContent = st.len + "文字";
    const N = st.cs ** st.len, t = N / 10 ** st.speed;
    stat("パスワードの総数", bigJa(N).replace(/<\/?sup>/g, m => m[1] === "/" ? "" : "^") + " 通り"); stat("総当たり最大", timeJa(t));
    pp.querySelector('[data-o="pcalc"]').innerHTML = `組み合わせ ＝ ${st.cs}<sup>${st.len}</sup> ＝ <b>${bigJa(N)}</b> 通り<br>総当たりの最大時間 ＝ <b>${timeJa(t)}</b>`
      + (st.dict ? `<br><span style="color:var(--ng);font-weight:700">ただし推測しやすい文字列なので、辞書攻撃（よく使われる語を順に試す）で、総当たりよりずっと早く見つかるおそれがある。</span>` : "")
      + `<br><span class="muted" style="font-size:12.5px">長さや文字の種類を増やすと総当たりには強くなるが、流出した同じパスワードを使い回していれば、強さに関係なく使われてしまう（上の実験）。</span>`;
  }
  pp.addEventListener("input", e => { const k = e.target.dataset.p; if (!k) return; st[k] = k === "dict" ? e.target.checked : +e.target.value; paintP(); simEvent(meta.id, "operate", { k, v: st[k] }); if (cycIdx === 5) { cyc.set(6); cycIdx = 6; } });
  paintP();

  // ---------- ミッション（条件変更の段階から） ----------
  const msHost = document.createElement("div"); msHost.hidden = true; right.appendChild(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "gate", title: "鉄壁で手軽な関所", goal: "上の「ログインに必要な要素」を設定して判定。アヤシイの3つの手口（①パスワードだけ ②パスワード＋秘密の質問の答え ③パスワード＋盗んだスマホ）を<b>全部止め</b>、しかも<b>要素はできるだけ少なく</b>（本人の手間）。（止めた手口1つ33点・要素が2つを超えると1つ−15・判定1回ごと−10）", stars: [60, 85, 100] },
    { id: "pw", title: "覚えられる強いパスワード", goal: "相手は<b>1秒に100億回</b>試せる。推測されにくい文字列で、総当たりに<b>最大100年以上</b>かかる<b>いちばん短い</b>パスワードの決め方（文字の種類と長さ）を上で選んで「決定」。（1文字長いごとに−15・足りない決定1回−15）", stars: [55, 85, 100] },
  ]);
  const ATK = [["pw"], ["pw", "qa"], ["pw", "sms"]];
  let tryG = 0, failP = 0;
  const mc = document.createElement("div"); mc.className = "panel"; msHost.appendChild(mc);
  mc.innerHTML = `<div class="eyebrow">ミッションの操作</div><div class="row" style="gap:8px"><button class="btn sm" data-m="gate" style="min-height:44px">今の要素で3つの手口を判定</button><button class="btn sm" data-m="pw" style="min-height:44px">このパスワードの決め方で決定</button></div><div data-o="mres" class="muted" style="font-size:13px;margin-top:6px"></div>`;
  mc.addEventListener("click", e => {
    const m = e.target.closest("[data-m]")?.dataset.m; if (!m) return;
    if (m === "gate") {
      const G = gates(), res = ATK.map(a => G.some(k => !a.includes(k)));
      const blocked = res.filter(Boolean).length, sc = Math.round(blocked * 100 / 3) - 15 * Math.max(0, G.length - 2) - 10 * tryG; tryG++;
      const txt = `要素 ${G.map(k => F[k].name).join("＋")}：${res.map((b, i) => `手口${"①②③"[i]} ${b ? "止めた" : "突破された"}`).join("・")}`;
      mc.querySelector('[data-o="mres"]').textContent = txt;
      MS.report("gate", sc, `${blocked}/3 を止めた・要素${G.length}つ`);
    } else {
      const t = st.cs ** st.len / 1e10, Y = 365.25 * 86400;
      if (st.dict) { failP++; MS.report("pw", 0, "推測しやすい文字列は辞書攻撃で破られる"); }
      else if (t < 100 * Y) { failP++; MS.report("pw", 0, `${st.cs}種×${st.len}文字は最大 ${timeJa(t)}で足りない`); }
      else MS.report("pw", 100 - 15 * (st.len - 10) - 15 * failP, `${st.cs}種×${st.len}文字（最大 ${timeJa(t)}）`);
    }
    simEvent(meta.id, "operate", { k: "mission", v: m });
  });

  // ---------- 学習サイクル ----------
  const flow = document.createElement("div"); right.insertBefore(flow, ctl);
  const unlock = lockStage(obs);
  (async () => {
    guide(flow, "生徒Aさんのパスワードが、使い回していた別のサイトから流出し、アヤシイの手に渡った。学習ポータルは「パスワード＋スマホに届くコード」でログインする設定。", "think");
    const P1 = { simId: meta.id, type: "predict", q: "アヤシイは学習ポータルにログインできる？",
      choices: ["パスワードが正しいのでログインできる", "スマホを持っていないのでログインできない", "コードは数けたなので必ず推測で当てられる", "本人より先なら、ログインできる"], answer: 1, k: ["k-sec-mfa"] };
    await ask(flow, P1); unlock();
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で観察。そのあと「スマホに届くコード」のチェックを外して（対策前）、もう一度 ▶ で比べよう。");
    await waitStage(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "パスワード（知識）が盗まれても、スマホ（所持）がないと最後の関門を通れない。");
    guide(flow, "次は「秘密の質問」を使う設定にして、コードのチェックを外し、アヤシイが「秘密の質問の答え」も手に入れた場合を試そう。");
    await ask(flow, { simId: meta.id, type: "reason", q: "「パスワード＋秘密の質問」でログインする設定は、多要素認証（二要素認証）といえる？",
      choices: ["いえる。確認が2回あるから", "いえない。どちらも「知識」の要素で、知識を盗む手口（流出・推測・フィッシング）で両方そろってしまうことがあるから", "いえる。秘密の質問は所持の要素だから", "いえない。秘密の質問は生体の要素だから"], answer: 1,
      why: "確認を2回するのは「二段階認証」。多要素（二要素）認証は種類の違う要素（知識・所持・生体）を組み合わせたもの。種類が違えば、同じ手口で全部を盗むのが難しくなる。", k: ["k-sec-auth-factors", "k-sec-mfa"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "多要素認証が、パスワードが盗まれたときにも有効な理由として最も適切なものは？",
      choices: ["パスワードが自動的に変更されるから", "種類の違う要素を全部そろえないと認証されないので、1つの要素を盗まれただけでは突破されないから", "通信が暗号化されるから", "パスワードが長くなるから"], answer: 1,
      why: "認証はすべての要素がそろって初めて成功する。盗まれたのが知識の要素だけなら、所持や生体の要素で止まる。", k: ["k-sec-mfa"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：下の「パスワードの強さ」で文字の種類と長さを変え、総当たりの時間がどう変わるか確かめよう。");
    await ask(flow, { simId: meta.id, type: "apply", q: "8文字のパスワードを「英小文字だけ（26種）」から「英大小＋数字（62種）」に変えた。総当たりの組み合わせはおよそ何倍になる？（右の計算で確かめてよい）",
      choices: ["約2.4倍", "約36倍", "約1,000倍", "約100万倍"], answer: 2,
      why: "26⁸ ≒ 2,088億、62⁸ ≒ 218兆。比は (62÷26)⁸ ≒ 2.38⁸ ≒ 1,046 で約1,000倍。1文字あたりの種類の差が、文字数の回数だけ掛け算される。", k: ["k-sec-password-strength"] });
    cyc.set(8); cycIdx = 8;
    related(flow, [["k-sec-mfa", "多要素認証の問題"], ["k-sec-auth-factors", "認証の3要素の問題"], ["k-sec-password-strength", "パスワードの問題"]]);
    simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  stage.setSteps(buildSteps());
  return { destroy() { stage.destroy(); } };
}

// knowledge ids:
// k-sec-auth-factors      認証の3要素：知識（パスワード等）・所持（スマホ・ICカード等）・生体（指紋・顔等） [textbook: k-authentication, k-auth-knowledge, k-auth-possession, k-auth-biometric]
// k-sec-mfa               多要素認証（二要素認証）と二段階認証の違い。1要素が盗まれても突破されない [textbook: k-two-factor]
// k-sec-password-strength パスワードの強さ：文字種^長さ、総当たり・辞書攻撃・パスワードリスト攻撃（使い回し） [textbook: k-strong-password, k-password-cracking]
