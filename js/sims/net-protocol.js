// プロトコルの階層（TCP/IPの4層）・カプセル化・TCPとUDP・HTTPS（ネットワーク）
import { createStage } from "../core/stage.js";
import { legend, char } from "../core/chars.js";
import { simEvent } from "../core/store.js";
import { cycleBar, ask, note, guide, revealPredict } from "../ui/cycle.js";
import { el, esc, injectStyle, label, timeSteps, waitDone, seg } from "./_net-town.js";
import { missionPanel } from "../ui/mission.js";
import { quiz } from "./_net-mission.js";
import { stat } from "../core/hud.js";

export const meta = {
  id: "net-protocol", title: "プロトコルの階層：データに「伝票」を重ねて送る", unit: { major: "ネットワーク", middle: "プロトコル・TCP/IP" },
  knowledge: ["k-net-protocol", "k-net-tcpip-layers", "k-net-encapsulation", "k-net-tcp-udp", "k-net-port", "k-net-https"], level: 2, threeD: false,
  summary: "送信側では上の層から順に、各層の情報（ヘッダ）を付けて送り出し、受信側では下の層から順に外していく。ルーターはどこまで中を見るのか、TCPとUDPで失われたときの違い、HTTPSで盗み見から何が守られるかを確かめる。",
};

const W = 760, H = 520;
const FY = { app: 92, tr: 172, in: 252, ni: 332 }, ROAD = 432;
const SX = 115, RX = 380, DX = 645;
const LAYERS = [["app", "アプリケーション層", "何を"], ["tr", "トランスポート層", "ミスなく・どのアプリへ"], ["in", "インターネット層", "誰から誰へ"], ["ni", "ネットワークインタフェース層", "どんな方法で（隣の機器まで）"]];
const COL = { app: "var(--accent)", tr: "var(--info)", in: "var(--warm)", ni: "var(--ink2)", ni2: "var(--ink2)" };
const APPS = {
  http: { name: "Web（HTTP）", proto: "HTTP", tp: "TCP", port: 80, data: "POST /login ID=taro PW=1234", enc: false },
  https: { name: "Web（HTTPS）", proto: "HTTPS（HTTP＋TLS）", tp: "TCP", port: 443, data: "POST /login ID=taro PW=1234", enc: true },
  video: { name: "ビデオ通話", proto: "通話アプリ", tp: "UDP", port: 50010, data: "映像の1コマ（音声つき）", enc: false },
};
const SRC_IP = "198.51.100.23", DST_IP = "203.0.113.80";

