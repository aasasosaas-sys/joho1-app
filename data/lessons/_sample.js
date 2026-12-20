// 見本（エンジンの動作確認用）。FILES に入れない。?sample のとき、またはレッスンが1つも無いときだけ読み込まれる。
// すべてのアニメーション（fade/up/left/pop/zoom/draw/flow/count/mark/pulse/type, data-hide）と部品を使っている。
export default [
  {
    id: "L-sample-packet", area: "ネットワーク", title: "【見本】パケットが届くまで", tier: 1, minutes: 5,
    k: ["k-packet-routing", "k-ip-address"], prereq: [], sims: ["net-packet", "net-route"],
    goal: "データがパケットに分けられ、ルーターを経由して届く流れを説明できる",
    slides: [
      {
        title: "このレッスンでできるようになること",
        html: `<p>メールや動画のデータは、そのまま1本で送られるのではありません。</p>
          <div class="sl-flow">
            <div class="sl-box" data-s="1">送りたい<br><b>データ</b></div>
            <div class="sl-box acc" data-s="2"><b>パケット</b>に<br>小分け</div>
            <div class="sl-box" data-s="3">ルーターが<br><b>中継</b></div>
            <div class="sl-box ok" data-s="4">相手で<br><b>組み立て</b></div>
          </div>
          <p data-s="5" data-a="fade">この流れを<span class="sl-key" data-a="mark" data-s="5">図で説明できる</span>ようになろう。</p>`,
        say: "▶ を押すたびに1つずつ出てくるよ。画面をタップしても進む。",
      },
      {
        title: "ルーターは「次の行き先」だけを決める",
        html: `<svg viewBox="0 0 520 220" role="img" aria-label="PCからルーター2台を経由してサーバへ">
            <rect x="10" y="85" width="90" height="50" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><text x="55" y="116" text-anchor="middle" font-size="16">PC</text>
            <g data-s="1" data-a="pop"><circle cx="200" cy="60" r="38" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="2"/><text x="200" y="66" text-anchor="middle" font-size="13">ルーターA</text></g>
            <g data-s="1" data-a="pop"><circle cx="320" cy="160" r="38" fill="var(--warm-soft)" stroke="var(--warm)" stroke-width="2"/><text x="320" y="166" text-anchor="middle" font-size="13">ルーターB</text></g>
            <rect x="420" y="85" width="90" height="50" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/><text x="465" y="116" text-anchor="middle" font-size="15">サーバ</text>
            <path id="sp-route" class="sl-ar" data-s="2" data-a="draw" d="M100 100 C130 75 145 62 160 60 M228 86 C255 105 275 120 288 134 M357 150 C380 135 395 118 416 110" marker-end="url(#sl-ah)"/>
            <path id="sp-flow" d="M100 100 Q200 20 320 160 T420 108" fill="none" stroke="none"/>
            <circle class="sl-dot" r="9" data-s="3" data-a="flow" data-path="#sp-flow"/>
            <text x="260" y="210" text-anchor="middle" font-size="14" fill="var(--ink2)" data-s="4" data-a="fade">各ルーターは宛先IPアドレスを見て、隣のどこへ渡すかを決める</text>
          </svg>`,
        say: "オレンジの点がパケット。経路全体を知っている人はいないのがポイント。",
        more: `<p>ルーターは<b>ルーティングテーブル</b>（宛先ネットワーク → 次に渡す相手）を持っていて、届いたパケットの宛先 IP アドレスと照らし合わせて転送先を決めます。</p><p>経路の途中が混んだり壊れたりしても、別の経路に回せるのがパケット交換の強みです。</p>`,
        sim: "net-route",
      },
      {
        title: "8ビットで表せるのは何通り？",
        html: `<p>1ビットは 0 か 1 の <b>2通り</b>。ビットが1つ増えるたびに2倍になる。</p>
          <div class="sl-formula" data-s="1" data-a="zoom">2×2×2×2×2×2×2×2 = 2<sup>8</sup></div>
          <div class="sl-big" data-s="2" data-a="pop"><b data-a="count" data-to="256">0</b> 通り</div>
          <p class="sl-note" data-s="3">前提：各ビットが 0 と 1 の2値をとるとき。nビットなら 2<sup>n</sup> 通り。</p>`,
        say: "数字が増えていくのを見てね。前提「2値」を忘れないこと。",
      },
      {
        title: "プログラムで数える（DNCL）",
        html: `<div class="sl-code">
            <div data-s="1" data-a="type">kosu = 1</div>
            <div data-s="2" data-a="type">i を 1 から 8 まで 1 ずつ増やしながら繰り返す:</div>
            <div data-s="2" data-a="type">⎿ kosu = kosu * 2</div>
            <div data-s="3" data-a="type">表示する(kosu)</div>
          </div>
          <div class="sl-box warn" data-s="4" data-hide="5">kosu はいくつ？ 予想してから ▶</div>
          <div class="sl-box ok" data-s="5" data-a="pop">256（1 を 2 倍することを 8 回）</div>`,
        say: "1行ずつ打ち込まれるよ。答えが出る前に予想してみよう。",
      },
      {
        title: "共テでの問われ方・よくある誤り",
        html: `<div class="sl-cmp">
            <div class="sl-box" data-s="1" data-a="left"><b>問われ方</b><small>「8ビットで表せる数の範囲は？」</small>0〜255（256通り）</div>
            <div class="sl-box ng" data-s="2" data-a="left"><b>よくある誤り</b><small>通り数と最大値の混同</small><span class="sl-ng"><s>0〜256</s></span></div>
          </div>
          <p class="sl-big" data-s="3" data-a="pulse" style="font-size:1.5em">通り数 − 1 ＝ 最大値（0から数えるとき）</p>`,
        say: "「何通り」と「いくつまで」は別物。0を数え忘れない。",
      },
      {
        title: "まとめ",
        html: `<div class="sl-grid3">
            <div class="sl-box acc" data-s="1"><b>小分け</b><small>データはパケットに分けて送る</small></div>
            <div class="sl-box acc" data-s="2"><b>中継</b><small>ルーターは次の行き先だけを決める</small></div>
            <div class="sl-box acc" data-s="3"><b>2<sup>n</sup></b><small>nビットで2<sup>n</sup>通り（2値のとき）</small></div>
          </div>
          <div class="sl-flow v" style="max-width:20em">
            <div class="sl-box" data-s="4" data-a="fade">スライドで理解</div>
            <div class="sl-box ok" data-s="5" data-a="fade">確認問題で確かめる</div>
          </div>`,
        say: "おつかれさま！このまま確認問題に進もう。",
      },
    ],
    check: ["cn-0040", "cn-0041", "cn-9999-missing", "cn-0042"],
  },
  {
    id: "L-sample-bits", area: "デジタル化", title: "【見本】2進数の重み", tier: 2, minutes: 3,
    k: ["k-binary-weights", "k-binary"], prereq: ["L-sample-packet", "L-unknown-prereq"], sims: ["num-binary"],
    goal: "2進数の各けたの重みを使って10進数に直せる",
    slides: [
      {
        title: "けたの重み",
        html: `<table><tr><th data-s="1" data-a="pop">8</th><th data-s="1" data-a="pop">4</th><th data-s="1" data-a="pop">2</th><th data-s="1" data-a="pop">1</th></tr>
          <tr><td>1</td><td>0</td><td>1</td><td>1</td></tr></table>
          <p data-s="2">1 のけたの重みを足す： <span data-a="mark" data-s="2">8 + 2 + 1</span> ＝ <b class="sl-key" data-s="3" data-a="count" data-to="11">0</b></p>`,
        say: "右から 1, 2, 4, 8 … と2倍ずつ。",
        sim: "num-binary",
      },
      {
        title: "縦の流れで確認",
        html: `<div class="sl-flow v"><div class="sl-box" data-s="1">2進数 1011</div><div class="sl-box acc" data-s="2">重み 8・2・1 を拾う</div><div class="sl-box ok" data-s="3">10進数 11</div></div>`,
      },
      {
        title: "まとめ",
        html: `<ul><li data-s="1">右から 1, 2, 4, 8 … の重み</li><li data-s="2">1 のけただけ足す</li></ul>`,
        say: "このレッスンには確認問題がまだ無い（見本）。",
      },
    ],
    check: [],
  },
];
