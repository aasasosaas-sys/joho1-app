// DNS とクライアント・サーバ：URL → 名前解決（DNS）→ IPアドレス → HTTP(S) リクエスト／レスポンス（ネットワーク）
import { createStage } from "../core/stage.js";
import { legend } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { el, esc, injectStyle, drawTown, label, actor, place, schedule, posAt, timeSteps, waitDone, seg } from "./_net-town.js";
import { missionPanel } from "../ui/mission.js";
import { quiz } from "./_net-mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "net-dns", title: "DNSとクライアント・サーバ：URLからページが届くまで", unit: { major: "ネットワーク", middle: "DNS・Webの仕組み" },
  knowledge: ["k-net-url", "k-net-dns", "k-net-dns-hierarchy", "k-net-dns-cache", "k-net-client-server"], level: 1, threeD: false,
  summary: "ブラウザ（クライアント）はURLのドメイン名をDNSサーバに問い合わせてIPアドレスを知り、そのIPアドレスのWebサーバに要求（リクエスト）を送って応答（レスポンス）を受け取る。キャッシュや入力ミスで流れがどう変わるか確かめる。",
};

const W = 760, H = 540;
const N = {
  PC: { x: 70, y: 330, kind: "pc", label: "PC（ブラウザ）", sub: "クライアント" },
  R1: { x: 220, y: 330, kind: "router", label: "R1" },
  DNS: { x: 220, y: 165, kind: "dns", label: "DNSサーバ" },
  R2: { x: 470, y: 300, kind: "router", label: "R2" },
  ROOT: { x: 370, y: 115, kind: "dns", label: "ルート" },
  JP: { x: 530, y: 115, kind: "dns", label: "jp" },
  AUTH: { x: 690, y: 115, kind: "dns", label: "example.jp" },
  WWW: { x: 680, y: 262, kind: "server", label: "Webサーバ1", sub: "192.0.2.10" },
  SHOP: { x: 680, y: 375, kind: "server", label: "Webサーバ2", sub: "198.51.100.20" },
};
const LINKS = [["PC", "R1"], ["R1", "DNS"], ["R1", "R2"], ["R2", "ROOT"], ["R2", "JP"], ["R2", "AUTH"], ["R2", "WWW"], ["R2", "SHOP"]];
// 教育用の架空データ（アドレスは文書用に予約された範囲）
const SITES = {
  "www.example.jp": { ip: "192.0.2.10", srv: "WWW", auth: "example.jp", tld: "jp", page: "Example 高校 情報科のページ" },
  "shop.example.co.jp": { ip: "198.51.100.20", srv: "SHOP", auth: "example.co.jp", tld: "jp", page: "Example 文具店 オンラインショップ" },
};
const URLS = [
  ["https://www.example.jp/index.html", "www.example.jp"],
  ["https://shop.example.co.jp/item/list.html", "shop.example.co.jp"],
  ["https://www.exampel.jp/index.html", "入力ミス（exampel）"],
  ["http://192.0.2.10/index.html", "IPアドレスを直接"],
];
const SPEED = 230, MSPU = 20; // 1時間単位 ≒ 20ms（目安）

function parseURL(u) {
  const m = /^(https?):\/\/([^/]+)(\/.*)?$/.exec(u) || [];
  const host = m[2] || "", isIP = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
  return { scheme: m[1] || "", host, path: m[3] || "/", isIP };
}

