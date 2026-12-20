// 暗記カード：#/cards（選ぶ） #/cards/k/<id,id>（指定した知識だけ） #/cards/u/<中単元>
// 両方向（用語→意味 / 意味→用語）。自己採点（覚えた/あいまい/まだ）でライトナー式の箱を移動し、次に出す日を決める。
// 自己採点は習熟度に入れない。「4択で確認」を選ぶと客観的に採点し、回答として記録する（習熟度に反映）。
import { get, save, addAttempt } from "../core/store.js";
import { KN, esc, mark, title, kind, unitOf, maskTerm, arr, DAY } from "../ui/kn.js";
import { CONF } from "../ui/runner.js";

const BOX_DAYS = [0, 1, 3, 7, 14, 30];   // 箱0＝今日もう一度、箱5＝30日後
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cid = (id, dir) => id + "|" + dir;

export function cardState(id, dir) { return (get().cards || {})[cid(id, dir)] || null; }
/** 知識 id の両方向カードがどちらも箱1以上（＝一度は覚えた）か */
export function cardsLearned(id) { return ["f", "r"].every(d => (cardState(id, d) || { box: 0 }).box >= 1); }

function grade(id, dir, g) {
  const S = get(); S.cards = S.cards || {};
  const c = S.cards[cid(id, dir)] || { box: 0, due: 0, n: 0, ok: 0 };
  c.n++;
  if (g === "ok") { c.ok++; c.box = Math.min(BOX_DAYS.length - 1, c.box + 1); }
  else if (g === "no") c.box = 0;
  // あいまい：箱はそのまま（箱0なら明日）
  const days = g === "mid" ? Math.max(1, BOX_DAYS[c.box]) : BOX_DAYS[c.box];
  c.due = Date.now() + days * DAY - 60e3; c.last = Date.now();
  S.cards[cid(id, dir)] = c; save();
  return c;
}

export default {
  title: "暗記カード",
  async render(el, arg) {
    const K = await KN();
    const cardable = K.NODES.filter(n => kind(n) === "k" && n.def);
    const [mode, val] = [(arg || "").split("/")[0], (arg || "").split("/").slice(1).join("/")];
    if (!cardable.length) {
      el.innerHTML = `<div class="eyebrow">CARDS</div><h1>暗記カード</h1><div class="callout warm">知識データ（用語と意味）を準備中です。準備ができるとカードが使えます。</div>`;
      return;
    }
    if (mode === "k" && val) {
      const ids = val.split(",").filter(id => K.byId.has(id));
      const nodes = ids.map(id => K.byId.get(id)).filter(n => n.def);
      if (!nodes.length) { el.innerHTML = `<h1>暗記カード</h1><div class="callout warm">指定された知識のカードがありません。</div><a href="#/cards">カード一覧へ</a>`; return; }
      return session(el, nodes, { dirs: ["f", "r"], all: true, choice: false, pool: cardable, back: "#/cards" });
    }
    setup(el, cardable, mode === "u" ? val : "");
  },
};

