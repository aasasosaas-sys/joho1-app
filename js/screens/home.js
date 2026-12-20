// ホーム
import { get } from "../core/store.js";
import { speak } from "../core/chars.js";
import { buildToday } from "../core/planner.js";
import { rankBadge } from "../ui/mission.js";
import { Sync } from "../core/sync.js";
import { icon } from "../ui/icons.js";
export default {
  title: "ホーム",
  async render(el) {
    const S = get(), A = S.attempts, h = new Date().getHours();
    const ok = A.filter(a => a.ok).length, sims = Object.keys(S.sims).length;
    const st = S.streak.last ? S.streak.days : 0;
    el.innerHTML = `<div class="eyebrow">HOME</div><h1>${h < 5 ? "夜ふかし中" : h < 11 ? "おはよう" : h < 18 ? "こんにちは" : "こんばんは"}。今日も1つ、仕組みを動かして理解しよう。</h1><div id="hello"></div><div id="courseCard"></div>
      <div class="kpi kpi-ic"><div>${icon("practice", 18)}<b>${A.length}</b><span>解いた問題</span></div><div>${icon("check", 18)}<b>${A.length ? Math.round(ok / A.length * 100) + "%" : "—"}</b><span>正答率</span></div>
        <div>${icon("explore", 18)}<b>${sims}</b><span>体験したシミュ</span></div><div>${icon("today", 18)}<b>${st}</b><span>連続日数</span></div></div>
      <section class="panel" style="margin-top:12px"><div class="eyebrow">研究ランク（予測・説明・ミッションでポイント）</div>${rankBadge()}</section>
      <a href="#/account" class="muted" style="display:flex;align-items:center;gap:6px;margin-top:8px;font-size:13.5px">${icon("account", 16)}${Sync.user ? Sync.user.id + " でログイン中（同期オン）" : "ログインすると別の端末と記録を同期できます →"}</a>
      <div class="split" style="margin-top:16px">
        <section class="panel"><div class="eyebrow">今日のメニュー</div><div id="todo"><p class="muted">作成中…</p></div><a class="btn" href="#/today" style="margin-top:8px">今日の学習をすべて見る</a></section>
        <section class="panel"><div class="eyebrow">入口</div><div class="tiles">
          <a class="tile" href="#/explore" style="--ac:#14b8a6"><span class="atile">${icon("explore", 22)}</span><b>体験型学習エリア</b><small>予測→操作→観察→説明</small></a>
          <a class="tile" href="#/lab3d" style="--ac:#6366f1"><span class="atile">${icon("lab3d", 22)}</span><b>3Dでコンピュータの中へ</b><small>CPU・メモリ・SSDの中でキャラが働く</small></a>
          <a class="tile" href="#/practice" style="--ac:#0ea5e9"><span class="atile">${icon("practice", 22)}</span><b>実戦問題演習</b><small>自信・根拠・思考診断つき</small></a>
          <a class="tile" href="#/dash" style="--ac:#8b5cf6"><span class="atile">${icon("dash", 22)}</span><b>習熟度ダッシュボード</b><small>知識・能力ごとの状態</small></a>
        </div></section></div>`;
    speak(el.querySelector("#hello"), "guide", A.length ? "苦手は「間違えた理由」から直すと早い。今日のメニューは記録から自動で組んであるよ。" : "はじめまして、案内役のナビです。まずは<b>体験型学習エリア</b>で1つ動かしてみよう。そのあと問題を解くと、習熟度の測定が始まるよ。", "happy");
    courseCard(el.querySelector("#courseCard"));
    const T = await buildToday();
    const items = [...T.review.map(r => ["復習", r]), ...T.weak.map(r => ["苦手", r]), ...T.fresh.map(r => ["未学習", r])].slice(0, 5);
    el.querySelector("#todo").innerHTML = items.length ? `<div class="list">${items.map(([t, r]) => `<a href="#/practice/k/${r.n.id}"><span class="tag ${t === "苦手" ? "warm" : t === "復習" ? "info" : ""}">${t}</span><span class="grow">${r.n.title || r.n.term}</span>›</a>`).join("")}</div>` : `<p class="muted">知識データを準備中です。</p>`;
  },
};

// 目標点コース：無ければ「作る」、あれば「次のレッスン」
async function courseCard(box) {
  try {
    const [{ ensureCSS }, C, { allLessons }] = await Promise.all([import("../ui/slides.js"), import("../core/course.js"), import("../../data/lessons/index.js")]);
    await ensureCSS();
    const lessons = await allLessons(); if (!lessons.length || !box.isConnected) return;
    const by = new Map(lessons.map(L => [L.id, L])), c = C.course();
    const e = s => String(s ?? "").replace(/[&<>"]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]));
    if (!c) { box.innerHTML = `<a class="home-course" href="#/course"><span class="pl" aria-hidden="true">▶</span><span class="tx"><b>目標点からコースを作る</b><small>0からでもOK。解説スライド（アニメ図解）→確認問題の順に進めるコースを自動で作ります</small></span></a>`; return; }
    const P = C.progress(c, by), nx = C.nextId(c, by), NL = nx && by.get(nx);
    box.innerHTML = `<a class="home-course" href="${NL ? "#/lesson/" + encodeURIComponent(nx) : "#/course"}"><span class="pl" aria-hidden="true">${NL ? "▶" : "✓"}</span><span class="tx"><small>コース（目標${c.target}点）${P.done}/${P.n} 済</small><b>${NL ? "次のレッスン：" + e(NL.title) : "コースのレッスンを全部見ました"}</b><span class="meter"><i style="width:${P.n ? P.done / P.n * 100 : 0}%"></i></span></span></a>`;
  } catch (err) { console.warn("course card", err); }
}