export function mount(el0, ctx = {}) {
  injectStyle();
  const st = { url: URLS[0][0], hier: true, cacheOn: true };
  const cache = new Map(); // PC側のメモ（ドメイン名 → IPアドレス）
  el0.classList.add("netsim");
  el0.innerHTML = `<div class="eyebrow">体験 · ネットワーク</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el0);
  const grid = document.createElement("div"); grid.className = "split"; el0.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- 地図 ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "PC（ブラウザ）、DNSサーバ、ルート・jp・example.jp のDNSサーバ、Webサーバがルーターでつながった街の地図" }, cv);
  const gStripTop = el("g", {}, svg);
  const T = drawTown(svg, N, LINKS, { blocks: [[110, 200, 80, 90], [300, 180, 120, 80], [530, 330, 90, 120], [90, 400, 260, 50]] });
  const gStripBot = el("g", {}, svg);
  const gMemo = el("g", {}, T.gTop);
  const authLabel = T.nodeEls.AUTH.querySelector("text");
  const say = {}; // ノードの吹き出し（返事の内容）
  ["DNS", "ROOT", "JP", "AUTH", "WWW", "SHOP", "PC"].forEach(id => { say[id] = label(T.gTop, "", N[id].x, N[id].y - (id === "PC" ? 46 : 50), 13, 700, "var(--info)"); });
  // 階層サーバをまとめる枠
  const hierBox = el("rect", { x: 320, y: 52, width: 425, height: 128, rx: 12, fill: "none", stroke: "var(--ink2)", "stroke-dasharray": "5 5", opacity: .6 }, T.gNodes);
  const hierCap = label(T.gNodes, "ドメイン名を階層ごとに管理するDNSサーバ", 532, 196, 13, 700, "var(--ink2)");

  // ---- 右：操作 ----
  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div class="field">開くURL</div><div data-h="url" style="margin-bottom:8px"></div>
    <div class="mono" data-o="url" style="font-size:14px;word-break:break-all;margin-bottom:6px"></div>
    <label class="row"><input type="checkbox" data-k="hier" checked style="width:22px;height:22px"> DNSの階層（ルート→jp→…）をたどる様子を見せる</label>
    <label class="row"><input type="checkbox" data-k="cacheOn" checked style="width:22px;height:22px"> PCが調べた答えをメモする（キャッシュ）</label>
    <div class="row" style="margin:6px 0"><button class="btn sm" data-a="again">同じURLをもう一度開く</button><button class="btn sm plain" data-a="clear">キャッシュを消す</button></div>
    <div data-o="cache" style="font-size:14px"></div>
    <div class="net-kpi" data-o="kpi"></div>
    <div class="callout" data-o="expl" style="font-size:14px"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  const urlSeg = seg(ctl.querySelector('[data-h="url"]'), URLS.map(([u, t]) => [u, t]), st.url, v => { st.url = v; changed("url"); }, "開くURL"); urlSeg.style.flexWrap = "wrap";

  // ---- モデル ----
  let M = null;
  function build() {
    if (M) M.movers.forEach(x => x.g.remove());
    const u = parseURL(st.url), site = SITES[u.host], m = { u, site, movers: [], marks: [], dnsTrips: 0, httpTrips: 0, ok: false, err: "" };
    let t = 1;
    const send = (path, tag, fill, kind = "packet") => {
      const pts = schedule(N, path, t, { speed: SPEED, proc: 0.08 });
      const g = actor(T.gAct, kind, { size: 34, tag, tagFill: fill });
      const mv = { g, pts, arrive: pts[pts.length - 1].t, from: path[0], to: path[path.length - 1] }; m.movers.push(mv); t = mv.arrive; return mv;
    };
    m.says = []; // [t0, t1, node, text]
    const speak = (id, text, dur = 0.9) => { m.says.push([t, t + dur, id, text]); t += dur * 0.6; };
    m.marks.push({ label: `URLを分ける：スキーム「${u.scheme}」・ドメイン名「${u.host}」・パス「${u.path}」`, t: 1 });
    let ip = null;
    m.cacheHit = false;
    if (u.isIP) {
      ip = u.host;
      m.marks.push({ label: "IPアドレスが直接書かれているので、DNSに問い合わせる必要がない", t: 1.6 }); t = 1.6;
    } else if (st.cacheOn && cache.has(u.host)) {
      ip = cache.get(u.host); m.cacheHit = true;
      speak("PC", "メモ：" + ip, 1.2);
      m.marks.push({ label: `キャッシュ：PCのメモに「${u.host} → ${ip}」がある。DNSに聞かずに済む`, t });
    } else {
      send(["PC", "R1", "DNS"], u.host + " のIPは？", "var(--info)"); m.dnsTrips++;
      m.marks.push({ label: `問い合わせ：PCがDNSサーバに「${u.host} のIPアドレスは？」と聞く`, t });
      const tld = u.host.split(".").pop(), authName = site ? site.auth : u.host.split(".").slice(-2).join(".");
      if (st.hier) {
        send(["DNS", "R1", "R2", "ROOT"], "IPは？", "var(--info)"); speak("ROOT", `${tld}のDNSサーバへ`);
        send(["ROOT", "R2", "R1", "DNS"], tld + "へ", "var(--ink2)");
        m.marks.push({ label: `ルートDNSサーバ：「${tld} のDNSサーバに聞いて」と答える`, t });
        send(["DNS", "R1", "R2", "JP"], "IPは？", "var(--info)");
        if (!site) {
          speak("JP", "そんな名前は登録なし", 1.2);
          send(["JP", "R2", "R1", "DNS"], "なし", "var(--ng)");
          m.marks.push({ label: `jpのDNSサーバ：「${authName}」は登録されていない（存在しない名前）`, t });
        } else {
          speak("JP", `${authName}のDNSサーバへ`);
          send(["JP", "R2", "R1", "DNS"], authName + "へ", "var(--ink2)");
          m.marks.push({ label: `jpのDNSサーバ：「${authName} のDNSサーバに聞いて」と答える`, t });
          send(["DNS", "R1", "R2", "AUTH"], "IPは？", "var(--info)"); speak("AUTH", site.ip);
          send(["AUTH", "R2", "R1", "DNS"], site.ip, "var(--ok)");
          m.marks.push({ label: `${authName}のDNSサーバ：「${u.host} は ${site.ip}」と答える`, t });
        }
        m.dnsTrips += site ? 3 : 2;
      } else {
        speak("DNS", site ? "対応を調べる…" : "見つからない", 1.4); t += 0.6;
        m.marks.push({ label: "DNSサーバがドメイン名とIPアドレスの対応を調べる（階層の様子は省略）", t });
      }
      if (!site) {
        send(["DNS", "R1", "PC"], "見つかりません", "var(--ng)");
        m.err = `「${u.host}」は見つかりませんでした（DNSで名前解決できない）`;
        m.marks.push({ label: "DNSサーバ→PC：「その名前は見つからない」。IPアドレスがわからないのでWebサーバに要求を送れない", t: t + 0.3 });
      } else {
        send(["DNS", "R1", "PC"], site.ip, "var(--ok)"); ip = site.ip;
        m.cacheAt = t;
        m.marks.push({ label: `回答：DNSサーバ→PC「${site.ip}」。これで送り先がわかった` + (st.cacheOn ? "（PCはメモしておく）" : ""), t });
      }
    }
    if (ip) {
      const srvId = Object.values(SITES).find(s => s.ip === ip)?.srv || "WWW";
      const sec = u.scheme === "https";
      send(["PC", "R1", "R2", srvId], sec ? "🔒GET " + u.path : "GET " + u.path, "var(--warm)"); m.httpTrips++;
      m.marks.push({ label: `リクエスト：宛先IP ${ip} のWebサーバへ「${u.path} をください」（${sec ? "HTTPS：暗号化して送る" : "HTTP：暗号化なし"}）`, t });
      speak(srvId, "ファイルを用意", 0.8);
      send([srvId, "R2", "R1", "PC"], sec ? "🔒HTML" : "HTML", "var(--warm)");
      m.marks.push({ label: "レスポンス：WebサーバがHTMLなどのデータを返す", t });
      m.ok = true; m.tShow = t + 0.2;
      m.marks.push({ label: "表示：ブラウザがHTMLを読んで、ページを表示する", t: t + 0.8 });
    } else m.tShow = t + 0.3;
    m.tEnd = m.marks[m.marks.length - 1].t;
    m.total = m.tEnd - 1;
    M = m;
  }

  // ---- 描画（時刻 t の状態）----
  function draw(t) {
    const m = M, u = m.u;
    // 上の帯：URLの分解
    gStripTop.innerHTML = "";
    const parts = [[u.scheme + "://", "スキーム（通信の方法）", "var(--warm)"], [u.host, u.isIP ? "IPアドレス" : "ドメイン名（DNSでIPに変える）", "var(--info)"], [u.path, "パス（サーバ内のファイル）", "var(--ok)"]];
    let x = 14; const sp = Math.min(1, Math.max(0, t));
    parts.forEach(([s, cap, col]) => {
      const w = Math.max(s.length * 9.6 + 10, sp > 0.3 ? cap.length * 11 + 8 : 0);
      el("rect", { x, y: 6, width: w, height: 28, rx: 6, fill: sp > 0.3 ? "var(--surface2)" : "none", stroke: sp > 0.3 ? col : "none", "stroke-width": 2 }, gStripTop);
      const tx = label(gStripTop, s, x + 6, 26, 16, 700, "var(--ink)", "mono"); tx.setAttribute("text-anchor", "start");
      if (sp > 0.3) { const c = label(gStripTop, cap, x + 4, 50, 12, 700, col); c.setAttribute("text-anchor", "start"); }
      x += w + 6;
    });
    // 階層サーバ（表示するときだけ）
    const showH = st.hier && !u.isIP;
    ["ROOT", "JP", "AUTH"].forEach(id => { T.nodeEls[id].style.opacity = showH ? 1 : .25; });
    hierBox.style.opacity = showH ? .6 : .15; hierCap.style.opacity = showH ? 1 : .3;
    authLabel.textContent = m.site ? m.site.auth : "（該当なし）"; T.nodeEls.AUTH.style.opacity = m.site && showH ? 1 : .25;
    // 移動体
    m.movers.forEach(mv => { if (t < mv.pts[0].t || t >= mv.arrive) { place(mv.g, 0, 0, false); return; } const p = posAt(mv.pts, t); place(mv.g, p.x, p.y, true); });
    // 吹き出し
    Object.values(say).forEach(s => s.textContent = "");
    m.says.forEach(([a, b, id, txt]) => { if (t >= a && t < b + 0.6) say[id].textContent = txt; });
    // PCのメモ（キャッシュ）
    gMemo.innerHTML = "";
    const memo = [...cache.entries()].filter(([d]) => !(m.cacheAt && d === u.host && t < m.cacheAt));
    if (st.cacheOn && m.cacheAt && t >= m.cacheAt && !memo.find(([d]) => d === u.host)) memo.push([u.host, m.site.ip]);
    if (st.cacheOn && memo.length) {
      el("rect", { x: 8, y: 228, width: 182, height: 20 + memo.length * 18, rx: 6, fill: "var(--hl)", opacity: .9 }, gMemo);
      label(gMemo, "PCのメモ（キャッシュ）", 14, 243, 12, 700).setAttribute("text-anchor", "start");
      memo.forEach(([d, ip], i) => label(gMemo, `${d}→${ip}`, 14, 261 + i * 18, 11, 700, "var(--ink)", "mono").setAttribute("text-anchor", "start"));
    }
    // 下の帯：ブラウザの画面
    gStripBot.innerHTML = "";
    el("rect", { x: 8, y: 462, width: W - 16, height: 72, rx: 8, fill: "var(--surface)", stroke: "var(--ink2)" }, gStripBot);
    el("rect", { x: 8, y: 462, width: W - 16, height: 22, rx: 8, fill: "var(--surface2)" }, gStripBot);
    label(gStripBot, "ブラウザ：" + st.url, 18, 478, 12, 700, "var(--ink2)", "mono").setAttribute("text-anchor", "start");
    let body, col = "var(--ink)";
    if (t < 1) body = "";
    else if (t < m.tShow) body = "読み込み中…";
    else if (m.ok) { body = (Object.values(SITES).find(s => s.ip === (m.site ? m.site.ip : u.host)) || SITES["www.example.jp"]).page; col = "var(--ok)"; }
    else { body = m.err; col = "var(--ng)"; }
    label(gStripBot, body, W / 2, 516, 17, 700, col);
    // 情報パネル（時刻 t から計算）
    const DS = ["DNS", "ROOT", "JP", "AUTH"], go = m.movers.filter(x => t >= x.pts[0].t);
    stat("送ったパケット", go.length + " 個");
    stat("DNS問い合わせ", go.filter(x => DS.includes(x.to) && (x.from === "PC" || x.from === "DNS")).length + " 回");
    stat("往復回数", m.movers.filter(x => t >= x.arrive && (x.to === "PC" || (x.to === "DNS" && x.from !== "PC"))).length + " 回");
    stat("キャッシュ", u.isIP ? "不要（IP直書き）" : t < 1 ? "—" : m.cacheHit ? "命中" : "なし（問い合わせ）");
    stat("メモ件数", (st.cacheOn ? memo.length : 0) + " 件");
    stat("表示まで", (m.ok ? (m.tShow - 1).toFixed(1) : "表示不可 ") + (m.ok ? " 単位" : ""));
    stat("経過時刻", Math.max(0, t - 1).toFixed(1) + " 単位");
  }
  svg.__draw = t => draw(t); // テスト用

  function updateNums() {
    out("url").textContent = st.url;
    const ms = Math.round(M.total * MSPU);
    out("kpi").innerHTML = `<div><span>DNSのやりとり</span><b>${M.dnsTrips}往復</b></div><div><span>HTTP(S)のやりとり</span><b>${M.httpTrips}往復</b></div><div><span>表示まで（目安）</span><b>約${ms}ms</b></div>`;
    out("cache").innerHTML = cache.size ? "PCのメモ：" + [...cache.entries()].map(([d, ip]) => `<span class="hdr">${esc(d)} → ${ip}</span>`).join("") : '<span class="muted">PCのメモ（キャッシュ）は空です</span>';
    const u = M.u;
    out("expl").innerHTML = u.isIP ? "IPアドレスで直接指定すると、名前解決（DNS）は不要。でも人には覚えにくいので、ふだんはドメイン名を使う。"
      : M.cacheHit ? "前に調べた答えがメモ（キャッシュ）にあるので、DNSへの問い合わせを省略できた。その分早く表示できる。"
      : !M.site ? "存在しないドメイン名は、DNSでIPアドレスに変換できない。IPがわからないので、Webサーバに要求すら送れない。"
      : "ドメイン名だけでは送り先がわからない。まずDNSでIPアドレスを調べ（名前解決）、そのIPアドレスのWebサーバに要求する。";
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  const stage = createStage(obs, { reset() { draw(0); }, steps: [] });
  function rebuild() {
    build();
    const steps = timeSteps(stage, M.marks, draw, 600);
    const last = steps[steps.length - 1], ok = M.ok && M.cacheAt && st.cacheOn, host = M.u.host, ip = M.site && M.site.ip;
    const save = () => { if (ok && !cache.has(host)) { cache.set(host, ip); updateNums(); } };
    const r = last.run, s = last.snap; last.run = async () => { await r(); save(); }; last.snap = () => { s(); save(); };
    stage.setSteps(steps); draw(0); updateNums();
  }
  let cycIdx = 0;
  function changed(k) { rebuild(); simEvent(meta.id, "operate", { k, v: st[k] }); }
  ctl.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; st[k] = e.target.checked; changed(k); });
  ctl.addEventListener("click", e => {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "again") changed("again");
    if (a === "clear") { cache.clear(); changed("clear"); }
  });

  const leg = legend(["dns", "server", "packet", "router"]); left.appendChild(leg);
  leg.insertAdjacentHTML("beforeend", `<div class="lg"><span class="tag info">青い札</span><span>DNSへの問い合わせ（ドメイン名のIPアドレスは？）</span></div><div class="lg"><span class="tag warm">橙の札</span><span>HTTP(S)のリクエスト／レスポンス（🔒＝HTTPSで暗号化）</span></div>`);
  note(left, "実際には、PCはまず近くの「キャッシュDNSサーバ」（図のDNSサーバ）に聞き、そのサーバがルート→jp→… と順にたずねて答えを集めます。答えはPC（OSやブラウザ）やキャッシュDNSサーバに一定時間メモ（キャッシュ）されます。ここではPC側のメモだけを表示しています。時間は目安で、実際の値は回線や距離で大きく変わります。IPアドレス・ドメイン名・ページは架空です。");

  // ---- ミッション（条件変更の段階から）：ランダムな状況を出し、▶ で見る前に答える ----
  const msHost = document.createElement("div"); msHost.hidden = true; ctl.after(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "trips", title: "DNSの往復数を読む", goal: "URL・キャッシュ・表示の条件から、<b>DNSのやりとりが何往復になるか</b>を見る前に当てる（4問・1問1回）。", stars: [50, 75, 100] },
    { id: "route", title: "どこまで聞きに行く？", goal: "状況ごとに、問い合わせや要求を<b>実際に受け取るサーバをすべて</b>選ぶ（4問・1問1回、全部合って正解）。", stars: [50, 75, 100] },
  ]);
  // 状況を作る：URL・キャッシュの有無・階層表示
  // 同じ挑戦の中で同じ状況が続かないよう、候補を混ぜて順に出す
  const pools = {};
  function next(key, withHier, i) {
    if (i === 0 || !pools[key]?.length) {
      const all = []; URLS.forEach(([url]) => { const u = parseURL(url), ok = !u.isIP && !!SITES[u.host]; [false, true].forEach(c => { if (c && !ok) return; (withHier ? [true] : [true, false]).forEach(h => all.push([url, c, h])); }); });
      for (let k = all.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [all[k], all[j]] = [all[j], all[k]]; }
      pools[key] = all;
    }
    return pools[key].pop();
  }
  function scene(withHier, i) {
    const [url, cachedPick, hierPick] = next(withHier ? "h" : "t", withHier, i), u = parseURL(url), site = SITES[u.host];
    const cached = cachedPick, hier = hierPick;
    const trips = u.isIP || cached ? 0 : hier ? (site ? 4 : 3) : 1;
    const desc = `URL <span class="mono" style="word-break:break-all">${esc(url)}</span>・PCのメモ（キャッシュ）に${u.isIP ? "関係なし" : cached ? `<b>${esc(u.host)} あり</b>` : "<b>なし</b>"}${withHier ? "" : `・階層を${hier ? "たどる様子を見せる" : "見せない"}`}`;
    return { url, u, site, cached, hier, trips, desc,
      apply() { cache.clear(); if (cached) cache.set(u.host, site.ip); st.hier = hier; st.cacheOn = true; ctl.querySelector('[data-k="hier"]').checked = hier; ctl.querySelector('[data-k="cacheOn"]').checked = true; urlSeg.querySelector(`[data-v="${url}"]`).click(); } };
  }
  quiz(msHost, MS, "trips", { rounds: 4, label: "DNSの往復数を読む", onOpen: () => out("kpi").style.visibility = "hidden", onClose: () => out("kpi").style.visibility = "", make(i) {
    const c = scene(false, i);
    return { kind: "choice", html: c.desc + "。<br>「DNSのやりとり」は何往復？", choices: ["0往復", "1往復", "2往復", "3往復", "4往復"], answer: c.trips, apply: c.apply,
      why: "IPアドレス直接・キャッシュあり → DNSに聞かない。階層をたどると PC⇔DNSサーバ＋ルート・jp・（あれば）担当サーバ。存在しない名前は jp で止まる。この状況をセットしたので ▶ で確かめよう。" };
  } });
  const SV = ["DNSサーバ", "ルート", "jp", "ドメイン担当のDNS", "Webサーバ"];
  quiz(msHost, MS, "route", { rounds: 4, label: "どこまで聞きに行く？", make(i) {
    const c = scene(true, i);
    const ans = c.u.isIP || c.cached ? [4] : c.site ? [0, 1, 2, 3, 4] : [0, 1, 2];
    return { kind: "multi", html: c.desc + "（階層をたどる）。<br>問い合わせや要求を<b>受け取る</b>サーバをすべて選ぶ（ルートなどへは図のDNSサーバが代わりに聞く）。", choices: SV, answer: ans, apply: c.apply,
      why: "名前解決できたときだけ Webサーバに要求できる。存在しない名前は jp のDNSサーバで「登録なし」となり、Webサーバには何も送らない。" };
  } });

  // ---- 学習サイクル ----
  (async () => {
    guide(flow, "まず予測。ブラウザに <b style='word-break:break-all'>https://www.example.jp/index.html</b> と入力してから、ページが表示されるまでの順番は？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "ページが表示されるまでの流れとして正しい順番は？",
      choices: ["PCがWebサーバにドメイン名を送る → WebサーバがDNSにIPを聞く → ページが届く",
        "PCがDNSサーバにドメイン名のIPアドレスを聞く → そのIPアドレスのWebサーバに要求する → ページが届く",
        "PCがWebサーバに要求する → WebサーバがDNSサーバにページを預ける → DNSサーバからページが届く",
        "ルーターがURLを読んで、ページのあるサーバを探して取ってくる"], answer: 1, k: ["k-net-dns", "k-net-client-server"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で再生（▶| でコマ送り）。札に書かれた内容と、上の「URLの分解」、下の「ブラウザ」に注目。");
    await waitDone(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "通信の相手はIPアドレスで指定する。だから最初にDNSで「ドメイン名→IPアドレス」を調べ（名前解決）、それから Webサーバへリクエストを送る。");
    await ask(flow, { simId: meta.id, type: "reason", q: "なぜ最初にDNSへ問い合わせる必要があるの？",
      choices: ["ページの中身はDNSサーバが持っているから", "インターネットでは送り先をIPアドレスで指定するが、URLにはドメイン名しか書かれていないから", "ルーターはドメイン名しか読めないから", "暗号化の鍵をDNSサーバからもらうため"], answer: 1,
      why: "パケットの宛先はIPアドレス。人が覚えやすいドメイン名をIPアドレスに変換する（名前解決）のがDNSの役割。ページの中身はWebサーバが持っている。", k: ["k-net-dns"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "DNSがルート→jp→example.jp のように<b>階層的</b>に管理されている理由として最も適切なのは？",
      choices: ["世界中のドメイン名を1台のサーバでまとめて管理するため", "名前解決の処理を多くのサーバに分散させ、それぞれが自分の担当部分だけを管理すればよいようにするため", "通信を暗号化するため", "IPアドレスを使わずに通信するため"], answer: 1,
      why: "ドメイン名は「.」で区切ったレベルごとに担当のDNSサーバがあり、上位は下位の担当サーバを教えるだけ。1台に集中させず分散して管理している。", k: ["k-net-dns-hierarchy"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：<b>「同じURLをもう一度開く」</b>で2回目を再生しよう。<b>入力ミス（exampel）</b>や<b>IPアドレスを直接</b>も試し、「DNSのやりとり」の回数を比べよう。");
    await ask(flow, { simId: meta.id, type: "check", q: "（再実験の確認）キャッシュがあるとき、同じドメイン名のページを2回目に開くと？",
      choices: ["毎回必ずルートDNSサーバから聞き直す", "メモしたIPアドレスを使うので、DNSへの問い合わせを省略でき、早く表示できる", "Webサーバへのリクエストも省略される", "IPアドレスが変わってしまう"], answer: 1,
      why: "調べた答えを一定時間メモ（キャッシュ）しておき、同じ名前はメモで済ませる。ページ自体は改めてWebサーバに要求する（このモデルでは）。", k: ["k-net-dns-cache"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-net-dns">DNSの問題</a><a class="btn sm ghost" href="#/practice/k/k-net-url">URLの問題</a><a class="btn sm ghost" href="#/practice/k/k-net-client-server">クライアントとサーバ</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "URL「https://shop.example.co.jp/item/list.html」で、DNSによってIPアドレスに変換される部分はどれ？",
      choices: ["https", "shop.example.co.jp", "/item/list.html", "list.html"], answer: 1,
      why: "「https」はスキーム（通信の方法＝プロトコル）、「shop.example.co.jp」がドメイン名（DNSでIPアドレスに変換）、「/item/list.html」はサーバの中のファイルの場所（パス）。", k: ["k-net-url", "k-net-dns"] });
    cyc.set(8); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  rebuild();
  return { destroy() { stage.destroy(); } };
}
/* knowledge ids:
 k-net-url            … URLの構成（スキーム／ドメイン名／パス）。スキームで通信のプロトコルがわかる
 k-net-dns            … DNS：ドメイン名とIPアドレスの対応を管理し、名前解決する。通信の宛先はIPアドレス
 k-net-dns-hierarchy  … DNSはドメイン名を「.」の階層ごとに分散して管理（ルート→jp→…）
 k-net-dns-cache      … 名前解決の結果をキャッシュし、問い合わせを省略して速くする
 k-net-client-server  … クライアントが要求（リクエスト）、サーバが応答（レスポンス）を返す
*/