function setup(el, cardable, pre) {
  const S = get(), cards = S.cards || {}, now = Date.now();
  const middles = [...new Set(cardable.map(n => unitOf(n).major + " / " + unitOf(n).middle))];
  const st = { unit: pre ? middles.find(m => m.endsWith(" / " + pre)) || "" : "", dir: "both", choice: false };
  const pick = () => cardable.filter(n => !st.unit || unitOf(n).major + " / " + unitOf(n).middle === st.unit);
  const dirs = () => st.dir === "both" ? ["f", "r"] : [st.dir];
  const count = () => {
    let due = 0, fresh = 0, learned = 0;
    pick().forEach(n => dirs().forEach(d => { const c = cards[cid(n.id, d)]; if (!c) fresh++; else { if (c.due <= now) due++; if (c.box >= 3) learned++; } }));
    return { due, fresh, learned };
  };
  const seg = (k, opts) => `<div class="seg" data-k="${k}">${opts.map(([v, t]) => `<button data-v="${v}" aria-pressed="${String(st[k]) === String(v)}">${t}</button>`).join("")}</div>`;
  const draw = () => {
    const c = count();
    el.innerHTML = `<div class="eyebrow">CARDS</div><h1>暗記カード</h1>
      <p class="lead">用語と意味を両方向から確認します。思い出してから裏返し、自分で採点します。</p>
      <section class="panel">
        <label class="field">単元<select id="unit"><option value="">すべての単元（${cardable.length}語）</option>${middles.map(m => `<option ${m === st.unit ? "selected" : ""}>${esc(m)}</option>`).join("")}</select></label>
        <p>方向 ${seg("dir", [["both", "両方"], ["f", "用語→意味"], ["r", "意味→用語"]])}</p>
        <p>採点 ${seg("choice", [["false", "自分で採点"], ["true", "4択で確認（記録する）"]])}</p>
        <p class="muted" style="font-size:13px">自分で採点した結果は「次にいつ出すか」だけに使い、習熟度には入れません。4択で確認した結果は回答として記録し、習熟度に反映します。</p>
        <div class="kpi"><div><b>${c.due}</b><span>今日の復習</span></div><div><b>${c.fresh}</b><span>まだ見ていない</span></div><div><b>${c.learned}</b><span>7日以上あけて覚えている</span></div></div>
        <div class="row" style="margin-top:12px"><button class="btn" id="go" ${c.due + c.fresh ? "" : "disabled"}>始める（最大20枚）</button>${c.due + c.fresh ? "" : '<span class="muted">今日の分は終わりました。</span>'}</div>
      </section>
      <h2>箱の仕組み</h2>
      <p class="muted" style="font-size:13.5px">「覚えた」で次の箱へ（次に出すまで 1→3→7→14→30日）。「あいまい」は同じ箱のまま明日。「まだ」は最初の箱に戻り、この回の最後にもう一度出ます。</p>
      ${boxChart(pick(), dirs(), cards)}`;
    el.querySelector("#unit").onchange = e => { st.unit = e.target.value; draw(); };
    el.querySelectorAll(".seg").forEach(g => g.onclick = e => { const b = e.target.closest("button"); if (!b) return; st[g.dataset.k] = g.dataset.k === "choice" ? b.dataset.v === "true" : b.dataset.v; draw(); });
    el.querySelector("#go").onclick = () => session(el, pick(), { dirs: dirs(), choice: st.choice, pool: cardable, back: null, redo: () => draw() });
  };
  draw();
}

function boxChart(nodes, dirs, cards) {
  const b = [0, 0, 0, 0, 0, 0]; let fresh = 0;
  nodes.forEach(n => dirs.forEach(d => { const c = cards[cid(n.id, d)]; if (c) b[c.box]++; else fresh++; }));
  const max = Math.max(1, fresh, ...b);
  const rows = [["未", fresh], ...b.map((v, i) => ["箱" + i, v])];
  return `<div class="cardbox">${rows.map(([t, v]) => `<div><span>${t}</span><i style="width:${v / max * 100}%"></i><b>${v}</b></div>`).join("")}</div>`;
}

