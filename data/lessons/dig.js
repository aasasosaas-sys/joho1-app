// 解説スライド：デジタル化／コンピュータ（L-dig-*）。生成: scratchpad gen_dig.py（数値は Python で検算済み）
export default [
 {
  "id": "L-dig-digital",
  "area": "デジタル化",
  "title": "デジタルとビット・バイト",
  "tier": 1,
  "minutes": 7,
  "k": [
   "k-digital-data",
   "k-analog-data",
   "k-digitization",
   "k-digital-merits",
   "k-binary-noise-robust",
   "k-bit",
   "k-byte",
   "k-prefix-units",
   "s-unit-convert"
  ],
  "prereq": [],
  "sims": [
   "num-binary"
  ],
  "goal": "アナログとデジタルの違いを説明し、ビット・バイト・KB・MBを条件どおりに換算できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">アナログとデジタルの違いを説明し、<br>ビット・バイト・KB・MBを<b>条件どおりに</b>換算できる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">アナログとデジタル</div><div class=\"sl-box\" data-s=\"3\">なぜ0と1？</div><div class=\"sl-box\" data-s=\"4\">ビットとバイト</div><div class=\"sl-box\" data-s=\"5\">単位の換算</div></div>",
    "say": "情報Ⅰのデジタル分野は、ぜんぶここから始まるよ。"
   },
   {
    "title": "アナログとデジタル",
    "html": "<svg viewBox=\"0 0 320 155\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><line x1=\"20\" y1=\"135\" x2=\"300\" y2=\"135\" stroke=\"var(--ink2)\" stroke-width=\"1\"/><text x=\"300\" y=\"150\" font-size=\"11\" text-anchor=\"end\" style=\"fill:var(--ink2)\">時間→</text><path d=\"M20.0 70.0 L22.3 67.6 L24.7 65.2 L27.0 62.8 L29.3 60.4 L31.7 58.1 L34.0 55.8 L36.3 53.5 L38.7 51.3 L41.0 49.2 L43.3 47.1 L45.7 45.1 L48.0 43.2 L50.3 41.4 L52.7 39.7 L55.0 38.1 L57.3 36.5 L59.7 35.1 L62.0 33.8 L64.3 32.7 L66.7 31.6 L69.0 30.7 L71.3 29.9 L73.7 29.3 L76.0 28.7 L78.3 28.4 L80.7 28.1 L83.0 28.0 L85.3 28.0 L87.7 28.2 L90.0 28.5 L92.3 29.0 L94.7 29.5 L97.0 30.3 L99.3 31.1 L101.7 32.1 L104.0 33.2 L106.3 34.4 L108.7 35.8 L111.0 37.2 L113.3 38.8 L115.7 40.5 L118.0 42.2 L120.3 44.1 L122.7 46.0 L125.0 48.1 L127.3 50.2 L129.7 52.3 L132.0 54.5 L134.3 56.8 L136.7 59.1 L139.0 61.5 L141.3 63.9 L143.7 66.3 L146.0 68.7 L148.3 71.1 L150.7 73.5 L153.0 75.9 L155.3 78.3 L157.7 80.7 L160.0 83.0 L162.3 85.3 L164.7 87.5 L167.0 89.7 L169.3 91.8 L171.7 93.8 L174.0 95.7 L176.3 97.6 L178.7 99.4 L181.0 101.1 L183.3 102.6 L185.7 104.1 L188.0 105.5 L190.3 106.7 L192.7 107.8 L195.0 108.8 L197.3 109.7 L199.7 110.4 L202.0 111.0 L204.3 111.4 L206.7 111.8 L209.0 112.0 L211.3 112.0 L213.7 111.9 L216.0 111.7 L218.3 111.3 L220.7 110.8 L223.0 110.1 L225.3 109.4 L227.7 108.5 L230.0 107.4 L232.3 106.3 L234.7 105.0 L237.0 103.6 L239.3 102.1 L241.7 100.5 L244.0 98.8 L246.3 96.9 L248.7 95.0 L251.0 93.1 L253.3 91.0 L255.7 88.9 L258.0 86.7 L260.3 84.4 L262.7 82.1 L265.0 79.8 L267.3 77.4 L269.7 75.0 L272.0 72.6 L274.3 70.2 L276.7 67.8 L279.0 65.4 L281.3 63.0 L283.7 60.6 L286.0 58.3 L288.3 56.0 L290.7 53.7 L293.0 51.5 L295.3 49.4 L297.7 47.3 L300.0 45.3\" stroke=\"var(--ink2)\" stroke-width=\"2.5\" fill=\"none\" data-s=\"1\" data-a=\"draw\"/><text x=\"60\" y=\"24\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">アナログ（連続）</text><line x1=\"20\" y1=\"10\" x2=\"300\" y2=\"10\" stroke=\"var(--line)\" stroke-width=\"0.6\" data-s=\"2\" data-a=\"fade\"/><line x1=\"20\" y1=\"30\" x2=\"300\" y2=\"30\" stroke=\"var(--line)\" stroke-width=\"0.6\" data-s=\"2\" data-a=\"fade\"/><line x1=\"20\" y1=\"50\" x2=\"300\" y2=\"50\" stroke=\"var(--line)\" stroke-width=\"0.6\" data-s=\"2\" data-a=\"fade\"/><line x1=\"20\" y1=\"70\" x2=\"300\" y2=\"70\" stroke=\"var(--line)\" stroke-width=\"0.6\" data-s=\"2\" data-a=\"fade\"/><line x1=\"20\" y1=\"90\" x2=\"300\" y2=\"90\" stroke=\"var(--line)\" stroke-width=\"0.6\" data-s=\"2\" data-a=\"fade\"/><line x1=\"20\" y1=\"110\" x2=\"300\" y2=\"110\" stroke=\"var(--line)\" stroke-width=\"0.6\" data-s=\"2\" data-a=\"fade\"/><line x1=\"20\" y1=\"130\" x2=\"300\" y2=\"130\" stroke=\"var(--line)\" stroke-width=\"0.6\" data-s=\"2\" data-a=\"fade\"/><path d=\"M20.0 70.0 L55.0 70.0 L55.0 30.0 L90.0 30.0 L90.0 30.0 L125.0 30.0 L125.0 50.0 L160.0 50.0 L160.0 90.0 L195.0 90.0 L195.0 110.0 L230.0 110.0 L230.0 110.0 L265.0 110.0 L265.0 70.0 L300.0 70.0\" stroke=\"var(--accent)\" stroke-width=\"3\" fill=\"none\" data-s=\"3\" data-a=\"draw\"/><text x=\"300\" y=\"24\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"3\" data-a=\"fade\">デジタル（とびとび）</text></svg><p data-s=\"4\"><span class=\"sl-key\">アナログ</span>＝連続して変わる量。<span class=\"sl-key\">デジタル</span>＝決まった段階（とびとびの値）で表した量。</p>",
    "say": "階段のように「段」に当てはめたものがデジタルだよ。",
    "more": "<p>温度計の液柱や針の時計はアナログ、数字で表示する時計はデジタル。デジタル化では、段に当てはめるときに元の情報の細かい部分が少し失われる。</p>"
   },
   {
    "title": "なぜ0と1の2段階？",
    "html": "<svg viewBox=\"0 0 320 148\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><text x=\"10\" y=\"34\" font-size=\"13\" text-anchor=\"start\" style=\"fill:var(--ink2)\">1</text><text x=\"10\" y=\"94\" font-size=\"13\" text-anchor=\"start\" style=\"fill:var(--ink2)\">0</text><path d=\"M20.0 30.0 L55.0 30.0 L55.0 90.0 L90.0 90.0 L90.0 30.0 L125.0 30.0 L125.0 30.0 L160.0 30.0 L160.0 90.0 L195.0 90.0 L195.0 30.0 L230.0 30.0 L230.0 90.0 L265.0 90.0 L265.0 90.0 L300.0 90.0\" stroke=\"var(--accent)\" stroke-width=\"2.5\" fill=\"none\" data-s=\"1\" data-a=\"draw\"/><path d=\"M20.0 25.3 L25.0 30.8 L30.0 27.7 L35.0 31.9 L40.0 32.3 L45.0 22.2 L50.0 21.2 L55.0 36.1 L55.0 85.7 L60.0 85.2 L65.0 98.9 L70.0 89.5 L75.0 96.1 L80.0 89.6 L85.0 92.5 L90.0 83.7 L90.0 32.4 L95.0 36.6 L100.0 30.4 L105.0 34.3 L110.0 33.1 L115.0 22.2 L120.0 34.6 L125.0 31.6 L125.0 26.4 L130.0 21.6 L135.0 36.6 L140.0 29.5 L145.0 33.9 L150.0 36.8 L155.0 33.9 L160.0 37.6 L160.0 88.1 L165.0 95.4 L170.0 89.0 L175.0 97.8 L180.0 96.8 L185.0 82.8 L190.0 83.4 L195.0 84.9 L195.0 38.4 L200.0 28.9 L205.0 32.3 L210.0 26.4 L215.0 30.1 L220.0 27.9 L225.0 27.3 L230.0 31.5 L230.0 91.5 L235.0 97.3 L240.0 93.3 L245.0 97.7 L250.0 96.4 L255.0 98.8 L260.0 93.1 L265.0 83.9 L265.0 96.5 L270.0 98.4 L275.0 97.3 L280.0 91.2 L285.0 93.8 L290.0 84.8 L295.0 96.0 L300.0 91.3\" stroke=\"var(--warm)\" stroke-width=\"2\" fill=\"none\" data-s=\"2\" data-a=\"draw\"/><text x=\"20\" y=\"122\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--warm)\" data-s=\"2\" data-a=\"fade\">ノイズが混ざっても…</text><line x1=\"20\" y1=\"60\" x2=\"300\" y2=\"60\" stroke=\"var(--ok)\" stroke-width=\"2\" data-s=\"3\" data-a=\"draw\" stroke-dasharray=\"6 4\"/><text x=\"300\" y=\"140\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"3\" data-a=\"fade\">点線より上→1、下→0</text></svg><p data-s=\"4\">段が2つだけなら、少し乱れても<span class=\"sl-key\">0か1かを読み違えにくい</span>。段が多いと、隣の段と間違えやすい。</p>",
    "say": "2段階は「ざっくり」だからこそ、ノイズに強いんだ。"
   },
   {
    "title": "デジタルにすると何がうれしい？",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\" data-a=\"pop\">コピーしても<br><b>劣化しない</b></div><div class=\"sl-box\" data-s=\"2\" data-a=\"pop\">加工・圧縮・<br><b>検索がしやすい</b></div><div class=\"sl-box\" data-s=\"3\" data-a=\"pop\">文字も音も画像も<br><b>同じ0と1で扱える</b></div></div><div class=\"sl-ng\" data-s=\"4\">✕ <s>デジタルなら元の情報が完全に残る</s><br>→ 段に当てはめた時点で、細かい部分は失われる（区切り方しだい）</div>",
    "say": "利点と同時に「失われる部分がある」こともセットで覚えよう。"
   },
   {
    "title": "ビットとバイト",
    "html": "<svg viewBox=\"0 0 326 112\" width=\"100%\" style=\"max-width:407px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"pop\"><rect x=\"12\" y=\"30\" width=\"32\" height=\"36\" rx=\"6\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"28\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"50\" y=\"30\" width=\"32\" height=\"36\" rx=\"6\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"66\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">0</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"88\" y=\"30\" width=\"32\" height=\"36\" rx=\"6\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"104\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">0</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"126\" y=\"30\" width=\"32\" height=\"36\" rx=\"6\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"142\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"164\" y=\"30\" width=\"32\" height=\"36\" rx=\"6\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"180\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">0</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"202\" y=\"30\" width=\"32\" height=\"36\" rx=\"6\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"218\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">0</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"240\" y=\"30\" width=\"32\" height=\"36\" rx=\"6\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"256\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"278\" y=\"30\" width=\"32\" height=\"36\" rx=\"6\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"294\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">0</text></g><text x=\"28\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">1ビット</text><path d=\"M12 76 Q160 96 314 76\" stroke=\"var(--warm)\" stroke-width=\"2\" fill=\"none\" data-s=\"3\" data-a=\"draw\"/><text x=\"163\" y=\"104\" font-size=\"15\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"3\" data-a=\"fade\">8ビット ＝ 1バイト（B）</text></svg><p data-s=\"1\"><span class=\"sl-key\">ビット(bit)</span>＝0か1の1けた分。情報量の最小単位。</p><div class=\"sl-formula\"><div data-s=\"3\">1 B ＝ 8 bit</div></div><p class=\"sl-note\" data-s=\"4\">ビットは小文字 b、バイトは大文字 B と書くことが多い。</p>",
    "say": "電球1個が1ビット。8個まとめると1バイトだよ。"
   },
   {
    "title": "大きな量は補助単位で",
    "html": "<svg viewBox=\"0 0 326 108\" width=\"100%\" style=\"max-width:407px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"left\"><rect x=\"8\" y=\"40\" width=\"50\" height=\"36\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"33\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\">B</text></g><path class=\"sl-ar\" d=\"M60 58 L70 58\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"65\" y=\"32\" font-size=\"10\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">×1000</text><g data-s=\"2\" data-a=\"left\"><rect x=\"72\" y=\"40\" width=\"50\" height=\"36\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"97\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\">KB</text></g><path class=\"sl-ar\" d=\"M124 58 L134 58\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"129\" y=\"32\" font-size=\"10\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">×1000</text><g data-s=\"3\" data-a=\"left\"><rect x=\"136\" y=\"40\" width=\"50\" height=\"36\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"161\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\">MB</text></g><path class=\"sl-ar\" d=\"M188 58 L198 58\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><text x=\"193\" y=\"32\" font-size=\"10\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"3\" data-a=\"fade\">×1000</text><g data-s=\"4\" data-a=\"left\"><rect x=\"200\" y=\"40\" width=\"50\" height=\"36\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"225\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\">GB</text></g><path class=\"sl-ar\" d=\"M252 58 L262 58\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><text x=\"257\" y=\"32\" font-size=\"10\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"4\" data-a=\"fade\">×1000</text><g data-s=\"5\" data-a=\"left\"><rect x=\"264\" y=\"40\" width=\"50\" height=\"36\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"289\" y=\"64\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\">TB</text></g><text x=\"160\" y=\"100\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"5\" data-a=\"fade\">（条件によっては ×1024）</text></svg><p data-s=\"5\">1KB を <span class=\"sl-key\">1000B</span> とするか <span class=\"sl-key\">1024B</span> とするかは、<span data-s=\"5\" data-a=\"mark\">問題文の条件に従う</span>。</p>",
    "say": "共テでは「1KB＝1000Bとする」のように必ず書いてあるよ。",
    "more": "<p>1024＝2¹⁰ なので、コンピュータの内部では1024倍で区切ることがある。区別するために KiB（キビバイト）と書く方式もある。</p>"
   },
   {
    "title": "換算は「1段ずつ」",
    "html": "<p>例：3MB は何ビット？（条件：1MB＝1000KB、1KB＝1000B）</p><div class=\"sl-formula\"><div data-s=\"1\">3 MB</div><div data-s=\"2\">×1000 → 3,000 KB</div><div data-s=\"3\">×1000 → 3,000,000 B</div><div data-s=\"4\">×8 → <b>24,000,000 bit</b></div></div><p class=\"sl-note\" data-s=\"5\">最後の「×8」でバイト→ビット。ここを忘れる人が多い。</p>",
    "say": "1段ずつ単位を書いて進めば、桁を間違えないよ。"
   },
   {
    "title": "共テの罠：bit と Byte",
    "html": "<p data-s=\"1\">200MB のファイルを 50Mbps の回線で送ると何秒？<br><span class='sl-note'>条件：1MB＝10⁶B、1Mbps＝10⁶bit/秒、効率100%</span></p><div class=\"sl-ng\" data-s=\"2\">✕ <s>200 ÷ 50 ＝ 4 秒</s></div><p data-s=\"3\">Mbps は <span data-s=\"3\" data-a=\"mark\">ビット</span>／秒、MB は <span data-s=\"3\" data-a=\"mark\">バイト</span>。単位をそろえる。</p><div class=\"sl-formula\"><div data-s=\"4\">200 MB × 8 ＝ 1,600 Mbit</div><div data-s=\"5\">1,600 ÷ 50 ＝ <b>32 秒</b></div></div>",
    "say": "速度は小文字bのビット、ファイルは大文字Bのバイト。ここが一番の罠だよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. デジタル＝とびとびの値。2段階（0/1）はノイズに強い</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 1B＝8bit。KB・MB は ×1000 か ×1024（条件を見る）</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 通信速度は bit/秒。ファイルの B は ×8 してから割る</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0037",
   "cn-0040",
   "sm-0109",
   "cn-0062",
   "cn-0063",
   "sm-0301"
  ]
 },
 {
  "id": "L-dig-bits",
  "area": "デジタル化",
  "title": "nビットで何通り？必要なビット数",
  "tier": 1,
  "minutes": 8,
  "k": [
   "k-bit-patterns",
   "s-count-patterns",
   "s-required-bits",
   "k-combinations",
   "c-encoding-design",
   "k-bit"
  ],
  "prereq": [
   "L-dig-digital"
  ],
  "sims": [
   "num-binary"
  ],
  "goal": "nビットで表せる種類数2ⁿと、区別に必要な最小ビット数を求められる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">nビットで表せる種類数（2<sup>n</sup>）と、<br>区別に必要な<b>最小ビット数</b>を求められる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">1ビット増えると2倍</div><div class=\"sl-box\" data-s=\"3\">2のべき乗の表</div><div class=\"sl-box\" data-s=\"4\">必要ビット数</div><div class=\"sl-box\" data-s=\"5\">組合せの数</div></div><p class=\"sl-note\" data-s=\"6\">前：デジタルとビット・バイト</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "1ビット増えると2倍",
    "html": "<svg viewBox=\"0 0 320 150\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><text x=\"8\" y=\"38\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">1ビット</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"56\" y=\"20\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"69.5\" y=\"38\" font-size=\"12\" text-anchor=\"middle\">0</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"85\" y=\"20\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"98.5\" y=\"38\" font-size=\"12\" text-anchor=\"middle\">1</text></g><text x=\"316\" y=\"38\" font-size=\"13\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">2通り</text><text x=\"8\" y=\"82\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">2ビット</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"56\" y=\"64\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"69.5\" y=\"82\" font-size=\"12\" text-anchor=\"middle\">00</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"85\" y=\"64\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"98.5\" y=\"82\" font-size=\"12\" text-anchor=\"middle\">01</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"114\" y=\"64\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"127.5\" y=\"82\" font-size=\"12\" text-anchor=\"middle\">10</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"143\" y=\"64\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"156.5\" y=\"82\" font-size=\"12\" text-anchor=\"middle\">11</text></g><text x=\"316\" y=\"82\" font-size=\"13\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"fade\">4通り</text><text x=\"8\" y=\"126\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--ink2)\" data-s=\"3\" data-a=\"fade\">3ビット</text><g data-s=\"3\" data-a=\"pop\"><rect x=\"56\" y=\"108\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"69.5\" y=\"126\" font-size=\"10\" text-anchor=\"middle\">000</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"85\" y=\"108\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"98.5\" y=\"126\" font-size=\"10\" text-anchor=\"middle\">001</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"114\" y=\"108\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"127.5\" y=\"126\" font-size=\"10\" text-anchor=\"middle\">010</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"143\" y=\"108\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"156.5\" y=\"126\" font-size=\"10\" text-anchor=\"middle\">011</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"172\" y=\"108\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"185.5\" y=\"126\" font-size=\"10\" text-anchor=\"middle\">100</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"201\" y=\"108\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"214.5\" y=\"126\" font-size=\"10\" text-anchor=\"middle\">101</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"230\" y=\"108\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"243.5\" y=\"126\" font-size=\"10\" text-anchor=\"middle\">110</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"259\" y=\"108\" width=\"27\" height=\"26\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"272.5\" y=\"126\" font-size=\"10\" text-anchor=\"middle\">111</text></g><text x=\"316\" y=\"126\" font-size=\"13\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"3\" data-a=\"fade\">8通り</text></svg><p data-s=\"4\">新しいビットが0の場合と1の場合で、<span class=\"sl-key\">今までの全パターンが2組</span>できる。</p>",
    "say": "ビットを1つ足すたびに、パターンはちょうど2倍になるよ。"
   },
   {
    "title": "nビット → 2<sup>n</sup>通り",
    "html": "<div style=\"display:flex;gap:10px;align-items:center;justify-content:center\"><table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>ビット数 n</th><th>パターン数 2ⁿ</th></tr><tr data-s=\"1\"><td>1</td><td>2</td></tr><tr data-s=\"1\"><td>2</td><td>4</td></tr><tr data-s=\"1\"><td>3</td><td>8</td></tr><tr data-s=\"2\"><td>4</td><td>16</td></tr><tr data-s=\"2\"><td>5</td><td>32</td></tr><tr data-s=\"2\"><td>6</td><td>64</td></tr><tr data-s=\"3\"><td>7</td><td>128</td></tr><tr data-s=\"3\"><td>8</td><td>256</td></tr><tr data-s=\"3\"><td>9</td><td>512</td></tr><tr data-s=\"4\"><td>10</td><td>1,024</td></tr></table><div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"pop\">8ビット<br>＝<b>256</b>通り</div><div class=\"sl-box warn\" data-s=\"4\" data-a=\"pop\">10ビット<br>＝<b>1,024</b>通り</div></div></div>",
    "say": "2,4,8,16,32,64,128,256 は、すぐ言えるようにしておこう。",
    "more": "<p>2¹⁰＝1024 は約1000。だから 2²⁰ は約100万、2³⁰ は約10億と見積もれる。</p>"
   },
   {
    "title": "逆向き：何ビット必要？",
    "html": "<p>50人に別々の2進数の番号をつける。最小何ビット？</p><svg viewBox=\"0 0 320 138\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><line x1=\"20\" y1=\"60\" x2=\"300\" y2=\"60\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><g data-s=\"1\" data-a=\"fade\"><line x1=\"40\" y1=\"52\" x2=\"40\" y2=\"68\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"40\" y=\"88\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">16(2⁴)</text></g><g data-s=\"1\" data-a=\"fade\"><line x1=\"130\" y1=\"52\" x2=\"130\" y2=\"68\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"130\" y=\"88\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">32(2⁵)</text></g><g data-s=\"1\" data-a=\"fade\"><line x1=\"290\" y1=\"52\" x2=\"290\" y2=\"68\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"290\" y=\"88\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">64(2⁶)</text></g><g data-s=\"2\" data-a=\"pop\"><circle cx=\"213\" cy=\"60\" r=\"7\" fill=\"var(--warm)\" stroke=\"none\"/><text x=\"213\" y=\"40\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\">50人</text></g><path d=\"M130 60 L213 60\" stroke=\"var(--ng)\" stroke-width=\"5\" fill=\"none\" data-s=\"3\" data-a=\"draw\"/><text x=\"171\" y=\"112\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ng)\" data-s=\"3\" data-a=\"fade\">5ビット(32通り)では足りない</text><path d=\"M130 60 L290 60\" stroke=\"var(--ok)\" stroke-width=\"5\" fill=\"none\" data-s=\"4\" data-a=\"draw\" opacity=\"0.6\"/><text x=\"210\" y=\"130\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"4\" data-a=\"fade\">6ビット(64通り)なら全員に番号OK</text></svg><div class=\"sl-formula\"><div data-s=\"5\">2⁵＝32 ＜ 50 ≦ 64＝2⁶ → <b>6ビット</b></div></div>",
    "say": "「その人数以上になる最小の2のべき乗」を探すんだ。"
   },
   {
    "title": "境目に注意：ちょうど 2<sup>n</sup> のとき",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box ok\" data-s=\"1\">64人<br>2⁶＝64 ≧ 64<br>→ <b>6ビット</b>で足りる</div><div class=\"sl-box warn\" data-s=\"2\">65人<br>2⁶＝64 ＜ 65<br>→ <b>7ビット</b>必要</div></div><p data-s=\"3\">6ビットの番号は <span class=\"sl-key\">0〜63</span> の64通り。最大値は <span data-s=\"3\" data-a=\"mark\">64ではなく63</span>。</p><p class=\"sl-note\" data-s=\"4\">「表せる種類数」と「表せる最大の値」は1ずれる。</p>",
    "say": "数え始めが0だから、最大値は2ⁿ−1になるよ。"
   },
   {
    "title": "2択でなくても考え方は同じ",
    "html": "<p>赤・黄・緑に光るランプ（消灯なし）を4個並べると何通り？</p><svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"fade\"><circle cx=\"50\" cy=\"34\" r=\"16\" fill=\"none\" stroke=\"var(--ink2)\"/><text x=\"50\" y=\"72\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">ランプ1</text></g><g data-s=\"2\" data-a=\"pop\"><circle cx=\"36\" cy=\"34\" r=\"5\" fill=\"var(--ng)\" stroke=\"none\"/><circle cx=\"50\" cy=\"34\" r=\"5\" fill=\"var(--warm)\" stroke=\"none\"/><circle cx=\"64\" cy=\"34\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\"/><text x=\"50\" y=\"92\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\">3通り</text></g><text x=\"86\" y=\"40\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"3\" data-a=\"fade\">×</text><g data-s=\"1\" data-a=\"fade\"><circle cx=\"122\" cy=\"34\" r=\"16\" fill=\"none\" stroke=\"var(--ink2)\"/><text x=\"122\" y=\"72\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">ランプ2</text></g><g data-s=\"2\" data-a=\"pop\"><circle cx=\"108\" cy=\"34\" r=\"5\" fill=\"var(--ng)\" stroke=\"none\"/><circle cx=\"122\" cy=\"34\" r=\"5\" fill=\"var(--warm)\" stroke=\"none\"/><circle cx=\"136\" cy=\"34\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\"/><text x=\"122\" y=\"92\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\">3通り</text></g><text x=\"158\" y=\"40\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"3\" data-a=\"fade\">×</text><g data-s=\"1\" data-a=\"fade\"><circle cx=\"194\" cy=\"34\" r=\"16\" fill=\"none\" stroke=\"var(--ink2)\"/><text x=\"194\" y=\"72\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">ランプ3</text></g><g data-s=\"2\" data-a=\"pop\"><circle cx=\"180\" cy=\"34\" r=\"5\" fill=\"var(--ng)\" stroke=\"none\"/><circle cx=\"194\" cy=\"34\" r=\"5\" fill=\"var(--warm)\" stroke=\"none\"/><circle cx=\"208\" cy=\"34\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\"/><text x=\"194\" y=\"92\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\">3通り</text></g><text x=\"230\" y=\"40\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"3\" data-a=\"fade\">×</text><g data-s=\"1\" data-a=\"fade\"><circle cx=\"266\" cy=\"34\" r=\"16\" fill=\"none\" stroke=\"var(--ink2)\"/><text x=\"266\" y=\"72\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">ランプ4</text></g><g data-s=\"2\" data-a=\"pop\"><circle cx=\"252\" cy=\"34\" r=\"5\" fill=\"var(--ng)\" stroke=\"none\"/><circle cx=\"266\" cy=\"34\" r=\"5\" fill=\"var(--warm)\" stroke=\"none\"/><circle cx=\"280\" cy=\"34\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\"/><text x=\"266\" y=\"92\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\">3通り</text></g></svg><div class=\"sl-formula\"><div data-s=\"4\">3 × 3 × 3 × 3 ＝ 3⁴ ＝ <b>81通り</b></div></div><p class=\"sl-note\" data-s=\"5\">1つあたり k 通りのものが n 個 → kⁿ 通り（積の法則）。ビットは k＝2 の場合。</p>",
    "say": "1つずつの選び方を掛け算するのが基本だよ。"
   },
   {
    "title": "分けて表す？まとめて番号？",
    "html": "<p>学年1〜3・組1〜8・番号1〜40 を2進数で表す</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">学年 3種→<b>2</b>ビット</div><div class=\"sl-box\" data-s=\"2\">組 8種→<b>3</b>ビット</div><div class=\"sl-box\" data-s=\"3\">番号 40種→<b>6</b>ビット</div></div><div class=\"sl-formula\"><div data-s=\"4\">別々に並べる：2＋3＋6＝<b>11ビット</b></div><div data-s=\"5\">通し番号：3×8×40＝960人 → 2¹⁰＝1024 ≧ 960 → <b>10ビット</b></div></div><p class=\"sl-note\" data-s=\"6\">まとめた方が短くなることがある（むだな組合せが減る）。</p>",
    "say": "設計の比べ方も、共テでよく問われる形だよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\">✕ <s>26種類 → 26÷2＝13ビット</s><br>→ 2ⁿ ≧ 26 → 2⁵＝32 なので <b>5ビット</b></div><div class=\"sl-ng\" data-s=\"2\">✕ <s>7ビット→10ビットで 3倍</s><br>→ 増えたのは3ビット → 2³＝<b>8倍</b></div><p data-s=\"3\">表の読み取り型では「<span data-s=\"3\" data-a=\"mark\">何を1パターンと数えるか</span>」（時刻・マス・タイル）を先に決める。</p>",
    "say": "「足し算・割り算」ではなく「2の何乗か」で考えよう。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. nビット → 2ⁿ 通り（1ビット増で2倍）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 必要ビット数：2ⁿ ≧ 種類数 となる最小の n</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. k通りのものが n個 → kⁿ通り。最大値は種類数−1</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0042",
   "cn-0046",
   "cn-0041",
   "cn-0047",
   "cn-0044",
   "cn-0048"
  ]
 },
 {
  "id": "L-dig-binary",
  "area": "デジタル化",
  "title": "2進数と位の重み",
  "tier": 1,
  "minutes": 9,
  "k": [
   "k-binary",
   "k-binary-weights",
   "k-bin-to-dec",
   "k-dec-to-bin",
   "s-bin-dec",
   "k-binary-shift"
  ],
  "prereq": [
   "L-dig-bits"
  ],
  "sims": [
   "num-binary"
  ],
  "goal": "2進数と10進数を位の重みで相互に変換できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">2進数と10進数を<br><b>位の重み</b>で相互に変換できる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">10進数の位</div><div class=\"sl-box\" data-s=\"3\">2進数の位</div><div class=\"sl-box\" data-s=\"4\">2→10</div><div class=\"sl-box\" data-s=\"5\">10→2</div></div><p class=\"sl-note\" data-s=\"6\">前：nビットで何通り？</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "ふだんの10進数のしくみ",
    "html": "<svg viewBox=\"0 0 320 138\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"60\" y=\"30\" width=\"56\" height=\"44\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"88\" y=\"60\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"bold\">3</text><text x=\"88\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">100の位</text><text x=\"88\" y=\"96\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" data-s=\"2\" data-a=\"up\">3×100</text><rect x=\"134\" y=\"30\" width=\"56\" height=\"44\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"162\" y=\"60\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"bold\">5</text><text x=\"162\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">10の位</text><text x=\"162\" y=\"96\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" data-s=\"2\" data-a=\"up\">5×10</text><rect x=\"208\" y=\"30\" width=\"56\" height=\"44\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"236\" y=\"60\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"bold\">2</text><text x=\"236\" y=\"20\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">1の位</text><text x=\"236\" y=\"96\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" data-s=\"2\" data-a=\"up\">2×1</text><path class=\"sl-ar\" d=\"M218 112 L80 112\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><text x=\"150\" y=\"130\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"3\" data-a=\"fade\">左へ1つ進むごとに ×10</text></svg><div class=\"sl-formula\"><div data-s=\"2\">352 ＝ 300 ＋ 50 ＋ 2</div></div>",
    "say": "まずはおなじみの10進数で「位の重み」を確認しよう。"
   },
   {
    "title": "2進数の位の重み",
    "html": "<svg viewBox=\"0 0 320 110\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"6\" y=\"34\" width=\"34\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"45\" y=\"34\" width=\"34\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"84\" y=\"34\" width=\"34\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"123\" y=\"34\" width=\"34\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"162\" y=\"34\" width=\"34\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"201\" y=\"34\" width=\"34\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"34\" width=\"34\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"279\" y=\"34\" width=\"34\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"23\" y=\"56\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">128</text><text x=\"62\" y=\"56\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">64</text><text x=\"101\" y=\"56\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">32</text><text x=\"140\" y=\"56\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">16</text><text x=\"179\" y=\"56\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">8</text><text x=\"218\" y=\"56\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">4</text><text x=\"257\" y=\"56\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">2</text><text x=\"296\" y=\"56\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><path class=\"sl-ar\" d=\"M300 86 L20 86\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><text x=\"160\" y=\"104\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"4\" data-a=\"fade\">左へ1つ進むごとに ×2</text></svg><p data-s=\"4\">右から <span class=\"sl-key\">1, 2, 4, 8, 16, 32, 64, 128</span>。どれも 2 のべき乗。</p>",
    "say": "2進数は、位が1つ上がるごとに重みが2倍になるよ。"
   },
   {
    "title": "2進数 → 10進数",
    "html": "<p>101101 を10進数に。1の位置の重みを足す。</p><svg viewBox=\"0 0 320 76\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"54\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"71.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"54\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"71.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"71.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">32</text><rect x=\"92\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"109.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"109.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">16</text><rect x=\"130\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"147.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"130\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"147.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"147.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">8</text><rect x=\"168\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"185.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"3\" data-a=\"pop\"><rect x=\"168\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"185.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"185.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">4</text><rect x=\"206\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"223.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"223.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">2</text><rect x=\"244\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"261.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"4\" data-a=\"pop\"><rect x=\"244\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"261.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"261.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">1</text></svg><div class=\"sl-formula\"><div data-s=\"4\">32 ＋ 8 ＋ 4 ＋ 1</div><div data-s=\"5\">＝ <b data-a=\"count\" data-to=\"45\">0</b></div></div>",
    "say": "1が立っている所の重みだけを足せばいいんだ。"
   },
   {
    "title": "10進数 → 2進数（大きい重みから引く）",
    "html": "<p>75 を2進数に。入る重みを大きい順に取る。</p><div class=\"sl-flow\"><div class=\"sl-box acc\" data-s=\"1\">75−<b>64</b>＝11</div><div class=\"sl-box acc\" data-s=\"2\">11−<b>8</b>＝3</div><div class=\"sl-box acc\" data-s=\"3\">3−<b>2</b>＝1</div><div class=\"sl-box acc\" data-s=\"4\">1−<b>1</b>＝0</div></div><svg viewBox=\"0 0 320 76\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"40\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"57.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"5\" data-a=\"pop\"><rect x=\"40\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"57.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"57.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">64</text><rect x=\"78\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"95.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"95.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">32</text><rect x=\"116\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"133.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"133.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">16</text><rect x=\"154\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"171.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"5\" data-a=\"pop\"><rect x=\"154\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"171.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"171.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">8</text><rect x=\"192\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"209.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"209.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">4</text><rect x=\"230\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"247.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"5\" data-a=\"pop\"><rect x=\"230\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"247.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"247.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">2</text><rect x=\"268\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"285.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"5\" data-a=\"pop\"><rect x=\"268\" y=\"30\" width=\"34\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"285.0\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"285.0\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">1</text></svg><div class=\"sl-formula\"><div data-s=\"6\">75 ＝ <b>1001011</b></div></div>",
    "say": "使った重みの所に1、使わなかった所に0を書くよ。"
   },
   {
    "title": "もう1つの方法：2で割り続ける",
    "html": "<div style=\"display:flex;align-items:center;justify-content:center;gap:6px\"><table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>式</th><th>商</th><th>余り</th></tr><tr data-s=\"1\"><td>75 ÷ 2</td><td>37</td><td>余り <b>1</b></td></tr><tr data-s=\"2\"><td>37 ÷ 2</td><td>18</td><td>余り <b>1</b></td></tr><tr data-s=\"3\"><td>18 ÷ 2</td><td>9</td><td>余り <b>0</b></td></tr><tr data-s=\"4\"><td>9 ÷ 2</td><td>4</td><td>余り <b>1</b></td></tr><tr data-s=\"5\"><td>4 ÷ 2</td><td>2</td><td>余り <b>0</b></td></tr><tr data-s=\"6\"><td>2 ÷ 2</td><td>1</td><td>余り <b>0</b></td></tr><tr data-s=\"7\"><td>1 ÷ 2</td><td>0</td><td>余り <b>1</b></td></tr></table><div style=\"width:60px\"><svg viewBox=\"0 0 80 180\" width=\"100%\" style=\"max-width:60px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><path class=\"sl-ar\" d=\"M40 170 L40 10\" marker-end=\"url(#sl-ah)\" data-s=\"8\" data-a=\"draw\"/></svg></div></div><p data-s=\"8\">余りを<span data-s=\"8\" data-a=\"mark\">下から上へ</span>読む → <b>1001011</b></p>",
    "say": "読む向きは「下から」。逆に読むと別の数になってしまうよ。"
   },
   {
    "title": "8ビットの最大値は？",
    "html": "<svg viewBox=\"0 0 320 76\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"6\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"23.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"6\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"23.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"23.5\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">128</text><rect x=\"45\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"62.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"45\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"62.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"62.5\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">64</text><rect x=\"84\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"101.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"84\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"101.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"101.5\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">32</text><rect x=\"123\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"140.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"123\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"140.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"140.5\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">16</text><rect x=\"162\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"179.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"162\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"179.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"179.5\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">8</text><rect x=\"201\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"218.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"201\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"218.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"218.5\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">4</text><rect x=\"240\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"257.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"240\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"257.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"257.5\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">2</text><rect x=\"279\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"296.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"279\" y=\"30\" width=\"35\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"296.5\" y=\"53.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"296.5\" y=\"24\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">1</text></svg><div class=\"sl-formula\"><div data-s=\"2\">128＋64＋32＋16＋8＋4＋2＋1 ＝ <b>255</b></div></div><div class=\"sl-ng\" data-s=\"3\">✕ <s>最大値は 256</s><br>→ 256通り（0〜255）なので最大は 2⁸−1＝255</div>",
    "say": "全部1にすると、2ⁿ−1 になるよ。"
   },
   {
    "title": "左に1けたずらすと2倍",
    "html": "<svg viewBox=\"0 0 330 118\" width=\"100%\" style=\"max-width:412px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"6\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"22.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"42\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"58.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"78\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"94.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"114\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"130.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"114\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"130.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"150\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"166.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"186\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"202.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"186\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"202.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"222\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"238.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"222\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"238.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"258\" y=\"16\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"274.0\" y=\"37.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><path class=\"sl-ar\" d=\"M130 52 L94 76\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M202 52 L166 76\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M238 52 L202 76\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"6\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"22.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"42\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"58.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"78\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"94.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"78\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"94.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"114\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"130.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"150\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"166.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"150\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"166.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"186\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"202.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"186\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"202.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"222\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"238.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"258\" y=\"80\" width=\"32\" height=\"32\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"274.0\" y=\"101.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text></g><text x=\"326\" y=\"36\" font-size=\"13\" text-anchor=\"end\" style=\"fill:var(--ink2)\">22</text><text x=\"326\" y=\"100\" font-size=\"13\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">44</text></svg><p data-s=\"3\">左シフト1回＝<span class=\"sl-key\">×2</span>、右シフト1回＝<span class=\"sl-key\">÷2（余りは捨てる）</span>。</p><p class=\"sl-note\" data-s=\"4\">条件：決められたけた数からあふれたビットは捨てる。8ビットなら上位があふれると2倍にならない。</p>",
    "say": "10進数で右に0を付けると10倍になるのと同じしくみだよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">問題独自の規則で2進数を使う（図案・マス目・センサー値など）。<br>まず<b>例で規則を確かめて</b>から使う。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>重みを左右逆に読む</s><br>→ どちらが上位けたか、問題の例で確認</div><div class=\"sl-ng\" data-s=\"3\">✕ <s>8けた目の重みを 2⁸＝256</s><br>→ 右端が 2⁰ なので 8けた目は 2⁷＝128</div>",
    "say": "1ずれと読む向きのミスが、2進数の失点のほとんどだよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 2進数の重みは右から 1,2,4,8,…（左へ×2）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 2→10：1の所の重みを足す／10→2：大きい重みから引く</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. nビットの最大値は 2ⁿ−1。左シフトで×2</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0050",
   "cn-0052",
   "cn-0053",
   "cn-0051",
   "cn-0054",
   "cn-0242"
  ]
 },
 {
  "id": "L-dig-hex",
  "area": "デジタル化",
  "title": "16進数とカラーコード",
  "tier": 1,
  "minutes": 7,
  "k": [
   "k-hexadecimal",
   "s-hex",
   "k-color-code",
   "s-color-code"
  ],
  "prereq": [
   "L-dig-binary"
  ],
  "sims": [
   "num-binary"
  ],
  "goal": "2進数と16進数を4ビットずつ変換し、カラーコードを読める",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">2進数と16進数を<b>4ビットずつ</b>変換し、<br>カラーコードを読める</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">なぜ16進？</div><div class=\"sl-box\" data-s=\"3\">0〜F の対応</div><div class=\"sl-box\" data-s=\"4\">4ビット区切り</div><div class=\"sl-box\" data-s=\"5\">カラーコード</div></div><p class=\"sl-note\" data-s=\"6\">前：2進数と位の重み</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "2進数は長すぎる",
    "html": "<div class=\"sl-big\" data-s=\"1\">11011110</div><p data-s=\"1\">8けたもあると読み間違えやすい。</p><p data-s=\"2\">4ビット＝2⁴＝<span class=\"sl-key\">16通り</span> → 16進数の1けたにぴったり。</p><div class=\"sl-big\" data-s=\"3\" data-a=\"pop\">→ DE</div><p class=\"sl-note\" data-s=\"4\">16進数は「2進数を短く書く方法」として使われる。</p>",
    "say": "16進数は人間が読みやすくするための書き方なんだ。"
   },
   {
    "title": "0〜15 と 0〜F の対応",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr data-s=\"1\"><td>0<br><small>0000</small><br><b>0</b></td><td>1<br><small>0001</small><br><b>1</b></td><td>2<br><small>0010</small><br><b>2</b></td><td>3<br><small>0011</small><br><b>3</b></td></tr><tr data-s=\"2\"><td>4<br><small>0100</small><br><b>4</b></td><td>5<br><small>0101</small><br><b>5</b></td><td>6<br><small>0110</small><br><b>6</b></td><td>7<br><small>0111</small><br><b>7</b></td></tr><tr data-s=\"3\"><td>8<br><small>1000</small><br><b>8</b></td><td>9<br><small>1001</small><br><b>9</b></td><td>10<br><small>1010</small><br><b>A</b></td><td>11<br><small>1011</small><br><b>B</b></td></tr><tr data-s=\"3\"><td>12<br><small>1100</small><br><b>C</b></td><td>13<br><small>1101</small><br><b>D</b></td><td>14<br><small>1110</small><br><b>E</b></td><td>15<br><small>1111</small><br><b>F</b></td></tr></table><p data-s=\"3\">10進の10〜15 は <span class=\"sl-key\">A〜F</span> で表す（A＝10 … F＝15）。</p><p class=\"sl-note\" data-s=\"4\">各マス：10進／2進4けた／16進</p>",
    "say": "A が10、F が15。ここだけは覚えよう。"
   },
   {
    "title": "2進 → 16進：4ビットで区切る",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"6\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"23.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"6\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"23.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"45\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"62.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"84\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"101.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"84\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"101.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"123\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"140.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"162\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"179.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"162\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"179.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"201\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"218.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"201\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"218.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"240\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"257.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"240\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"257.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"279\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"296.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"279\" y=\"20\" width=\"35\" height=\"34\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"296.5\" y=\"42.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><line x1=\"162\" y1=\"10\" x2=\"162\" y2=\"64\" stroke=\"var(--warm)\" stroke-width=\"3\" data-s=\"1\" data-a=\"draw\"/><text x=\"82\" y=\"84\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">1010</text><text x=\"240\" y=\"84\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">1111</text><text x=\"82\" y=\"110\" font-size=\"15\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">8＋2＝10 → A</text><text x=\"240\" y=\"110\" font-size=\"15\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">15 → F</text></svg><div class=\"sl-formula\"><div data-s=\"5\">10101111 ＝ <b>AF</b></div></div>",
    "say": "4けたずつ区切って、それぞれを16進の1文字にするだけ。"
   },
   {
    "title": "けた数が半端なら右から区切る",
    "html": "<p>101101 を16進数に</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">10 ｜ 1101</div><div class=\"sl-box acc\" data-s=\"2\"><b>00</b>10 ｜ 1101</div><div class=\"sl-box ok\" data-s=\"3\">2 ｜ D</div></div><div class=\"sl-ng\" data-s=\"4\">✕ <s>1011 ｜ 01 と左から区切る</s><br>→ 下位（右端）から4けたずつ。足りない左側に0を補う</div>",
    "say": "区切りは必ず右端から。これも1ずれの罠だよ。"
   },
   {
    "title": "16進 → 10進：重みは 16, 1",
    "html": "<div class=\"sl-formula\"><div data-s=\"1\">3F</div><div data-s=\"2\">＝ 3 × 16 ＋ F(15) × 1</div><div data-s=\"3\">＝ 48 ＋ 15 ＝ <b>63</b></div></div><p data-s=\"4\">16進 → 2進は1けたずつ4ビットに：</p><div class=\"sl-formula\"><div data-s=\"4\">9C → 1001 ｜ 1100</div></div>",
    "say": "上のけたは16倍。2進に直してから10進にしてもいいよ。"
   },
   {
    "title": "カラーコード #FF8000",
    "html": "<svg viewBox=\"0 0 320 134\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"pop\"><rect x=\"20\" y=\"20\" width=\"84\" height=\"40\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"#ff0000\"/><text x=\"62\" y=\"46\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\">R=FF</text></g><text x=\"62\" y=\"80\" font-size=\"14\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">→ 255</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"118\" y=\"20\" width=\"84\" height=\"40\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"#00c000\"/><text x=\"160\" y=\"46\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\">G=80</text></g><text x=\"160\" y=\"80\" font-size=\"14\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">→ 128</text><g data-s=\"3\" data-a=\"pop\"><rect x=\"216\" y=\"20\" width=\"84\" height=\"40\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"#0000ff\"/><text x=\"258\" y=\"46\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\">B=00</text></g><text x=\"258\" y=\"80\" font-size=\"14\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"3\" data-a=\"fade\">→ 0</text><g data-s=\"4\" data-a=\"zoom\"><rect x=\"110\" y=\"94\" width=\"100\" height=\"34\" rx=\"8\" fill=\"#ff8000\" stroke=\"none\"/><text x=\"160\" y=\"116\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">オレンジ</text></g></svg><p data-s=\"4\">2けたずつ <span class=\"sl-key\">R・G・B</span> の強さ（0〜255）。光の三原色を混ぜる。</p>",
    "say": "赤が最大、緑が半分くらい、青なしでオレンジになるよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\">✕ <s>FF＋1 ＝ FG</s><br>→ FF＝255、＋1で256＝<b>100</b>（16進）。けたが上がる</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>A＝11、F＝16</s><br>→ A＝10、F＝15（0から数える）</div><div class=\"sl-box acc\" data-s=\"3\">図案・色・アドレスを16進で記録する題材が出る。<b>変換の向き（どちらが上位か）</b>を例で確認。</div>",
    "say": "16進でもけた上がりのしくみは同じだよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 16進1けた＝2進4けた（0〜F）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 2進→16進は右から4ビットずつ区切る</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. カラーコードは RGB 各2けた（00〜FF＝0〜255）</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0057",
   "cn-0059",
   "cn-0058",
   "sm-0101",
   "cn-0060",
   "cn-0061"
  ]
 },
 {
  "id": "L-dig-complement",
  "area": "デジタル化",
  "title": "2進数の計算と補数",
  "tier": 3,
  "minutes": 9,
  "k": [
   "k-binary-addition",
   "k-overflow",
   "k-add-only",
   "k-complement",
   "k-twos-complement",
   "k-complement-subtraction",
   "k-signed-bits",
   "s-binary-arith"
  ],
  "prereq": [
   "L-dig-binary"
  ],
  "sims": [
   "num-arith"
  ],
  "goal": "2進数の足し算・あふれと、2の補数による負の数・引き算がわかる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">2進数の足し算・あふれ・<b>2の補数</b>による<br>負の数と引き算がわかる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">足し算</div><div class=\"sl-box\" data-s=\"3\">あふれ</div><div class=\"sl-box\" data-s=\"4\">補数で引き算</div><div class=\"sl-box\" data-s=\"5\">負の数</div></div><p class=\"sl-note\" data-s=\"6\">前：2進数と位の重み</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "1けたの足し算は4通り",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>式</th><th>答え（2進）</th></tr><tr data-s=\"1\"><td>0 ＋ 0</td><td>0</td></tr><tr data-s=\"1\"><td>0 ＋ 1</td><td>1</td></tr><tr data-s=\"1\"><td>1 ＋ 0</td><td>1</td></tr><tr data-s=\"2\"><td>1 ＋ 1</td><td><b>10</b></td></tr></table><p data-s=\"3\">1＋1 は2 → 2進では <span class=\"sl-key\">10</span>（<span data-s=\"3\" data-a=\"mark\">けたが上がる</span>）。</p>",
    "say": "2になった瞬間にけたが上がる、が2進数の足し算だよ。"
   },
   {
    "title": "筆算：右のけたから",
    "html": "<svg viewBox=\"0 0 320 126\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><text x=\"154\" y=\"50\" font-size=\"18\" text-anchor=\"middle\">1</text><text x=\"188\" y=\"50\" font-size=\"18\" text-anchor=\"middle\">0</text><text x=\"222\" y=\"50\" font-size=\"18\" text-anchor=\"middle\">1</text><text x=\"256\" y=\"50\" font-size=\"18\" text-anchor=\"middle\">1</text><text x=\"154\" y=\"80\" font-size=\"18\" text-anchor=\"middle\">0</text><text x=\"188\" y=\"80\" font-size=\"18\" text-anchor=\"middle\">1</text><text x=\"222\" y=\"80\" font-size=\"18\" text-anchor=\"middle\">1</text><text x=\"256\" y=\"80\" font-size=\"18\" text-anchor=\"middle\">1</text><text x=\"110\" y=\"80\" font-size=\"18\" text-anchor=\"middle\">＋</text><line x1=\"100\" y1=\"90\" x2=\"300\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"120\" y=\"116\" font-size=\"18\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">1</text><text x=\"154\" y=\"116\" font-size=\"18\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">0</text><text x=\"188\" y=\"116\" font-size=\"18\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">0</text><text x=\"222\" y=\"116\" font-size=\"18\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">1</text><text x=\"256\" y=\"116\" font-size=\"18\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">0</text><text x=\"222\" y=\"24\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" data-s=\"1\" data-a=\"pop\">1</text><text x=\"188\" y=\"24\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" data-s=\"2\" data-a=\"pop\">1</text><text x=\"154\" y=\"24\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" data-s=\"3\" data-a=\"pop\">1</text><text x=\"120\" y=\"24\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" data-s=\"4\" data-a=\"pop\">1</text><text x=\"20\" y=\"50\" font-size=\"13\" text-anchor=\"start\" style=\"fill:var(--ink2)\">11</text><text x=\"20\" y=\"80\" font-size=\"13\" text-anchor=\"start\" style=\"fill:var(--ink2)\">7</text><text x=\"20\" y=\"116\" font-size=\"13\" text-anchor=\"start\" style=\"fill:var(--accent)\" data-s=\"4\" data-a=\"fade\">18</text></svg><p class=\"sl-note\" data-s=\"5\">オレンジの小さい1が繰り上がり。答え 10010 ＝ 16＋2 ＝ 18（＝11＋7）で検算。</p>",
    "say": "10進と同じく右から。繰り上がりを書き忘れないでね。"
   },
   {
    "title": "けたからあふれる（オーバーフロー）",
    "html": "<p>8ビットの符号なし整数（0〜255）で 200＋100 を計算。条件：8ビットに入らない上位けたは捨てる。</p><div class=\"sl-formula\"><div data-s=\"1\">200 ＋ 100 ＝ 300</div><div data-s=\"2\">300 ＝ <span style='color:var(--ng)'>1</span>00101100（9けた）</div><div data-s=\"3\">下位8ビット 00101100 ＝ <b>44</b></div></div><p class=\"sl-note\" data-s=\"4\">300−256＝44。あふれた1（重み256）の分だけ小さくなる。</p>",
    "say": "入れ物のけた数を超えると、正しい答えにならないんだ。"
   },
   {
    "title": "引き算を足し算でする：補数",
    "html": "<p>10進2けたで 63−28 を考える</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">28の補数<br>100−28＝<b>72</b></div><div class=\"sl-box\" data-s=\"2\">63＋72<br>＝135</div><div class=\"sl-box ok\" data-s=\"3\">先頭の1を捨てる<br>→ <b>35</b></div></div><p data-s=\"4\">コンピュータは<span class=\"sl-key\">足し算の回路だけ</span>で引き算もできるようにしている。</p>",
    "say": "「足すと100になる数」を足して、100を捨てると引いたことになるよ。"
   },
   {
    "title": "2の補数の作り方",
    "html": "<svg viewBox=\"0 0 330 140\" width=\"100%\" style=\"max-width:412px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"4\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"19.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"38\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"53.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"72\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"87.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"106\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"121.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"106\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"121.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"140\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"155.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"174\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"189.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"174\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"189.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"208\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"223.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"208\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"223.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"242\" y=\"14\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"257.0\" y=\"34.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"326\" y=\"34\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--ink2)\">22</text><g data-s=\"1\" data-a=\"fade\"><rect x=\"4\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"19.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"4\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"19.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"38\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"53.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"38\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"53.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"72\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"87.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"72\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"87.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"106\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"121.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"140\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"155.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"140\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"155.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"174\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"189.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"208\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"223.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"242\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"257.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"242\" y=\"58\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"257.0\" y=\"78.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"326\" y=\"78\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--warm)\">反転</text></g><g data-s=\"2\" data-a=\"fade\"><rect x=\"4\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"19.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"4\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"19.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"38\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"53.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"38\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"53.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"72\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"87.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"72\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"87.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"106\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"121.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"140\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"155.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"140\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"155.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"174\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"189.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"208\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"223.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"208\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"223.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"242\" y=\"102\" width=\"30\" height=\"30\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"257.0\" y=\"122.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"326\" y=\"122\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\">＋1</text></g></svg><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">0と1を反転</div><div class=\"sl-box acc\" data-s=\"2\">1を足す</div></div><p class=\"sl-note\" data-s=\"3\">確かめ：00010110＋11101010＝1 00000000（256）。8ビットに収めると0になる＝「−22」として働く。</p>",
    "say": "反転して＋1。＋1を忘れるのが一番多いミスだよ。"
   },
   {
    "title": "2の補数で引き算（4ビット）",
    "html": "<p>0110 − 0011（6−3）</p><div class=\"sl-formula\"><div data-s=\"1\">0011 の2の補数：1100＋1＝1101</div><div data-s=\"2\">0110 ＋ 1101 ＝ 10011</div><div data-s=\"3\">4ビットに収める → 0011 ＝ <b>3</b></div></div><p class=\"sl-note\" data-s=\"4\">ここでは、あふれた5けた目の1を捨てるのが正しい手順。</p>",
    "say": "補数を足して、あふれた1を捨てる。10進と同じ流れだね。"
   },
   {
    "title": "負の数の表し方（8ビット）",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>2進（2の補数）</th><th>値</th></tr><tr data-s=\"1\"><td>01111111</td><td>127</td></tr><tr data-s=\"1\"><td>00000001</td><td>1</td></tr><tr data-s=\"1\"><td>00000000</td><td>0</td></tr><tr data-s=\"2\"><td>11111111</td><td>−1</td></tr><tr data-s=\"2\"><td>10000000</td><td>−128</td></tr></table><p data-s=\"3\">先頭ビットが1なら負。範囲は <span class=\"sl-key\">−128〜127</span>（256通り）。</p>",
    "say": "256通りを、0以上と負の数で半分ずつ分けているよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\">✕ <s>2の補数＝反転するだけ</s><br>→ 反転してから<b>＋1</b></div><div class=\"sl-ng\" data-s=\"2\">✕ <s>8ビットの範囲は −127〜128</s><br>→ −128〜127（0を正の側に含む）</div><div class=\"sl-box acc\" data-s=\"3\">あふれた桁を捨てるか・何ビットで扱うかは<b>問題の条件</b>で決まる。</div>",
    "say": "条件を読んで、何ビットの入れ物なのかを先に確認しよう。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 1＋1＝10（けた上がり）。入れ物を超えるとあふれる</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 2の補数＝反転して＋1。足すと引き算になる</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 8ビット2の補数の範囲は −128〜127</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0056",
   "cn-0075",
   "cn-0066",
   "cn-0067",
   "cn-0069",
   "cn-0070"
  ]
 },
 {
  "id": "L-dig-float",
  "area": "コンピュータ",
  "title": "小数と演算誤差",
  "tier": 4,
  "minutes": 8,
  "k": [
   "k-binary-fraction",
   "k-rounding-error",
   "k-cancellation",
   "k-overflow",
   "s-float-error"
  ],
  "prereq": [
   "L-dig-binary"
  ],
  "sims": [
   "num-float"
  ],
  "goal": "コンピュータの小数に誤差が出る理由を説明し、誤差が出る計算を見抜ける",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">コンピュータの小数に<b>誤差</b>が出る理由を説明し、<br>誤差が出る計算を見抜ける</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">2進数の小数</div><div class=\"sl-box\" data-s=\"3\">0.1 は割り切れない</div><div class=\"sl-box\" data-s=\"4\">丸め誤差</div><div class=\"sl-box\" data-s=\"5\">桁落ち</div></div><p class=\"sl-note\" data-s=\"6\">前：2進数と位の重み</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "2進数の小数の位",
    "html": "<svg viewBox=\"0 0 320 80\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"110\" y=\"34\" width=\"40\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"130.0\" y=\"57.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"1\" data-a=\"pop\"><rect x=\"110\" y=\"34\" width=\"40\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"130.0\" y=\"57.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"130.0\" y=\"28\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0.5</text><rect x=\"154\" y=\"34\" width=\"40\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"174.0\" y=\"57.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"174.0\" y=\"28\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0.25</text><rect x=\"198\" y=\"34\" width=\"40\" height=\"36\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"218.0\" y=\"57.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"198\" y=\"34\" width=\"40\" height=\"36\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"218.0\" y=\"57.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"218.0\" y=\"28\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0.125</text><text x=\"98\" y=\"60\" font-size=\"20\" text-anchor=\"end\">0.</text></svg><p>小数点の右は <span class=\"sl-key\">1/2, 1/4, 1/8 …</span>（右へ ÷2）。</p><div class=\"sl-formula\"><div data-s=\"3\">0.101（2進）＝ 0.5 ＋ 0.125 ＝ <b>0.625</b></div></div>",
    "say": "整数のときと同じく、1の所の重みを足すよ。"
   },
   {
    "title": "0.1 を2進数にすると…",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>式</th><th>結果</th><th>整数部</th></tr><tr data-s=\"1\"><td>0.1 × 2</td><td>0.2</td><td><b>0</b></td></tr><tr data-s=\"1\"><td>0.2 × 2</td><td>0.4</td><td><b>0</b></td></tr><tr data-s=\"2\"><td>0.4 × 2</td><td>0.8</td><td><b>0</b></td></tr><tr data-s=\"2\"><td>0.8 × 2</td><td>1.6</td><td><b>1</b></td></tr><tr data-s=\"3\"><td>0.6 × 2</td><td>1.2</td><td><b>1</b></td></tr><tr data-s=\"3\"><td>0.2 × 2</td><td>0.4</td><td><b>0</b></td></tr></table><p data-s=\"4\">0.000110011… と<span data-s=\"4\" data-a=\"mark\">終わらない</span>（0011 のくり返し）。</p><p class=\"sl-note\" data-s=\"5\">小数部に×2を続け、整数部を上から並べる方法。0.4 → 0.8 → 1.6 → 1.2 → 0.4 … と同じ値に戻るので終わらない。</p>",
    "say": "10進ではきりのいい0.1が、2進では無限に続く小数になるんだ。"
   },
   {
    "title": "ぴったり表せる小数・表せない小数",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box ok\" data-s=\"1\"><b>表せる</b><br>0.5 ＝ 1/2<br>0.25 ＝ 1/4<br>0.375 ＝ 3/8</div><div class=\"sl-box warn\" data-s=\"2\"><b>表せない</b><br>0.1 ＝ 1/10<br>0.2 ＝ 1/5<br>0.3 ＝ 3/10</div></div><p data-s=\"3\">分母が <span class=\"sl-key\">2のべき乗</span> の分数になる小数だけが、有限のけたで表せる。</p>",
    "say": "分母に5などが残ると、2進では割り切れないよ。"
   },
   {
    "title": "丸め誤差：0.1 を10回足すと？",
    "html": "<svg viewBox=\"0 0 320 108\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"pop\"><rect x=\"10\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"23\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"40\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"53\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"70\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"83\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"100\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"113\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"130\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"143\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"160\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"173\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"190\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"203\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"220\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"233\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"250\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"263\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"280\" y=\"40\" width=\"26\" height=\"26\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"293\" y=\"58\" font-size=\"10\" text-anchor=\"middle\">0.1</text></g><text x=\"160\" y=\"96\" font-size=\"15\" text-anchor=\"middle\" style=\"fill:var(--ng)\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">合計 0.9999999999999999</text></svg><p data-s=\"3\">けた数が決まっているので、0.1 は<span class=\"sl-key\">少し違う値</span>で記録される。その差が積み重なる。</p><div class=\"sl-ng\" data-s=\"4\">✕ <s>合計 ＝ 1 と判定できる</s><br>→ 「＝1」の比較は失敗することがある。差が十分小さいかで比べる</div>",
    "say": "1つ1つはごく小さなずれでも、足すとはっきり出てくるんだ。"
   },
   {
    "title": "浮動小数点数のしくみ",
    "html": "<div class=\"sl-formula\"><div>1.○○○ × 2<sup>□</sup></div></div><svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"up\"><rect x=\"8\" y=\"30\" width=\"40\" height=\"40\" rx=\"4\" fill=\"var(--warm-soft)\" stroke=\"var(--warm)\"/><text x=\"28\" y=\"55\" font-size=\"12\" text-anchor=\"middle\">符号</text></g><g data-s=\"2\" data-a=\"up\"><rect x=\"52\" y=\"30\" width=\"90\" height=\"40\" rx=\"4\" fill=\"var(--info-soft)\" stroke=\"var(--info)\"/><text x=\"97\" y=\"55\" font-size=\"13\" text-anchor=\"middle\">指数部</text></g><g data-s=\"3\" data-a=\"up\"><rect x=\"146\" y=\"30\" width=\"166\" height=\"40\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"229\" y=\"55\" font-size=\"13\" text-anchor=\"middle\">仮数部</text></g><text x=\"97\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--info)\" data-s=\"2\" data-a=\"fade\">大きさの範囲</text><text x=\"229\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--accent)\" data-s=\"3\" data-a=\"fade\">細かさ（精度）</text></svg><p data-s=\"4\"><span class=\"sl-key\">仮数部</span>のビット数を増やす → 誤差が小さくなる。<span class=\"sl-key\">指数部</span>を増やす → 表せる範囲が広がる。</p>",
    "say": "10進の「1.23×10⁵」と同じ書き方を、2進でしているよ。"
   },
   {
    "title": "桁落ち：近い数どうしの引き算",
    "html": "<p>有効数字4けたの電卓で 1.235 − 1.234</p><div class=\"sl-formula\"><div data-s=\"1\">1.235 − 1.234 ＝ 0.001</div><div data-s=\"2\">有効数字 4けた → <b>1けた</b></div></div><p data-s=\"3\">ほぼ等しい数を引くと、<span data-s=\"3\" data-a=\"mark\">信頼できるけたが減る</span>。</p><p class=\"sl-note\" data-s=\"4\">対策：引き算をしない式に変形する（例：√(x+1)−√x ＝ 1/(√(x+1)+√x)）。</p>",
    "say": "同じくらいの数の引き算は、精度が一気に落ちるよ。"
   },
   {
    "title": "オーバーフローと丸め誤差の違い",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box warn\" data-s=\"1\"><b>オーバーフロー</b><br>大きすぎて<br>入れ物に入らない<br>→ 値が大きく狂う</div><div class=\"sl-box\" data-s=\"2\"><b>丸め誤差</b><br>けたが足りず<br>細かい所を打ち切る<br>→ わずかにずれる</div></div><p data-s=\"3\">どちらも<span class=\"sl-key\">けた数（ビット数）が有限</span>だから起こる。</p>",
    "say": "原因は同じ「有限のけた」。ずれ方の大きさが違うんだ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">「0.1を足し続けて＝1か判定」「0.3−0.1−0.2が0にならない」などの理由を選ばせる。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>計算ソフトのバグ</s><br>→ 10進の小数を2進で有限けたに丸めたことが原因</div><p class=\"sl-note\" data-s=\"3\">条件（何けた・何ビットで記録するか）を確認してから考える。</p>",
    "say": "原因は「2進で表せない」＋「けたが有限」。この2つで説明できるよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 2進小数の重みは 1/2, 1/4, 1/8 …</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 0.1 などは2進で無限小数 → 丸め誤差が出る</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 近い数の引き算は桁落ち。仮数部を増やすと誤差が減る</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0072",
   "cn-0073",
   "cn-0074",
   "cn-0079",
   "cn-0077",
   "cn-0080"
  ]
 },
 {
  "id": "L-dig-char",
  "area": "デジタル化",
  "title": "文字のデジタル化",
  "tier": 2,
  "minutes": 8,
  "k": [
   "k-character-code",
   "k-jis-x0201",
   "k-unicode",
   "k-mojibake",
   "k-font",
   "k-outline-font",
   "k-2d-code"
  ],
  "prereq": [
   "L-dig-hex",
   "L-dig-bits"
  ],
  "sims": [
   "media-text"
  ],
  "goal": "文字が文字コードで表されるしくみと、文字化け・バイト数を説明できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">文字が<b>番号（文字コード）</b>で表されるしくみと、<br>文字化け・バイト数を説明できる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">文字に番号</div><div class=\"sl-box\" data-s=\"3\">英数字の文字コード</div><div class=\"sl-box\" data-s=\"4\">日本語とUTF-8</div><div class=\"sl-box\" data-s=\"5\">文字化け・フォント</div></div><p class=\"sl-note\" data-s=\"6\">前：16進数／nビットで何通り？</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "文字には番号がついている",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">文字<br><b style='font-size:1.4em'>A</b></div><div class=\"sl-box acc\" data-s=\"2\">文字コード表で<br>番号 <b>65</b></div><div class=\"sl-box ok\" data-s=\"3\">2進数<br><b>01000001</b></div></div><p data-s=\"4\">どの文字に何番をつけるかの約束が<span class=\"sl-key\">文字コード</span>。送る側と読む側で同じ表を使う。</p>",
    "say": "コンピュータは文字の形ではなく、番号を覚えているんだ。"
   },
   {
    "title": "英数字の文字コード（ASCII）",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>文字</th><th>16進</th><th>2進</th></tr><tr data-s=\"1\"><td>A</td><td>41</td><td>01000001</td></tr><tr data-s=\"1\"><td>B</td><td>42</td><td>01000010</td></tr><tr data-s=\"2\"><td>E</td><td>45</td><td>01000101</td></tr></table><p data-s=\"2\">英字は<span class=\"sl-key\">順番に連番</span>。A が41なら E は 41＋4＝45（16進）。</p><p class=\"sl-note\" data-s=\"3\">ASCII は7ビット（128種類）で英数字・記号を表す。日本の JIS X 0201 は8ビットでカタカナも加えた。</p>",
    "say": "連番になっていることを使って、表にない文字のコードも出せるよ。"
   },
   {
    "title": "日本語は種類が多い",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\">英数字・記号<br>100種類ほど<br>→ <b>1バイト</b>で足りる</div><div class=\"sl-box warn\" data-s=\"2\">ひらがな・漢字<br>数千〜数万種類<br>→ 1バイト(256通り)では<b>足りない</b></div></div><p data-s=\"3\">そこで<span class=\"sl-key\">2バイト以上</span>を使う（Shift_JIS、EUC-JP、<span class=\"sl-key\">Unicode(UTF-8)</span>など）。</p>",
    "say": "種類が増えるとビット数が増える。nビットで2ⁿ通りの考え方だね。"
   },
   {
    "title": "UTF-8 のバイト数",
    "html": "<p>条件：英数字は1文字1バイト、ひらがな・カタカナ・漢字の多くは1文字3バイト</p><svg viewBox=\"0 0 320 80\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"left\"><rect x=\"20\" y=\"30\" width=\"116\" height=\"40\" rx=\"6\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"78.0\" y=\"56\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">共：3B</text></g><g data-s=\"2\" data-a=\"left\"><rect x=\"140\" y=\"30\" width=\"116\" height=\"40\" rx=\"6\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"198.0\" y=\"56\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">テ：3B</text></g><g data-s=\"3\" data-a=\"left\"><rect x=\"260\" y=\"30\" width=\"36\" height=\"40\" rx=\"6\" fill=\"var(--ok-soft)\" stroke=\"var(--ok)\"/><text x=\"278.0\" y=\"56\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">A：1B</text></g></svg><div class=\"sl-formula\"><div data-s=\"4\">3 ＋ 3 ＋ 1 ＝ <b>7バイト</b></div></div><p class=\"sl-note\" data-s=\"5\">文字の種類ごとにバイト数が違う（可変長）。問題の条件にあるバイト数で数える。</p>",
    "say": "文字数ではなく、文字ごとのバイト数を足すんだ。"
   },
   {
    "title": "文字化けはなぜ起こる？",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">「あい」を<br><b>UTF-8</b>で保存</div><div class=\"sl-box acc\" data-s=\"2\">E3 81 82<br>E3 81 84</div><div class=\"sl-box warn\" data-s=\"3\"><b>Shift_JIS</b>として<br>読む</div><div class=\"sl-box warn\" data-s=\"4\">「縺ゅ＞」</div></div><p data-s=\"5\">書いた側と読む側で<span data-s=\"5\" data-a=\"mark\">文字コード表がちがう</span>と、同じ番号が別の文字になる。</p><p class=\"sl-note\" data-s=\"6\">対処：読み込むときの文字コードを、保存したときのもの（ここではUTF-8）に合わせる。</p>",
    "say": "データは壊れていない。読み方の表が違うだけなんだ。"
   },
   {
    "title": "文字コードとフォントは別物",
    "html": "<svg viewBox=\"0 0 320 156\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"48\" y=\"20\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"62\" y=\"20\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"76\" y=\"20\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"90\" y=\"20\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"34\" y=\"34\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"104\" y=\"34\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"20\" y=\"48\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"118\" y=\"48\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"20\" y=\"62\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"118\" y=\"62\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"20\" y=\"76\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"34\" y=\"76\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"48\" y=\"76\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"62\" y=\"76\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"76\" y=\"76\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"90\" y=\"76\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"104\" y=\"76\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"118\" y=\"76\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"20\" y=\"90\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"118\" y=\"90\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"20\" y=\"104\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"118\" y=\"104\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"20\" y=\"118\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"118\" y=\"118\" width=\"14\" height=\"14\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><text x=\"76\" y=\"150\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">ビットマップ</text><g data-s=\"2\" data-a=\"fade\"><path d=\"M190 132 L235 22 L280 132 M205 96 L265 96\" stroke=\"var(--ink)\" stroke-width=\"7\" fill=\"none\"/><text x=\"235\" y=\"150\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">アウトライン</text></g></svg><p data-s=\"1\"><span class=\"sl-key\">文字コード</span>＝どの文字か。<span class=\"sl-key\">フォント</span>＝どんな形で見せるか。</p><p class=\"sl-note\" data-s=\"3\">拡大すると、点の集まり（ビットマップ）はギザギザ、輪郭の式（アウトライン）はなめらか。</p>",
    "say": "同じ「A」でも、フォントを変えると形が変わるよね。"
   },
   {
    "title": "二次元コードは汚れに強い",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"110\" y=\"14\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"121\" y=\"14\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"143\" y=\"14\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"165\" y=\"14\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"176\" y=\"14\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"198\" y=\"14\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"110\" y=\"25\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"121\" y=\"25\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"132\" y=\"25\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"143\" y=\"25\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"165\" y=\"25\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"176\" y=\"25\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"121\" y=\"36\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"143\" y=\"36\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"165\" y=\"36\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"176\" y=\"36\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"187\" y=\"36\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"198\" y=\"36\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"121\" y=\"47\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"154\" y=\"47\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"176\" y=\"47\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"187\" y=\"47\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"198\" y=\"47\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"121\" y=\"58\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"132\" y=\"58\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"154\" y=\"58\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"165\" y=\"58\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"198\" y=\"58\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"154\" y=\"69\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"176\" y=\"69\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"187\" y=\"69\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"110\" y=\"80\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"121\" y=\"80\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"132\" y=\"80\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"187\" y=\"80\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"132\" y=\"91\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"165\" y=\"91\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"187\" y=\"91\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"143\" y=\"102\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"154\" y=\"102\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"176\" y=\"102\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"187\" y=\"102\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><rect x=\"198\" y=\"102\" width=\"11\" height=\"11\" rx=\"0\" fill=\"var(--ink)\" stroke=\"none\"/><g data-s=\"1\" data-a=\"pop\"><rect x=\"150\" y=\"40\" width=\"44\" height=\"40\" rx=\"6\" fill=\"var(--warm)\" stroke=\"none\" opacity=\"0.85\"/><text x=\"172\" y=\"66\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:#fff\">汚れ</text></g><text x=\"160\" y=\"132\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"fade\">→ それでも読める</text></svg><p data-s=\"2\">元の情報に<span class=\"sl-key\">誤り訂正のための余分な情報</span>を加えてある。</p><p data-s=\"3\">訂正能力を上げる → 余分な情報が増える → 同じ内容でも<span data-s=\"3\" data-a=\"mark\">セル（マス）が増える</span>。</p>",
    "say": "強くするほど、その分データは大きくなるというトレードオフだよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\">✕ <s>文字化け＝データが壊れた</s><br>→ 文字コードの<b>読み方の不一致</b></div><div class=\"sl-ng\" data-s=\"2\">✕ <s>UTF-8 は1文字1バイト</s><br>→ 文字の種類で1〜4バイト（条件の値で数える）</div><div class=\"sl-box acc\" data-s=\"3\">「○種類の文字を表すのに何ビット？」は 2ⁿ ≧ 種類数 で考える。</div>",
    "say": "文字の問題も、結局は「何通り→何ビット」と「条件を読む」だよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 文字コード＝文字と番号の対応表（送る側と読む側で同じ表）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. UTF-8 は英数字1B・日本語の多くは3B（条件に従う）</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 文字化けは表の不一致。フォントは見た目の話</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "sm-0154",
   "sm-0156",
   "sm-0155",
   "sm-0158",
   "sm-0157",
   "sm-0294"
  ]
 },
 {
  "id": "L-dig-sound",
  "area": "デジタル化",
  "title": "音のデジタル化",
  "tier": 2,
  "minutes": 10,
  "k": [
   "k-sound-wave",
   "k-sound-digitization-steps",
   "k-sampling",
   "k-quantization",
   "k-encoding",
   "k-sampling-frequency",
   "k-quantization-bits",
   "k-quality-tradeoff",
   "k-sound-data-size",
   "s-sound-size",
   "s-digitize-steps",
   "s-ratio-scaling"
  ],
  "prereq": [
   "L-dig-bits"
  ],
  "sims": [
   "sound"
  ],
  "goal": "音を標本化・量子化・符号化する流れを説明し、音声のデータ量を計算できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">音を<b>標本化・量子化・符号化</b>する流れを説明し、<br>音声のデータ量を計算できる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">音は波</div><div class=\"sl-box\" data-s=\"3\">標本化</div><div class=\"sl-box\" data-s=\"4\">量子化</div><div class=\"sl-box\" data-s=\"5\">符号化</div><div class=\"sl-box\" data-s=\"6\">データ量</div></div><p class=\"sl-note\" data-s=\"7\">前：nビットで何通り？</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "音は空気の振動（波）",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><line x1=\"30\" y1=\"150\" x2=\"300\" y2=\"150\" stroke=\"var(--ink2)\" stroke-width=\"1\"/><line x1=\"30\" y1=\"20\" x2=\"30\" y2=\"150\" stroke=\"var(--ink2)\" stroke-width=\"1\"/><path d=\"M30.0 73.2 L32.2 70.6 L34.5 68.0 L36.8 65.5 L39.0 63.1 L41.2 60.7 L43.5 58.4 L45.8 56.2 L48.0 54.1 L50.2 52.1 L52.5 50.1 L54.8 48.3 L57.0 46.6 L59.2 45.0 L61.5 43.5 L63.8 42.2 L66.0 41.0 L68.2 39.9 L70.5 38.9 L72.8 38.1 L75.0 37.4 L77.2 36.9 L79.5 36.5 L81.8 36.2 L84.0 36.1 L86.2 36.1 L88.5 36.3 L90.8 36.6 L93.0 37.1 L95.2 37.7 L97.5 38.5 L99.8 39.3 L102.0 40.4 L104.2 41.5 L106.5 42.8 L108.8 44.2 L111.0 45.7 L113.2 47.4 L115.5 49.1 L117.8 51.0 L120.0 53.0 L122.2 55.1 L124.5 57.2 L126.8 59.5 L129.0 61.8 L131.2 64.2 L133.5 66.7 L135.8 69.2 L138.0 71.8 L140.2 74.4 L142.5 77.1 L144.8 79.8 L147.0 82.5 L149.2 85.3 L151.5 88.1 L153.8 90.8 L156.0 93.6 L158.2 96.3 L160.5 99.0 L162.8 101.7 L165.0 104.4 L167.2 107.0 L169.5 109.6 L171.8 112.1 L174.0 114.5 L176.2 116.9 L178.5 119.2 L180.8 121.4 L183.0 123.5 L185.2 125.5 L187.5 127.5 L189.8 129.3 L192.0 131.0 L194.2 132.6 L196.5 134.1 L198.8 135.4 L201.0 136.6 L203.2 137.7 L205.5 138.7 L207.8 139.5 L210.0 140.2 L212.2 140.7 L214.5 141.1 L216.8 141.4 L219.0 141.5 L221.2 141.5 L223.5 141.3 L225.8 141.0 L228.0 140.5 L230.2 139.9 L232.5 139.1 L234.8 138.3 L237.0 137.2 L239.2 136.1 L241.5 134.8 L243.8 133.4 L246.0 131.9 L248.2 130.2 L250.5 128.5 L252.8 126.6 L255.0 124.6 L257.2 122.5 L259.5 120.4 L261.8 118.1 L264.0 115.8 L266.2 113.4 L268.5 110.9 L270.8 108.4 L273.0 105.8 L275.2 103.2 L277.5 100.5 L279.8 97.8 L282.0 95.1 L284.2 92.3 L286.5 89.5 L288.8 86.8 L291.0 84.0 L293.2 81.3 L295.5 78.6 L297.8 75.9 L300.0 73.2\" stroke=\"var(--accent)\" stroke-width=\"3\" fill=\"none\" data-s=\"1\" data-a=\"draw\"/><text x=\"300\" y=\"156\" font-size=\"11\" text-anchor=\"end\" style=\"fill:var(--ink2)\">時間→</text><text x=\"36\" y=\"16\" font-size=\"11\" text-anchor=\"start\" style=\"fill:var(--ink2)\">空気の圧力</text></svg><p data-s=\"2\">マイクは空気の振動を<span class=\"sl-key\">電圧の変化（アナログ）</span>にする。これを数に直すのがデジタル化。</p><p class=\"sl-note\" data-s=\"3\">波の高さ（振幅）が大きいほど大きな音、1秒あたりの振動数（周波数）が多いほど高い音。</p>",
    "say": "なめらかに続く波を、どうやって数の並びにするか見ていこう。"
   },
   {
    "title": "① 標本化：一定時間ごとに区切る",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><line x1=\"30\" y1=\"150\" x2=\"300\" y2=\"150\" stroke=\"var(--ink2)\" stroke-width=\"1\"/><line x1=\"30\" y1=\"20\" x2=\"30\" y2=\"150\" stroke=\"var(--ink2)\" stroke-width=\"1\"/><path d=\"M30.0 73.2 L32.2 70.6 L34.5 68.0 L36.8 65.5 L39.0 63.1 L41.2 60.7 L43.5 58.4 L45.8 56.2 L48.0 54.1 L50.2 52.1 L52.5 50.1 L54.8 48.3 L57.0 46.6 L59.2 45.0 L61.5 43.5 L63.8 42.2 L66.0 41.0 L68.2 39.9 L70.5 38.9 L72.8 38.1 L75.0 37.4 L77.2 36.9 L79.5 36.5 L81.8 36.2 L84.0 36.1 L86.2 36.1 L88.5 36.3 L90.8 36.6 L93.0 37.1 L95.2 37.7 L97.5 38.5 L99.8 39.3 L102.0 40.4 L104.2 41.5 L106.5 42.8 L108.8 44.2 L111.0 45.7 L113.2 47.4 L115.5 49.1 L117.8 51.0 L120.0 53.0 L122.2 55.1 L124.5 57.2 L126.8 59.5 L129.0 61.8 L131.2 64.2 L133.5 66.7 L135.8 69.2 L138.0 71.8 L140.2 74.4 L142.5 77.1 L144.8 79.8 L147.0 82.5 L149.2 85.3 L151.5 88.1 L153.8 90.8 L156.0 93.6 L158.2 96.3 L160.5 99.0 L162.8 101.7 L165.0 104.4 L167.2 107.0 L169.5 109.6 L171.8 112.1 L174.0 114.5 L176.2 116.9 L178.5 119.2 L180.8 121.4 L183.0 123.5 L185.2 125.5 L187.5 127.5 L189.8 129.3 L192.0 131.0 L194.2 132.6 L196.5 134.1 L198.8 135.4 L201.0 136.6 L203.2 137.7 L205.5 138.7 L207.8 139.5 L210.0 140.2 L212.2 140.7 L214.5 141.1 L216.8 141.4 L219.0 141.5 L221.2 141.5 L223.5 141.3 L225.8 141.0 L228.0 140.5 L230.2 139.9 L232.5 139.1 L234.8 138.3 L237.0 137.2 L239.2 136.1 L241.5 134.8 L243.8 133.4 L246.0 131.9 L248.2 130.2 L250.5 128.5 L252.8 126.6 L255.0 124.6 L257.2 122.5 L259.5 120.4 L261.8 118.1 L264.0 115.8 L266.2 113.4 L268.5 110.9 L270.8 108.4 L273.0 105.8 L275.2 103.2 L277.5 100.5 L279.8 97.8 L282.0 95.1 L284.2 92.3 L286.5 89.5 L288.8 86.8 L291.0 84.0 L293.2 81.3 L295.5 78.6 L297.8 75.9 L300.0 73.2\" stroke=\"var(--accent)\" stroke-width=\"2\" fill=\"none\" opacity=\"0.5\"/><line x1=\"45\" y1=\"150\" x2=\"45\" y2=\"56.94588128145661\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"75\" y1=\"150\" x2=\"75\" y2=\"37.41192581161161\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"105\" y1=\"150\" x2=\"105\" y2=\"41.923021369341996\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"135\" y1=\"150\" x2=\"135\" y2=\"68.36837620794306\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"165\" y1=\"150\" x2=\"165\" y2=\"104.37391489105258\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"195\" y1=\"150\" x2=\"195\" y2=\"133.0922457118544\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"225\" y1=\"150\" x2=\"225\" y2=\"141.0857425106003\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"255\" y1=\"150\" x2=\"255\" y2=\"124.61415929733577\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"285\" y1=\"150\" x2=\"285\" y2=\"91.38473291880365\" stroke=\"var(--warm)\" stroke-width=\"1.5\" data-s=\"1\" data-a=\"draw\"/><circle cx=\"45\" cy=\"56.94588128145661\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><circle cx=\"75\" cy=\"37.41192581161161\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><circle cx=\"105\" cy=\"41.923021369341996\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><circle cx=\"135\" cy=\"68.36837620794306\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><circle cx=\"165\" cy=\"104.37391489105258\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><circle cx=\"195\" cy=\"133.0922457118544\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><circle cx=\"225\" cy=\"141.0857425106003\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><circle cx=\"255\" cy=\"124.61415929733577\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><circle cx=\"285\" cy=\"91.38473291880365\" r=\"4.5\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/></svg><p data-s=\"3\">一定の時間間隔で波の高さを取り出す。1秒間に取り出す回数が<span class=\"sl-key\">標本化周波数</span>（Hz）。</p>",
    "say": "縦の線の所だけ、値を読み取るイメージだよ。"
   },
   {
    "title": "② 量子化：決めた段階に当てはめる",
    "html": "<svg viewBox=\"0 0 320 180\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><line x1=\"30\" y1=\"150\" x2=\"300\" y2=\"150\" stroke=\"var(--line)\" stroke-width=\"0.8\"/><text x=\"24\" y=\"154\" font-size=\"10\" text-anchor=\"end\" style=\"fill:var(--ink2)\">0</text><line x1=\"30\" y1=\"133\" x2=\"300\" y2=\"133\" stroke=\"var(--line)\" stroke-width=\"0.8\"/><text x=\"24\" y=\"137\" font-size=\"10\" text-anchor=\"end\" style=\"fill:var(--ink2)\">1</text><line x1=\"30\" y1=\"116\" x2=\"300\" y2=\"116\" stroke=\"var(--line)\" stroke-width=\"0.8\"/><text x=\"24\" y=\"120\" font-size=\"10\" text-anchor=\"end\" style=\"fill:var(--ink2)\">2</text><line x1=\"30\" y1=\"99\" x2=\"300\" y2=\"99\" stroke=\"var(--line)\" stroke-width=\"0.8\"/><text x=\"24\" y=\"103\" font-size=\"10\" text-anchor=\"end\" style=\"fill:var(--ink2)\">3</text><line x1=\"30\" y1=\"82\" x2=\"300\" y2=\"82\" stroke=\"var(--line)\" stroke-width=\"0.8\"/><text x=\"24\" y=\"86\" font-size=\"10\" text-anchor=\"end\" style=\"fill:var(--ink2)\">4</text><line x1=\"30\" y1=\"65\" x2=\"300\" y2=\"65\" stroke=\"var(--line)\" stroke-width=\"0.8\"/><text x=\"24\" y=\"69\" font-size=\"10\" text-anchor=\"end\" style=\"fill:var(--ink2)\">5</text><line x1=\"30\" y1=\"48\" x2=\"300\" y2=\"48\" stroke=\"var(--line)\" stroke-width=\"0.8\"/><text x=\"24\" y=\"52\" font-size=\"10\" text-anchor=\"end\" style=\"fill:var(--ink2)\">6</text><line x1=\"30\" y1=\"31\" x2=\"300\" y2=\"31\" stroke=\"var(--line)\" stroke-width=\"0.8\"/><text x=\"24\" y=\"35\" font-size=\"10\" text-anchor=\"end\" style=\"fill:var(--ink2)\">7</text><path d=\"M30.0 73.2 L32.2 70.6 L34.5 68.0 L36.8 65.5 L39.0 63.1 L41.2 60.7 L43.5 58.4 L45.8 56.2 L48.0 54.1 L50.2 52.1 L52.5 50.1 L54.8 48.3 L57.0 46.6 L59.2 45.0 L61.5 43.5 L63.8 42.2 L66.0 41.0 L68.2 39.9 L70.5 38.9 L72.8 38.1 L75.0 37.4 L77.2 36.9 L79.5 36.5 L81.8 36.2 L84.0 36.1 L86.2 36.1 L88.5 36.3 L90.8 36.6 L93.0 37.1 L95.2 37.7 L97.5 38.5 L99.8 39.3 L102.0 40.4 L104.2 41.5 L106.5 42.8 L108.8 44.2 L111.0 45.7 L113.2 47.4 L115.5 49.1 L117.8 51.0 L120.0 53.0 L122.2 55.1 L124.5 57.2 L126.8 59.5 L129.0 61.8 L131.2 64.2 L133.5 66.7 L135.8 69.2 L138.0 71.8 L140.2 74.4 L142.5 77.1 L144.8 79.8 L147.0 82.5 L149.2 85.3 L151.5 88.1 L153.8 90.8 L156.0 93.6 L158.2 96.3 L160.5 99.0 L162.8 101.7 L165.0 104.4 L167.2 107.0 L169.5 109.6 L171.8 112.1 L174.0 114.5 L176.2 116.9 L178.5 119.2 L180.8 121.4 L183.0 123.5 L185.2 125.5 L187.5 127.5 L189.8 129.3 L192.0 131.0 L194.2 132.6 L196.5 134.1 L198.8 135.4 L201.0 136.6 L203.2 137.7 L205.5 138.7 L207.8 139.5 L210.0 140.2 L212.2 140.7 L214.5 141.1 L216.8 141.4 L219.0 141.5 L221.2 141.5 L223.5 141.3 L225.8 141.0 L228.0 140.5 L230.2 139.9 L232.5 139.1 L234.8 138.3 L237.0 137.2 L239.2 136.1 L241.5 134.8 L243.8 133.4 L246.0 131.9 L248.2 130.2 L250.5 128.5 L252.8 126.6 L255.0 124.6 L257.2 122.5 L259.5 120.4 L261.8 118.1 L264.0 115.8 L266.2 113.4 L268.5 110.9 L270.8 108.4 L273.0 105.8 L275.2 103.2 L277.5 100.5 L279.8 97.8 L282.0 95.1 L284.2 92.3 L286.5 89.5 L288.8 86.8 L291.0 84.0 L293.2 81.3 L295.5 78.6 L297.8 75.9 L300.0 73.2\" stroke=\"var(--accent)\" stroke-width=\"2\" fill=\"none\" opacity=\"0.35\"/><circle cx=\"45\" cy=\"56.94588128145661\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"45\" cy=\"65\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><circle cx=\"75\" cy=\"37.41192581161161\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"75\" cy=\"31\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><circle cx=\"105\" cy=\"41.923021369341996\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"105\" cy=\"48\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><circle cx=\"135\" cy=\"68.36837620794306\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"135\" cy=\"65\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><circle cx=\"165\" cy=\"104.37391489105258\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"165\" cy=\"99\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><circle cx=\"195\" cy=\"133.0922457118544\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"195\" cy=\"133\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><circle cx=\"225\" cy=\"141.0857425106003\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"225\" cy=\"133\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><circle cx=\"255\" cy=\"124.61415929733577\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"255\" cy=\"133\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><circle cx=\"285\" cy=\"91.38473291880365\" r=\"4\" fill=\"var(--warm)\" stroke=\"none\" data-hide=\"2\"/><circle cx=\"285\" cy=\"99\" r=\"5\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"1\" data-a=\"pop\"/><text x=\"45\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">5</text><text x=\"75\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">7</text><text x=\"105\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">6</text><text x=\"135\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">5</text><text x=\"165\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">3</text><text x=\"195\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">1</text><text x=\"225\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">1</text><text x=\"255\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">1</text><text x=\"285\" y=\"172\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"up\">3</text></svg><p data-s=\"3\">取り出した値を、いちばん近い段階の整数にする。段階の数を決めるのが<span class=\"sl-key\">量子化ビット数</span>（3ビットなら8段階）。</p>",
    "say": "量子化で、少しだけ元の値からずれる。これが量子化の誤差だよ。"
   },
   {
    "title": "③ 符号化：整数を2進数に",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><td>5</td><td>7</td><td>6</td><td>5</td><td>3</td></tr><tr data-s=\"1\"><td>101</td><td>111</td><td>110</td><td>101</td><td>011</td></tr></table><p data-s=\"2\">→ <span data-s='2' data-a='left'>101 </span><span data-s='2' data-a='left'>111 </span><span data-s='2' data-a='left'>110 </span><span data-s='2' data-a='left'>101 </span><span data-s='2' data-a='left'>011 </span>…</p><p class=\"sl-note\" data-s=\"3\">3ビットで符号化 → 1標本あたり3ビット。この並びが音のデータになる。</p>",
    "say": "最後に2進数に直して並べれば、デジタルの音のできあがり。"
   },
   {
    "title": "3ステップを整理",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box acc\" data-s=\"1\">標本化<br><small>時間で区切る</small></div><div class=\"sl-box acc\" data-s=\"2\">量子化<br><small>段階に丸める</small></div><div class=\"sl-box acc\" data-s=\"3\">符号化<br><small>2進数にする</small></div></div><div class=\"sl-ng\" data-s=\"4\">✕ <s>量子化ビット数を増やすと、取り出す回数が増える</s><br>→ 回数は<b>標本化周波数</b>。量子化ビット数は<b>縦の段階の細かさ</b></div>",
    "say": "横（時間）の細かさと、縦（値）の細かさを分けて考えよう。"
   },
   {
    "title": "細かくすると？",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\">標本化周波数 ↑<br>横（時間）が細かい<br>→ 高い音も再現</div><div class=\"sl-box\" data-s=\"2\">量子化ビット数 ↑<br>縦（値）が細かい<br>→ 小さな変化も再現</div></div><p data-s=\"3\">どちらも原音に近づくが、<span data-s=\"3\" data-a=\"mark\">データ量が増える</span>（トレードオフ）。</p>",
    "say": "質を上げるほどデータ量が増える。目的に合わせて選ぶんだ。"
   },
   {
    "title": "音声のデータ量の計算",
    "html": "<p>44.1kHz・16ビット・ステレオ（2ch）・10秒、非圧縮。1MB＝10⁶B</p><div class=\"sl-formula\"><div data-s=\"1\">44,100 回/秒 × 16 bit × 2 ch × 10 秒</div><div data-s=\"2\">＝ 14,112,000 bit</div><div data-s=\"3\">÷ 8 ＝ 1,764,000 B</div><div data-s=\"4\">≒ <b>1.76 MB</b></div></div><p class=\"sl-note\" data-s=\"5\">データ量＝標本化周波数×量子化ビット数×チャンネル数×秒数（ビット）。</p>",
    "say": "4つの数を掛けて、最後に÷8でバイトにするよ。"
   },
   {
    "title": "標本化定理",
    "html": "<p data-s=\"1\">元の音に含まれる最も高い周波数の<span class=\"sl-key\">2倍以上</span>の標本化周波数なら、元の波を再現できる。</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">人が聞こえる上限<br>約20kHz</div><div class=\"sl-box acc\" data-s=\"3\">× 2 ＝<br>40kHz 以上</div><div class=\"sl-box ok\" data-s=\"4\">CD は<br><b>44.1kHz</b></div></div><p class=\"sl-note\" data-s=\"5\">標本化周波数が低すぎると、高い音の波の山と谷を取りこぼす。</p>",
    "say": "1つの波につき山と谷の2回は読み取りたい、というイメージだよ。"
   },
   {
    "title": "共テの問われ方：倍率で考える",
    "html": "<p>量子化ビット数を 8→16 ビット、録音時間を3倍にした。チャンネル数・標本化周波数は同じ。データ量は？</p><div class=\"sl-formula\"><div data-s=\"1\">16÷8 ＝ 2倍</div><div data-s=\"2\">時間 3倍</div><div data-s=\"3\">2 × 3 ＝ <b>6倍</b></div></div><div class=\"sl-ng\" data-s=\"4\">✕ <s>2 ＋ 3 ＝ 5倍</s><br>→ 因子どうしは<b>掛け算</b></div><p class=\"sl-note\" data-s=\"5\">変わらない条件を確認し、変わる因子の倍率だけを掛ける。</p>",
    "say": "全部計算し直さなくても、倍率の掛け算で答えが出るよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 標本化（時間）→量子化（段階）→符号化（2進）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. データ量＝周波数×ビット数×ch数×秒（÷8でB）</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 標本化周波数は最高周波数の2倍以上</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "sm-0113",
   "sm-0115",
   "sm-0114",
   "sm-0118",
   "sm-0116",
   "sm-0120"
  ]
 },
 {
  "id": "L-dig-image",
  "area": "デジタル化",
  "title": "画像のデジタル化",
  "tier": 2,
  "minutes": 10,
  "k": [
   "k-pixel",
   "k-gradation",
   "k-rgb-additive",
   "k-full-color",
   "k-image-digitization-steps",
   "k-resolution-dpi",
   "k-image-quality",
   "k-raster-vector",
   "k-cmy-subtractive",
   "k-additive-subtractive"
  ],
  "prereq": [
   "L-dig-bits",
   "L-dig-hex"
  ],
  "sims": [
   "media-pixel",
   "media-vector"
  ],
  "goal": "画像を画素・階調・RGBで表すしくみと、ラスタ／ベクタの違いを説明できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">画像を<b>画素・階調・RGB</b>で表すしくみと、<br>ラスタ／ベクタの違いを説明できる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">画素</div><div class=\"sl-box\" data-s=\"3\">階調</div><div class=\"sl-box\" data-s=\"4\">RGB</div><div class=\"sl-box\" data-s=\"5\">解像度</div><div class=\"sl-box\" data-s=\"6\">ラスタ／ベクタ</div></div><p class=\"sl-note\" data-s=\"7\">前：16進数（カラーコード）</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "画像は小さなマス（画素）の集まり",
    "html": "<svg viewBox=\"0 0 320 155\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><circle cx=\"70\" cy=\"70\" r=\"50\" fill=\"var(--accent)\" stroke=\"none\"/><path class=\"sl-ar\" d=\"M128 70 L172 70\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"zoom\"><rect x=\"180\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"10\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"22\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"34\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"46\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"58\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"70\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"82\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"94\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"106\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"180\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"192\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"204\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"216\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"240\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"252\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"264\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"276\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"288\" y=\"118\" width=\"12\" height=\"12\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/></g><text x=\"240\" y=\"148\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">1マス＝1画素</text></svg><p data-s=\"2\">画像を格子に区切った1マスが<span class=\"sl-key\">画素（ピクセル）</span>。1画素に1つの色を割り当てる。</p><p class=\"sl-note\" data-s=\"3\">マスが粗いと、円のふちが階段状（ギザギザ）になる。</p>",
    "say": "拡大すると見える四角いマス。それが画素だよ。"
   },
   {
    "title": "階調：1画素を何段階で表すか",
    "html": "<svg viewBox=\"0 0 320 136\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><text x=\"8\" y=\"34\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">1ビット</text><rect x=\"80.0\" y=\"18\" width=\"95.0\" height=\"24\" rx=\"0\" fill=\"rgb(0,0,0)\" stroke=\"none\" data-s=\"1\" data-a=\"left\"/><rect x=\"175.0\" y=\"18\" width=\"95.0\" height=\"24\" rx=\"0\" fill=\"rgb(255,255,255)\" stroke=\"none\" data-s=\"1\" data-a=\"left\"/><text x=\"316\" y=\"35\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">2段階</text><text x=\"8\" y=\"74\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">2ビット</text><rect x=\"80.0\" y=\"58\" width=\"47.5\" height=\"24\" rx=\"0\" fill=\"rgb(0,0,0)\" stroke=\"none\" data-s=\"2\" data-a=\"left\"/><rect x=\"127.5\" y=\"58\" width=\"47.5\" height=\"24\" rx=\"0\" fill=\"rgb(85,85,85)\" stroke=\"none\" data-s=\"2\" data-a=\"left\"/><rect x=\"175.0\" y=\"58\" width=\"47.5\" height=\"24\" rx=\"0\" fill=\"rgb(170,170,170)\" stroke=\"none\" data-s=\"2\" data-a=\"left\"/><rect x=\"222.5\" y=\"58\" width=\"47.5\" height=\"24\" rx=\"0\" fill=\"rgb(255,255,255)\" stroke=\"none\" data-s=\"2\" data-a=\"left\"/><text x=\"316\" y=\"75\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"fade\">4段階</text><text x=\"8\" y=\"114\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--ink2)\" data-s=\"3\" data-a=\"fade\">3ビット</text><rect x=\"80.0\" y=\"98\" width=\"23.75\" height=\"24\" rx=\"0\" fill=\"rgb(0,0,0)\" stroke=\"none\" data-s=\"3\" data-a=\"left\"/><rect x=\"103.75\" y=\"98\" width=\"23.75\" height=\"24\" rx=\"0\" fill=\"rgb(36,36,36)\" stroke=\"none\" data-s=\"3\" data-a=\"left\"/><rect x=\"127.5\" y=\"98\" width=\"23.75\" height=\"24\" rx=\"0\" fill=\"rgb(73,73,73)\" stroke=\"none\" data-s=\"3\" data-a=\"left\"/><rect x=\"151.25\" y=\"98\" width=\"23.75\" height=\"24\" rx=\"0\" fill=\"rgb(109,109,109)\" stroke=\"none\" data-s=\"3\" data-a=\"left\"/><rect x=\"175.0\" y=\"98\" width=\"23.75\" height=\"24\" rx=\"0\" fill=\"rgb(146,146,146)\" stroke=\"none\" data-s=\"3\" data-a=\"left\"/><rect x=\"198.75\" y=\"98\" width=\"23.75\" height=\"24\" rx=\"0\" fill=\"rgb(182,182,182)\" stroke=\"none\" data-s=\"3\" data-a=\"left\"/><rect x=\"222.5\" y=\"98\" width=\"23.75\" height=\"24\" rx=\"0\" fill=\"rgb(219,219,219)\" stroke=\"none\" data-s=\"3\" data-a=\"left\"/><rect x=\"246.25\" y=\"98\" width=\"23.75\" height=\"24\" rx=\"0\" fill=\"rgb(255,255,255)\" stroke=\"none\" data-s=\"3\" data-a=\"left\"/><text x=\"316\" y=\"115\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"3\" data-a=\"fade\">8段階</text></svg><p data-s=\"4\">nビット → <span class=\"sl-key\">2ⁿ段階</span>。8ビットなら256段階（0〜255）。</p><p class=\"sl-note\" data-s=\"5\">段階が少ないと、なめらかな変化（空のグラデーションなど）に縞が出る。</p>",
    "say": "ここでも nビットで2ⁿ通りの考え方が使えるね。"
   },
   {
    "title": "光の三原色 RGB（加法混色）",
    "html": "<svg viewBox=\"0 0 320 170\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"170\" rx=\"10\" fill=\"#111\" stroke=\"none\"/><g style=\"isolation:isolate\"><circle cx=\"130\" cy=\"70\" r=\"46\" fill=\"#ff0000\" stroke=\"none\" data-s=\"1\" data-a=\"pop\" style=\"mix-blend-mode:screen\"/><circle cx=\"190\" cy=\"70\" r=\"46\" fill=\"#00ff00\" stroke=\"none\" data-s=\"2\" data-a=\"pop\" style=\"mix-blend-mode:screen\"/><circle cx=\"160\" cy=\"118\" r=\"46\" fill=\"#0000ff\" stroke=\"none\" data-s=\"3\" data-a=\"pop\" style=\"mix-blend-mode:screen\"/></g><text x=\"160\" y=\"56\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:#222\" font-weight=\"bold\" data-s=\"4\" data-a=\"fade\">黄</text><text x=\"126\" y=\"106\" font-size=\"10\" text-anchor=\"middle\" style=\"fill:#fff\" data-s=\"4\" data-a=\"fade\">マゼンタ</text><text x=\"196\" y=\"106\" font-size=\"10\" text-anchor=\"middle\" style=\"fill:#222\" data-s=\"4\" data-a=\"fade\">シアン</text><text x=\"160\" y=\"86\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:#222\" font-weight=\"bold\" data-s=\"4\" data-a=\"fade\">白</text></svg><p data-s=\"4\">赤(R)・緑(G)・青(B)の光を<span class=\"sl-key\">重ねるほど明るく</span>なり、全部で白。画面はこの方式。</p>",
    "say": "光は足すほど明るくなる。だから「加法」混色だよ。"
   },
   {
    "title": "フルカラーは約1677万色",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">R 8ビット<br>256段階</div><div class=\"sl-box\" data-s=\"2\">G 8ビット<br>256段階</div><div class=\"sl-box\" data-s=\"3\">B 8ビット<br>256段階</div></div><div class=\"sl-formula\"><div data-s=\"4\">256 × 256 × 256 ＝ 2²⁴</div><div data-s=\"5\">＝ <b>16,777,216</b> 色</div></div><p class=\"sl-note\" data-s=\"5\">1画素 24ビット（＝3バイト）。</p>",
    "say": "3色それぞれ256段階の組合せだから、掛け算だね。"
   },
   {
    "title": "画像のデジタル化も3ステップ",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box acc\" data-s=\"1\">標本化<br><small>画素に区切る</small></div><div class=\"sl-box acc\" data-s=\"2\">量子化<br><small>色・明るさを段階に</small></div><div class=\"sl-box acc\" data-s=\"3\">符号化<br><small>2進数にする</small></div></div><p data-s=\"4\">音の「時間で区切る」が、画像では<span class=\"sl-key\">場所（縦横）で区切る</span>になる。</p><div class=\"sl-ng\" data-s=\"5\">✕ <s>色を2進数にしてから画素に区切る</s><br>→ 先に画素に区切り（標本化）、次に段階化</div>",
    "say": "音と同じ順番。区切る相手が時間か場所かの違いだけだよ。"
   },
   {
    "title": "画質を決める2つ",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>画素数・解像度</b><br>マスの細かさ<br>粗い→<b>ギザギザ・モザイク</b></div><div class=\"sl-box\" data-s=\"2\"><b>階調</b><br>色の段階の細かさ<br>少ない→<b>縞・色むら</b></div></div><p data-s=\"3\"><span class=\"sl-key\">解像度(dpi)</span>＝1インチあたりのドット（画素）数。印刷の細かさに使う。</p><p class=\"sl-note\" data-s=\"4\">例：4インチ幅を300dpiで印刷 → 横に 4×300＝1,200 画素が必要。</p>",
    "say": "症状からどちらが原因か判断できるようにしよう。"
   },
   {
    "title": "拡大するとちがいが出る",
    "html": "<svg viewBox=\"0 0 320 168\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"50\" y=\"39\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"65\" y=\"39\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"80\" y=\"39\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"95\" y=\"39\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"35\" y=\"54\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"50\" y=\"54\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"65\" y=\"54\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"80\" y=\"54\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"95\" y=\"54\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"110\" y=\"54\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"35\" y=\"69\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"50\" y=\"69\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"65\" y=\"69\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"80\" y=\"69\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"95\" y=\"69\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"110\" y=\"69\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"35\" y=\"84\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"50\" y=\"84\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"65\" y=\"84\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"80\" y=\"84\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"95\" y=\"84\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"110\" y=\"84\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"35\" y=\"99\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"50\" y=\"99\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"65\" y=\"99\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"80\" y=\"99\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"95\" y=\"99\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"110\" y=\"99\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"50\" y=\"114\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"65\" y=\"114\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"80\" y=\"114\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"95\" y=\"114\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent)\" stroke=\"none\" data-s=\"1\" data-a=\"zoom\"/><text x=\"80\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">ラスタ（画素）</text><circle cx=\"240\" cy=\"84\" r=\"58\" fill=\"var(--ok)\" stroke=\"none\" data-s=\"2\" data-a=\"zoom\"/><text x=\"240\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">ベクタ（図形の式）</text></svg><div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"3\"><b>ラスタ</b>：画素の並び<br>写真向き。拡大でギザギザ</div><div class=\"sl-box ok\" data-s=\"4\"><b>ベクタ</b>：座標や線の式<br>図形・ロゴ向き。拡大してもなめらか</div></div>",
    "say": "大きさを変えて使うロゴは、ベクタが向いているよ。"
   },
   {
    "title": "印刷は減法混色（CMY）",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>加法混色 RGB</b><br>光を重ねる<br>全部→<b>白</b><br>画面・プロジェクタ</div><div class=\"sl-box warn\" data-s=\"2\"><b>減法混色 CMY</b><br>インクを重ねる<br>全部→<b>黒に近い</b><br>印刷</div></div><p class=\"sl-note\" data-s=\"3\">C＝シアン、M＝マゼンタ、Y＝イエロー。実際の印刷では黒（K）インクも使う。</p>",
    "say": "光は足すほど明るく、インクは重ねるほど暗くなるよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">拡大・縮小・保存形式の結果を選ぶ／画素値を読む表の問題が出る。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>ギザギザの原因は階調が少ないこと</s><br>→ ギザギザ＝画素が粗い。縞＝階調が少ない</div><div class=\"sl-ng\" data-s=\"3\">✕ <s>RGB を全部重ねると黒</s><br>→ 光の加法混色では<b>白</b>（黒はインクの減法混色）</div>",
    "say": "混同しやすいペアを、症状と原因でセットにして覚えよう。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 画像＝画素の集まり。1画素の色を階調（nビット→2ⁿ段階）で表す</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. RGB 各8ビット＝24ビット＝約1677万色（加法混色）</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. ラスタは拡大でギザギザ、ベクタはなめらか</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "sm-0124",
   "sm-0282",
   "sm-0129",
   "sm-0125",
   "sm-0133",
   "sm-0134"
  ]
 },
 {
  "id": "L-dig-datasize",
  "area": "デジタル化",
  "title": "画像のデータ量の計算",
  "tier": 2,
  "minutes": 8,
  "k": [
   "k-image-data-size",
   "s-image-size",
   "s-ratio-scaling",
   "k-pixel-count",
   "k-pixel",
   "k-gradation",
   "s-unit-convert"
  ],
  "prereq": [
   "L-dig-image",
   "L-dig-digital"
  ],
  "sims": [
   "media-pixel"
  ],
  "goal": "画像1枚のデータ量を因子の掛け算で求め、条件を変えたときの倍率を出せる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">画像1枚のデータ量を<b>因子の掛け算</b>で求め、<br>条件を変えたときの<b>倍率</b>を出せる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">因子を並べる</div><div class=\"sl-box\" data-s=\"3\">計算例</div><div class=\"sl-box\" data-s=\"4\">階調→ビット数</div><div class=\"sl-box\" data-s=\"5\">倍率で考える</div></div><p class=\"sl-note\" data-s=\"6\">前：画像のデジタル化</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "データ量＝掛け算",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">横の画素数</div><div class=\"sl-box\" data-s=\"2\">× 縦の画素数</div><div class=\"sl-box acc\" data-s=\"3\">× 1画素のビット数</div></div><div class=\"sl-formula\"><div data-s=\"4\">＝ ビット</div><div data-s=\"5\">÷ 8 ＝ バイト</div></div><p class=\"sl-note\" data-s=\"6\">条件：非圧縮、ファイルの付加情報（ヘッダなど）は考えない、と問題文にあることが多い。</p>",
    "say": "画素の数に、1画素あたりのビット数を掛けるだけだよ。"
   },
   {
    "title": "例1：16階調のグレー画像",
    "html": "<p>横800×縦600画素、16階調、非圧縮。1KB＝1000B</p><div class=\"sl-formula\"><div data-s=\"1\">16階調 → 2⁴ → <b>4ビット</b>/画素</div><div data-s=\"2\">800 × 600 ＝ 480,000 画素</div><div data-s=\"3\">× 4 bit ＝ 1,920,000 bit</div><div data-s=\"4\">÷ 8 ＝ 240,000 B ＝ <b>240 KB</b></div></div>",
    "say": "まず「何階調→何ビット」を決めるのが最初の一歩。"
   },
   {
    "title": "例2：フルカラー画像",
    "html": "<p>横1280×縦720画素、RGB各8ビット（24ビット）、非圧縮。1MB＝10⁶B</p><div class=\"sl-formula\"><div data-s=\"1\">1280 × 720 ＝ 921,600 画素</div><div data-s=\"2\">× 24 bit ÷ 8 ＝ × 3 B</div><div data-s=\"3\">＝ 2,764,800 B</div><div data-s=\"4\">≒ <b>2.76 MB</b></div></div><p class=\"sl-note\" data-s=\"5\">24ビット÷8＝3バイト。先にバイトにすると計算が楽。</p>",
    "say": "24ビットは3バイト。この換算はよく使うよ。"
   },
   {
    "title": "階調・色数 → 1画素のビット数",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>色・階調の数</th><th>ビット/画素</th></tr><tr data-s=\"1\"><td>2（白黒）</td><td>1</td></tr><tr data-s=\"1\"><td>16</td><td>4</td></tr><tr data-s=\"2\"><td>256</td><td>8</td></tr><tr data-s=\"3\"><td>5色を区別</td><td>3（2³＝8≧5）</td></tr><tr data-s=\"4\"><td>フルカラー</td><td>24</td></tr></table><div class=\"sl-ng\" data-s=\"5\">✕ <s>256階調だから 256ビット</s><br>→ 2ⁿ＝256 → <b>8ビット</b></div>",
    "say": "色の数をそのまま掛けないこと。必ずビット数に直そう。"
   },
   {
    "title": "倍率で考える",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"20\" y=\"30\" width=\"30\" height=\"30\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><rect x=\"50\" y=\"30\" width=\"30\" height=\"30\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><rect x=\"20\" y=\"60\" width=\"30\" height=\"30\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><rect x=\"50\" y=\"60\" width=\"30\" height=\"30\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"50\" y=\"110\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">元</text><path class=\"sl-ar\" d=\"M96 60 L130 60\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><rect x=\"140\" y=\"30\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"155\" y=\"30\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"170\" y=\"30\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"185\" y=\"30\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"140\" y=\"45\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"155\" y=\"45\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"170\" y=\"45\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"185\" y=\"45\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"140\" y=\"60\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"155\" y=\"60\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"170\" y=\"60\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"185\" y=\"60\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"140\" y=\"75\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"155\" y=\"75\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"170\" y=\"75\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><rect x=\"185\" y=\"75\" width=\"15\" height=\"15\" rx=\"0\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\" data-s=\"1\" data-a=\"zoom\"/><text x=\"170\" y=\"110\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"fade\">縦横2倍 → 画素4倍</text><text x=\"270\" y=\"60\" font-size=\"22\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">×3</text><text x=\"270\" y=\"84\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--warm)\" data-s=\"3\" data-a=\"fade\">8→24bit</text></svg><div class=\"sl-formula\"><div data-s=\"4\">2 × 2 × (24÷8) ＝ <b>12倍</b></div></div><div class=\"sl-ng\" data-s=\"5\">✕ <s>縦横2倍だからデータ量2倍</s><br>→ 横も縦も2倍 → 画素数は<b>4倍</b></div>",
    "say": "元の値を知らなくても、倍率だけで答えが出るよ。"
   },
   {
    "title": "単位換算の順番",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">bit</div><div class=\"sl-box\" data-s=\"2\">÷8 → B</div><div class=\"sl-box\" data-s=\"3\">÷1000 → KB</div><div class=\"sl-box\" data-s=\"4\">÷1000 → MB</div></div><p data-s=\"5\">条件が <span class=\"sl-key\">1KB＝1024B</span> なら÷1024。<span data-s=\"5\" data-a=\"mark\">問題文の条件を最初に確認</span>。</p>",
    "say": "条件の値を最初にメモしておくと、最後で迷わないよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">条件（画素数・階調・枚数・圧縮）を変えたら何倍・何分の1かを問う形が多い。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>÷8 を忘れてビットのまま答える</s></div><div class=\"sl-ng\" data-s=\"3\">✕ <s>縮小でデータ量が半分（縦横とも半分のとき）</s><br>→ 1/2 × 1/2 ＝ <b>1/4</b></div><p class=\"sl-note\" data-s=\"4\">「元を1とする」と決めて、因子ごとの倍率を掛ける。</p>",
    "say": "因子を並べて1つずつ倍率を書く。これで単位ミスが激減するよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. データ量＝横×縦×1画素のビット数（÷8でB）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 階調・色数はビット数に直す（256→8、16→4）</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 条件変更は因子ごとの倍率の掛け算</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "sm-0127",
   "sm-0135",
   "sm-0136",
   "sm-0126",
   "sm-0296",
   "sm-0359"
  ]
 },
 {
  "id": "L-dig-video",
  "area": "デジタル化",
  "title": "動画のデータ量とビットレート",
  "tier": 3,
  "minutes": 9,
  "k": [
   "k-frame",
   "k-fps",
   "s-fps-time",
   "c-media-size",
   "k-frame-diff-compression",
   "s-frame-diff",
   "k-streaming",
   "k-image-data-size"
  ],
  "prereq": [
   "L-dig-datasize"
  ],
  "sims": [
   "media-video"
  ],
  "goal": "動画のフレーム・fps・データ量・ビットレートを計算し、差分圧縮の考え方がわかる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">動画の<b>フレーム・fps・データ量・ビットレート</b>を計算し、<br>差分圧縮の考え方がわかる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">フレームとfps</div><div class=\"sl-box\" data-s=\"3\">データ量</div><div class=\"sl-box\" data-s=\"4\">ビットレート</div><div class=\"sl-box\" data-s=\"5\">差分で圧縮</div></div><p class=\"sl-note\" data-s=\"6\">前：画像のデータ量の計算</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "動画＝静止画（フレーム）の連続",
    "html": "<svg viewBox=\"0 0 320 110\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"left\"><rect x=\"12\" y=\"26\" width=\"44\" height=\"44\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"22\" cy=\"58\" r=\"7\" fill=\"var(--accent)\" stroke=\"none\"/></g><g data-s=\"1\" data-a=\"left\"><rect x=\"62\" y=\"26\" width=\"44\" height=\"44\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"77\" cy=\"50\" r=\"7\" fill=\"var(--accent)\" stroke=\"none\"/></g><g data-s=\"2\" data-a=\"left\"><rect x=\"112\" y=\"26\" width=\"44\" height=\"44\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"132\" cy=\"42\" r=\"7\" fill=\"var(--accent)\" stroke=\"none\"/></g><g data-s=\"2\" data-a=\"left\"><rect x=\"162\" y=\"26\" width=\"44\" height=\"44\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"187\" cy=\"58\" r=\"7\" fill=\"var(--accent)\" stroke=\"none\"/></g><g data-s=\"3\" data-a=\"left\"><rect x=\"212\" y=\"26\" width=\"44\" height=\"44\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"242\" cy=\"50\" r=\"7\" fill=\"var(--accent)\" stroke=\"none\"/></g><g data-s=\"3\" data-a=\"left\"><rect x=\"262\" y=\"26\" width=\"44\" height=\"44\" rx=\"4\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"297\" cy=\"42\" r=\"7\" fill=\"var(--accent)\" stroke=\"none\"/></g><path d=\"M12 84 L306 84\" stroke=\"var(--warm)\" stroke-width=\"2\" fill=\"none\" data-s=\"4\" data-a=\"draw\"/><text x=\"160\" y=\"102\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"4\" data-a=\"fade\">1秒間に何枚か＝fps</text></svg><p data-s=\"4\">1枚1枚を<span class=\"sl-key\">フレーム</span>、1秒あたりの枚数を<span class=\"sl-key\">フレームレート（fps）</span>という。</p>",
    "say": "パラパラ漫画と同じ。少しずつ違う絵を次々に見せているんだ。"
   },
   {
    "title": "フレーム数・時間・fps",
    "html": "<div class=\"sl-formula\"><div data-s=\"1\">フレーム数 ＝ fps × 秒数</div></div><p data-s=\"2\">例：30fpsで2分（120秒）撮影</p><div class=\"sl-formula\"><div data-s=\"2\">30 × 120 ＝ <b>3,600 フレーム</b></div></div><p data-s=\"3\">30fpsで60秒撮った 1,800 フレームを、<b>60fpsで再生</b>すると？</p><div class=\"sl-formula\"><div data-s=\"4\">1,800 ÷ 60 ＝ <b>30 秒</b>（早送りに見える）</div></div>",
    "say": "フレームの枚数は変わらない。再生の速さで時間が変わるよ。"
   },
   {
    "title": "動画のデータ量",
    "html": "<p>640×480画素・24ビット・30fps・10秒、非圧縮。1MB＝10⁶B</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">1フレーム<br>640×480×3B<br>＝921,600 B</div><div class=\"sl-box\" data-s=\"2\">× 30 fps</div><div class=\"sl-box\" data-s=\"3\">× 10 秒</div></div><div class=\"sl-formula\"><div data-s=\"4\">921,600 × 30 × 10 ＝ 276,480,000 B</div><div data-s=\"5\">≒ <b>276 MB</b></div></div>",
    "say": "画像1枚のデータ量に、枚数（fps×秒）を掛けるだけ。"
   },
   {
    "title": "ビットレート＝1秒あたりのビット数",
    "html": "<p>1280×720・24ビット・30fps、非圧縮。1Mbps＝10⁶bit/秒</p><div class=\"sl-formula\"><div data-s=\"1\">1280 × 720 × 24 × 30</div><div data-s=\"2\">＝ 663,552,000 bit/秒 ≒ <b>664 Mbps</b></div></div><p data-s=\"3\">データ量を1/100に圧縮すると約 <span class=\"sl-key\">6.6 Mbps</span>。</p><p class=\"sl-note\" data-s=\"4\">ストリーミングで途切れずに見るには、回線の速さ ≧ ビットレート が必要。</p>",
    "say": "動画は秒単位で考えると、通信速度と直接比べられるよ。"
   },
   {
    "title": "フレーム間の差分だけ送る",
    "html": "<svg viewBox=\"0 0 320 132\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"12\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"34\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"56\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"78\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"100\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"12\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"34\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"56\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"78\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"100\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"12\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"34\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"56\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"78\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"100\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"12\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"34\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"56\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"78\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"100\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"67\" y=\"124\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">前のフレーム</text><g data-s=\"1\" data-a=\"fade\"><rect x=\"140\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"162\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"184\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"206\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"20\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"140\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"162\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"184\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--warm)\" stroke=\"var(--line)\"/><rect x=\"206\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"42\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"140\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"162\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"184\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--warm)\" stroke=\"var(--line)\"/><rect x=\"206\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"64\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"140\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"162\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"184\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"206\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><rect x=\"228\" y=\"86\" width=\"22\" height=\"22\" rx=\"0\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"195\" y=\"124\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">固定カメラ</text></g><text x=\"290\" y=\"70\" font-size=\"14\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">2マス</text></svg><p data-s=\"2\">前のフレームから<span class=\"sl-key\">変わった所だけ</span>を記録 → データ量が大きく減る。</p><div class=\"sl-cmp\"><div class=\"sl-box ok\" data-s=\"3\">固定カメラ・話す人<br>変化が少ない→<b>よく縮む</b></div><div class=\"sl-box warn\" data-s=\"4\">カメラを振る・場面転換<br>全体が変わる→<b>縮みにくい</b></div></div>",
    "say": "背景が動かない映像ほど、差分は小さくなるよ。"
   },
   {
    "title": "共テの問われ方：何分の1？",
    "html": "<p>縦・横の画素数を半分、60→30fps、2分→1分。色のビット数は同じ。</p><div class=\"sl-formula\"><div data-s=\"1\">1/2 × 1/2 （画素数）</div><div data-s=\"2\">× 1/2 （fps）</div><div data-s=\"3\">× 1/2 （時間）</div><div data-s=\"4\">＝ <b>1/16</b></div></div><div class=\"sl-ng\" data-s=\"5\">✕ <s>因子を1つ忘れる（fps か 秒数）</s><br>→ 因子を全部書き出してから掛ける</div>",
    "say": "動画の計算は正答率が低い所。因子の書き出しで差をつけよう。"
   },
   {
    "title": "よくある罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\">✕ <s>ビットレート（bps）とファイルサイズ（B）をそのまま比べる</s><br>→ ×8 / ÷8 で単位をそろえる</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>fps を下げると画質（解像度）が下がる</s><br>→ fps は動きのなめらかさ。画素の細かさは別</div><div class=\"sl-box acc\" data-s=\"3\">圧縮率が「元の○%」か「○%減らす」かは問題の定義で確認。</div>",
    "say": "数値の意味を言葉で言えると、罠に引っかからないよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. フレーム数＝fps×秒。再生fpsが変われば時間も変わる</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 動画のデータ量＝1フレーム×fps×秒（ビットレート＝1秒分）</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 差分圧縮は変化が少ない映像ほどよく縮む</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "sm-0139",
   "sm-0140",
   "sm-0141",
   "sm-0298",
   "sm-0137",
   "sm-0297"
  ]
 },
 {
  "id": "L-dig-compress",
  "area": "デジタル化",
  "title": "データの圧縮",
  "tier": 3,
  "minutes": 10,
  "k": [
   "k-compression",
   "k-lossless",
   "k-lossy",
   "k-compression-ratio",
   "k-run-length",
   "k-variable-length-code",
   "k-dictionary-compression",
   "k-file-format-compression",
   "s-compress-calc"
  ],
  "prereq": [
   "L-dig-datasize"
  ],
  "sims": [
   "media-compress"
  ],
  "goal": "可逆・非可逆の違いと、ランレングス・可変長符号で圧縮後のデータ量と圧縮率を求められる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\"><b>可逆・非可逆</b>の違いと、ランレングス・可変長符号で<br>圧縮後のデータ量と圧縮率を求められる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">可逆と非可逆</div><div class=\"sl-box\" data-s=\"3\">圧縮率</div><div class=\"sl-box\" data-s=\"4\">ランレングス</div><div class=\"sl-box\" data-s=\"5\">可変長符号</div></div><p class=\"sl-note\" data-s=\"6\">前：画像のデータ量の計算</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "可逆圧縮と非可逆圧縮",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">元データ</div><div class=\"sl-box acc\" data-s=\"2\">圧縮</div><div class=\"sl-box\" data-s=\"3\">展開</div></div><div class=\"sl-cmp\"><div class=\"sl-box ok\" data-s=\"4\"><b>可逆</b><br>完全に元に戻る<br>ZIP・PNG など<br>文書・プログラム向き</div><div class=\"sl-box warn\" data-s=\"5\"><b>非可逆</b><br>元には戻らない<br>JPEG・MP3・MPEG など<br>気づきにくい部分を捨てる</div></div>",
    "say": "戻せるかどうか、が区別のポイントだよ。"
   },
   {
    "title": "圧縮率の定義を確認",
    "html": "<div class=\"sl-formula\"><div data-s=\"1\">圧縮率 ＝ 圧縮後 ÷ 圧縮前 × 100（%）</div></div><p data-s=\"2\">例：80MB → 20MB</p><div class=\"sl-formula\"><div data-s=\"2\">20 ÷ 80 × 100 ＝ <b>25%</b></div></div><p data-s=\"3\">この定義では<span class=\"sl-key\">小さいほどよく縮んだ</span>。「75%減った」とも言える。</p><p class=\"sl-note\" data-s=\"4\">問題によって定義が違うことがある。必ず問題文の定義に従う。</p>",
    "say": "「圧縮率25%」と「25%減った」は別物。定義を最初に見よう。"
   },
   {
    "title": "ランレングス：同じ色の連続を数える",
    "html": "<svg viewBox=\"0 0 320 90\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"10\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"40\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"70\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"100\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"130\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"160\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#222\" stroke=\"var(--ink2)\"/><rect x=\"190\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#222\" stroke=\"var(--ink2)\"/><rect x=\"220\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#222\" stroke=\"var(--ink2)\"/><rect x=\"250\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"280\" y=\"20\" width=\"28\" height=\"28\" rx=\"2\" fill=\"#fff\" stroke=\"var(--ink2)\"/><path d=\"M10 56 L158 56\" stroke=\"var(--accent)\" stroke-width=\"4\" fill=\"none\" data-s=\"1\" data-a=\"draw\"/><text x=\"84.0\" y=\"80\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">W5</text><path d=\"M160 56 L248 56\" stroke=\"var(--accent)\" stroke-width=\"4\" fill=\"none\" data-s=\"2\" data-a=\"draw\"/><text x=\"204.0\" y=\"80\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">B3</text><path d=\"M250 56 L308 56\" stroke=\"var(--accent)\" stroke-width=\"4\" fill=\"none\" data-s=\"3\" data-a=\"draw\"/><text x=\"279.0\" y=\"80\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">W2</text></svg><div class=\"sl-formula\"><div data-s=\"4\">WWWWWBBBWW → <b>W5 B3 W2</b></div></div><p data-s=\"5\">「色＋個数」で表す。<span class=\"sl-key\">同じ値が長く続く</span>ほどよく縮む。可逆圧縮。</p>",
    "say": "左から順に、色が変わるまで数えていくだけだよ。"
   },
   {
    "title": "縮むとき・ふくらむとき",
    "html": "<p>条件：元は1画素1ビット。圧縮後は1組＝色1ビット＋個数4ビット＝5ビット</p><svg viewBox=\"0 0 320 92\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"10\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"25\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"40\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"55\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"70\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"85\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"100\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"115\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"130\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"145\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"160\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"175\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"190\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"205\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"220\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"235\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"250\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"265\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"280\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><rect x=\"295\" y=\"8\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"1\" data-a=\"left\"/><text x=\"160\" y=\"42\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">上：20画素 → 2組</text><rect x=\"85\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"100\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"115\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"130\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"145\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"160\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"175\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"190\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"205\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#fff\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><rect x=\"220\" y=\"52\" width=\"14\" height=\"18\" rx=\"1\" fill=\"#222\" stroke=\"var(--ink2)\" data-s=\"2\" data-a=\"left\"/><text x=\"160\" y=\"86\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ng)\" font-weight=\"bold\" data-s=\"2\" data-a=\"fade\">下：10画素 → 10組</text></svg><div class=\"sl-cmp\"><div class=\"sl-box ok\" data-s=\"1\">上：20bit → 2×5＝<b>10bit</b><br>（50%）</div><div class=\"sl-box warn\" data-s=\"2\">下：10bit → 10×5＝<b>50bit</b><br>（500%）</div></div><p data-s=\"3\">細かく変わるデータでは<span data-s=\"3\" data-a=\"mark\">かえって大きくなる</span>。</p>",
    "say": "圧縮方法には得意なデータと苦手なデータがあるんだ。"
   },
   {
    "title": "可変長符号：よく出る文字を短く",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>文字</th><th>回数</th><th>固定長</th><th>可変長</th></tr><tr data-s=\"1\"><td>A</td><td>6</td><td>00</td><td><b>0</b></td></tr><tr data-s=\"1\"><td>B</td><td>2</td><td>01</td><td><b>10</b></td></tr><tr data-s=\"2\"><td>C</td><td>1</td><td>10</td><td><b>110</b></td></tr><tr data-s=\"2\"><td>D</td><td>1</td><td>11</td><td><b>111</b></td></tr></table><div class=\"sl-formula\"><div data-s=\"3\">固定長：10文字 × 2 ＝ 20 bit</div><div data-s=\"4\">可変長：6×1＋2×2＋1×3＋1×3 ＝ <b>16 bit</b></div></div><p class=\"sl-note\" data-s=\"5\">出現の多い文字に短い符号を割り当てる（ハフマン符号の考え方）。</p>",
    "say": "Aがたくさん出るから、Aを1ビットにすると全体が短くなるよ。"
   },
   {
    "title": "区切りがなくても元に戻せる",
    "html": "<p>0110100 を元に戻す（A＝0, B＝10, C＝110, D＝111）</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\"><b>0</b> → A</div><div class=\"sl-box\" data-s=\"2\"><b>110</b> → C</div><div class=\"sl-box\" data-s=\"3\"><b>10</b> → B</div><div class=\"sl-box\" data-s=\"4\"><b>0</b> → A</div></div><p data-s=\"5\">どの符号も<span class=\"sl-key\">ほかの符号の先頭部分になっていない</span>ので、左から一通りに読める。</p>",
    "say": "この性質があるから、区切り記号なしで送れるんだ。"
   },
   {
    "title": "くり返しを記号に置き換える",
    "html": "<p data-s=\"1\">よく出る長い文字列を短い記号に置き換え、<b>置き換え表</b>と一緒に保存する（辞書式）。</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">情報…情報…情報…</div><div class=\"sl-box acc\" data-s=\"3\">＃…＃…＃…<br>＋表「＃＝情報」</div></div><p class=\"sl-note\" data-s=\"4\">置き換えが少ないと、表の分だけかえって大きくなることもある。どちらも可逆。</p>",
    "say": "表も一緒に保存する分を、忘れずに数えよう。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">手順どおりに圧縮して、組の数・ビット数・圧縮率を数えさせる形が多い。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>JPEG をさらに ZIP にすれば大きく縮む</s><br>→ すでに圧縮済み → ほとんど縮まない</div><div class=\"sl-ng\" data-s=\"3\">✕ <s>非可逆でも元に戻せる</s><br>→ 捨てた情報は戻らない</div>",
    "say": "問題の手順を例で1回なぞってから、本番の行に使おう。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 可逆＝完全に戻る（ZIP・PNG）、非可逆＝戻らない（JPEG・MP3）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 圧縮率は問題の定義で（例：後÷前×100）</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. ランレングスは連続に強い。可変長符号は多い文字を短く</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "sm-0144",
   "sm-0152",
   "sm-0146",
   "sm-0148",
   "sm-0147",
   "sm-0149"
  ]
 },
 {
  "id": "L-dig-logic",
  "area": "コンピュータ",
  "title": "論理回路と真理値表",
  "tier": 2,
  "minutes": 10,
  "k": [
   "k-logic-operation",
   "k-logic-circuit",
   "k-truth-table",
   "k-and",
   "k-or",
   "k-not",
   "k-xor",
   "k-nand-nor",
   "k-circuit-combination",
   "s-truth-table",
   "s-logic-from-words"
  ],
  "prereq": [
   "L-dig-binary"
  ],
  "sims": [
   "logic-gates"
  ],
  "goal": "AND・OR・NOT・XORの働きを言い、組み合わせた回路の真理値表を作れる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">AND・OR・NOT・XOR の働きを言い、<br>組み合わせた回路の<b>真理値表</b>を作れる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">スイッチでイメージ</div><div class=\"sl-box\" data-s=\"3\">4つの基本回路</div><div class=\"sl-box\" data-s=\"4\">真理値表の作り方</div><div class=\"sl-box\" data-s=\"5\">言葉→式</div></div><p class=\"sl-note\" data-s=\"6\">前：2進数と位の重み</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "スイッチで考える",
    "html": "<svg viewBox=\"0 0 320 96\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><text x=\"80\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" font-weight=\"bold\">直列</text><path d=\"M10 50 H40 M60 50 H90 M110 50 H140\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"none\"/><path d=\"M40 50 L58 38\" stroke=\"var(--ink)\" stroke-width=\"3\" fill=\"none\" data-hide=\"1\"/><path d=\"M40 50 L60 50\" stroke=\"var(--ok)\" stroke-width=\"3\" fill=\"none\" data-s=\"1\" data-a=\"fade\"/><path d=\"M90 50 L108 38\" stroke=\"var(--ink)\" stroke-width=\"3\" fill=\"none\" data-hide=\"2\"/><path d=\"M90 50 L110 50\" stroke=\"var(--ok)\" stroke-width=\"3\" fill=\"none\" data-s=\"2\" data-a=\"fade\"/><text x=\"50\" y=\"72\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"100\" y=\"72\" font-size=\"12\" text-anchor=\"middle\">B</text><circle cx=\"150\" cy=\"50\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--ink)\"/><circle cx=\"150\" cy=\"50\" r=\"10\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"2\" data-a=\"pop\"/><text x=\"240\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" font-weight=\"bold\">並列</text><path d=\"M180 50 H200 V30 H220 M240 30 H270 V50 H290 M200 50 V70 H220 M240 70 H270 V50\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"none\"/><path d=\"M220 30 L238 18\" stroke=\"var(--ink)\" stroke-width=\"3\" fill=\"none\" data-hide=\"3\"/><path d=\"M220 30 L240 30\" stroke=\"var(--ok)\" stroke-width=\"3\" fill=\"none\" data-s=\"3\" data-a=\"fade\"/><path d=\"M220 70 L238 58\" stroke=\"var(--ink)\" stroke-width=\"3\" fill=\"none\"/><text x=\"230\" y=\"90\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"230\" y=\"50\" font-size=\"12\" text-anchor=\"middle\">B</text><circle cx=\"302\" cy=\"50\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--ink)\"/><circle cx=\"302\" cy=\"50\" r=\"10\" fill=\"var(--warm)\" stroke=\"none\" data-s=\"3\" data-a=\"pop\"/></svg><div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"2\">直列：A も B も ON で点く<br>→ <b>AND</b></div><div class=\"sl-box\" data-s=\"3\">並列：どちらか ON で点く<br>→ <b>OR</b></div></div><p class=\"sl-note\" data-s=\"4\">1＝ON（電気が流れる）、0＝OFF と約束して、0と1で考える。</p>",
    "say": "論理回路は、0と1を入れると0と1が出てくる部品だよ。"
   },
   {
    "title": "AND 回路",
    "html": "<svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><path d=\"M30 22 L96 22 L96 42 L120 42\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-and-A\"/><text x=\"22\" y=\"27\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">A</text><text x=\"50\" y=\"17\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-and-A\" data-s=\"1\"/><path d=\"M30 78 L96 78 L96 58 L120 58\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-and-B\"/><text x=\"22\" y=\"83\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">B</text><text x=\"50\" y=\"73\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-and-B\" data-s=\"1\"/><path d=\"M120 30 H146 A20 20 0 0 1 146 70 H120 Z\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"var(--surface)\"/><line x1=\"166\" y1=\"50\" x2=\"176\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"142\" y=\"84\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">AND</text><path d=\"M176 50 L250 50\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-and-x\"/><circle r=\"5\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#dig-and-x\" data-s=\"2\"/><text x=\"270\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">X</text><g data-s=\"2\" data-a=\"pop\"><circle cx=\"290\" cy=\"50\" r=\"13\" fill=\"var(--accent)\" stroke=\"var(--ink2)\"/><text x=\"290\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g></svg><table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>A</th><th>B</th><th>X</th></tr><tr data-s=\"3\"><td>0</td><td>0</td><td>0</td></tr><tr data-s=\"3\"><td>0</td><td>1</td><td>0</td></tr><tr data-s=\"3\"><td>1</td><td>0</td><td>0</td></tr><tr data-s=\"3\"><td>1</td><td>1</td><td><b>1</b></td></tr></table><p data-s=\"4\"><span class=\"sl-key\">両方が1のときだけ</span> 1（論理積）。</p>",
    "say": "1つでも0があると0になるよ。",
    "sim": "logic-gates"
   },
   {
    "title": "OR 回路",
    "html": "<svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><path d=\"M30 22 L96 22 L96 42 L128 42\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-or-A\"/><text x=\"22\" y=\"27\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">A</text><text x=\"50\" y=\"17\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">0</text><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-or-A\" data-s=\"1\"/><path d=\"M30 78 L96 78 L96 58 L128 58\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-or-B\"/><text x=\"22\" y=\"83\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">B</text><text x=\"50\" y=\"73\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-or-B\" data-s=\"1\"/><path d=\"M120 30 Q134 50 120 70 Q154 70 170 50 Q154 30 120 30 Z\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"var(--surface)\"/><line x1=\"170\" y1=\"50\" x2=\"176\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"142\" y=\"84\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">OR</text><path d=\"M176 50 L250 50\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-or-x\"/><circle r=\"5\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#dig-or-x\" data-s=\"2\"/><text x=\"270\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">X</text><g data-s=\"2\" data-a=\"pop\"><circle cx=\"290\" cy=\"50\" r=\"13\" fill=\"var(--accent)\" stroke=\"var(--ink2)\"/><text x=\"290\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g></svg><table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>A</th><th>B</th><th>X</th></tr><tr data-s=\"3\"><td>0</td><td>0</td><td>0</td></tr><tr data-s=\"3\"><td>0</td><td>1</td><td><b>1</b></td></tr><tr data-s=\"3\"><td>1</td><td>0</td><td><b>1</b></td></tr><tr data-s=\"3\"><td>1</td><td>1</td><td><b>1</b></td></tr></table><p data-s=\"4\"><span class=\"sl-key\">どちらか1つでも1なら</span> 1（論理和）。両方1でも1。</p>",
    "say": "両方1のときも1になるのがポイント。",
    "sim": "logic-gates"
   },
   {
    "title": "NOT 回路",
    "html": "<svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><path d=\"M30 50 L122 50\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-not-a\"/><text x=\"22\" y=\"55\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">A</text><text x=\"50\" y=\"44\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-not-a\" data-s=\"1\"/><path d=\"M120 34 L154 50 L120 66 Z\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"var(--surface)\"/><circle cx=\"159\" cy=\"50\" r=\"4\" fill=\"var(--surface)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"163\" y1=\"50\" x2=\"176\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"142\" y=\"84\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">NOT</text><path d=\"M176 50 L250 50\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-not-x\"/><circle r=\"5\" fill=\"var(--ink2)\" data-a=\"flow\" data-path=\"#dig-not-x\" data-s=\"2\"/><text x=\"270\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">X</text><g data-s=\"2\" data-a=\"pop\"><circle cx=\"290\" cy=\"50\" r=\"13\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><text x=\"290\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">0</text></g></svg><table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>A</th><th>X</th></tr><tr data-s=\"3\"><td>0</td><td><b>1</b></td></tr><tr data-s=\"3\"><td>1</td><td>0</td></tr></table><p data-s=\"4\">入力を<span class=\"sl-key\">反転</span>する（否定）。入力は1つ。</p>",
    "say": "0は1に、1は0に、ひっくり返すだけ。",
    "sim": "logic-gates"
   },
   {
    "title": "XOR 回路",
    "html": "<svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><path d=\"M30 22 L96 22 L96 42 L132 42\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-xor-A\"/><text x=\"22\" y=\"27\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">A</text><text x=\"50\" y=\"17\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-xor-A\" data-s=\"1\"/><path d=\"M30 78 L96 78 L96 58 L132 58\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-xor-B\"/><text x=\"22\" y=\"83\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">B</text><text x=\"50\" y=\"73\" font-size=\"13\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-xor-B\" data-s=\"1\"/><path d=\"M126 30 Q140 50 126 70 Q160 70 170 50 Q160 30 126 30 Z\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"var(--surface)\"/><path d=\"M120 30 Q134 50 120 70\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"none\"/><line x1=\"170\" y1=\"50\" x2=\"176\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"142\" y=\"84\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">XOR</text><path d=\"M176 50 L250 50\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-xor-x\"/><circle r=\"5\" fill=\"var(--ink2)\" data-a=\"flow\" data-path=\"#dig-xor-x\" data-s=\"2\"/><text x=\"270\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">X</text><g data-s=\"2\" data-a=\"pop\"><circle cx=\"290\" cy=\"50\" r=\"13\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><text x=\"290\" y=\"55\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">0</text></g></svg><table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>A</th><th>B</th><th>X</th></tr><tr data-s=\"3\"><td>0</td><td>0</td><td>0</td></tr><tr data-s=\"3\"><td>0</td><td>1</td><td><b>1</b></td></tr><tr data-s=\"3\"><td>1</td><td>0</td><td><b>1</b></td></tr><tr data-s=\"3\"><td>1</td><td>1</td><td>0</td></tr></table><p data-s=\"4\"><span class=\"sl-key\">2つが異なるときだけ</span> 1（排他的論理和）。</p><p class=\"sl-note\" data-s=\"5\">NAND＝ANDの結果を反転、NOR＝ORの結果を反転。</p>",
    "say": "OR との違いは、両方1のとき0になること。",
    "sim": "logic-gates"
   },
   {
    "title": "組合せ回路の真理値表",
    "html": "<p>X ＝ (A OR B) AND (NOT C)</p><div style=\"overflow-x:auto\"><table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>A</th><th>B</th><th>C</th><th>A OR B</th><th>NOT C</th><th>X</th></tr><tr data-s=\"1\"><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr data-s=\"1\"><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr data-s=\"1\"><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td><b>1</b></td></tr><tr data-s=\"1\"><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr data-s=\"1\"><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td><b>1</b></td></tr><tr data-s=\"1\"><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr data-s=\"1\"><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td><b>1</b></td></tr><tr data-s=\"1\"><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr></table></div><p data-s=\"2\">途中の列を<span class=\"sl-key\">1列ずつ</span>作ってから最後に組み合わせる。X＝1 は <span data-s=\"2\" data-a=\"mark\">3通り</span>。</p><p class=\"sl-note\" data-s=\"3\">入力3つ → 2³＝8行。入力 n 個なら 2ⁿ 行。</p>",
    "say": "いきなり X を出さず、途中の列を作るのがコツだよ。"
   },
   {
    "title": "言葉 → 論理式",
    "html": "<p>「ボタンAが押されていて（A＝1）、かつ センサーBが反応していない（B＝0）とき ランプXが点く」</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">「かつ」→ AND</div><div class=\"sl-box\" data-s=\"2\">「〜でない」→ NOT</div><div class=\"sl-box acc\" data-s=\"3\">X ＝ A AND (NOT B)</div></div><p class=\"sl-note\" data-s=\"4\">確かめ：A＝1, B＝0 を入れて X＝1 になるか、ほかの組では 0 か、全行で確認する。</p>",
    "say": "「かつ・または・でない」を AND・OR・NOT に置き換えよう。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">図記号の回路の出力・真理値表・条件に合う回路を選ぶ形が出る。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>OR ＝「どちらか一方だけ」</s><br>→ それは XOR。OR は両方1でも1</div><div class=\"sl-ng\" data-s=\"3\">✕ <s>1行だけ確かめて正解と判断</s><br>→ 全部の入力の組合せ（2ⁿ行）で確かめる</div>",
    "say": "選択肢が一部の行だけ合っている、という罠が多いよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. AND＝両方1、OR＝どちらか1（両方も可）、NOT＝反転</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. XOR＝異なるときだけ1</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 真理値表は途中の列を作り、2ⁿ 行すべてで確認</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0081",
   "cn-0082",
   "cn-0083",
   "cn-0084",
   "cn-0086",
   "cn-0098"
  ]
 },
 {
  "id": "L-dig-bitop",
  "area": "コンピュータ",
  "title": "半加算回路とビット演算",
  "tier": 3,
  "minutes": 10,
  "k": [
   "k-half-adder",
   "k-full-adder",
   "k-bitwise-op",
   "s-bitwise-image",
   "c-image-process",
   "k-bit-flag",
   "k-xor",
   "s-bit-flag"
  ],
  "prereq": [
   "L-dig-logic"
  ],
  "sims": [
   "logic-gates",
   "media-pixel"
  ],
  "goal": "半加算回路のしくみと、AND・ORによるビット演算（マスク）の結果を求められる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\"><b>半加算回路</b>のしくみと、AND・OR による<br><b>ビット演算（マスク）</b>の結果を求められる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">1けたの足し算</div><div class=\"sl-box\" data-s=\"3\">半加算回路</div><div class=\"sl-box\" data-s=\"4\">ビットごとの演算</div><div class=\"sl-box\" data-s=\"5\">画像のマスク</div></div><p class=\"sl-note\" data-s=\"6\">前：論理回路と真理値表</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "1けたの足し算を表にすると…",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>A</th><th>B</th><th>桁上がり C</th><th>和 S</th></tr><tr data-s=\"1\"><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr data-s=\"1\"><td>0</td><td>1</td><td>0</td><td>1</td></tr><tr data-s=\"1\"><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr data-s=\"1\"><td>1</td><td>1</td><td><b>1</b></td><td><b>0</b></td></tr></table><p data-s=\"2\">C の列は <span data-s=\"2\" data-a=\"mark\">AND</span> と同じ。S の列は <span data-s=\"3\" data-a=\"mark\">XOR</span> と同じ。</p><p class=\"sl-note\" data-s=\"4\">1＋1＝10（2進）なので C＝1, S＝0。</p>",
    "say": "足し算の表が、知っている回路の真理値表と一致するんだ。"
   },
   {
    "title": "半加算回路＝XOR＋AND",
    "html": "<svg viewBox=\"0 0 320 166\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><path d=\"M20 40 L150 40\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-ha-a1\"/><path d=\"M60 40 L60 116 L150 116\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-ha-a2\"/><path d=\"M20 72 L100 72 L100 56 L156 56\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-ha-b1\"/><path d=\"M100 72 L100 132 L150 132\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-ha-b2\"/><circle cx=\"60\" cy=\"40\" r=\"3\" fill=\"var(--ink2)\" stroke=\"none\"/><circle cx=\"100\" cy=\"72\" r=\"3\" fill=\"var(--ink2)\" stroke=\"none\"/><text x=\"14\" y=\"45\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">A</text><text x=\"14\" y=\"77\" font-size=\"14\" text-anchor=\"end\" font-weight=\"bold\">B</text><text x=\"32\" y=\"34\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><text x=\"32\" y=\"66\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text><path d=\"M156 28 Q170 48 156 68 Q190 68 200 48 Q190 28 156 28 Z\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"var(--surface)\"/><path d=\"M150 28 Q164 48 150 68\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"none\"/><line x1=\"200\" y1=\"48\" x2=\"206\" y2=\"48\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"172\" y=\"82\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">XOR</text><path d=\"M150 104 H176 A20 20 0 0 1 176 144 H150 Z\" stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"var(--surface)\"/><line x1=\"196\" y1=\"124\" x2=\"206\" y2=\"124\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"172\" y=\"158\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">AND</text><path d=\"M206 48 L260 48\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-ha-s\"/><path d=\"M206 124 L260 124\" stroke=\"var(--ink2)\" stroke-width=\"2\" fill=\"none\" id=\"dig-ha-c\"/><text x=\"272\" y=\"53\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">S</text><text x=\"272\" y=\"129\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"bold\">C</text><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-ha-a1\" data-s=\"1\"/><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-ha-a2\" data-s=\"1\"/><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-ha-b1\" data-s=\"1\"/><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-ha-b2\" data-s=\"1\"/><circle r=\"5\" fill=\"var(--ink2)\" data-a=\"flow\" data-path=\"#dig-ha-s\" data-s=\"2\"/><circle r=\"5\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#dig-ha-c\" data-s=\"2\"/><text x=\"298\" y=\"53\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">0</text><text x=\"298\" y=\"129\" font-size=\"15\" text-anchor=\"middle\" style=\"fill:var(--accent)\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">1</text></svg><p data-s=\"3\">A＝1, B＝1 → S＝0, C＝1。つまり <span class=\"sl-key\">1＋1＝10</span>。</p><p class=\"sl-note\" data-s=\"4\">下のけたからの桁上がりも足せるようにしたものが全加算回路（入力3つ）。例：1＋1＋1＝11 → C＝1, S＝1。</p>",
    "say": "同じ入力を2つの回路に分けて入れているのがポイントだよ。",
    "sim": "logic-gates"
   },
   {
    "title": "ビットごとの AND",
    "html": "<svg viewBox=\"0 0 320 124\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"40\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"55.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"40\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"55.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"74\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"89.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"108\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"123.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"108\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"123.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"142\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"157.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"142\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"157.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"176\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"191.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"210\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"225.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"210\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"225.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"244\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"259.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"244\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"259.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"278\" y=\"10\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"293.0\" y=\"29.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><text x=\"30\" y=\"30\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--ink2)\">値</text><rect x=\"40\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"55.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"74\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"89.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"108\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"123.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"142\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"157.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"176\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"191.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"176\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"191.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"210\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"225.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"210\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"225.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"244\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"259.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"244\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"259.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"278\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"293.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"278\" y=\"46\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"293.0\" y=\"65.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><text x=\"30\" y=\"66\" font-size=\"12\" text-anchor=\"end\" style=\"fill:var(--warm)\" font-weight=\"bold\">AND</text><line x1=\"40\" y1=\"82\" x2=\"312\" y2=\"82\" stroke=\"var(--ink)\" stroke-width=\"2\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"40\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"55.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"74\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"89.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"108\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"123.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"142\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"157.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"176\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"191.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><rect x=\"210\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"225.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"210\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"225.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"244\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"259.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text><g><rect x=\"244\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--accent)\" stroke=\"var(--accent)\"/><text x=\"259.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:#fff\" font-weight=\"bold\">1</text></g><rect x=\"278\" y=\"88\" width=\"30\" height=\"28\" rx=\"5\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"293.0\" y=\"107.0\" font-size=\"16\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">0</text></g><rect x=\"38\" y=\"6\" width=\"138\" height=\"112\" rx=\"6\" fill=\"var(--ng-soft)\" stroke=\"var(--ng)\" data-s=\"1\" data-a=\"fade\" opacity=\"0.35\"/></svg><p data-s=\"3\">同じ位置のビットどうしで計算。マスクが0の所は<span class=\"sl-key\">0に消える</span>、1の所は<span class=\"sl-key\">そのまま残る</span>。</p>",
    "say": "左4けたはマスク0で消え、右4けただけが残ったね。"
   },
   {
    "title": "マスクの4つのルール",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>演算</th><th>結果</th></tr><tr data-s=\"1\"><td>AND 0</td><td>→ 0（消す）</td></tr><tr data-s=\"2\"><td>AND 1</td><td>→ そのまま</td></tr><tr data-s=\"3\"><td>OR 1</td><td>→ 1（塗る）</td></tr><tr data-s=\"4\"><td>OR 0</td><td>→ そのまま</td></tr></table><p class=\"sl-note\" data-s=\"5\">この4つで「どこを残し、どこを変えるか」がすぐ決まる。</p>",
    "say": "これを覚えれば、長いビット列でも一瞬で答えが出るよ。"
   },
   {
    "title": "画像のマスク（白＝全ビット1、黒＝全ビット0）",
    "html": "<svg viewBox=\"0 0 320 114\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g><rect x=\"4\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e05050\" stroke=\"var(--ink2)\"/><rect x=\"21\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e05050\" stroke=\"var(--ink2)\"/><rect x=\"38\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#40a060\" stroke=\"var(--ink2)\"/><rect x=\"55\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#40a060\" stroke=\"var(--ink2)\"/><rect x=\"4\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e05050\" stroke=\"var(--ink2)\"/><rect x=\"21\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e8c030\" stroke=\"var(--ink2)\"/><rect x=\"38\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e8c030\" stroke=\"var(--ink2)\"/><rect x=\"55\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#40a060\" stroke=\"var(--ink2)\"/><rect x=\"4\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e05050\" stroke=\"var(--ink2)\"/><rect x=\"21\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e8c030\" stroke=\"var(--ink2)\"/><rect x=\"38\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e8c030\" stroke=\"var(--ink2)\"/><rect x=\"55\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#40a060\" stroke=\"var(--ink2)\"/><rect x=\"4\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e05050\" stroke=\"var(--ink2)\"/><rect x=\"21\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e05050\" stroke=\"var(--ink2)\"/><rect x=\"38\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#40a060\" stroke=\"var(--ink2)\"/><rect x=\"55\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#40a060\" stroke=\"var(--ink2)\"/><text x=\"38\" y=\"106\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">元の画像</text></g><text x=\"99\" y=\"60\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">AND</text><g data-s=\"1\" data-a=\"zoom\"><rect x=\"124\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"141\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"158\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"175\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"124\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"141\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"158\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"175\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"124\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"141\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"158\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#fff\" stroke=\"var(--ink2)\"/><rect x=\"175\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"124\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"141\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"158\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"175\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><text x=\"158\" y=\"106\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">マスク</text></g><text x=\"220\" y=\"60\" font-size=\"16\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">＝</text><g data-s=\"2\" data-a=\"zoom\"><rect x=\"244\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"261\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"278\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"295\" y=\"22\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"244\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"261\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e8c030\" stroke=\"var(--ink2)\"/><rect x=\"278\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e8c030\" stroke=\"var(--ink2)\"/><rect x=\"295\" y=\"39\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"244\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"261\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e8c030\" stroke=\"var(--ink2)\"/><rect x=\"278\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#e8c030\" stroke=\"var(--ink2)\"/><rect x=\"295\" y=\"56\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"244\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"261\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"278\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><rect x=\"295\" y=\"73\" width=\"17\" height=\"17\" rx=\"0\" fill=\"#000\" stroke=\"var(--ink2)\"/><text x=\"278\" y=\"106\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\">結果</text></g></svg><p data-s=\"3\">AND をとると、マスクの<span class=\"sl-key\">白の所は元の色が残り</span>、<span class=\"sl-key\">黒の所は黒(0)</span>になる。</p><p class=\"sl-note\" data-s=\"4\">OR なら逆：マスクの白の所が白（1）に塗られ、黒の所は元の色が残る。</p>",
    "say": "領域ごとに「何 AND 何か」を書き出せば、結果が読めるよ。",
    "sim": "media-pixel"
   },
   {
    "title": "ビットフラグ：1つの数でON/OFFを記録",
    "html": "<p>オプションに重み 1・2・4・8 をつけ、選んだものの合計を記録する</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">合計 11</div><div class=\"sl-box acc\" data-s=\"2\">8＋2＋1</div><div class=\"sl-box ok\" data-s=\"3\">重み8・2・1 が ON</div></div><p data-s=\"4\">重みが<span class=\"sl-key\">2のべき乗</span>だから、合計から組合せが一通りに決まる。</p><p class=\"sl-note\" data-s=\"5\">1つだけONにするには OR：01001001 OR 00000100 ＝ 01001101（ほかは変わらない）。</p>",
    "say": "2進数の各けたが1つのスイッチになっていると考えよう。"
   },
   {
    "title": "XOR を2回すると元に戻る",
    "html": "<div class=\"sl-formula\"><div data-s=\"1\">01100111 XOR 10110010</div><div data-s=\"2\">＝ 11010101</div><div data-s=\"3\">11010101 XOR 10110010 ＝ <b>01100111</b></div></div><p data-s=\"4\">同じ値で XOR を2回すると<span class=\"sl-key\">元のデータ</span>に戻る。簡単な暗号のしくみに使える。</p>",
    "say": "ひっくり返したビットを、もう一度ひっくり返すからだよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">画像の合成・切り抜き、設定のビットを読む問題が出る（教科書に少ない題材）。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>白＝0・黒＝1 だと思い込む</s><br>→ 白・黒が何ビットかは<b>問題の条件</b>で確認</div><p data-s=\"3\">領域ごとに<span data-s=\"3\" data-a=\"mark\">入力2つを書き出してから</span>ルールを当てる。</p>",
    "say": "規約の確認と、領域ごとの書き出し。この2つで解けるよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 半加算回路：S＝XOR、C＝AND</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. AND 0 で消す・AND 1 で残す・OR 1 で塗る</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 白黒の値は条件で確認、領域ごとに入力を書き出す</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0090",
   "cn-0091",
   "cn-0103",
   "cn-0106",
   "cn-0107",
   "cn-0108"
  ]
 },
 {
  "id": "L-dig-hw",
  "area": "コンピュータ",
  "title": "五大装置と記憶装置",
  "tier": 3,
  "minutes": 9,
  "k": [
   "k-five-units",
   "k-computer",
   "k-memory",
   "k-storage",
   "k-memory-hierarchy",
   "k-hardware",
   "k-software",
   "k-os",
   "k-app-software",
   "k-device-driver",
   "k-peripheral",
   "s-five-units",
   "s-hw-compare"
  ],
  "prereq": [
   "L-dig-digital"
  ],
  "sims": [
   "pc3d"
  ],
  "goal": "五大装置の役割と、記憶装置の速さ・容量・消えやすさの違いを説明できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\"><b>五大装置</b>の役割と、記憶装置の<br>速さ・容量・消えやすさの違いを説明できる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">五大装置</div><div class=\"sl-box\" data-s=\"3\">CPUの中身</div><div class=\"sl-box\" data-s=\"4\">主記憶と補助記憶</div><div class=\"sl-box\" data-s=\"5\">記憶階層</div></div><p class=\"sl-note\" data-s=\"6\">前：デジタルとビット・バイト</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "コンピュータの五大装置",
    "html": "<svg viewBox=\"0 0 320 156\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"pop\"><rect x=\"6\" y=\"96\" width=\"64\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"38.0\" y=\"118\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">入力</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"128\" y=\"96\" width=\"64\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"160.0\" y=\"118\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">記憶</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"250\" y=\"96\" width=\"64\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"282.0\" y=\"118\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">出力</text></g><g data-s=\"3\" data-a=\"fade\"><rect x=\"112\" y=\"6\" width=\"96\" height=\"78\" rx=\"8\" fill=\"none\" stroke=\"var(--warm)\" stroke-dasharray=\"5 3\"/><text x=\"160\" y=\"80\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\">CPU</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"128\" y=\"46\" width=\"64\" height=\"34\" rx=\"6\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"160.0\" y=\"68\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">演算</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"128\" y=\"10\" width=\"64\" height=\"34\" rx=\"6\" fill=\"var(--warm-soft)\" stroke=\"var(--accent)\"/><text x=\"160.0\" y=\"32\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">制御</text></g><path class=\"sl-ar\" d=\"M70 113 L126 113\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M192 113 L248 113\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M150 96 L150 82\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M170 82 L170 96\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><path d=\"M192 22 C240 22 280 60 282 94\" stroke=\"var(--warm)\" stroke-width=\"1.5\" fill=\"none\" data-s=\"5\" data-a=\"draw\" stroke-dasharray=\"4 3\"/><path d=\"M128 22 C80 22 40 60 38 94\" stroke=\"var(--warm)\" stroke-width=\"1.5\" fill=\"none\" data-s=\"5\" data-a=\"draw\" stroke-dasharray=\"4 3\"/><text x=\"160\" y=\"150\" font-size=\"11\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"5\" data-a=\"fade\">実線＝データ　点線＝制御の指示</text></svg><p data-s=\"5\"><span class=\"sl-key\">制御装置</span>が命令を読んで各装置に指示し、データは入力→記憶→演算→記憶→出力と流れる。</p>",
    "say": "データの流れと、指示の流れを分けて見るのがコツだよ。",
    "sim": "pc3d"
   },
   {
    "title": "それぞれの役割",
    "html": "<table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>装置</th><th>役割（例）</th></tr><tr data-s=\"1\"><td>入力</td><td>データを取り込む<br><small>キーボード・マイク</small></td></tr><tr data-s=\"1\"><td>出力</td><td>結果を表す<br><small>ディスプレイ・スピーカー</small></td></tr><tr data-s=\"2\"><td>記憶</td><td>プログラム・データを保持<br><small>メモリ・SSD</small></td></tr><tr data-s=\"3\"><td>演算</td><td>計算・比較<br><small>CPU</small></td></tr><tr data-s=\"3\"><td>制御</td><td>命令を解読し指示<br><small>CPU</small></td></tr></table><p class=\"sl-note\" data-s=\"4\">CPU＝演算装置＋制御装置。タッチパネルは入力と出力の両方。</p>",
    "say": "CPUに入っているのは「演算」と「制御」の2つだよ。"
   },
   {
    "title": "主記憶と補助記憶",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>主記憶（メモリ）</b><br>速い・容量小<br>電源OFFで<b>消える</b>（揮発性）<br>作業中のデータ</div><div class=\"sl-box ok\" data-s=\"2\"><b>補助記憶（SSD・HDD）</b><br>遅い・容量大<br>電源OFFでも<b>残る</b><br>保存したファイル</div></div><div class=\"sl-flow\"><div class=\"sl-box warn\" data-s=\"3\">保存前に停電</div><div class=\"sl-box warn\" data-s=\"3\">主記憶の編集内容が消える</div></div><p class=\"sl-note\" data-s=\"4\">アプリを開くと、補助記憶からプログラムが主記憶に読み込まれる。</p>",
    "say": "保存＝補助記憶に書き込むこと。だから保存前の分は消えるんだ。"
   },
   {
    "title": "記憶階層",
    "html": "<svg viewBox=\"0 0 320 156\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><g data-s=\"1\" data-a=\"left\"><rect x=\"120.0\" y=\"10\" width=\"60\" height=\"30\" rx=\"4\" fill=\"var(--warm-soft)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"30\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">レジスタ</text></g><g data-s=\"2\" data-a=\"left\"><rect x=\"90.0\" y=\"44\" width=\"120\" height=\"30\" rx=\"4\" fill=\"var(--accent-soft)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"64\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">キャッシュ</text></g><g data-s=\"3\" data-a=\"left\"><rect x=\"55.0\" y=\"78\" width=\"190\" height=\"30\" rx=\"4\" fill=\"var(--info-soft)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"98\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">主記憶</text></g><g data-s=\"4\" data-a=\"left\"><rect x=\"20.0\" y=\"112\" width=\"260\" height=\"30\" rx=\"4\" fill=\"var(--ok-soft)\" stroke=\"var(--line)\"/><text x=\"150\" y=\"132\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">補助記憶</text></g><path class=\"sl-ar\" d=\"M296 140 L296 14\" marker-end=\"url(#sl-ah)\" data-s=\"5\" data-a=\"draw\"/><text x=\"304\" y=\"80\" font-size=\"12\" text-anchor=\"start\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"5\" data-a=\"fade\">速</text><path class=\"sl-ar\" d=\"M8 14 L8 140\" marker-end=\"url(#sl-ah)\" data-s=\"5\" data-a=\"draw\"/><text x=\"14\" y=\"150\" font-size=\"11\" text-anchor=\"start\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"5\" data-a=\"fade\">大容量</text></svg><p data-s=\"5\">上ほど<span class=\"sl-key\">速いが小さく高価</span>、下ほど<span class=\"sl-key\">遅いが大きく安価</span>。組み合わせて使う。</p>",
    "say": "全部を速い記憶装置にはできないから、階段のように組み合わせるんだ。"
   },
   {
    "title": "キャッシュメモリの働き",
    "html": "<svg viewBox=\"0 0 320 124\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><rect x=\"8\" y=\"50\" width=\"60\" height=\"40\" rx=\"6\" fill=\"var(--warm-soft)\" stroke=\"var(--warm)\"/><text x=\"38\" y=\"75\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">CPU</text><rect x=\"130\" y=\"50\" width=\"70\" height=\"40\" rx=\"6\" fill=\"var(--accent-soft)\" stroke=\"var(--accent)\"/><text x=\"165\" y=\"75\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">キャッシュ</text><rect x=\"250\" y=\"50\" width=\"64\" height=\"40\" rx=\"6\" fill=\"var(--info-soft)\" stroke=\"var(--info)\"/><text x=\"282\" y=\"75\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"bold\">主記憶</text><path d=\"M68 64 L130 64\" stroke=\"var(--ink2)\" stroke-width=\"1.5\" fill=\"none\" id=\"dig-c1\"/><path d=\"M200 64 L250 64\" stroke=\"var(--ink2)\" stroke-width=\"1.5\" fill=\"none\" id=\"dig-c2\"/><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-c1\" data-s=\"1\"/><circle r=\"5\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-c2\" data-s=\"1\"/><text x=\"160\" y=\"30\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">1回目：主記憶まで取りに行く（遅い）</text><path d=\"M130 80 L68 80\" stroke=\"var(--ok)\" stroke-width=\"2\" fill=\"none\" id=\"dig-c3\"/><circle r=\"5\" fill=\"var(--ok)\" data-a=\"flow\" data-path=\"#dig-c3\" data-s=\"2\"/><text x=\"160\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--ok)\" font-weight=\"bold\" data-s=\"2\" data-a=\"fade\">2回目：キャッシュにある（速い）</text></svg><p data-s=\"3\">よく使うデータを CPU の近くの<span class=\"sl-key\">速い記憶</span>に置いておく。</p><p class=\"sl-note\" data-s=\"4\">CPUだけ速くしても、データの読み込みが遅ければ全体は速くならない（遅い所が全体を決める）。</p>",
    "say": "近くの机に置いておけば、取りに行く時間が減るのと同じだよ。"
   },
   {
    "title": "ハードウェアとソフトウェア",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box acc\" data-s=\"1\">応用ソフトウェア（アプリ）</div><div class=\"sl-box\" data-s=\"2\">OS（基本ソフトウェア）</div><div class=\"sl-box\" data-s=\"3\">デバイスドライバ</div><div class=\"sl-box ok\" data-s=\"4\">ハードウェア（装置）</div></div><p class=\"sl-note\" data-s=\"5\">OS が装置の違いを吸収するので、アプリは機種ごとに作り直さなくてよい。</p>",
    "say": "上の層は、下の層のしくみを知らなくても使えるようになっているよ。"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">五大装置の役割・記憶装置の比較・現象の理由を選ぶ形。正答率が低めの分野。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>CPU は記憶装置と演算装置</s><br>→ CPU＝<b>制御</b>装置＋演算装置</div><div class=\"sl-ng\" data-s=\"3\">✕ <s>主記憶は電源を切っても残る</s><br>→ 主記憶は揮発性。残るのは補助記憶</div><p class=\"sl-note\" data-s=\"4\">語感で選ばず、役割の定義に当てはめて判断する。</p>",
    "say": "名前の印象ではなく、定義で選ぼう。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 五大装置：入力・出力・記憶・演算・制御（CPU＝演算＋制御）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. 主記憶は速いが揮発性、補助記憶は遅いが残る</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 記憶階層：上ほど速く小さい。キャッシュでよく使う物を近くに</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0001",
   "cn-0002",
   "cn-0007",
   "cn-0006",
   "cn-0008",
   "cn-0012"
  ]
 },
 {
  "id": "L-dig-cpu",
  "area": "コンピュータ",
  "title": "命令の実行とクロック",
  "tier": 4,
  "minutes": 10,
  "k": [
   "k-stored-program",
   "k-program",
   "k-machine-language",
   "k-cpu-performance",
   "s-cpu-calc"
  ],
  "prereq": [
   "L-dig-hw"
  ],
  "sims": [
   "pc3d",
   "cpu-gpu"
  ],
  "goal": "CPUが命令を1つずつ実行する流れを追い、クロック周波数から実行時間を計算できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-box acc\" data-s=\"1\" data-a=\"pop\">CPUが<b>命令を1つずつ実行</b>する流れを追い、<br>クロック周波数から実行時間を計算できる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">プログラム内蔵方式</div><div class=\"sl-box\" data-s=\"3\">取り出し→解読→実行</div><div class=\"sl-box\" data-s=\"4\">トレース</div><div class=\"sl-box\" data-s=\"5\">クロックの計算</div></div><p class=\"sl-note\" data-s=\"6\">前：五大装置と記憶装置</p>",
    "say": "まずゴールを確認しよう。"
   },
   {
    "title": "プログラム内蔵方式",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box acc\" data-s=\"1\">プログラム（命令）</div><div class=\"sl-box ok\" data-s=\"1\">データ</div></div><p data-s=\"2\">どちらも<span class=\"sl-key\">主記憶</span>に番地をつけて置き、CPU が番地順に読み出して実行する。</p><p class=\"sl-note\" data-s=\"3\">ノイマン型コンピュータとも呼ばれる。プログラムを入れ替えれば、同じ装置で別の仕事ができる。</p>",
    "say": "命令もデータも、同じ主記憶に並んでいるのがポイントだよ。"
   },
   {
    "title": "命令の実行サイクル",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><path id=\"dig-cyc\" d=\"M160 22 A58 58 0 1 1 159.9 22\" fill=\"none\" stroke=\"none\"/><g data-s=\"1\" data-a=\"pop\"><rect x=\"120.0\" y=\"7.0\" width=\"80\" height=\"30\" rx=\"15\" fill=\"var(--accent-soft)\" stroke=\"var(--line)\"/><text x=\"160.0\" y=\"27.0\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">取り出し</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"170.22947341949745\" y=\"94.0\" width=\"80\" height=\"30\" rx=\"15\" fill=\"var(--warm-soft)\" stroke=\"var(--line)\"/><text x=\"210.22947341949745\" y=\"114.0\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">解読</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"69.77052658050255\" y=\"94.0\" width=\"80\" height=\"30\" rx=\"15\" fill=\"var(--ok-soft)\" stroke=\"var(--line)\"/><text x=\"109.77052658050255\" y=\"114.0\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"bold\">実行</text></g><path class=\"sl-ar\" d=\"M200 40 Q232 60 220 92\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M178 132 Q160 146 142 132\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M100 92 Q88 60 120 40\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dig-cyc\" data-s=\"5\"/></svg><p data-s=\"4\"><span class=\"sl-key\">取り出し</span>（主記憶から命令を読む）→<span class=\"sl-key\">解読</span>（何をするか判断）→<span class=\"sl-key\">実行</span>、を繰り返す。</p><p class=\"sl-note\" data-s=\"5\">次に読む命令の番地はプログラムカウンタ（PC）が覚えていて、取り出すたびに次の番地へ進む。</p>",
    "say": "この3つを、ものすごい速さでぐるぐる繰り返しているんだ。"
   },
   {
    "title": "1命令ずつ追ってみる",
    "html": "<div style=\"display:flex;gap:8px;align-items:center;justify-content:center\"><table class=\"tbl\" style=\"margin:4px auto;text-align:center\"><tr><th>番地</th><th>内容</th></tr><tr><td>0</td><td>LOAD A,(10) <b data-s=\"1\" data-a=\"pop\" data-hide=\"2\" style=\"color:var(--warm)\">◀</b></td></tr><tr><td>1</td><td>ADD A,(11) <b data-s=\"2\" data-a=\"pop\" data-hide=\"3\" style=\"color:var(--warm)\">◀</b></td></tr><tr><td>2</td><td>STORE A,(12) <b data-s=\"3\" data-a=\"pop\" data-hide=\"4\" style=\"color:var(--warm)\">◀</b></td></tr><tr><td>3</td><td>HALT <b data-s=\"4\" data-a=\"pop\" style=\"color:var(--warm)\">◀</b></td></tr><tr><td>10</td><td>5</td></tr><tr><td>11</td><td>7</td></tr><tr><td>12</td><td><span data-hide=\"3\">?</span><b data-s=\"3\" data-a=\"pop\">12</b></td></tr></table><div class=\"sl-box\">PC： <span data-hide=\"1\">0</span><span data-s=\"1\" data-hide=\"2\">1</span><span data-s=\"2\" data-hide=\"3\">2</span><span data-s=\"3\" data-hide=\"4\">3</span><span data-s=\"4\">停止</span><br>A： <span data-hide=\"1\">−</span><b data-s=\"1\" data-hide=\"2\">5</b><b data-s=\"2\">12</b></div></div><p class=\"sl-note\" data-s=\"5\">◀＝いま実行した命令。この例の約束：LOAD＝番地の値をAに入れる、ADD＝Aに番地の値を足す、STORE＝Aの値を番地に書く、HALT＝停止。</p>",
    "say": "タップするたびに1命令進むよ。PCとAの変化を追ってみて。"
   },
   {
    "title": "プログラムカウンタと分岐",
    "html": "<p data-s=\"1\"><span class=\"sl-key\">プログラムカウンタ（PC）</span>＝次に実行する命令の番地。</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">ふつう：PC＋1</div><div class=\"sl-box acc\" data-s=\"3\">ジャンプ命令：PCを指定の番地に</div></div><p class=\"sl-note\" data-s=\"4\">ジャンプで前の番地に戻ると、くり返し（ループ）になる。止まる条件がないと終わらない。</p>",
    "say": "プログラムの「繰り返し」も、CPUの中ではPCの書き換えなんだ。"
   },
   {
    "title": "クロック：動作のタイミング",
    "html": "<svg viewBox=\"0 0 320 110\" width=\"100%\" style=\"max-width:400px;display:block;margin:4px auto\" font-size=\"13\" role=\"img\"><path d=\"M20.0 70.0 L20.0 30.0 L38.0 30.0 L38.0 70.0 L56.0 70.0 L56.0 30.0 L74.0 30.0 L74.0 70.0 L92.0 70.0 L92.0 30.0 L110.0 30.0 L110.0 70.0 L128.0 70.0 L128.0 30.0 L146.0 30.0 L146.0 70.0 L164.0 70.0 L164.0 30.0 L182.0 30.0 L182.0 70.0 L200.0 70.0 L200.0 30.0 L218.0 30.0 L218.0 70.0 L236.0 70.0 L236.0 30.0 L254.0 30.0 L254.0 70.0 L272.0 70.0 L272.0 30.0 L290.0 30.0 L290.0 70.0 L308.0 70.0\" stroke=\"var(--accent)\" stroke-width=\"2.5\" fill=\"none\" data-s=\"1\" data-a=\"draw\"/><path d=\"M20 86 L56 86\" stroke=\"var(--warm)\" stroke-width=\"3\" fill=\"none\" data-s=\"2\" data-a=\"draw\"/><text x=\"38\" y=\"104\" font-size=\"12\" text-anchor=\"middle\" style=\"fill:var(--warm)\" font-weight=\"bold\" data-s=\"2\" data-a=\"fade\">1周期</text></svg><p data-s=\"2\">CPUはクロック信号に合わせて動く。1秒あたりの回数が<span class=\"sl-key\">クロック周波数</span>（Hz）。</p><div class=\"sl-formula\"><div data-s=\"3\">2 GHz ＝ 2×10⁹ 回/秒</div><div data-s=\"4\">1周期 ＝ 1 ÷ (2×10⁹) ＝ <b>0.5 ns</b></div></div><p class=\"sl-note\" data-s=\"5\">G（ギガ）＝10⁹、n（ナノ）＝10⁻⁹。</p>",
    "say": "周期は周波数の逆数。単位の10の何乗かに気をつけて。"
   },
   {
    "title": "1秒に何命令？何秒かかる？",
    "html": "<p>3GHz、1命令に平均3クロック。命令50億個のプログラム</p><div class=\"sl-formula\"><div data-s=\"1\">3×10⁹ ÷ 3 ＝ 1×10⁹ 命令/秒</div><div data-s=\"2\">＝ 1,000百万命令/秒 ＝ <b>1000 MIPS</b></div><div data-s=\"3\">5×10⁹ ÷ 1×10⁹ ＝ <b>5 秒</b></div></div><p class=\"sl-note\" data-s=\"4\">MIPS＝1秒間に実行できる命令の数（百万単位）。</p>",
    "say": "クロック数と命令数を混ぜないように、1段ずつ割ろう。"
   },
   {
    "title": "速さを決めるのはクロックだけ？",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>コア数</b><br>同時に処理</div><div class=\"sl-box\" data-s=\"2\"><b>キャッシュ</b><br>待ち時間を減らす</div><div class=\"sl-box\" data-s=\"3\"><b>GPU</b><br>単純な計算を大量に並列</div></div><p class=\"sl-note\" data-s=\"4\">ただし、前の結果を使う計算は並列にできず、コアを増やしても速くならない。</p>",
    "say": "同時にできる仕事かどうかで、効き目が変わるよ。",
    "sim": "cpu-gpu"
   },
   {
    "title": "共テの問われ方と罠",
    "html": "<div class=\"sl-box acc\" data-s=\"1\">命令表を手でトレースして番地の値・PC・実行回数を答える形、クロックの計算。</div><div class=\"sl-ng\" data-s=\"2\">✕ <s>1クロック＝1命令</s><br>→ 1命令に何クロックかかるかは条件で与えられる</div><div class=\"sl-ng\" data-s=\"3\">✕ <s>GHz を 10⁶ で計算</s><br>→ G＝10⁹、M＝10⁶</div>",
    "say": "トレースは表を書いて1行ずつ。計算は10の何乗かを先に確認。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"left\">1. 命令もデータも主記憶に置き、取り出し→解読→実行をくり返す</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"left\">2. PC＝次の命令の番地。ジャンプでくり返しになる</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"left\">3. 命令/秒＝周波数÷(1命令のクロック数)。周期＝1÷周波数</div><p class=\"sl-key\" data-s=\"4\" data-a=\"pulse\">▶ 確認問題へ進もう</p>",
    "say": "この3つが言えれば確認問題へ進もう。"
   }
  ],
  "check": [
   "cn-0014",
   "cn-0015",
   "cn-0020",
   "cn-0021",
   "cn-0016",
   "cn-0018"
  ]
 }
];