export function mount(el0, ctx = {}) {
  injectStyle();
  const st = { app: "http", loss: false };
  el0.classList.add("netsim");
  el0.innerHTML = `<div class="eyebrow">体験 · ネットワーク</div><h1>${meta.title}</h1><p class="lead">${meta.summary}</p>`;
  const cyc = cycleBar(el0);
  const grid = document.createElement("div"); grid.className = "split"; el0.appendChild(grid);
  const left = document.createElement("div"), right = document.createElement("div"); grid.append(left, right);

  // ---- 図：送信PC・ルーター・サーバの「建物」（各階＝層）と道路 ----
  const cv = document.createElement("div"); cv.className = "canvas"; left.appendChild(cv);
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "送信側PC、ルーター、受信側サーバを階層ごとの階で表した図。データが各階でヘッダを付けたり外したりしながら運ばれる" }, cv);
  const gBg = el("g", {}, svg), gMid = el("g", {}, svg), gPk = el("g", {}, svg), gTop = el("g", {}, svg);
  function building(x, w, floors, title) {
    const top = FY[floors[0]] - 36, bot = FY.ni + 36;
    el("rect", { x: x - w / 2, y: top, width: w, height: bot - top, rx: 8, fill: "var(--surface)", stroke: "var(--ink2)", "stroke-width": 1.5 }, gBg);
    floors.forEach(f => {
      el("line", { x1: x - w / 2, x2: x + w / 2, y1: FY[f] + 36, y2: FY[f] + 36, stroke: "var(--line)" }, gBg);
      el("rect", { x: x - w / 2 + 4, y: FY[f] - 33, width: 6, height: 66, rx: 3, fill: COL[f], opacity: .8 }, gBg);
    });
    label(gBg, title, x, top - 10, 16, 700);
    el("line", { x1: x, x2: x, y1: bot, y2: ROAD - 12, stroke: "var(--line)", "stroke-width": 8 }, gBg);
  }
  building(SX, 190, ["app", "tr", "in", "ni"], "送信側（ブラウザのPC）");
  building(RX, 150, ["in", "ni"], "ルーター");
  building(DX, 190, ["app", "tr", "in", "ni"], "受信側（Webサーバ）");
  LAYERS.forEach(([k, n, s], i) => {
    const t = label(gBg, `第${4 - i}層 ${n}`, SX - 85, FY[k] - 20, 12.5, 700, COL[k]); t.setAttribute("text-anchor", "start");
    const t2 = label(gBg, `第${4 - i}層`, DX + 85, FY[k] - 20, 12.5, 700, COL[k]); t2.setAttribute("text-anchor", "end");
    if (k === "in" || k === "ni") { const t3 = label(gBg, k === "in" ? "インターネット層" : "NI層", RX - 65, FY[k] - 20, 12.5, 700, COL[k]); t3.setAttribute("text-anchor", "start"); }
  });
  el("line", { x1: 20, x2: W - 20, y1: ROAD, y2: ROAD, stroke: "var(--line)", "stroke-width": 18, "stroke-linecap": "round" }, gBg);
  el("line", { x1: 20, x2: W - 20, y1: ROAD, y2: ROAD, stroke: "var(--surface)", "stroke-width": 1.5, "stroke-dasharray": "6 7" }, gBg);
  label(gBg, "通信回線（電気・光・電波の信号）", 230, ROAD + 34, 13, 400, "var(--ink2)");
  // 盗み見する人（架空・教育用）
  const thiefX = 520, thief = char("thief", { size: 54, title: "通信を盗み見する人（架空）" }); thief.setAttribute("x", thiefX - 27); thief.setAttribute("y", ROAD + 6); gBg.appendChild(thief);
  const bubble = el("g", { style: "display:none" }, gTop);
  const bubRect = el("rect", { x: thiefX + 32, y: ROAD + 14, width: 205, height: 58, rx: 8, fill: "var(--surface)", stroke: "var(--ng)", "stroke-width": 1.5 }, bubble);
  const bub1 = label(bubble, "", thiefX + 134, ROAD + 37, 14, 700, "var(--ng)"), bub2 = label(bubble, "", thiefX + 134, ROAD + 60, 12.5, 400, "var(--ink)", "mono");
  const lossMark = label(gTop, "", 0, ROAD - 26, 26, 700, "var(--ng)");
  const timerT = label(gTop, "", SX, ROAD + 56, 13.5, 700, "var(--warm)");
  const rHl = el("rect", { x: RX - 75, y: FY.in - 36, width: 150, height: 72, rx: 6, fill: "var(--hl)", opacity: 0 }, gMid);
  const stepCap = label(gTop, "", W / 2, 26, 15, 700, "var(--ink)");

  // ---- 右：操作 ----
  const flow = document.createElement("div"); right.appendChild(flow);
  const ctl = document.createElement("div"); ctl.className = "panel"; right.appendChild(ctl);
  ctl.innerHTML = `<h3 style="margin-top:0">条件を変える</h3>
    <div class="field">使うアプリ（アプリケーション層）</div><div data-h="app" style="margin-bottom:8px"></div>
    <label class="row"><input type="checkbox" data-k="loss" style="width:22px;height:22px"> 途中でパケットが失われる</label>
    <div class="callout" data-o="pick" style="font-size:14px"></div>
    <h3>いま付いている情報（ヘッダ）</h3><div data-o="hdr" style="min-height:120px"></div>`;
  const out = k => ctl.querySelector(`[data-o="${k}"]`);
  const appSeg = seg(ctl.querySelector('[data-h="app"]'), Object.entries(APPS).map(([k, a]) => [k, a.name]), st.app, v => { st.app = v; changed("app"); }, "アプリ");

  // ---- モデル ----
  let M = null;
  function hdrText(k, A, after) {
    if (k === "app") return A.enc ? "暗号化されたデータ（例: 9f$Kq#…）" : A.data;
    if (k === "tr") return A.tp === "TCP" ? `TCP 送信元ポート50000→宛先ポート${A.port}／番号1` : `UDP 送信元ポート50000→宛先ポート${A.port}（番号・再送なし）`;
    if (k === "in") return `IP 送信元${SRC_IP}→宛先${DST_IP}`;
    if (k === "ni") return "イーサネット 次の機器＝ルーター";
    if (k === "ni2") return "イーサネット 次の機器＝Webサーバ";
  }
  function build() {
    const A = APPS[st.app], tcp = A.tp === "TCP";
    const K = []; // keyframes: {t,x,y,segs,label?}
    const S0 = ["app"], S1 = ["tr", "app"], S2 = ["in", "tr", "app"], S3 = ["ni", "in", "tr", "app"], S3b = ["ni2", "in", "tr", "app"];
    const marks = [];
    let t = 0;
    const FL = [];
    const kf = (dt, x, y, segs, lab, extra = {}) => { t += dt; K.push({ t, x, y, segs, ...extra }); if (lab) marks.push({ label: lab, t }); if (extra.fl) FL.push({ t, x, y: y + 24, text: extra.fl }); };
    kf(0, SX, FY.app - 60, [], null);
    kf(1, SX, FY.app, S0, `アプリケーション層：${A.proto}のデータを作る` + (A.enc ? "（TLSで暗号化）" : ""), { fl: A.enc ? "中身を暗号化" : A.data.slice(0, 20) });
    kf(1, SX, FY.tr, S1, `トランスポート層：${A.tp}ヘッダ（ポート番号${tcp ? "・順番の番号" : ""}）を付ける`, { fl: `宛先ポート${A.port}` + (tcp ? "・番号1" : "") });
    kf(1, SX, FY.in, S2, "インターネット層：IPヘッダ（送信元・宛先のIPアドレス）を付ける", { fl: "宛先IP " + DST_IP });
    kf(1, SX, FY.ni, S3, "ネットワークインタフェース層：隣の機器（ルーター）へ送るための情報を付ける", { fl: "次の機器＝ルーター" });
    kf(0.6, SX, ROAD, S3, null);
    kf(1.4, RX, ROAD, S3, "信号として回線に送り出し、ルーターへ");
    kf(0.6, RX, FY.ni, S3, null);
    kf(0.7, RX, FY.in, ["in", "tr", "app"], "ルーターはインターネット層まで開けて、宛先IPアドレスを見る（中身やポート番号は見ない）", { rHl: true, fl: "宛先IPを見て次へ" });
    kf(0.7, RX, FY.ni, S3b, "次の区間用にネットワークインタフェース層の情報を付け直す", { fl: "次の機器＝サーバに付け直し" });
    kf(0.5, RX, ROAD, S3b, null);
    const tLeave = t;
    let lostT = null, resendFrom = null;
    if (st.loss) {
      kf(1.0, 590, ROAD, S3b, null);
      lostT = t; K.push({ t: t + 0.01, hide: true });
      marks.push({ label: "途中でパケットが失われた（雑音・混雑であふれる など）", t: t + 0.3 });
      t += 0.3;
      if (tcp) {
        t += 1.6;
        marks.push({ label: "TCP：確認応答（届いたよ）が返ってこない → 時間切れで、送信側が同じパケットを再送する", t });
        resendFrom = t;
        K.push({ t, x: SX, y: ROAD, segs: S3, show: true });
        kf(2.2, RX, ROAD, S3, null);
        kf(0.5, RX, ROAD, S3b, null);
        kf(1.4, DX, ROAD, S3b, "再送したパケットがルーターを通ってサーバに届く");
      } else {
        marks.push({ label: "UDP：再送しない。受信側はそのパケット抜きで進む（映像が一瞬乱れる）", t: t + 1.2 });
        t += 1.2;
      }
    } else kf(1.4, DX, ROAD, S3b, "サーバへ向かう（途中で盗み見されると？）");
    const delivered = !st.loss || tcp;
    if (delivered) {
      kf(0.6, DX, FY.ni, S3b, null, { fl: "NIの情報を確認" });
      kf(0.9, DX, FY.in, S2, "受信側：下の層から順に外す。ネットワークインタフェース層の情報を外す", { fl: "IP：宛先は自分 ✓" });
      kf(0.9, DX, FY.tr, S1, "IPヘッダを見て「自分宛て」を確認して外す", { fl: `ポート${A.port}の担当アプリへ` });
      kf(0.9, DX, FY.app, S0, `${A.tp}ヘッダの宛先ポート番号${A.port}を見て、${A.tp === "TCP" ? "番号を確認し、" : ""}担当のアプリに渡す`, { fl: A.enc ? "復号して読む" : "データを受け取った" });
      kf(0.8, DX, FY.app, S0, A.enc ? "アプリケーション層：暗号を復号してデータを読む" : "アプリケーション層：データを受け取る");
    }
    let ack = null;
    if (delivered && tcp) { ack = [t, t + 2.2]; t += 2.2; marks.push({ label: "TCP：受信側は確認応答（ACK）を返す。届いたことを送信側が知る", t }); }
    M = { K, FL, marks, A, tcp, lostT, resendFrom, ack, tLeave, delivered, tEnd: t };
  }

  // ---- 描画 ----
  function segsRow(segs, x, y, alpha = 1) {
    const g = el("g", { transform: `translate(${x} ${y})`, opacity: alpha }, gPk);
    const ws = segs.map(k => k === "app" ? 64 : 36); const tot = ws.reduce((a, b) => a + b, 0) + 2 * (segs.length - 1);
    let cx = -tot / 2;
    segs.forEach((k, i) => {
      el("rect", { x: cx, y: -14, width: ws[i], height: 28, rx: 5, fill: COL[k], stroke: "var(--surface)", "stroke-width": 1 }, g);
      const tx = { app: M.A.enc ? "暗号化" : "データ", tr: M.A.tp, in: "IP", ni: "NI", ni2: "NI'" }[k];
      const t = el("text", { x: cx + ws[i] / 2, y: 5, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#fff" }, g); t.textContent = tx;
      cx += ws[i] + 2;
    });
    return g;
  }
  function frame(t) {
    const K = M.K;
    if (t <= K[0].t) return { ...K[0], p: 0 };
    let hidden = false;
    for (let i = 1; i < K.length; i++) {
      if (K[i].hide && t >= K[i].t) hidden = true;
      if (K[i].show && t >= K[i].t) hidden = false;
      if (t <= K[i].t && !K[i].hide) {
        const a = K[i - 1].hide ? K[i] : K[i - 1], b = K[i]; const d = b.t - a.t || 1, p = Math.max(0, (t - a.t) / d);
        return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, segs: a.segs || b.segs, hidden, rHl: b.rHl && p > 0.5 };
      }
    }
    const z = [...K].reverse().find(k => !k.hide); return { x: z.x, y: z.y, segs: z.segs, hidden };
  }
  function draw(t) {
    gPk.innerHTML = "";
    const f = frame(t);
    const visible = !f.hidden && t > 0.05 && f.segs && f.segs.length;
    if (visible) segsRow(f.segs, f.x, f.y);
    rHl.setAttribute("opacity", f.rHl ? 0.5 : 0);
    M.FL.forEach(o => { if (t >= o.t - 1e-6) label(gPk, o.text, o.x, o.y, 12.5, 700, "var(--ink2)", "mono"); });
    // ACK（確認応答）
    if (M.ack && t > M.ack[0] && t < M.ack[1] + 0.01) {
      const p = Math.min(1, (t - M.ack[0]) / (M.ack[1] - M.ack[0])); const x = DX + (SX - DX) * p;
      const g = el("g", { transform: `translate(${x} ${ROAD})` }, gPk);
      el("rect", { x: -26, y: -12, width: 52, height: 24, rx: 12, fill: "var(--ok)" }, g);
      const tx = el("text", { y: 5, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#fff" }, g); tx.textContent = "ACK";
    }
    // 失われた印・タイマー
    const lostNow = M.lostT != null && t >= M.lostT;
    lossMark.setAttribute("x", 590); lossMark.textContent = lostNow && (M.resendFrom == null || t < M.resendFrom + 0.6) ? "✕" : "";
    timerT.textContent = M.tcp && lostNow && M.resendFrom != null && t < M.resendFrom ? `確認応答待ち…（時間切れまで ${Math.max(0, M.resendFrom - t).toFixed(1)}）` : (M.resendFrom != null && t >= M.resendFrom && t < M.resendFrom + 1.5 ? "時間切れ → 再送！" : "");
    // 盗み見：パケットが盗み見位置を通過したあと
    const passT = passTime();
    if (passT != null && t >= passT) {
      bubble.style.display = "";
      bub1.textContent = M.A.enc ? "中身は暗号で読めない…" : (st.app === "video" ? "映像データが見えた" : "パスワードが見えた！");
      bub2.textContent = M.A.enc ? `見える: 宛先${DST_IP}:${M.A.port}` : (st.app === "video" ? "（このモデルでは暗号化なし）" : "ID=taro PW=1234");
    } else bubble.style.display = "none";
    // キャプション（いまのステップ）
    const cur = M.marks.find(m => t <= m.t + 1e-6); stepCap.textContent = t <= 0.01 ? "▶ で送信を始める" : (cur ? cur.label : M.marks[M.marks.length - 1].label).slice(0, 44);
    // 右のヘッダ一覧
    const segs = visible ? f.segs : (t > 0.05 && f.segs ? f.segs : []);
    out("hdr").innerHTML = segs.length ? segs.map(k => `<div class="row" style="gap:6px;margin:3px 0"><span class="tag" style="background:${COL[k]};color:#fff">${{ app: "第4層", tr: "第3層", in: "第2層", ni: "第1層", ni2: "第1層" }[k]}</span><span class="hdr">${esc(hdrText(k, M.A))}</span></div>`).join("")
      + (f.hidden ? `<p class="muted">（パケットは失われた）</p>` : "") : `<p class="muted">まだ何も送っていない</p>`;
    // 情報パネル（時刻 t から計算）。ヘッダの大きさは代表値（TCP 20B・UDP 8B・IP 20B・イーサネット 14B）
    const HB = { tr: M.tcp ? 20 : 8, in: 20, ni: 14, ni2: 14 }, dB = new TextEncoder().encode(M.A.data).length;
    const hs = segs.filter(k => k !== "app"), hb = hs.reduce((a, k) => a + HB[k], 0);
    stat("ヘッダ数", hs.length + " 個");
    stat("データ", segs.length ? dB + " B" : "0 B");
    stat("総バイト（目安）", segs.length ? (dB + hb) + " B（ヘッダ " + hb + " B）" : "0 B");
    stat("送信回数", (t >= M.K.find(k => k.y === ROAD).t ? 1 : 0) + (M.resendFrom != null && t >= M.resendFrom ? 1 : 0) + " 回");
    stat("失われた", (M.lostT != null && t >= M.lostT ? 1 : 0) + " 個");
    stat("再送", (M.resendFrom != null && t >= M.resendFrom ? 1 : 0) + " 回");
    stat("ACK", t <= 0.05 ? "—" : M.ack ? (t >= M.ack[1] ? "受信済み" : "待ち") : "なし（" + M.A.tp + "）");
  }
  function passTime() { // 盗み見位置（x=thiefX）を通る時刻
    const K = M.K;
    for (let i = 1; i < K.length; i++) { const a = K[i - 1], b = K[i]; if (a.hide || b.hide) continue; if (a.y === ROAD && b.y === ROAD && a.x < thiefX && b.x >= thiefX) return a.t + (thiefX - a.x) / (b.x - a.x) * (b.t - a.t); }
    return null;
  }
  svg.__draw = t => draw(t); // テスト用

  function updateNums() {
    const A = APPS[st.app];
    out("pick").innerHTML = A.tp === "TCP"
      ? `<b>${A.name}</b> → トランスポート層は <b>TCP</b>（宛先ポート ${A.port}）。届いたか確認し、失われたら<b>再送</b>する。信頼性重視。${A.enc ? "<br>HTTPS：アプリのデータをTLSで<b>暗号化</b>。IPアドレスなど配送に必要な情報は暗号化されない。" : ""}`
      : `<b>${A.name}</b> → トランスポート層は <b>UDP</b>。確認や再送をしないぶん速く、リアルタイム性重視。少し欠けても次のデータを優先する。`;
  }

  // ---- stage ----
  const obs = document.createElement("div"); left.appendChild(obs);
  const stage = createStage(obs, { reset() { draw(0); }, steps: [] });
  function rebuild() { build(); stage.setSteps(timeSteps(stage, M.marks, draw, 700)); draw(0); updateNums(); }
  let cycIdx = 0;
  function changed(k) { rebuild(); simEvent(meta.id, "operate", { k, v: st[k] }); }
  ctl.addEventListener("input", e => { if (e.target.dataset.k === "loss") { st.loss = e.target.checked; changed("loss"); } });

  const leg = legend(["thief"]); left.appendChild(leg);
  leg.insertAdjacentHTML("beforeend", `<div class="lg"><span class="tag" style="background:var(--accent);color:#fff">データ</span><span>アプリが送りたい中身</span></div>
    <div class="lg"><span class="tag" style="background:var(--info);color:#fff">TCP/UDP</span><span>トランスポート層のヘッダ（ポート番号など）</span></div>
    <div class="lg"><span class="tag" style="background:var(--warm);color:#fff">IP</span><span>インターネット層のヘッダ（送信元・宛先IPアドレス）</span></div>
    <div class="lg"><span class="tag" style="background:var(--ink2);color:#fff">NI</span><span>ネットワークインタフェース層の情報（隣の機器まで運ぶ。区間ごとに付け直す）</span></div>
    <div class="lg"><span class="tag">建物の階</span><span>層。上の階ほどアプリに近い。ルーターは下の2階分（第2層まで）だけ持つ</span></div>`);
  note(left, "ヘッダの中身は代表的な項目だけを示しています（実際はもっと多い）。IPアドレスは説明用の番号で、家庭内LANのプライベートIPアドレスの変換は省略。TCPは実際には通信の最初に接続を確立し、データを細かく分けて番号を付けます。HTTPSのTLSは共通鍵暗号と公開鍵暗号を組み合わせて使います。近年はUDPの上で動くHTTP/3もありますが、教科書ではWebはTCPを使う例として扱われます。OSI参照モデル（7層）とは層の分け方が異なります。");

  // ---- ミッション（条件変更の段階から）：ランダムな場面で、▶ で見る前に答える ----
  const msHost = document.createElement("div"); msHost.hidden = true; ctl.after(msHost);
  const MS = missionPanel(msHost, meta.id, [
    { id: "stack", title: "伝票の重なりを当てる", goal: "アプリと場面から、そのとき付いている情報を<b>外側から順に</b>当てる（4問・1問1回）。TCPかUDPかも見分けよう。", stars: [50, 75, 100] },
    { id: "spy", title: "盗み見と再送", goal: "アプリと「失われる」の条件から、<b>盗み見で分かること</b>と<b>サーバに届くか</b>を当てる（4問・1問1回、全部合って正解）。", stars: [50, 75, 100] },
  ]);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const setScene = (app, loss) => { st.loss = loss; ctl.querySelector('[data-k="loss"]').checked = loss; appSeg.querySelector(`[data-v="${app}"]`).click(); };
  const HC = ["NI", "IP", "TCP", "UDP", "データ"];
  const SPOTS = [ // [場面, 外側からの並び（tp はTCP/UDPに置きかえ）]
    ["送信側：トランスポート層の処理が終わった直後", ["tp", "d"]],
    ["送信側：インターネット層の処理が終わった直後", ["IP", "tp", "d"]],
    ["送信側：回線へ送り出すとき", ["NI", "IP", "tp", "d"]],
    ["ルーター：インターネット層で宛先IPを見ているとき", ["IP", "tp", "d"]],
    ["ルーター：サーバへ向けて送り出すとき", ["NI", "IP", "tp", "d"]],
    ["受信側：インターネット層の処理が終わった直後", ["tp", "d"]],
    ["受信側：アプリに渡したとき", ["d"]],
  ];
  quiz(msHost, MS, "stack", { rounds: 4, label: "伝票の重なりを当てる", make() {
    const app = pick(Object.keys(APPS)), A = APPS[app], [where, seq] = pick(SPOTS);
    const ans = seq.map(x => x === "tp" ? HC.indexOf(A.tp) : x === "d" ? 4 : HC.indexOf(x));
    return { kind: "order", subset: true, orderHint: "外側から順に：", choices: HC, answer: ans, apply: () => setScene(app, false),
      html: `アプリ：<b>${A.name}</b>　場面：<b>${where}</b><br>そのとき付いているものだけを、<b>外側から順に</b>タップ。`,
      why: `${A.name}のトランスポート層は${A.tp}。送信側は上の層から順に付け（外側ほど下の層）、ルーターはNIを外してIPまで見て、NIを付け直す。受信側は下の層から外す。この条件をセットしたので ▶ で確かめよう。` };
  } });
  const SPY = ["盗み見で宛先IPアドレスが分かる", "盗み見で宛先ポート番号が分かる", "盗み見でデータの中身が読める", "最終的にサーバにデータが届く"];
  quiz(msHost, MS, "spy", { rounds: 4, label: "盗み見と再送", make() {
    const app = pick(Object.keys(APPS)), A = APPS[app], loss = Math.random() < .5;
    const ans = [0, 1]; if (!A.enc) ans.push(2); if (!loss || A.tp === "TCP") ans.push(3);
    return { kind: "multi", choices: SPY, answer: ans, apply: () => setScene(app, loss),
      html: `アプリ：<b>${A.name}</b>・途中でパケットが<b>${loss ? "失われる" : "失われない"}</b>（盗み見する人は失われる地点より手前にいる）。<br>正しいものをすべて選ぶ。`,
      why: "HTTPSで暗号化されるのはデータの中身だけで、IPアドレスやポート番号は見える。失われたとき、TCPは再送して届けるが、UDPは再送しない。この条件をセットしたので ▶ で確かめよう。" };
  } });

  // ---- 学習サイクル ----
  (async () => {
    guide(flow, "まず予測。ルーターは、届いたパケットのどの情報を見て次へ送るのだろう？", "think");
    const P1 = { simId: meta.id, type: "predict", q: "ルーターがパケットを転送するときに見る情報は？",
      choices: ["アプリのデータの中身（ID・パスワードなど）", "TCPヘッダのポート番号", "IPヘッダの宛先IPアドレス", "送信者の名前"], answer: 2, k: ["k-net-tcpip-layers"] };
    await ask(flow, P1);
    cyc.set(1); cycIdx = 1;
    guide(flow, "▶ で再生、▶| でコマ送り。送信側で<b>どの階でどの色の伝票（ヘッダ）が付くか</b>、ルーターが<b>何階まで上がるか</b>を見よう。右の「いま付いている情報」も連動する。");
    await waitDone(stage); cyc.set(3); cycIdx = 3;
    revealPredict(flow, P1, "ルーターはインターネット層（第2層）までしか持たず、IPヘッダの宛先IPアドレスを見て次の行き先を決める。ポート番号やデータの中身は見ない。ネットワークインタフェース層の情報は区間ごとに付け直す。");
    await ask(flow, { simId: meta.id, type: "reason", q: "受信側では、なぜ下の層（ネットワークインタフェース層）の情報から順に外していくの？",
      choices: ["下の層ほど大切な情報だから", "送信側が上の層から順に付けたので、いちばん外側にあるのが最後に付けた下の層の情報だから", "ルーターが順番を入れかえたから", "暗号化されているから"], answer: 1,
      why: "送信側は アプリ→トランスポート→インターネット→ネットワークインタフェース の順に外側へ包む（カプセル化）。受信側はその逆順に外側から開けていく。", k: ["k-net-encapsulation"] });
    cyc.set(4); cycIdx = 4;
    await ask(flow, { simId: meta.id, type: "explain", q: "通信を層に分けておくことの利点として最も適切なのは？",
      choices: ["層が多いほど通信速度が上がる", "各層は自分の役割だけを担当するので、例えば有線LANを無線LANに替えても（第1層だけ替えても）他の層はそのまま使える", "どの層でもデータが暗号化される", "1つの層が全部の仕事をするので管理が楽になる"], answer: 1,
      why: "層ごとに役割（何を／ミスなく・どのアプリへ／誰から誰へ／どんな方法で）を分担しているので、ある層の方式を替えても他の層に影響しにくい。異なるメーカーの機器どうしでも、同じプロトコルを守れば通信できる。", k: ["k-net-protocol", "k-net-tcpip-layers"] });
    cyc.set(5); cycIdx = 5; msHost.hidden = false;
    guide(flow, "条件を変えて再実験：①<b>Web（HTTPS）</b>にして、盗み見する人に何が見えるか比べる。②「途中でパケットが失われる」をONにして、<b>Web（TCP）</b>と<b>ビデオ通話（UDP）</b>で何が違うか見る。");
    await ask(flow, { simId: meta.id, type: "check", q: "（再実験の確認）HTTPSで送ったとき、途中で盗み見した人に読めなくなったものは？",
      choices: ["宛先IPアドレス", "宛先ポート番号", "送ったデータの中身（ID・パスワード）", "パケットが通ったという事実"], answer: 2,
      why: "HTTPSはアプリのデータを暗号化する。配送に必要なIPアドレスやポート番号は暗号化されないので、「どこと通信したか」は見える。", k: ["k-net-https"] });
    cyc.set(6); cycIdx = 6;
    const rel = document.createElement("div"); rel.className = "panel"; rel.innerHTML = `<div class="eyebrow">関連問題</div><p>この体験に関係する問題を解いて、使える知識にしよう。</p>
      <div class="row"><a class="btn sm" href="#/practice/k/k-net-tcpip-layers">TCP/IPの階層の問題</a><a class="btn sm ghost" href="#/practice/k/k-net-tcp-udp">TCPとUDPの問題</a><a class="btn sm ghost" href="#/practice/k/k-net-https">HTTPSの問題</a></div>`;
    flow.appendChild(rel);
    cyc.set(7); cycIdx = 7;
    await ask(flow, { simId: meta.id, type: "apply", q: "オンライン対戦ゲームのキャラクターの位置情報の送信には、UDPがよく使われる。その理由として最も適切なのは？",
      choices: ["UDPは必ず全部のデータが届くから", "UDPは暗号化されているから", "失われたデータの再送を待つより、多少欠けても最新の位置を早く届けるほうが大切だから", "UDPはIPアドレスを使わないから"], answer: 2,
      why: "UDPは確認応答や再送をしないぶん遅れが小さい。古い位置情報を送り直しても役に立たないので、リアルタイム性を優先する用途に向く。UDPもIPアドレスは使う。", k: ["k-net-tcp-udp"] });
    cyc.set(8); simEvent(meta.id, "done");
  })();

  simEvent(meta.id, "start");
  rebuild();
  return { destroy() { stage.destroy(); } };
}
/* knowledge ids:
 k-net-protocol      … プロトコル＝通信の取り決め。守れば異なる機器どうしで通信できる
 k-net-tcpip-layers  … TCP/IPの4層（アプリケーション/トランスポート/インターネット/ネットワークインタフェース）と役割・代表プロトコル。ルーターは第2層まで
 k-net-encapsulation … 送信は上の層から順にヘッダを付け、受信は下の層から順に外す
 k-net-tcp-udp       … TCP（確認応答・再送で信頼性）とUDP（再送なし・リアルタイム性）
 k-net-port          … ポート番号でどのアプリ（サービス）に渡すかを区別（HTTP 80, HTTPS 443）
 k-net-https         … HTTPS＝HTTP＋TLSで暗号化。中身は守られるがIPアドレス等は見える
*/