function session(el, nodes, opt) {
  const S = get(), cards = S.cards || {}, now = Date.now();
  let queue = [];
  nodes.forEach(n => opt.dirs.forEach(d => { const c = cards[cid(n.id, d)]; if (opt.all || !c || c.due <= now) queue.push({ n, d, c }); }));
  // 復習（期限が古い順）→ 新規
  const due = queue.filter(x => x.c).sort((a, b) => a.c.due - b.c.due), fresh = shuffle(queue.filter(x => !x.c));
  queue = due.concat(fresh).slice(0, opt.all ? 60 : 20);
  const total = queue.length; let done = 0; const tally = { ok: 0, mid: 0, no: 0 }; const again = new Set();
  const finish = () => {
    el.innerHTML = `<div class="eyebrow">CARDS</div><h1>おつかれさま</h1>
      <div class="kpi"><div><b>${tally.ok}</b><span>覚えた</span></div><div><b>${tally.mid}</b><span>あいまい</span></div><div><b>${tally.no}</b><span>まだ</span></div></div>
      <div class="row" style="margin-top:14px">${opt.back ? `<a class="btn" href="${opt.back}">カードの選択へ</a>` : `<button class="btn" id="re">カードの選択へ</button>`}<a class="btn ghost" href="#/today">今日の学習へ</a></div>`;
    const re = el.querySelector("#re"); if (re) re.onclick = () => opt.redo ? opt.redo() : (location.hash = "#/cards");
  };
  const show = () => {
    if (!queue.length) return finish();
    const { n, d } = queue[0];
    const term = title(n), def = n.def || "";
    const front = d === "f" ? `<div class="cf-term">${esc(term)}</div><p class="muted">意味を思い出そう</p>` : `<p class="cf-def">${esc(maskTerm(def, term))}</p><p class="muted">この説明にあてはまる用語は？</p>`;
    const mis = arr(n.misconceptions);
    const backHTML = `<div class="cf-term">${esc(term)}</div><p class="cf-def">${esc(def)}</p>
      ${mis.length ? `<div class="callout warm"><b>よくある誤解</b><ul style="margin:.3em 0 0;padding-left:1.2em">${mis.map(m => `<li>${esc(m)}</li>`).join("")}</ul></div>` : ""}
      <p class="muted" style="font-size:12.5px">${esc(unitOf(n).middle)}　<a href="#/units/${encodeURIComponent(n.id)}">知識のページ</a></p>`;
    el.innerHTML = `<div class="row" style="justify-content:space-between"><span class="muted">暗記カード　${done + 1} / ${total + again.size}</span><span class="row"><span class="tag">${d === "f" ? "用語→意味" : "意味→用語"}</span><button class="btn sm plain" id="quit">終了</button></span></div>
      <div class="meter" style="margin:8px 0 14px"><i style="width:${done / Math.max(1, total + again.size) * 100}%"></i></div>
      <section class="panel flashcard" aria-live="polite"><div id="face">${front}</div></section><div id="ctl" style="margin-top:12px"></div>`;
    el.querySelector("#quit").onclick = finish;
    const face = el.querySelector("#face"), ctl = el.querySelector("#ctl");
    const next = g => {
      const it = queue.shift(); grade(it.n.id, it.d, g); tally[g]++; done++;
      if (g === "no" && !again.has(cid(it.n.id, it.d))) { again.add(cid(it.n.id, it.d)); queue.push(it); }
      show();
    };
    const selfGrade = () => {
      face.innerHTML = backHTML;
      ctl.innerHTML = `<div class="row grade3"><button class="btn" data-g="ok">覚えた</button><button class="btn ghost" data-g="mid">あいまい</button><button class="btn plain" data-g="no">まだ</button></div>`;
      ctl.querySelectorAll("[data-g]").forEach(b => b.onclick = () => next(b.dataset.g));
      ctl.querySelector("[data-g]").focus();
    };
    if (!opt.choice) {
      ctl.innerHTML = `<button class="btn" id="flip">裏返す</button>`;
      ctl.querySelector("#flip").onclick = selfGrade; ctl.querySelector("#flip").focus();
      return;
    }
    // 4択：同じ単元の他の知識から誤りの選択肢を作る
    const u = unitOf(n).middle;
    const others = shuffle(opt.pool.filter(x => x.id !== n.id && title(x) !== term && unitOf(x).middle === u));
    const more = shuffle(opt.pool.filter(x => x.id !== n.id && title(x) !== term && unitOf(x).middle !== u));
    const wrong = others.concat(more).slice(0, 3);
    const opts = shuffle([n, ...wrong]);
    const ans = opts.indexOf(n);
    const label = x => d === "f" ? esc((x.def || "").length > 90 ? x.def.slice(0, 89) + "…" : x.def) : esc(title(x));
    const t0 = Date.now(); let picked = null;
    ctl.innerHTML = `<div class="choices">${opts.map((x, j) => `<button class="choice" data-j="${j}"><span class="no">${mark(j)}</span><span>${label(x)}</span></button>`).join("")}</div><div id="cf"></div>`;
    ctl.querySelectorAll(".choice").forEach(b => b.onclick = () => {
      if (picked != null) return; picked = +b.dataset.j; b.classList.add("sel");
      ctl.querySelectorAll(".choice").forEach(x => x.disabled = true);
      const cf = ctl.querySelector("#cf");
      cf.innerHTML = `<div class="panel fade-in" style="margin-top:10px"><b>自信は？</b> <div class="seg">${CONF.map(([k, t]) => `<button data-c="${k}">${t}</button>`).join("")}</div></div>`;
      cf.querySelectorAll("[data-c]").forEach(cb => cb.onclick = () => {
        const ok = picked === ans, conf = cb.dataset.c;
        ctl.querySelectorAll(".choice").forEach(x => { const j = +x.dataset.j; if (j === ans) x.classList.add("ok"); else if (j === picked) x.classList.add("ng"); });
        addAttempt({ q: "card:" + cid(n.id, d), k: [n.id], s: [], ok, conf, ms: Date.now() - t0, limit: null, hints: 0, explainOk: null, pattern: d === "f" ? 1 : 2, cause: null, card: true });
        face.innerHTML = backHTML;
        const g = ok ? (conf === "sure" ? "ok" : "mid") : "no";
        cf.innerHTML = `<div class="callout ${ok ? "ok" : "ng"} fade-in"><b>${ok ? "正解" : "不正解"}</b>　${ok && conf !== "sure" ? "自信がなかったので「あいまい」として扱います。" : ""}</div><button class="btn" id="nx">次へ</button>`;
        cf.querySelector("#nx").onclick = () => next(g); cf.querySelector("#nx").focus();
      });
    });
  };
  if (!queue.length) { el.innerHTML = `<h1>暗記カード</h1><p class="muted">今日出すカードはありません。</p><a href="#/cards">戻る</a>`; return; }
  show();
}

