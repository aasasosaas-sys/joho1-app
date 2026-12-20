// 解説スライド：ネットワーク／セキュリティ／データベース・システム（L-net-*）。図・文はすべて自作。数値は Python で検算済み。
export default [
 {
  "id": "L-net-lan",
  "area": "ネットワーク",
  "title": "ネットワークの全体像：LAN・WAN・ルータ",
  "tier": 1,
  "minutes": 5,
  "k": [
   "k-network",
   "k-lan",
   "k-wan",
   "k-hub",
   "k-router",
   "k-isp",
   "k-internet",
   "k-client-server"
  ],
  "prereq": [],
  "sims": [
   "net-route",
   "net-dns"
  ],
  "goal": "LAN・WAN・ハブ・ルータ・ISP・クライアントとサーバの役割を、図の中の位置で区別できる",
  "slides": [
   {
    "title": "ネットワークの全体像をつかもう",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">LAN と WAN のちがいを言える</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">ハブ・ルータ・ISP の役割を区別できる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">クライアントとサーバの関係を図で説明できる</div></div><p class=\"sl-note\">ここがネットワーク分野すべての土台。用語を「図の中の位置」で覚えよう。</p>",
    "say": "まずは地図を手に入れよう。どの機器がどこにいるかが分かれば、あとの話がぜんぶ楽になるよ。"
   },
   {
    "title": "LAN と WAN",
    "html": "<svg viewBox=\"0 0 320 150\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><ellipse cx=\"70\" cy=\"70\" rx=\"62\" ry=\"46\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><ellipse cx=\"250\" cy=\"70\" rx=\"62\" ry=\"46\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><g data-a=\"pop\"><rect x=\"37\" y=\"54\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"42\" y=\"70\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><g data-a=\"pop\"><rect x=\"79\" y=\"54\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"84\" y=\"70\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><g data-a=\"pop\"><rect x=\"59\" y=\"80\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"64\" y=\"96\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><g data-a=\"pop\"><rect x=\"221\" y=\"54\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"226\" y=\"70\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><g data-a=\"pop\"><rect x=\"259\" y=\"64\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"264\" y=\"80\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><text x=\"70\" y=\"38\" font-size=\"12\" fill=\"var(--accent)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">学校のLAN</text><text x=\"250\" y=\"38\" font-size=\"12\" fill=\"var(--accent)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">家のLAN</text><path d=\"M132 70 C170 20 150 120 188 70\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"3\" data-s=\"2\" data-a=\"draw\"/><text x=\"160\" y=\"136\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">WAN：離れた場所どうしを結ぶ広い範囲の網</text></svg><p data-s=\"3\"><span class=\"sl-key\">LAN</span>＝建物の中など限られた範囲のネットワーク。<span class=\"sl-key\">WAN</span>＝LAN どうしを遠くまで結ぶネットワーク。</p>",
    "say": "範囲の広さで呼び方が変わるだけ。家や学校の中が LAN、それを遠くでつなぐのが WAN。"
   },
   {
    "title": "LAN の中をつなぐ機器",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"130\" y=\"60\" width=\"60\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"160.0\" y=\"77.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">ハブ</text></g><g data-a=\"pop\"><rect x=\"29\" y=\"22\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"34\" y=\"38\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><g data-a=\"pop\"><rect x=\"29\" y=\"112\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"34\" y=\"128\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><g data-a=\"pop\"><rect x=\"269\" y=\"112\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"274\" y=\"128\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><path d=\"M52 34 L130 68\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"1\" data-a=\"draw\"/><path d=\"M52 120 L130 80\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"1\" data-a=\"draw\"/><path d=\"M190 80 L268 118\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"pop\"><rect x=\"230\" y=\"18\" width=\"80\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"270.0\" y=\"35.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">無線LAN AP</text></g><path d=\"M190 66 L230 36\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><path d=\"M262 54 q8 8 0 16\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M270 50 q12 12 0 24\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/></g><text x=\"160\" y=\"152\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">どちらも「同じLANの中」で端末をつなぐ</text></svg><p data-s=\"3\"><span class=\"sl-key\">ハブ（スイッチ）</span>はケーブルで、<span class=\"sl-key\">無線LANのアクセスポイント</span>は電波で、LAN の中の機器どうしをつなぐ。</p>",
    "say": "ハブもアクセスポイントも、LAN の「中」の係。外への道は選ばないよ。"
   },
   {
    "title": "ネットワークどうしをつなぐルータ",
    "html": "<svg viewBox=\"0 0 320 150\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><rect x=\"6\" y=\"20\" width=\"120\" height=\"110\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-dasharray=\"4 3\"/><text x=\"66\" y=\"38\" font-size=\"12\" fill=\"var(--ink2)\" text-anchor=\"middle\">LAN</text><g data-a=\"pop\"><rect x=\"29\" y=\"62\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"34\" y=\"78\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><g data-a=\"pop\"><rect x=\"79\" y=\"92\" width=\"22\" height=\"15\" rx=\"2\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\"/><rect x=\"84\" y=\"108\" width=\"12\" height=\"3\" fill=\"var(--ink2)\"/></g><g><rect x=\"134\" y=\"58\" width=\"56\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2.5\"/><text x=\"162.0\" y=\"77.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">ルータ</text></g><ellipse cx=\"262\" cy=\"74\" rx=\"54\" ry=\"40\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"262\" y=\"78\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">外のネットワーク</text><path id=\"lanr1\" class=\"sl-ar\" d=\"M60 74 L132 74\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M192 74 L206 74\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#lanr1\" data-s=\"2\"/><text x=\"162\" y=\"116\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">宛先を見て</text><text x=\"162\" y=\"130\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">次の転送先を決める</text></svg><p data-s=\"4\"><span class=\"sl-key\">ルータ</span>は LAN と外のネットワークの境目にいて、ネットワークどうしをつなぐ。</p>",
    "say": "データが外に出るときは必ずルータを通る。ルータは宛先を見て、どっちへ渡すか決める係。"
   },
   {
    "title": "ISP とインターネット",
    "html": "<svg viewBox=\"0 0 320 150\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"20\" width=\"70\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"41.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">家のLAN</text></g><g><rect x=\"6\" y=\"102\" width=\"70\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"41.0\" y=\"120.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">学校のLAN</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"110\" y=\"60\" width=\"60\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"140.0\" y=\"79.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">ISP</text></g><path d=\"M76 34 L110 70\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"1\" data-a=\"draw\"/><path d=\"M76 116 L110 82\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><circle cx=\"230\" cy=\"40\" r=\"16\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"290\" cy=\"70\" r=\"16\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"230\" cy=\"110\" r=\"16\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><circle cx=\"200\" cy=\"75\" r=\"14\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><path d=\"M246 44 L276 64 M290 86 L246 106 M230 56 L230 94 M214 74 L274 70 M170 75 L186 75\" stroke=\"var(--line)\" stroke-width=\"2\"/></g><text x=\"190\" y=\"145\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">ネットワークのネットワーク＝インターネット</text></svg><p data-s=\"3\"><span class=\"sl-key\">ISP</span>（インターネットサービスプロバイダ）が、家庭や学校の LAN をインターネットにつなぐ。</p>",
    "say": "世界中のネットワークがルータでつながった巨大なまとまりがインターネット。入口を用意するのが ISP。"
   },
   {
    "title": "クライアントとサーバ",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"10\" y=\"45\" width=\"96\" height=\"40\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"58.0\" y=\"63.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">クライアント</text><text x=\"58.0\" y=\"77.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">例：ブラウザ</text></g><g><rect x=\"214\" y=\"45\" width=\"96\" height=\"40\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"262.0\" y=\"63.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">サーバ</text><text x=\"262.0\" y=\"77.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">例：Webサーバ</text></g><path id=\"lancs1\" class=\"sl-ar\" d=\"M108 56 L212 56\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"160\" y=\"50\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">①要求</text><circle r=\"6\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#lancs1\" data-s=\"1\"/><path id=\"lancs2\" class=\"sl-ar\" d=\"M212 76 L108 76\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"160\" y=\"92\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">②応答（データ）</text><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#lancs2\" data-s=\"2\"/></svg><p data-s=\"3\"><span class=\"sl-key\">クライアント</span>＝サービスを頼む側、<span class=\"sl-key\">サーバ</span>＝サービスを提供する側。</p><p class=\"sl-note\" data-s=\"4\">1台が場面によってクライアントにもサーバにもなりうる。「役割」で決まる。</p>",
    "say": "頼む側と応える側。この「要求→応答」の形は、Web でもメールでもずっと出てくるよ。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>ハブ・AP</b><br>同じLANの中で端末をつなぐ</div><div class=\"sl-box acc\" data-s=\"1\"><b>ルータ</b><br>ネットワークどうしをつなぎ、転送先を選ぶ</div></div><p class=\"sl-ng\" data-s=\"2\"><s>ハブがインターネットへの経路を選ぶ</s> → それはルータ</p><p class=\"sl-ng\" data-s=\"3\"><s>WAN は1つの建物の中の網</s> → それは LAN</p><p class=\"sl-note\" data-s=\"4\">「どの機器が」「何をする」の両方をチェック。</p>",
    "say": "主語だけ合っていて、役割がすり替わっている選択肢がよく出る。両方そろって初めて正解だよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. LAN＝限られた範囲、WAN＝離れたLANどうしを結ぶ</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. ハブ・APはLANの中、ルータはネットワークの境目で転送先を選ぶ</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. クライアントが要求し、サーバが応答する</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0111",
   "cn-0113",
   "cn-0112",
   "cn-0114",
   "cn-0117",
   "cn-0115"
  ]
 },
 {
  "id": "L-net-packet",
  "area": "ネットワーク",
  "title": "パケット交換と回線交換",
  "tier": 2,
  "minutes": 5,
  "k": [
   "k-packet-vs-circuit",
   "k-packet-routing"
  ],
  "prereq": [
   "L-net-lan"
  ],
  "sims": [
   "net-packet"
  ],
  "goal": "回線交換（占有）とパケット交換（分割・共有）の違いを、場面に当てはめて説明できる",
  "slides": [
   {
    "title": "パケット交換と回線交換",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">回線交換＝回線を占有する、と言える</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">パケット交換＝データを分けて回線を共有する、と言える</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">災害時などの場面で、どちらが有利か説明できる</div></div><p class=\"sl-note\">前回：LANとルータ。今回はルータの間をデータがどう流れるか。</p>",
    "say": "キーワードは「占有」と「共有」。この2語で選択肢がほぼ切れるよ。"
   },
   {
    "title": "回線交換＝回線を占有する",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"10\" y=\"30\" width=\"50\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"35.0\" y=\"48.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">Aさん</text></g><g><rect x=\"260\" y=\"30\" width=\"50\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"285.0\" y=\"48.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">Bさん</text></g><path d=\"M60 44 L260 44\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"6\" data-s=\"1\" data-a=\"draw\"/><text x=\"160\" y=\"32\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">通話中ずっと A–B 専用</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"10\" y=\"92\" width=\"50\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"35.0\" y=\"110.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">Cさん</text></g><path d=\"M60 106 L150 50\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\" stroke-dasharray=\"5 4\" data-s=\"2\" data-a=\"draw\"/><text x=\"150\" y=\"80\" font-size=\"16\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">×</text><text x=\"214\" y=\"96\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">回線がふさがっていて</text><text x=\"214\" y=\"110\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">使えない</text></svg><p data-s=\"4\"><span class=\"sl-key\">回線交換</span>：通信の間、1本の回線を2人で<span class=\"sl-key\">占有</span>する（昔の電話の方式）。</p>",
    "say": "占有しているから品質は安定。でも、その間ほかの人はその回線を使えない。"
   },
   {
    "title": "データを小さく分ける",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"60\" y=\"14\" width=\"200\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"160.0\" y=\"35.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">送りたいデータ（大きい）</text></g><path class=\"sl-ar\" d=\"M160 50 L160 80\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"pop\"><rect x=\"20\" y=\"86\" width=\"60\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"50.0\" y=\"105.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">#1</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"92\" y=\"86\" width=\"60\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"122.0\" y=\"105.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">#2</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"164\" y=\"86\" width=\"60\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"194.0\" y=\"105.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">#3</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"236\" y=\"86\" width=\"60\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"266.0\" y=\"105.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">#4</text></g><text x=\"160\" y=\"140\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">1つ1つに 宛先・番号 を付けて送る</text></svg><p data-s=\"4\"><span class=\"sl-key\">パケット</span>＝データを小さく分けたかたまり。それぞれに宛先や順番の情報が付く。</p>",
    "say": "大きな荷物を小包に分けて、全部に送り先と番号を書くイメージ。"
   },
   {
    "title": "パケット交換＝回線を共有する",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"20\" width=\"56\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"34.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Aさん</text></g><g><rect x=\"6\" y=\"92\" width=\"56\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"34.0\" y=\"110.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Cさん</text></g><g><rect x=\"258\" y=\"56\" width=\"56\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"286.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">宛先側</text></g><path id=\"pk3a\" d=\"M62 34 L120 70 L258 70\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"4\" data-a=\"draw\"/><path id=\"pk3c0\" d=\"M62 106 L120 70\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"4\" data-a=\"draw\"/><path id=\"pk3c\" d=\"M62 106 L120 70 L258 70\" fill=\"none\" stroke=\"none\"/><circle r=\"6\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#pk3a\" data-s=\"1\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#pk3c\" data-s=\"2\"/><circle r=\"6\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#pk3a\" data-s=\"3\"/><text x=\"190\" y=\"100\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">同じ回線を交代で使う</text></svg><p data-s=\"4\"><span class=\"sl-key\">パケット交換</span>：いろいろな人のパケットが1本の回線を<span class=\"sl-key\">共有</span>して流れる。</p>",
    "say": "青と橙のパケットが同じ道を交代で通る。だから回線を無駄なく使える。"
   },
   {
    "title": "順番が入れかわっても大丈夫",
    "html": "<svg viewBox=\"0 0 320 170\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"66\" width=\"54\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"33.0\" y=\"84.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">送信</text></g><g><rect x=\"262\" y=\"66\" width=\"54\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"289.0\" y=\"84.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">受信</text></g><path id=\"pk4u\" d=\"M60 80 C110 10 210 10 262 80\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"3\" data-a=\"draw\"/><path id=\"pk4d\" d=\"M60 80 C110 150 210 150 262 80\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"3\" data-a=\"draw\"/><text x=\"160\" y=\"30\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">混んだ道</text><text x=\"160\" y=\"140\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">すいた道</text><circle r=\"6\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#pk4u\" data-s=\"1\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#pk4d\" data-s=\"1\"/><text x=\"290\" y=\"112\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"end\" data-s=\"2\" data-a=\"fade\">#2 → #1 の順に着</text><text x=\"290\" y=\"160\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"end\" data-s=\"3\" data-a=\"up\">番号で並べ直す → #1 #2</text></svg><p data-s=\"4\">届く順番が入れかわっても、番号で並べ直せば元に戻る。欠けたパケットは送り直してもらう（再送）。</p>",
    "say": "パケットは道ごとに別々に進むことがある。だから番号が大事。",
    "sim": "net-packet"
   },
   {
    "title": "2つを並べて比べる",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\"><b>回線交換</b><br>回線を占有<br>品質が安定<br>使っていない間も他の人は使えない</div><div class=\"sl-box acc\" data-s=\"2\" data-a=\"up\"><b>パケット交換</b><br>回線を共有<br>回線を効率よく使える<br>混むと遅れることがある</div></div><p class=\"sl-note\" data-s=\"3\">どちらにも長所と短所がある。「どちらが常に優れる」ではない。</p>",
    "say": "短所も覚えておこう。パケット交換は混むと遅れる。回線交換は占有するので無駄が出る。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<p>場面：災害で多くの人が一斉に連絡しようとした。</p><div class=\"sl-flow\"><div class=\"sl-box warn\" data-s=\"1\">電話（回線交換）<br>回線を占有→空かない</div><div class=\"sl-box ok\" data-s=\"2\">メッセージ（パケット交換）<br>回線を共有→少しずつ届く</div></div><p class=\"sl-ng\" data-s=\"3\"><s>パケット交換は回線を占有するので確実に届く</s></p><p class=\"sl-ng\" data-s=\"4\"><s>パケット交換なら混雑しても遅れない</s></p>",
    "say": "「占有」と「共有」が入れかわった選択肢、「必ず」「遅れない」と言い切る選択肢に注意。",
    "more": "<p>パケット交換でも、混雑すれば到着が遅れたり、一時的に届かなかったりする。届かなかった分を送り直す仕組み（TCP の再送など）があるので、最終的にはデータがそろう。</p>"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 回線交換＝回線を占有。安定するが他の人は使えない</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. パケット交換＝分けて共有。効率がよいが混むと遅れる</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. パケットは番号で並べ直し、欠けたら再送</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0120",
   "cn-0121",
   "cn-0122"
  ]
 },
 {
  "id": "L-net-protocol",
  "area": "ネットワーク",
  "title": "プロトコルと TCP/IP の階層・TCP と UDP",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-protocol",
   "k-tcpip",
   "k-tcp-udp",
   "k-osi",
   "s-protocol-role"
  ],
  "prereq": [
   "L-net-packet"
  ],
  "sims": [
   "net-protocol"
  ],
  "goal": "プロトコルの4階層とヘッダの付け外しの順を言え、TCP と UDP を場面に応じて選べる",
  "slides": [
   {
    "title": "プロトコルと TCP/IP の階層",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">プロトコル＝通信の約束ごと、と言える</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">TCP/IP の4つの階層と代表的なプロトコルを並べられる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">TCP と UDP を、場面に合わせて選べる</div></div><p class=\"sl-note\">前回：データはパケットに分けて送る。今回はそのとき付ける「情報」の話。</p>",
    "say": "層の名前とプロトコルの対応は丸暗記より、図で位置を覚える方が速いよ。"
   },
   {
    "title": "プロトコル＝通信の約束ごと",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"10\" y=\"40\" width=\"70\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"45.0\" y=\"61.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">Aさん</text></g><g><rect x=\"240\" y=\"40\" width=\"70\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"275.0\" y=\"61.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">Bさん</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"120\" y=\"6\" width=\"80\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"160.0\" y=\"25.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">同じ約束</text></g><path id=\"prp1\" class=\"sl-ar\" d=\"M82 57 L238 57\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#prp1\" data-s=\"2\"/><text x=\"160\" y=\"92\" font-size=\"12\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">形式・順番・手順をそろえる</text><text x=\"160\" y=\"114\" font-size=\"16\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">○</text></svg><p data-s=\"4\"><span class=\"sl-key\">プロトコル</span>＝通信の約束ごと。送る側と受け取る側が同じ約束に従うから、機種が違っても通じる。</p>",
    "say": "手紙でいえば、封筒の書き方や郵便番号の決まりのようなもの。"
   },
   {
    "title": "TCP/IP の4つの階層",
    "html": "<svg viewBox=\"0 0 320 152\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-s=\"1\" data-a=\"left\"><rect x=\"6\" y=\"6\" width=\"308\" height=\"32\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"16\" y=\"26\" font-size=\"12\" fill=\"var(--ink)\">アプリケーション層</text><text x=\"306\" y=\"26\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"end\">HTTP・SMTP・POP・IMAP・DNS</text></g><g data-s=\"2\" data-a=\"left\"><rect x=\"6\" y=\"42\" width=\"308\" height=\"32\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"16\" y=\"62\" font-size=\"12\" fill=\"var(--ink)\">トランスポート層</text><text x=\"306\" y=\"62\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"end\">TCP・UDP</text></g><g data-s=\"3\" data-a=\"left\"><rect x=\"6\" y=\"78\" width=\"308\" height=\"32\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"16\" y=\"98\" font-size=\"12\" fill=\"var(--ink)\">インターネット層</text><text x=\"306\" y=\"98\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"end\">IP</text></g><g data-s=\"4\" data-a=\"left\"><rect x=\"6\" y=\"114\" width=\"308\" height=\"32\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"16\" y=\"134\" font-size=\"12\" fill=\"var(--ink)\">ネットワークインタフェース層</text><text x=\"306\" y=\"134\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"end\">イーサネット・無線LAN</text></g></svg><p class=\"sl-note\" data-s=\"5\">上ほど「人に近い」サービス、下ほど「電気信号や電波に近い」役割。</p>",
    "say": "上から、アプリケーション・トランスポート・インターネット・ネットワークインタフェース。",
    "more": "<p>OSI 参照モデルは同じ考え方を7つの階層に分けたもの。TCP/IP の4階層の方が、実際のインターネットで使われている形。</p>"
   },
   {
    "title": "送るとき：ヘッダを順に付ける",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-s=\"1\" data-a=\"left\"><rect x=\"10\" y=\"6\" width=\"150\" height=\"22\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"85.0\" y=\"21\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">データ（Webページ）</text></g><g data-s=\"2\" data-a=\"left\"><rect x=\"10\" y=\"36\" width=\"40\" height=\"22\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"51\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">TCP</text><rect x=\"50\" y=\"36\" width=\"150\" height=\"22\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"125.0\" y=\"51\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">データ</text></g><g data-s=\"3\" data-a=\"left\"><rect x=\"10\" y=\"66\" width=\"36\" height=\"22\" fill=\"var(--warm)\" stroke=\"var(--line)\"/><text x=\"28.0\" y=\"81\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">IP</text><rect x=\"46\" y=\"66\" width=\"40\" height=\"22\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><text x=\"66.0\" y=\"81\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">TCP</text><rect x=\"86\" y=\"66\" width=\"150\" height=\"22\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"161.0\" y=\"81\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">データ</text></g><g data-s=\"4\" data-a=\"left\"><rect x=\"10\" y=\"96\" width=\"44\" height=\"22\" fill=\"var(--ok)\" stroke=\"var(--line)\"/><text x=\"32.0\" y=\"111\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Ether</text><rect x=\"54\" y=\"96\" width=\"36\" height=\"22\" fill=\"var(--warm)\" stroke=\"var(--line)\"/><text x=\"72.0\" y=\"111\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">IP</text><rect x=\"90\" y=\"96\" width=\"40\" height=\"22\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><text x=\"110.0\" y=\"111\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">TCP</text><rect x=\"130\" y=\"96\" width=\"150\" height=\"22\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"205.0\" y=\"111\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">データ</text></g></svg><p data-s=\"5\">送信側は<span data-s=\"5\" data-a=\"mark\">上の層から順に</span>、各層の情報（<span class=\"sl-key\">ヘッダ</span>）を前に付けていく。</p>",
    "say": "荷物を箱に入れて、さらに大きい箱に入れて…と包んでいくイメージ。",
    "sim": "net-protocol"
   },
   {
    "title": "受け取るとき：下の層から外す",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-s=\"1\" data-a=\"left\"><rect x=\"10\" y=\"6\" width=\"44\" height=\"22\" fill=\"var(--ok)\" stroke=\"var(--line)\"/><text x=\"32.0\" y=\"21\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Ether</text><rect x=\"54\" y=\"6\" width=\"36\" height=\"22\" fill=\"var(--warm)\" stroke=\"var(--line)\"/><text x=\"72.0\" y=\"21\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">IP</text><rect x=\"90\" y=\"6\" width=\"40\" height=\"22\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><text x=\"110.0\" y=\"21\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">TCP</text><rect x=\"130\" y=\"6\" width=\"150\" height=\"22\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"205.0\" y=\"21\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">データ</text></g><g data-s=\"2\" data-a=\"fade\"><rect x=\"10\" y=\"36\" width=\"36\" height=\"22\" fill=\"var(--warm)\" stroke=\"var(--line)\"/><text x=\"28.0\" y=\"51\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">IP</text><rect x=\"46\" y=\"36\" width=\"40\" height=\"22\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><text x=\"66.0\" y=\"51\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">TCP</text><rect x=\"86\" y=\"36\" width=\"150\" height=\"22\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"161.0\" y=\"51\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">データ</text></g><g data-s=\"3\" data-a=\"fade\"><rect x=\"10\" y=\"66\" width=\"40\" height=\"22\" fill=\"var(--accent)\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"81\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">TCP</text><rect x=\"50\" y=\"66\" width=\"150\" height=\"22\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"125.0\" y=\"81\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">データ</text></g><g data-s=\"4\" data-a=\"pop\"><rect x=\"10\" y=\"96\" width=\"150\" height=\"22\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"85.0\" y=\"111\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">データ → ブラウザへ</text></g></svg><p data-s=\"5\">受信側は<span data-s=\"5\" data-a=\"mark\">下の層から順に</span>ヘッダを読んで外し、最後にアプリケーションへデータを渡す。</p>",
    "say": "付けた順の逆。いちばん外側（下の層）のヘッダから読んでいく。"
   },
   {
    "title": "各層の役割",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\"><b>アプリケーション層</b>：何のサービスか（Web・メール…）</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\"><b>トランスポート層</b>：確実に届けるか・どのアプリへ渡すか</div><div class=\"sl-box\" data-s=\"3\" data-a=\"left\"><b>インターネット層</b>：宛先の IP アドレスまで運ぶ</div><div class=\"sl-box\" data-s=\"4\" data-a=\"left\"><b>ネットワークインタフェース層</b>：隣の機器まで信号を送る</div></div>",
    "say": "役割の言葉と層を結べれば、プロトコル名を知らなくても選べることがある。"
   },
   {
    "title": "TCP と UDP",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box acc\" data-s=\"1\" data-a=\"left\"><b>TCP</b><br>届いたか確かめる<br>順番を整える・欠けたら再送<br>→ 確実だが遅れが出やすい<br><span class='sl-note'>Web・メール・ファイル</span></div><div class=\"sl-box warn\" data-s=\"2\" data-a=\"up\"><b>UDP</b><br>確認・再送をしない<br>→ 速いが、欠けても送り直さない<br><span class='sl-note'>通話・ライブ配信・ゲームの位置</span></div></div><p class=\"sl-note\" data-s=\"3\">1つ欠けても困らないが、遅れると困る → UDP。</p>",
    "say": "「確実さ」がほしいか、「すぐ届くこと」がほしいか。条件で選ぶ。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<p>例：オンラインゲームの位置情報を TCP から UDP に変えた。</p><div class=\"sl-flow\"><div class=\"sl-box ok\" data-s=\"1\">遅れは減る</div><div class=\"sl-box warn\" data-s=\"2\">失われた分は再送されない</div></div><p class=\"sl-ng\" data-s=\"3\"><s>UDP にすると自動で暗号化される</s> → 暗号化は別の仕組み</p><p class=\"sl-ng\" data-s=\"4\"><s>UDP なら宛先 IP アドレスが要らない</s> → IP は必要</p>",
    "say": "UDP の特徴は「確認しないこと」だけ。暗号化や宛先の有無とは関係ないよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. プロトコル＝通信の約束ごと。4階層で役割分担</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 送信は上から順にヘッダを付け、受信は下から外す</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. TCP＝確実（再送あり）、UDP＝即時（再送なし）</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0123",
   "cn-0124",
   "cn-0127",
   "cn-0125",
   "cn-0128"
  ]
 },
 {
  "id": "L-net-ip",
  "area": "ネットワーク",
  "title": "IP アドレス：ネットワーク部と接続台数",
  "tier": 2,
  "minutes": 9,
  "k": [
   "k-ip-address",
   "k-subnet",
   "s-ip-host-count",
   "s-same-network",
   "c-ip-design",
   "k-global-private-ip",
   "k-ipv6"
  ],
  "prereq": [
   "L-net-lan"
  ],
  "sims": [
   "net-route"
  ],
  "goal": "プレフィックス長からネットワーク部を取り出して同じネットワークか判定し、接続できる台数を計算できる",
  "slides": [
   {
    "title": "IP アドレスとネットワーク部",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">IPv4 アドレスが32ビットだと分かる</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">プレフィックス長からネットワーク部を取り出し、同じネットワークか判定できる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">接続できる台数（2<sup>n</sup>−2）を計算できる</div></div><p class=\"sl-note\">共テ本試で続けて出ている計算。2進数の位の重みを使う。</p>",
    "say": "ここは計算問題で点が取れる場所。手順どおりやれば必ず合う。"
   },
   {
    "title": "IPv4 アドレスは32ビット",
    "html": "<svg viewBox=\"0 0 320 96\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-s=\"1\" data-a=\"pop\"><rect x=\"8\" y=\"10\" width=\"72\" height=\"28\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"44\" y=\"29\" font-size=\"14\" fill=\"var(--ink)\" text-anchor=\"middle\">192</text></g><text x=\"44\" y=\"62\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">11000000</text><path d=\"M44 40 L44 50\" stroke=\"var(--line)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"pop\"><rect x=\"86\" y=\"10\" width=\"72\" height=\"28\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"122\" y=\"29\" font-size=\"14\" fill=\"var(--ink)\" text-anchor=\"middle\">168</text></g><text x=\"122\" y=\"62\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">10101000</text><path d=\"M122 40 L122 50\" stroke=\"var(--line)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"pop\"><rect x=\"164\" y=\"10\" width=\"72\" height=\"28\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"200\" y=\"29\" font-size=\"14\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><text x=\"200\" y=\"62\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">00000001</text><path d=\"M200 40 L200 50\" stroke=\"var(--line)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"pop\"><rect x=\"242\" y=\"10\" width=\"72\" height=\"28\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--accent)\"/><text x=\"278\" y=\"29\" font-size=\"14\" fill=\"var(--ink)\" text-anchor=\"middle\">10</text></g><text x=\"278\" y=\"62\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">00001010</text><path d=\"M278 40 L278 50\" stroke=\"var(--line)\" data-s=\"2\" data-a=\"draw\"/><text x=\"160\" y=\"86\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">8ビット × 4 ＝ 32ビット</text></svg><p data-s=\"4\">IPv4 アドレスは32ビット。8ビットずつ区切って10進数で書く。全部で 2<sup>32</sup>＝約<b data-a=\"count\" data-to=\"43\" data-s=\"4\">0</b>億通り。</p>",
    "say": "ピリオドで区切った1つ1つは0〜255。8ビットで表せる範囲だね。",
    "more": "<p>IPv6 は128ビット。アドレスの数は IPv4 の 2<sup>96</sup> 倍になり、アドレス不足の対策になる。</p>"
   },
   {
    "title": "ネットワーク部とホスト部",
    "html": "<svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-s=\"1\" data-a=\"fade\"><rect x=\"8.0\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"17.6\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"27.2\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"36.8\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"46.4\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"56.0\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"65.6\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"75.2\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"84.8\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"94.4\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"104.0\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"113.6\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"123.2\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"132.8\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"142.4\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"152.0\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"161.6\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"171.2\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"180.8\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"190.4\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"200.0\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"209.6\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"219.2\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"228.8\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--accent)\" opacity=\"0.85\"/><rect x=\"238.4\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--warm)\" opacity=\"0.85\"/><rect x=\"248.0\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--warm)\" opacity=\"0.85\"/><rect x=\"257.6\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--warm)\" opacity=\"0.85\"/><rect x=\"267.2\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--warm)\" opacity=\"0.85\"/><rect x=\"276.8\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--warm)\" opacity=\"0.85\"/><rect x=\"286.4\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--warm)\" opacity=\"0.85\"/><rect x=\"296.0\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--warm)\" opacity=\"0.85\"/><rect x=\"305.6\" y=\"20\" width=\"9\" height=\"20\" fill=\"var(--warm)\" opacity=\"0.85\"/></g><text x=\"122\" y=\"14\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">ネットワーク部（24ビット）</text><text x=\"276\" y=\"14\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">ホスト部</text><text x=\"122\" y=\"60\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">どのネットワークか＝町名</text><text x=\"270\" y=\"60\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">どの機器か＝番地</text><text x=\"160\" y=\"90\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">「/24」＝先頭24ビットがネットワーク部</text></svg>",
    "say": "スラッシュの後ろの数（プレフィックス長）が、前から何ビットがネットワーク部かを教えてくれる。"
   },
   {
    "title": "同じネットワーク？（/24 のとき）",
    "html": "<p>条件：プレフィックス長 /24</p><svg viewBox=\"0 0 320 110\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><text x=\"10\" y=\"20\" font-size=\"14\" fill=\"var(--ink)\" text-anchor=\"start\">192.168.1.10</text><text x=\"10\" y=\"50\" font-size=\"14\" fill=\"var(--ink)\" text-anchor=\"start\" data-s=\"1\" data-a=\"fade\">192.168.1.200</text><rect x=\"6\" y=\"4\" width=\"74\" height=\"54\" rx=\"4\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\" data-s=\"2\" data-a=\"pop\"/><text x=\"200\" y=\"36\" font-size=\"12\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">先頭3つが同じ</text><text x=\"290\" y=\"38\" font-size=\"16\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">○</text><text x=\"10\" y=\"90\" font-size=\"14\" fill=\"var(--ink)\" text-anchor=\"start\" data-s=\"4\" data-a=\"fade\">192.168.2.10</text><text x=\"200\" y=\"90\" font-size=\"12\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"fade\">3つ目が違う</text><text x=\"290\" y=\"92\" font-size=\"16\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">×</text></svg><p class=\"sl-note\" data-s=\"4\">/24 は区切り3つ分ちょうど。だから10進数のまま比べてよい。</p>",
    "say": "ネットワーク部が全部一致すれば同じネットワーク。1ビットでも違えば別のネットワーク。"
   },
   {
    "title": "区切りの途中で切れるとき（/26）",
    "html": "<p>条件：/26（区切りの途中で切れる）→ 最後の区切りを2進数にする</p><svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><text x=\"8\" y=\"20\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"start\">172.16.8.100</text><text x=\"150\" y=\"20\" font-size=\"14\" fill=\"var(--accent)\" text-anchor=\"start\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">01</text><text x=\"168\" y=\"20\" font-size=\"14\" fill=\"var(--ink2)\" text-anchor=\"start\" data-s=\"1\" data-a=\"pop\">100100</text><text x=\"8\" y=\"50\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"start\" data-s=\"2\" data-a=\"fade\">172.16.8.70</text><text x=\"150\" y=\"50\" font-size=\"14\" fill=\"var(--accent)\" text-anchor=\"start\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">01</text><text x=\"168\" y=\"50\" font-size=\"14\" fill=\"var(--ink2)\" text-anchor=\"start\" data-s=\"2\" data-a=\"pop\">000110</text><text x=\"260\" y=\"52\" font-size=\"16\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">○</text><text x=\"290\" y=\"50\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">同じ</text><text x=\"8\" y=\"84\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"start\" data-s=\"4\" data-a=\"fade\">172.16.8.130</text><text x=\"150\" y=\"84\" font-size=\"14\" fill=\"var(--ng)\" text-anchor=\"start\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">10</text><text x=\"168\" y=\"84\" font-size=\"14\" fill=\"var(--ink2)\" text-anchor=\"start\" data-s=\"4\" data-a=\"pop\">000010</text><text x=\"260\" y=\"86\" font-size=\"16\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"5\" data-a=\"pop\">×</text><text x=\"290\" y=\"84\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"5\" data-a=\"fade\">違う</text><text x=\"160\" y=\"112\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"5\" data-a=\"up\">24＋2＝26ビット目までを比べる</text></svg>",
    "say": "/26 なら、4つ目の区切りの先頭2ビットまでがネットワーク部。10進数の見た目では判断できない。"
   },
   {
    "title": "つなげる台数を求める",
    "html": "<svg viewBox=\"0 0 320 92\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><text x=\"160\" y=\"22\" font-size=\"14\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">ホスト部が n ビット → 2ⁿ 通り</text><text x=\"160\" y=\"50\" font-size=\"12\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">ただし 全部0（ネットワークを表す）と</text><text x=\"160\" y=\"66\" font-size=\"12\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">全部1（全員あて）は機器に使わない</text></svg><div class=\"sl-formula\" data-s=\"3\">台数 ＝ 2<sup>n</sup> − 2　（n ＝ 32 − プレフィックス長）</div><p data-s=\"4\">/24 → n＝8 → 256−2＝<b data-a=\"count\" data-to=\"254\" data-s=\"4\">0</b> 台　/26 → n＝6 → 64−2＝<b data-a=\"count\" data-to=\"62\" data-s=\"4\">0</b> 台</p>",
    "say": "「全部0と全部1は割り当てない」と問題文に書いてあるか確かめてから −2 しよう。"
   },
   {
    "title": "逆算：何台入るネットワークにする？",
    "html": "<p>条件：500台を1つのネットワークにつなぎたい（全0・全1は使わない）</p><div class=\"sl-flow v\"><div class=\"sl-box warn\" data-s=\"1\">n＝8：2<sup>8</sup>−2＝254 → 足りない</div><div class=\"sl-box ok\" data-s=\"2\">n＝9：2<sup>9</sup>−2＝510 → 足りる</div></div><div class=\"sl-big\" data-s=\"3\" data-a=\"pop\">32 − 9 ＝ /23</div><p class=\"sl-note\" data-s=\"4\">「使える最も大きいプレフィックス長」＝ホスト部をできるだけ短くしたもの。</p>",
    "say": "ホスト部を1ビット増やすごとに台数はほぼ2倍。足りる最小の n を探す。"
   },
   {
    "title": "プライベートとグローバル",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><rect x=\"6\" y=\"14\" width=\"140\" height=\"104\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-dasharray=\"4 3\"/><text x=\"76\" y=\"32\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">家のLAN</text><text x=\"76\" y=\"60\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">192.168.0.5</text><text x=\"76\" y=\"78\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">プライベートIP</text><g><rect x=\"160\" y=\"50\" width=\"56\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"188.0\" y=\"69.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">ルータ</text></g><path class=\"sl-ar\" d=\"M120 66 L158 66\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><path id=\"ipgp\" class=\"sl-ar\" d=\"M218 66 L250 66\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"284\" y=\"60\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"pop\">グローバル</text><text x=\"284\" y=\"76\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"pop\">IP に変換</text></svg><p data-s=\"4\">LAN の中だけで使う プライベートIP は、ほかの家と同じでもよい。外へ出るときルータが グローバルIP に置き換える。</p>",
    "say": "家の中の内線番号と、外向きの電話番号のような関係。"
   },
   {
    "title": "共テではこう間違える",
    "html": "<p class=\"sl-ng\" data-s=\"1\"><s>/26 でも10進数の見た目（ピリオドの区切り）で比べる</s></p><p class=\"sl-ng\" data-s=\"2\"><s>ホスト部のビット数＝プレフィックス長</s> → 32 から引く</p><p class=\"sl-ng\" data-s=\"3\"><s>台数＝2<sup>n</sup></s> → 全0・全1を除く条件があれば −2</p><p class=\"sl-note\" data-s=\"4\">問題文の条件（/何か・全0全1を使うか）に線を引いてから計算する。</p>",
    "say": "手順は単純。条件の読み落としで落とす問題だよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. IPv4 は32ビット。/n は先頭 n ビットがネットワーク部</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 区切りの途中で切れるときは2進数にして比べる</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 台数＝2<sup>n</sup>−2（n＝32−プレフィックス長）</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0129",
   "cn-0132",
   "cn-0133",
   "cn-0137",
   "cn-0136",
   "cn-0135"
  ]
 },
 {
  "id": "L-net-route",
  "area": "ネットワーク",
  "title": "ルーティング：最短経路と故障の切り分け",
  "tier": 3,
  "minutes": 7,
  "k": [
   "k-router",
   "k-packet-routing",
   "s-shortest-route",
   "k-network-redundancy",
   "s-troubleshoot"
  ],
  "prereq": [
   "L-net-ip",
   "L-net-packet"
  ],
  "sims": [
   "net-route"
  ],
  "goal": "図から最短経路と故障時の迂回路を求め、通信の結果から故障箇所をしぼれる",
  "slides": [
   {
    "title": "ルーティングと経路の選び方",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">ルータは「次の行き先」だけを決める、と言える</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">図から最短経路と、故障したときの迂回路を求められる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">つながる／つながらない結果から故障箇所をしぼれる</div></div><p class=\"sl-note\">前回：IP アドレスとネットワーク部。ルータはそれを見て道を選ぶ。</p>",
    "say": "図の上で指でたどる問題。全部の道を書き出せば、必ず答えにたどりつけるよ。"
   },
   {
    "title": "ルータは「次の1歩」を決める",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"10\" y=\"50\" width=\"60\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"40.0\" y=\"69.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">パケット</text></g><text x=\"40\" y=\"98\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">宛先：</text><text x=\"40\" y=\"112\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">192.168.5.8</text><g><rect x=\"110\" y=\"46\" width=\"56\" height=\"38\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"138.0\" y=\"69.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">ルータ</text></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"172\" y=\"10\" width=\"146\" height=\"72\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"245\" y=\"28\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">経路表</text><text x=\"178\" y=\"48\" font-size=\"11\" fill=\"var(--ink)\">192.168.5.0/24 → R2</text><text x=\"178\" y=\"68\" font-size=\"11\" fill=\"var(--ink)\">それ以外 → R3</text></g><rect x=\"175\" y=\"35\" width=\"140\" height=\"18\" rx=\"3\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2\" data-s=\"2\" data-a=\"pop\"/><path class=\"sl-ar\" d=\"M168 74 L230 118\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"pop\"><rect x=\"232\" y=\"106\" width=\"50\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"257.0\" y=\"123.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">R2</text></g></svg><p data-s=\"4\">ルータは宛先のネットワーク部を経路表と照らし、次に渡すルータを決める。</p>",
    "say": "ルータは目的地までの全部の道を知っているわけじゃない。次にだれに渡すかだけを決める。",
    "sim": "net-route"
   },
   {
    "title": "バケツリレーで届く",
    "html": "<svg viewBox=\"0 0 320 110\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"4\" y=\"40\" width=\"44\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"26.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">PC</text></g><g><circle cx=\"96\" cy=\"54\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"96\" y=\"58.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">R1</text></g><g><circle cx=\"176\" cy=\"54\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"176\" y=\"58.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">R2</text></g><g><circle cx=\"256\" cy=\"54\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"256\" y=\"58.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">R3</text></g><g><rect x=\"284\" y=\"82\" width=\"34\" height=\"24\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"301.0\" y=\"97.2\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">宛先</text></g><path id=\"rt2a\" class=\"sl-ar\" d=\"M48 54 L80 54\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#rt2a\" data-s=\"1\"/><path id=\"rt2b\" class=\"sl-ar\" d=\"M112 54 L160 54\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#rt2b\" data-s=\"2\"/><path id=\"rt2c\" class=\"sl-ar\" d=\"M192 54 L240 54\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#rt2c\" data-s=\"3\"/><path id=\"rt2d\" class=\"sl-ar\" d=\"M266 66 L290 84\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#rt2d\" data-s=\"4\"/><text x=\"160\" y=\"102\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"fade\">各ルータがそれぞれ判断してバケツリレー</text></svg>",
    "say": "1つ1つのルータが、その場で次を決めて渡す。これがルーティング。"
   },
   {
    "title": "最短経路を求める",
    "html": "<p>条件：辺の数字＝その回線を通るのにかかる時間（ミリ秒）。S → G の最短は？</p><svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><line x1=\"28\" y1=\"85\" x2=\"120\" y2=\"32\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"28\" y1=\"85\" x2=\"120\" y2=\"138\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"120\" y1=\"32\" x2=\"120\" y2=\"138\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"120\" y1=\"32\" x2=\"220\" y2=\"32\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"120\" y1=\"138\" x2=\"220\" y2=\"32\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"220\" y1=\"32\" x2=\"292\" y2=\"85\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"120\" y1=\"138\" x2=\"292\" y2=\"85\" stroke=\"var(--line)\" stroke-width=\"2\"/><path d=\"M28 85 L120 32 L220 32 L292 85\" fill=\"none\" stroke=\"var(--ink2)\" stroke-width=\"7\" data-s=\"1\" data-a=\"draw\"/><path d=\"M28 85 L120 138 L220 32 L292 85\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"7\" stroke-dasharray=\"5 4\" data-s=\"2\" data-a=\"draw\"/><path d=\"M28 85 L120 138 L120 32 L220 32 L292 85\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"9\" data-s=\"3\" data-a=\"draw\"/><g><circle cx=\"74.0\" cy=\"58.5\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"74.0\" y=\"62.5\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">3</text></g><g><circle cx=\"74.0\" cy=\"111.5\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"74.0\" y=\"115.5\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">1</text></g><g><circle cx=\"120.0\" cy=\"85.0\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"120.0\" y=\"89.0\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">1</text></g><g><circle cx=\"170.0\" cy=\"32.0\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"170.0\" y=\"36.0\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">2</text></g><g><circle cx=\"170.0\" cy=\"85.0\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"170.0\" y=\"89.0\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">5</text></g><g><circle cx=\"256.0\" cy=\"58.5\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"256.0\" y=\"62.5\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">1</text></g><g><circle cx=\"206.0\" cy=\"111.5\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"206.0\" y=\"115.5\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">7</text></g><g><circle cx=\"28\" cy=\"85\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"28\" y=\"89.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">S</text></g><g><circle cx=\"120\" cy=\"32\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"120\" y=\"36.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">P</text></g><g><circle cx=\"120\" cy=\"138\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"120\" y=\"142.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">Q</text></g><g><circle cx=\"220\" cy=\"32\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"220\" y=\"36.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">R</text></g><g><circle cx=\"292\" cy=\"85\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"292\" y=\"89.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">G</text></g></svg><div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">S-P-R-G＝3+2+1＝6</div><div class=\"sl-box\" data-s=\"2\">S-Q-R-G＝1+5+1＝7</div><div class=\"sl-box ok\" data-s=\"3\">S-Q-P-R-G＝1+1+2+1＝5</div></div>",
    "say": "回り道に見える S-Q-P-R-G が最短。直感で決めず、候補を全部足して比べよう。"
   },
   {
    "title": "故障したら迂回する",
    "html": "<p>条件：ルータ Q が故障して使えない。</p><svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><line x1=\"28\" y1=\"85\" x2=\"120\" y2=\"32\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"28\" y1=\"85\" x2=\"120\" y2=\"138\" stroke=\"var(--line)\" stroke-width=\"2\" opacity=\"0.25\"/><line x1=\"120\" y1=\"32\" x2=\"120\" y2=\"138\" stroke=\"var(--line)\" stroke-width=\"2\" opacity=\"0.25\"/><line x1=\"120\" y1=\"32\" x2=\"220\" y2=\"32\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"120\" y1=\"138\" x2=\"220\" y2=\"32\" stroke=\"var(--line)\" stroke-width=\"2\" opacity=\"0.25\"/><line x1=\"220\" y1=\"32\" x2=\"292\" y2=\"85\" stroke=\"var(--line)\" stroke-width=\"2\"/><line x1=\"120\" y1=\"138\" x2=\"292\" y2=\"85\" stroke=\"var(--line)\" stroke-width=\"2\" opacity=\"0.25\"/><path d=\"M28 85 L120 32 L220 32 L292 85\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"9\" data-s=\"2\" data-a=\"draw\"/><g><circle cx=\"74.0\" cy=\"58.5\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"74.0\" y=\"62.5\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">3</text></g><g opacity=\"0.3\"><circle cx=\"74.0\" cy=\"111.5\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"74.0\" y=\"115.5\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">1</text></g><g opacity=\"0.3\"><circle cx=\"120.0\" cy=\"85.0\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"120.0\" y=\"89.0\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">1</text></g><g><circle cx=\"170.0\" cy=\"32.0\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"170.0\" y=\"36.0\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">2</text></g><g opacity=\"0.3\"><circle cx=\"170.0\" cy=\"85.0\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"170.0\" y=\"89.0\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">5</text></g><g><circle cx=\"256.0\" cy=\"58.5\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"256.0\" y=\"62.5\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">1</text></g><g opacity=\"0.3\"><circle cx=\"206.0\" cy=\"111.5\" r=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"206.0\" y=\"115.5\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\">7</text></g><g><circle cx=\"28\" cy=\"85\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"28\" y=\"89.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">S</text></g><g><circle cx=\"120\" cy=\"32\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"120\" y=\"36.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">P</text></g><g><circle cx=\"120\" cy=\"138\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--ng)\" stroke-width=\"2\"/><text x=\"120\" y=\"142.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">Q</text></g><g><circle cx=\"220\" cy=\"32\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"220\" y=\"36.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">R</text></g><g><circle cx=\"292\" cy=\"85\" r=\"15\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"292\" y=\"89.5\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">G</text></g><text x=\"146\" y=\"120\" font-size=\"22\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">×</text></svg><div class=\"sl-big\" data-s=\"3\" data-a=\"pop\">最短 6 ミリ秒</div><p data-s=\"3\">経路 S-P-R-G（3＋2＋1）</p><p class=\"sl-note\" data-s=\"4\">道が複数あるから、1か所が壊れても迂回できる（経路の冗長性）。</p>",
    "say": "Q を通る道をすべて消してから、残りで最短を探す。"
   },
   {
    "title": "故障箇所をしぼる",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"8\" width=\"44\" height=\"24\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"23.6\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">PC1</text></g><g><rect x=\"6\" y=\"44\" width=\"44\" height=\"24\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"59.6\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">PC2</text></g><g><rect x=\"6\" y=\"112\" width=\"44\" height=\"24\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"28.0\" y=\"127.6\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">PC3</text></g><g><rect x=\"80\" y=\"24\" width=\"56\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"108.0\" y=\"42.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">ハブA</text></g><g><rect x=\"80\" y=\"110\" width=\"56\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"108.0\" y=\"128.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">ハブB</text></g><g><rect x=\"176\" y=\"66\" width=\"56\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"204.0\" y=\"84.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">ルータ</text></g><g><rect x=\"256\" y=\"66\" width=\"58\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"285.0\" y=\"83.6\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">外のWeb</text></g><path d=\"M50 20 L80 34\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-a=\"draw\"/><path d=\"M50 56 L80 44\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-a=\"draw\"/><path d=\"M50 124 L80 124\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-a=\"draw\"/><path id=\"rt5a\" d=\"M136 38 L176 76\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-a=\"draw\"/><path d=\"M136 124 L176 86\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-a=\"draw\"/><path d=\"M232 80 L256 80\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-a=\"draw\"/><text x=\"232\" y=\"18\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">PC1→Web ×　PC2→Web ×</text><text x=\"232\" y=\"34\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">PC1→PC2 ○</text><text x=\"232\" y=\"130\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">PC3→Web ○</text><text x=\"156\" y=\"52\" font-size=\"22\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">×</text></svg><p data-s=\"4\">ハブAは動いている（PC1→PC2○）。ルータも動いている（PC3→Web○）。残るのは ハブA とルータの間。</p>",
    "say": "「できた通信」が通った部分は正常。「できない通信」だけが通る部分に故障がある。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">できた通信が通る機器・回線に ○</div><div class=\"sl-box\" data-s=\"2\">できない通信だけが通る所を残す</div><div class=\"sl-box acc\" data-s=\"3\">「故障は1か所」の条件で1つに決める</div></div><p class=\"sl-ng\" data-s=\"4\"><s>直接つながっている道がいちばん速い</s> → 数字を足して比べる</p><p class=\"sl-ng\" data-s=\"5\"><s>つながらない PC の故障だ</s> → 同じ所を通る通信どうしを比べる</p>",
    "say": "結果の表と図を見比べる問題。前提の「故障は1か所」を使わないと選択肢がしぼれないよ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. ルータは宛先を見て次のルータを選ぶ（バケツリレー）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 最短経路は候補をすべて足して比べる。故障時は除いて再計算</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. できた通信が通る所は正常、残りに故障がある</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0112",
   "cn-0149",
   "cn-0148",
   "cn-0150",
   "cn-0151"
  ]
 },
 {
  "id": "L-net-dns",
  "area": "ネットワーク",
  "title": "ドメイン名と DNS：URL からページが届くまで",
  "tier": 2,
  "minutes": 6,
  "k": [
   "k-domain-dns",
   "k-url",
   "k-web-browsing-flow",
   "k-client-server",
   "k-www"
  ],
  "prereq": [
   "L-net-ip"
  ],
  "sims": [
   "net-dns"
  ],
  "goal": "DNS がドメイン名を IP アドレスに変えることを使い、Web 閲覧の流れとトラブルの原因を説明できる",
  "slides": [
   {
    "title": "ドメイン名と DNS",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">URL をスキーム・ドメイン名・パスに分けられる</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">DNS＝ドメイン名から IP アドレスを調べる仕組み、と言える</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">URL を入れてからページが出るまでを順に並べられる</div></div><p class=\"sl-note\">前回：通信には IP アドレスが必要。でも人は名前で指定する。</p>",
    "say": "名前と番号の対応表、これが DNS。ルーティング（道を選ぶ）と混ぜないこと。"
   },
   {
    "title": "URL を分解する",
    "html": "<svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><text x=\"160\" y=\"30\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">https://www.example.jp/club/index.html</text><path d=\"M18 38 L64 38\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"3\" data-s=\"1\" data-a=\"draw\"/><text x=\"41\" y=\"56\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">スキーム</text><path d=\"M84 38 L188 38\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"3\" data-s=\"2\" data-a=\"draw\"/><text x=\"136\" y=\"56\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">ドメイン名</text><path d=\"M190 38 L302 38\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"3\" data-s=\"3\" data-a=\"draw\"/><text x=\"246\" y=\"56\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">パス（ファイルの場所）</text><text x=\"160\" y=\"88\" font-size=\"12\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"up\">ドメイン名＝コンピュータを名前で表したもの</text></svg>",
    "say": "スキームは通信の方式（https など）、ドメイン名はサーバの名前、パスはその中の場所。"
   },
   {
    "title": "DNS＝名前を IP アドレスに変える",
    "html": "<svg viewBox=\"0 0 320 110\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"10\" y=\"30\" width=\"120\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"70.0\" y=\"51.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">www.example.jp</text></g><path class=\"sl-ar\" d=\"M132 47 L186 47\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"159\" y=\"38\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">DNS</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"190\" y=\"30\" width=\"120\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"250.0\" y=\"51.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">203.0.113.5</text></g><text x=\"160\" y=\"96\" font-size=\"12\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">人が覚えやすい名前 → 機械が使う番号</text></svg><p data-s=\"3\">これを<span class=\"sl-key\">名前解決</span>という。電話帳で名前から番号を引くのと同じ。</p>",
    "say": "通信には IP アドレスが必要。だからまず名前を番号に変える。"
   },
   {
    "title": "URL を入れてから表示されるまで",
    "html": "<svg viewBox=\"0 0 320 196\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"74\" width=\"84\" height=\"36\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"48.0\" y=\"90.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">ブラウザ</text><text x=\"48.0\" y=\"104.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">クライアント</text></g><g><rect x=\"214\" y=\"6\" width=\"100\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"264.0\" y=\"27.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">DNSサーバ</text></g><g><rect x=\"214\" y=\"156\" width=\"100\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"264.0\" y=\"177.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">Webサーバ</text></g><path id=\"dn3a\" class=\"sl-ar\" d=\"M92 80 L212 22\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"136\" y=\"36\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">①IPは？</text><circle r=\"6\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#dn3a\" data-s=\"1\"/><path id=\"dn3b\" class=\"sl-ar\" d=\"M212 36 L94 94\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"196\" y=\"76\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">②203.0.113.5</text><circle r=\"6\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#dn3b\" data-s=\"2\"/><path id=\"dn3c\" class=\"sl-ar\" d=\"M92 104 L212 160\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><text x=\"196\" y=\"118\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">③ページを要求</text><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dn3c\" data-s=\"3\"/><path id=\"dn3d\" class=\"sl-ar\" d=\"M212 178 L92 114\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><text x=\"120\" y=\"170\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"fade\">④HTML などを返す</text><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dn3d\" data-s=\"4\"/></svg><p data-s=\"5\">⑤ ブラウザが受け取ったデータを表示する。</p>",
    "say": "先に DNS、そのあと Web サーバ。この順番が並べ替え問題の答えになる。",
    "sim": "net-dns"
   },
   {
    "title": "DNS は階層的・分散的",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-s=\"1\" data-a=\"pop\"><rect x=\"120\" y=\"6\" width=\"80\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"160.0\" y=\"23.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">ルート</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"40\" y=\"58\" width=\"60\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"70.0\" y=\"75.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">jp</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"220\" y=\"58\" width=\"60\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"250.0\" y=\"75.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">com</text></g><path d=\"M150 32 L70 58\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"2\" data-a=\"draw\"/><path d=\"M170 32 L250 58\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"pop\"><rect x=\"10\" y=\"108\" width=\"110\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"65.0\" y=\"125.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">example.jp</text></g><path d=\"M70 84 L65 108\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"2\" data-s=\"3\" data-a=\"draw\"/><text x=\"230\" y=\"124\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"up\">各階層のDNSサーバが分担</text></svg><p data-s=\"4\">DNS は 1台で全部を管理しない。階層ごとに多数のサーバに分散して管理している。</p>",
    "say": "住所を「国→県→市」とたどるのと似ている。1台が止まっても全部は止まらない。",
    "more": "<p>一度調べた対応は、しばらくの間ほかの DNS サーバやパソコンに保存（キャッシュ）され、次からはすぐに答えられる。</p>"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box acc\" data-s=\"1\" data-a=\"left\"><b>DNS</b><br>名前 → IP アドレスを<b>調べる</b></div><div class=\"sl-box\" data-s=\"2\" data-a=\"up\"><b>ルーティング</b><br>IP アドレスへの<b>道を選ぶ</b></div></div><p data-s=\"3\">場面：名前で入力すると表示されないが、IP アドレスを直接入れると表示された。</p><div class=\"sl-big\" data-s=\"4\" data-a=\"pop\">→ 名前解決（DNS）に問題</div>",
    "say": "IP 直打ちで見えるなら、Web サーバも道も無事。残るのは名前→番号の段階だけ。"
   },
   {
    "title": "DNS が止まったら？",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"44\" width=\"80\" height=\"32\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"46.0\" y=\"64.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">ブラウザ</text></g><g><rect x=\"224\" y=\"6\" width=\"92\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--ng)\" stroke-width=\"1.5\"/><text x=\"270.0\" y=\"25.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">DNSサーバ</text></g><text x=\"270\" y=\"54\" font-size=\"24\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">×</text><g><rect x=\"224\" y=\"84\" width=\"92\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--ok)\" stroke-width=\"1.5\"/><text x=\"270.0\" y=\"103.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Webサーバ</text></g><path id=\"dn5\" class=\"sl-ar\" d=\"M88 70 L222 98\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#dn5\" data-s=\"2\"/><text x=\"150\" y=\"112\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">IP を直接指定 → 届く</text><text x=\"118\" y=\"28\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">名前で指定 → IPが分からない</text></svg><p class=\"sl-note\" data-s=\"4\">条件：DNS サーバだけが止まり、ほかの機器と回線は正常のとき。</p>",
    "say": "止まるのは「名前で指定する通信」。IP アドレスで指定すれば届く。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. URL＝スキーム＋ドメイン名＋パス</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. DNS は名前→IPアドレス。階層的に分散して管理</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 表示までの順：DNSに問い合わせ→Webサーバに要求→応答</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0139",
   "cn-0116",
   "cn-0142",
   "cn-0141",
   "cn-0140",
   "cn-0208"
  ]
 },
 {
  "id": "L-net-mail",
  "area": "ネットワーク",
  "title": "電子メールの配送：どこで誤りが分かるか",
  "tier": 2,
  "minutes": 6,
  "k": [
   "k-email-protocol",
   "k-mail-routing",
   "k-domain-dns",
   "s-trace-comm",
   "c-comm-trace"
  ],
  "prereq": [
   "L-net-dns"
  ],
  "sims": [
   "net-dns"
  ],
  "goal": "メールの配送経路をたどり、宛先の誤りが最初に分かるサーバとその理由を判定できる",
  "slides": [
   {
    "title": "電子メールが届くまで",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">メールアドレスを ユーザ名＠ドメイン名 に分けられる</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">SMTP・POP・IMAP の役割を区別できる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">宛先の誤りが「どのサーバで最初に」分かるか判定できる</div></div><p class=\"sl-note\">前回：DNS。メールの配送でも DNS が使われる。</p>",
    "say": "本試で配点の大きい問題が出た所。流れ図を1回自分でたどれば解ける。"
   },
   {
    "title": "メールアドレスのつくり",
    "html": "<svg viewBox=\"0 0 320 90\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><text x=\"160\" y=\"34\" font-size=\"18\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">hanako@mail.example.jp</text><path d=\"M58 44 L128 44\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"3\" data-s=\"1\" data-a=\"draw\"/><text x=\"93\" y=\"64\" font-size=\"12\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">ユーザ名</text><path d=\"M146 44 L284 44\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"3\" data-s=\"2\" data-a=\"draw\"/><text x=\"215\" y=\"64\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">ドメイン名</text><text x=\"160\" y=\"86\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">システムは「@の右」をドメイン名として読む</text></svg><p class=\"sl-note\" data-s=\"4\">左右を入れかえて書くと、右側の文字がドメイン名として扱われる。</p>",
    "say": "@ の右がどのサーバか、@ の左がそのサーバの中のだれか。"
   },
   {
    "title": "配送の流れ",
    "html": "<svg viewBox=\"0 0 320 170\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"2\" y=\"108\" width=\"56\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"30.0\" y=\"127.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">送信者</text></g><g><rect x=\"84\" y=\"108\" width=\"64\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"116.0\" y=\"127.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サーバA</text></g><g><rect x=\"176\" y=\"108\" width=\"64\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"208.0\" y=\"127.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サーバB</text></g><g><rect x=\"264\" y=\"108\" width=\"54\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"291.0\" y=\"127.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">受信者</text></g><g><rect x=\"110\" y=\"8\" width=\"100\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"160.0\" y=\"26.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">DNSサーバ</text></g><path id=\"ml2a\" class=\"sl-ar\" d=\"M58 123 L82 123\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#ml2a\" data-s=\"1\"/><text x=\"70\" y=\"158\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">①SMTP</text><path id=\"ml2b\" class=\"sl-ar\" d=\"M116 106 L146 38\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"88\" y=\"66\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">②Bはどこ？</text><path class=\"sl-ar\" d=\"M174 38 L200 104\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><text x=\"230\" y=\"66\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">③Bの場所</text><path id=\"ml2c\" class=\"sl-ar\" d=\"M150 123 L174 123\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#ml2c\" data-s=\"4\"/><text x=\"162\" y=\"158\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"fade\">④SMTP</text><path id=\"ml2d\" class=\"sl-ar\" d=\"M242 123 L262 123\" marker-end=\"url(#sl-ah)\" data-s=\"5\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#ml2d\" data-s=\"5\"/><text x=\"254\" y=\"158\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"5\" data-a=\"fade\">⑤POP/IMAP</text></svg>",
    "say": "送信者→A→（DNSでBを調べる）→B→受信者。B に保存されたメールを、受信者が取りに行く。",
    "sim": "net-dns"
   },
   {
    "title": "メールのプロトコル",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box acc\" data-s=\"1\"><b>SMTP</b><br>メールを送る・サーバ間で転送する</div><div class=\"sl-box\" data-s=\"2\"><b>POP</b><br>サーバから自分の端末に取り込む</div><div class=\"sl-box\" data-s=\"3\"><b>IMAP</b><br>サーバに置いたまま読む・複数端末で同じ状態</div></div><p class=\"sl-note\" data-s=\"4\">送る＝SMTP、受け取る＝POP か IMAP。</p>",
    "say": "SMTP は「送る係」。受け取りは POP か IMAP。IMAP はスマホとPCで既読がそろう。"
   },
   {
    "title": "ドメイン名が誤っていたら",
    "html": "<p>条件：送信者のアドレスは正しい。宛先のドメイン名だけが存在しない。</p><svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"2\" y=\"40\" width=\"56\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"30.0\" y=\"59.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">送信者</text></g><g><rect x=\"90\" y=\"40\" width=\"64\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"122.0\" y=\"59.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サーバA</text></g><g><rect x=\"200\" y=\"40\" width=\"64\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"232.0\" y=\"59.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サーバB</text></g><path id=\"ml4a\" class=\"sl-ar\" d=\"M58 55 L88 55\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#ml4a\" data-s=\"1\"/><text x=\"122\" y=\"24\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">DNSで調べる→ない</text><text x=\"177\" y=\"60\" font-size=\"22\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">×</text><text x=\"232\" y=\"92\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">ここまで届かない</text></svg><p data-s=\"4\">最初に分かるのは…</p><div class=\"sl-big\" data-s=\"4\" data-a=\"pop\">サーバA</div>",
    "say": "宛先のサーバが見つからないので、A から先に進めない。"
   },
   {
    "title": "ユーザ名だけが誤っていたら",
    "html": "<p>条件：ドメイン名は正しい。ユーザ名だけが存在しない。</p><svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"2\" y=\"40\" width=\"56\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"30.0\" y=\"59.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">送信者</text></g><g><rect x=\"90\" y=\"40\" width=\"64\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"122.0\" y=\"59.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サーバA</text></g><g><rect x=\"196\" y=\"40\" width=\"64\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"228.0\" y=\"59.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サーバB</text></g><path id=\"ml5a\" class=\"sl-ar\" d=\"M58 55 L88 55\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#ml5a\" data-s=\"1\"/><path id=\"ml5b\" class=\"sl-ar\" d=\"M156 55 L194 55\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#ml5b\" data-s=\"2\"/><text x=\"228\" y=\"24\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">その人はいない</text><text x=\"290\" y=\"60\" font-size=\"22\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">×</text></svg><p data-s=\"4\">最初に分かるのは…</p><div class=\"sl-big\" data-s=\"4\" data-a=\"pop\">サーバB</div>",
    "say": "B までは届く。B の中に該当する人がいないと、ここで初めて分かる。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box warn\" data-s=\"1\">@の右（ドメイン名）が誤り → A で止まる</div><div class=\"sl-box\" data-s=\"2\">@の右は正しく、左（ユーザ名）が誤り → B で分かる</div><div class=\"sl-box acc\" data-s=\"3\">両方誤り → 「最初に」分かるのは A</div></div><p class=\"sl-ng\" data-s=\"4\"><s>誤りは必ず受信側のサーバで分かる</s></p><p class=\"sl-ng\" data-s=\"5\"><s>送信側のドメインが存在しない</s> → 送信者と受信者の取り違え</p>",
    "say": "「最初に」「どのサーバで」「何が理由で」の3つをそろえて選ぶ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 送信者→A→（DNSでBを調べる）→B→受信者</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 送る・転送＝SMTP、受け取る＝POP／IMAP</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. ドメイン名の誤りは A、ユーザ名だけの誤りは B で分かる</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0139",
   "cn-0143",
   "cn-0249"
  ]
 },
 {
  "id": "L-net-speed",
  "area": "ネットワーク",
  "title": "通信速度とデータの転送時間",
  "tier": 2,
  "minutes": 6,
  "k": [
   "s-unit-convert",
   "k-prefix-units",
   "k-byte",
   "k-latency"
  ],
  "prereq": [
   "L-net-packet"
  ],
  "sims": [
   "net-speed"
  ],
  "goal": "データ量（バイト）と通信速度（bps）の単位をそろえ、伝送効率も含めて転送時間を計算できる",
  "slides": [
   {
    "title": "通信速度と転送時間",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">bps とバイトのちがいを言える</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">データ量と通信速度から転送時間を計算できる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">伝送効率や単位の条件を式に入れられる</div></div><p class=\"sl-note\">毎年のように計算で出る所。×8 を忘れなければ取れる。</p>",
    "say": "計算の型は1つだけ。単位をそろえる、それだけだよ。"
   },
   {
    "title": "バイトとビットを区別する",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\"><b>MB</b>（メガ<b>バイト</b>）<br>データの量<br>1バイト＝<span class=\"sl-key\">8ビット</span></div><div class=\"sl-box acc\" data-s=\"2\" data-a=\"up\"><b>Mbps</b>（メガ<b>ビット</b>毎秒）<br>1秒に送れる<b>ビット</b>数<br>bps＝bits per second</div></div><p class=\"sl-note\" data-s=\"3\">大文字 B＝バイト、小文字 b＝ビット。単位が違うので、そのままでは割れない。</p>",
    "say": "ファイルの大きさはバイト、通信速度はビット。ここがいちばんの落とし穴。"
   },
   {
    "title": "式は1つだけ",
    "html": "<div class=\"sl-formula\" data-s=\"1\" data-a=\"pop\">時間（秒）＝ ビット数 ÷ 速度（bps）</div><p class=\"sl-note\" data-s=\"1\">データ量はビットに直してから割る。</p><svg viewBox=\"0 0 320 80\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><path d=\"M10 40 L310 40\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"18\" data-a=\"draw\"/><path id=\"sp2\" d=\"M10 40 L310 40\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"6\" data-s=\"2\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#sp2\" data-s=\"3\"/><text x=\"160\" y=\"74\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">太い道ほど1秒に多く流れる</text></svg>",
    "say": "量を速さで割ると時間。道のり÷速さ＝時間と同じ形。"
   },
   {
    "title": "例題を解いてみよう",
    "html": "<p>条件：200MB を 40Mbps で送る。1MB＝10<sup>6</sup>バイト、1Mbps＝10<sup>6</sup>ビット/秒、効率100%。</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">200MB</div><div class=\"sl-box acc\" data-s=\"2\">×8 → 1600Mb</div><div class=\"sl-box ok\" data-s=\"3\">÷40 → <b data-a=\"count\" data-to=\"40\" data-s=\"3\">0</b>秒</div></div><p class=\"sl-note\" data-s=\"4\">M（10<sup>6</sup>）は両方にあるので、そのまま約分してよい。</p>",
    "say": "先にバイトをビットに直す（×8）。そのあと速度で割る。",
    "sim": "net-speed"
   },
   {
    "title": "伝送効率が入ったら",
    "html": "<p>条件を追加：伝送効率80%（速度の80%しか使えない）。</p><div class=\"sl-flow\"><div class=\"sl-box warn\" data-s=\"1\">実際の速度<br>40×0.8＝32Mbps</div><div class=\"sl-box\" data-s=\"2\">1600Mb ÷ 32</div><div class=\"sl-box ok\" data-s=\"3\">＝<b data-a=\"count\" data-to=\"50\" data-s=\"3\">0</b>秒</div></div><p class=\"sl-note\" data-s=\"4\">効率が下がると、時間は長くなる（40秒→50秒）。</p>",
    "say": "速度に効率を掛けてから割る。時間に0.8を掛けるのは逆なので注意。"
   },
   {
    "title": "単位の前提を確かめる",
    "html": "<p>1KB が 1000 バイトか 1024 バイトかは、問題文の条件に従う。</p><div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\">1KB＝1000B<br>1MB＝1000KB</div><div class=\"sl-box\" data-s=\"2\">1KB＝1024B<br>1MB＝1024KB</div></div><p class=\"sl-note\" data-s=\"3\">例：1024 で数えると 3MB＝3×1024×1024×8＝25,165,824ビット。</p>",
    "say": "どちらを使うかは問題が決める。自分で決めつけないこと。"
   },
   {
    "title": "速度と遅延はちがう",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><text x=\"10\" y=\"18\" font-size=\"12\" fill=\"var(--accent)\" text-anchor=\"start\" font-weight=\"bold\">帯域（速度）</text><path d=\"M10 40 L300 40\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"22\" data-s=\"1\" data-a=\"draw\"/><text x=\"10\" y=\"76\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"start\" font-weight=\"bold\">遅延（レイテンシ）</text><path d=\"M10 100 L300 100\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"6\" data-a=\"draw\"/><path id=\"sp6\" d=\"M10 100 L300 100\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2\" data-s=\"2\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#sp6\" data-s=\"2\"/><text x=\"160\" y=\"124\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">届き始めるまでの時間（距離・中継で決まる）</text></svg><p class=\"sl-note\" data-s=\"4\">帯域を増やしても、遠いサーバとの遅延は小さくならないことがある。</p>",
    "say": "道の太さ（帯域）と、端から端までの時間（遅延）は別もの。"
   },
   {
    "title": "共テではこう間違える",
    "html": "<p>200MB・40Mbps のとき…</p><p class=\"sl-ng\" data-s=\"1\"><s>200÷40＝5秒</s> → ×8 を忘れている</p><p class=\"sl-ng\" data-s=\"2\"><s>200÷8÷40</s> → ÷8 は逆向き</p><p class=\"sl-ng\" data-s=\"3\"><s>40秒×0.8＝32秒</s> → 効率は速度に掛ける</p><div class=\"sl-big\" data-s=\"4\" data-a=\"pop\">正しくは 40秒</div><p class=\"sl-note\" data-s=\"4\">効率80%の条件があれば 50秒。</p>",
    "say": "答えの選択肢には、この3つの間違いの数がだいたい並んでいる。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. データ量はバイト、速度はビット。1バイト＝8ビット</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 時間＝ビット数÷(速度×効率)</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 1KB＝1000Bか1024Bかは問題文の条件に従う</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0144",
   "cn-0145",
   "cn-0147",
   "cn-0146"
  ]
 },
 {
  "id": "L-net-parity",
  "area": "ネットワーク",
  "title": "誤り検出：パリティとチェックディジット",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-err-even-parity",
   "s-error-detect",
   "c-error-code-eval",
   "k-err-check-digit-jan"
  ],
  "prereq": [
   "L-net-packet"
  ],
  "sims": [],
  "goal": "パリティビットやチェックディジットを求め、検出できる誤りとできない誤りを判定できる",
  "slides": [
   {
    "title": "誤り検出：パリティとチェックディジット",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">偶数パリティのビットを付けられる</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">パリティで分かること・分からないことを言える</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">チェックディジットで入力ミスを見つける仕組みを説明できる</div></div><p class=\"sl-note\">通信やデータ入力で起きる誤りを、受け取った側が見つける方法。</p>",
    "say": "大事なのは計算より「どこまで分かるか（限界）」。共テはそこを聞いてくる。"
   },
   {
    "title": "通信中にビットが変わることがある",
    "html": "<svg viewBox=\"0 0 320 110\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><text x=\"10\" y=\"20\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"start\">送信</text><g data-a=\"pop\"><rect x=\"46\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"56.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"70\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"80.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"94\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"104.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"118\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"128.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"142\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"152.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"166\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"176.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"190\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"200.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text></g><path id=\"pa1\" d=\"M60 52 L260 52\" fill=\"none\" stroke=\"var(--line)\" stroke-width=\"3\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#pa1\" data-s=\"1\"/><text x=\"160\" y=\"46\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"pulse\">ノイズ</text><text x=\"10\" y=\"86\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"start\" data-s=\"3\" data-a=\"fade\">受信</text><g data-s=\"3\" data-a=\"pop\"><rect x=\"46\" y=\"72\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"56.5\" y=\"89\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"70\" y=\"72\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--ng)\" stroke-width=\"2.5\"/><text x=\"80.5\" y=\"89\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"94\" y=\"72\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"104.5\" y=\"89\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"118\" y=\"72\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"128.5\" y=\"89\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"142\" y=\"72\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"152.5\" y=\"89\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"166\" y=\"72\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"176.5\" y=\"89\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"190\" y=\"72\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"200.5\" y=\"89\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text></g></svg><p class=\"sl-note\" data-s=\"4\">2ビット目が 1→0 に変わってしまった。受け取った側はどうやって気づく？</p>",
    "say": "電気的な雑音などで、0と1が入れかわることがある。"
   },
   {
    "title": "偶数パリティを付ける",
    "html": "<p>偶数パリティ：全体の1の個数が偶数になるように、1ビット付け足す。</p><svg viewBox=\"0 0 320 90\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-a=\"pop\"><rect x=\"10\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"20.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"34\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"44.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"58\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"68.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"82\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"92.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"106\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"116.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"130\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"140.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"154\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"164.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text></g><text x=\"240\" y=\"22\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">1が3個（奇数）</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"10\" y=\"52\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"20.5\" y=\"69\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"34\" y=\"52\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"44.5\" y=\"69\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"58\" y=\"52\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"68.5\" y=\"69\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"82\" y=\"52\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"92.5\" y=\"69\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"106\" y=\"52\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"116.5\" y=\"69\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"130\" y=\"52\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"140.5\" y=\"69\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"154\" y=\"52\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"164.5\" y=\"69\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"178\" y=\"52\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2.5\"/><text x=\"188.5\" y=\"69\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><text x=\"250\" y=\"68\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">→4個（偶数）</text></svg><p class=\"sl-note\" data-s=\"3\">付け足したビット（橙）＝パリティビット。</p>",
    "say": "1が奇数個なら1を、偶数個なら0を付ける。"
   },
   {
    "title": "受け取った側の確かめ方",
    "html": "<p>受け取った 8ビットの1の個数を数える。</p><svg viewBox=\"0 0 320 90\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-a=\"pop\"><rect x=\"10\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"20.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"34\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"44.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"58\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"68.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"82\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"92.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"106\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"116.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"130\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"140.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"154\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"164.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"178\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2.5\"/><text x=\"188.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><text x=\"250\" y=\"22\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">1が3個</text><text x=\"160\" y=\"66\" font-size=\"14\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">奇数 → どこかに誤りがある</text></svg><p class=\"sl-note\" data-s=\"3\">偶数なら「誤りなし」と判定する。</p>",
    "say": "決まりは「全部で偶数」。奇数だったら、途中で何か起きたと分かる。"
   },
   {
    "title": "パリティの限界",
    "html": "<p>送信 11001001 の2か所が同時に反転したら…</p><svg viewBox=\"0 0 320 100\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-a=\"pop\"><rect x=\"10\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"20.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"34\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"44.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"58\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"68.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"82\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"92.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"106\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"116.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"130\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"140.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"154\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"164.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"178\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2.5\"/><text x=\"188.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><g data-s=\"1\" data-a=\"pop\"><rect x=\"10\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"20.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"34\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--ng)\" stroke-width=\"2.5\"/><text x=\"44.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"58\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"68.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"82\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"92.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"106\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"116.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"130\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--ng)\" stroke-width=\"2.5\"/><text x=\"140.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"154\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"164.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"178\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"188.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><text x=\"250\" y=\"62\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">1が4個（偶数）</text><text x=\"160\" y=\"94\" font-size=\"13\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">→「誤りなし」と判定してしまう</text></svg><p class=\"sl-note\" data-s=\"4\">1方向のパリティでは、誤りが何ビット目かも分からない。</p>",
    "say": "偶数個のビットが同時に変わると、見逃す。どこが誤ったかも分からない。"
   },
   {
    "title": "奇数パリティもある",
    "html": "<p>条件が「奇数パリティ」なら、全体の1の個数を奇数にする。</p><svg viewBox=\"0 0 320 80\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-a=\"pop\"><rect x=\"10\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"20.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"34\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"44.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"58\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"68.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"82\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"92.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"106\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"116.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"130\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"140.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"154\" y=\"6\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"164.5\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text></g><text x=\"250\" y=\"22\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">1が3個</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"10\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"20.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"34\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"44.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"58\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"68.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"82\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"92.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"106\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"116.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"130\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"140.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"154\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1\"/><text x=\"164.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"178\" y=\"46\" width=\"21\" height=\"24\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2.5\"/><text x=\"188.5\" y=\"63\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text></g><text x=\"250\" y=\"62\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">0を付ける</text></svg><p class=\"sl-note\" data-s=\"4\">偶数か奇数か、問題文の決まりを先に確かめる。</p>",
    "say": "同じデータでも、決まりが変わると付けるビットが変わる。"
   },
   {
    "title": "縦横にパリティを付けると",
    "html": "<svg viewBox=\"0 0 320 136\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><rect x=\"20\" y=\"10\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"33\" y=\"28\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"50\" y=\"10\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"63\" y=\"28\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"80\" y=\"10\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"93\" y=\"28\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"110\" y=\"10\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"123\" y=\"28\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><g><rect x=\"20\" y=\"40\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"33\" y=\"58\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" data-hide=\"1\">0</text><text x=\"33\" y=\"58\" font-size=\"13\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">1</text></g><rect x=\"50\" y=\"40\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"63\" y=\"58\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"80\" y=\"40\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"93\" y=\"58\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"110\" y=\"40\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"123\" y=\"58\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"20\" y=\"70\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"33\" y=\"88\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"50\" y=\"70\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"63\" y=\"88\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"80\" y=\"70\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"93\" y=\"88\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"110\" y=\"70\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"123\" y=\"88\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"20\" y=\"100\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"33\" y=\"118\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"50\" y=\"100\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"63\" y=\"118\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">0</text><rect x=\"80\" y=\"100\" width=\"26\" height=\"26\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"93\" y=\"118\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><rect x=\"16\" y=\"38\" width=\"128\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\" data-s=\"2\" data-a=\"pop\"/><rect x=\"16\" y=\"6\" width=\"34\" height=\"124\" rx=\"4\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\" data-s=\"3\" data-a=\"pop\"/><text x=\"160\" y=\"54\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"start\" data-s=\"2\" data-a=\"fade\">2行目が奇数</text><text x=\"160\" y=\"80\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"start\" data-s=\"3\" data-a=\"fade\">1列目が奇数</text><text x=\"160\" y=\"112\" font-size=\"12\" fill=\"var(--ok)\" text-anchor=\"start\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">交わる所が誤り→直せる</text></svg>",
    "say": "行と列の両方にパリティを付けると、1ビットの誤りなら場所まで分かり、訂正できる。"
   },
   {
    "title": "チェックディジット",
    "html": "<p>例の決まり：4桁に重み 3,1,3,1 を掛けて合計し、10 から一の位を引いた数（一の位が0なら0）を5桁目にする。</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">2 7 1 5</div><div class=\"sl-box\" data-s=\"2\">2×3＋7＋1×3＋5＝21</div><div class=\"sl-box ok\" data-s=\"3\">10−1＝<b>9</b> → 27159</div></div><p data-s=\"4\">打ち間違えて 27759 と入力 → 計算し直すと 1 ≠ 9 → 誤りに気づく。</p>",
    "say": "最後の1桁は検算用。読み取った側が同じ計算をして、一致しなければ誤り。",
    "more": "<p>重みを桁ごとに変えておくと、隣り合う2桁の入れかえ（例 2715→2175）も検出しやすくなる。2175 だと 2×3＋1＋7×3＋5＝33 → 7 ≠ 9 で気づける。ただし入れかえる2つの数字の組合せによっては検出できない場合もある。</p>"
   },
   {
    "title": "共テではこう問われる",
    "html": "<p class=\"sl-ng\" data-s=\"1\"><s>パリティで誤りの位置が分かる</s> → 1方向だけなら分からない</p><p class=\"sl-ng\" data-s=\"2\"><s>パリティは2ビットの誤りも検出できる</s> → 偶数個は見逃す</p><div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"3\"><b>検出</b>：誤りがあると気づく</div><div class=\"sl-box acc\" data-s=\"3\"><b>訂正</b>：正しい値に直す</div></div><p class=\"sl-note\" data-s=\"4\">問われているのは「検出」か「訂正」か、何ビットまでか、を確認。</p>",
    "say": "「できる」と言い切る選択肢は、限界の条件を当てはめて確かめよう。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 偶数パリティ＝全体の1の個数を偶数にする1ビット</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 1ビットの誤りは検出できるが、2ビットは見逃す・位置も不明</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. チェックディジットは同じ計算をし直して入力ミスに気づく</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0191",
   "cn-0192",
   "cn-0203",
   "cn-0193",
   "cn-0194",
   "cn-0196"
  ]
 },
 {
  "id": "L-net-cipher",
  "area": "セキュリティ",
  "title": "暗号化：共通鍵暗号方式と公開鍵暗号方式",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-encryption",
   "k-symmetric-key",
   "k-public-key"
  ],
  "prereq": [],
  "sims": [
   "sec-cipher",
   "sec-keys"
  ],
  "goal": "共通鍵と公開鍵の違いを説明し、公開鍵暗号方式で暗号化・復号に使う鍵（だれの・どれ）を正しく選べる",
  "slides": [
   {
    "title": "暗号化：共通鍵と公開鍵",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">平文・暗号文・暗号化・復号の用語を使える</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">共通鍵暗号方式の弱点（鍵の受け渡し）を言える</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">公開鍵暗号方式で「だれの、どの鍵」を使うか言える</div></div><p class=\"sl-note\">セキュリティ分野で、選択肢の取り違えがいちばん多い所。</p>",
    "say": "合言葉は「受信者の公開鍵で閉じて、受信者の秘密鍵で開ける」。最後にもう一度確かめるよ。"
   },
   {
    "title": "用語をそろえる",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"4\" y=\"40\" width=\"64\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"36.0\" y=\"55.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">平文</text><text x=\"36.0\" y=\"69.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">読める</text></g><path class=\"sl-ar\" d=\"M70 57 L124 57\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"97\" y=\"46\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">暗号化</text><g data-s=\"1\" data-a=\"pop\"><circle cx=\"86\" cy=\"74\" r=\"6\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M92 74 L108 74 M103 74 L103 80 M107 74 L107 79\" stroke=\"var(--accent)\" stroke-width=\"2.5\" fill=\"none\"/></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"128\" y=\"40\" width=\"64\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"160.0\" y=\"55.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">暗号文</text><text x=\"160.0\" y=\"69.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">読めない</text></g><path class=\"sl-ar\" d=\"M194 57 L248 57\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><text x=\"221\" y=\"46\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"fade\">復号</text><g data-s=\"3\" data-a=\"pop\"><circle cx=\"210\" cy=\"74\" r=\"6\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"2.5\"/><path d=\"M216 74 L232 74 M227 74 L227 80 M231 74 L231 79\" stroke=\"var(--ok)\" stroke-width=\"2.5\" fill=\"none\"/></g><g data-s=\"4\" data-a=\"pop\"><rect x=\"252\" y=\"40\" width=\"64\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"284.0\" y=\"55.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">平文</text><text x=\"284.0\" y=\"69.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">元どおり</text></g><text x=\"160\" y=\"114\" font-size=\"12\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"up\">どちらの向きにも「鍵」が要る</text></svg>",
    "say": "読める文を読めなくするのが暗号化、元に戻すのが復号。どちらにも「鍵」が要る。"
   },
   {
    "title": "例：ずらし暗号",
    "html": "<svg viewBox=\"0 0 320 136\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><rect x=\"40\" y=\"8\" width=\"40\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"60\" y=\"31\" font-size=\"18\" fill=\"var(--ink)\" text-anchor=\"middle\">N</text><path class=\"sl-ar\" d=\"M60 44 L60 70\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"pop\"><rect x=\"40\" y=\"74\" width=\"40\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"60\" y=\"97\" font-size=\"18\" fill=\"var(--warm)\" text-anchor=\"middle\">P</text></g><rect x=\"104\" y=\"8\" width=\"40\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"124\" y=\"31\" font-size=\"18\" fill=\"var(--ink)\" text-anchor=\"middle\">E</text><path class=\"sl-ar\" d=\"M124 44 L124 70\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"pop\"><rect x=\"104\" y=\"74\" width=\"40\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"124\" y=\"97\" font-size=\"18\" fill=\"var(--warm)\" text-anchor=\"middle\">G</text></g><rect x=\"168\" y=\"8\" width=\"40\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"188\" y=\"31\" font-size=\"18\" fill=\"var(--ink)\" text-anchor=\"middle\">K</text><path class=\"sl-ar\" d=\"M188 44 L188 70\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"pop\"><rect x=\"168\" y=\"74\" width=\"40\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"188\" y=\"97\" font-size=\"18\" fill=\"var(--warm)\" text-anchor=\"middle\">M</text></g><rect x=\"232\" y=\"8\" width=\"40\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"252\" y=\"31\" font-size=\"18\" fill=\"var(--ink)\" text-anchor=\"middle\">O</text><path class=\"sl-ar\" d=\"M252 44 L252 70\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"pop\"><rect x=\"232\" y=\"74\" width=\"40\" height=\"34\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"252\" y=\"97\" font-size=\"18\" fill=\"var(--warm)\" text-anchor=\"middle\">Q</text></g><text x=\"160\" y=\"128\" font-size=\"12\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">鍵＝「2文字後ろにずらす」</text></svg><p class=\"sl-note\" data-s=\"3\">鍵の候補が少ないと、全部試す（総当たり）だけで破られる。</p>",
    "say": "NEKO を2文字ずらすと PGMQ。復号は2文字前に戻すだけ。",
    "more": "<p>英大文字26文字のずらし暗号では、意味のある鍵は25通りしかない。現代の暗号は鍵の候補を非常に多くして、総当たりでは現実的な時間で破れないようにしている。</p>",
    "sim": "sec-cipher"
   },
   {
    "title": "共通鍵暗号方式",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><circle cx=\"34\" cy=\"22\" r=\"9\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M21 48 q13 -20 26 0\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"34\" y=\"64\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Aさん</text></g><g><circle cx=\"286\" cy=\"22\" r=\"9\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M273 48 q13 -20 26 0\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"286\" y=\"64\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Bさん</text></g><g data-s=\"1\" data-a=\"pop\"><circle cx=\"22\" cy=\"84\" r=\"6\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M28 84 L44 84 M39 84 L39 90 M43 84 L43 89\" stroke=\"var(--accent)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"30\" y=\"104\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\">同じ鍵</text></g><g data-s=\"1\" data-a=\"pop\"><circle cx=\"274\" cy=\"84\" r=\"6\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M280 84 L296 84 M291 84 L291 90 M295 84 L295 89\" stroke=\"var(--accent)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"282\" y=\"104\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\">同じ鍵</text></g><g data-s=\"2\" data-a=\"pop\"><path d=\"M153 40 v-6 a7 7 0 0 1 14 0 v6\" fill=\"none\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><rect x=\"146\" y=\"40\" width=\"28\" height=\"20\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"160\" y=\"74\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">暗号文</text></g><path id=\"cp3a\" class=\"sl-ar\" d=\"M60 50 L140 50\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><path id=\"cp3b\" class=\"sl-ar\" d=\"M180 50 L258 50\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#cp3b\" data-s=\"3\"/></svg><p data-s=\"4\"><span class=\"sl-key\">共通鍵暗号方式</span>：暗号化と復号に<span data-s=\"4\" data-a=\"mark\">同じ鍵</span>を使う。処理が速い。</p>",
    "say": "A さんが閉めた鍵と同じ鍵で、B さんが開ける。"
   },
   {
    "title": "共通鍵の弱点",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><circle cx=\"34\" cy=\"22\" r=\"9\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M21 48 q13 -20 26 0\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"34\" y=\"64\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Aさん</text></g><g><circle cx=\"286\" cy=\"22\" r=\"9\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M273 48 q13 -20 26 0\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"286\" y=\"64\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Bさん</text></g><g data-a=\"pop\"><circle cx=\"22\" cy=\"84\" r=\"6\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><path d=\"M28 84 L44 84 M39 84 L39 90 M43 84 L43 89\" stroke=\"var(--accent)\" stroke-width=\"2.5\" fill=\"none\"/></g><path id=\"cp4\" class=\"sl-ar\" d=\"M60 92 L250 92\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--accent)\" data-a=\"flow\" data-path=\"#cp4\" data-s=\"1\"/><g data-s=\"2\" data-a=\"pop\"><circle cx=\"160\" cy=\"56\" r=\"9\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\"/><path d=\"M147 82 q13 -20 26 0\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\"/><text x=\"160\" y=\"98\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">盗み見る人</text></g><text x=\"160\" y=\"124\" font-size=\"12\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">鍵を盗まれたら、暗号文は全部読まれる</text></svg><p class=\"sl-note\" data-s=\"4\">では、鍵そのものはどうやって安全に渡す？（鍵の受け渡しの問題）</p>",
    "say": "暗号文を守るための鍵を、守られていない道で渡したら意味がない。"
   },
   {
    "title": "公開鍵暗号方式：鍵は2本で1組",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><circle cx=\"40\" cy=\"16\" r=\"9\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2\"/><path d=\"M27 42 q13 -20 26 0\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"40\" y=\"58\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Bさん（受信者）</text></g><g data-s=\"1\" data-a=\"pop\"><circle cx=\"110\" cy=\"30\" r=\"6\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"2.5\"/><path d=\"M116 30 L132 30 M127 30 L127 36 M131 30 L131 35\" stroke=\"var(--ok)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"118\" y=\"50\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\">公開鍵</text></g><g data-s=\"2\" data-a=\"pop\"><circle cx=\"110\" cy=\"80\" r=\"6\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2.5\"/><path d=\"M116 80 L132 80 M127 80 L127 86 M131 80 L131 85\" stroke=\"var(--ng)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"118\" y=\"100\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\">秘密鍵</text></g><text x=\"230\" y=\"40\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">だれに見せてもよい</text><text x=\"230\" y=\"56\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">（閉める専用）</text><text x=\"230\" y=\"90\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">B さんだけが持つ</text><text x=\"230\" y=\"106\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">（開ける専用）</text></svg><p data-s=\"3\"><span class=\"sl-key\">公開鍵暗号方式</span>：受信者が<span data-s=\"3\" data-a=\"mark\">公開鍵と秘密鍵の組</span>を作る。公開鍵で閉めたものは、組の秘密鍵でしか開かない。</p>",
    "say": "南京錠を配っておくイメージ。だれでも閉められるけど、開ける鍵は B さんだけが持つ。",
    "sim": "sec-keys"
   },
   {
    "title": "A さんから B さんへ秘密の文書を送る",
    "html": "<svg viewBox=\"0 0 320 190\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><circle cx=\"30\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M17 38 q13 -20 26 0\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"30\" y=\"54\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Aさん</text></g><g><circle cx=\"290\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2\"/><path d=\"M277 38 q13 -20 26 0\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"290\" y=\"54\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Bさん</text></g><g data-a=\"pop\"><circle cx=\"252\" cy=\"72\" r=\"6\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"2.5\"/><path d=\"M258 72 L274 72 M269 72 L269 78 M273 72 L273 77\" stroke=\"var(--ok)\" stroke-width=\"2.5\" fill=\"none\"/></g><path id=\"cp6a\" class=\"sl-ar\" d=\"M246 78 L60 78\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"150\" y=\"68\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">①Bが公開鍵を配る</text><circle r=\"6\" fill=\"var(--ok)\" data-a=\"flow\" data-path=\"#cp6a\" data-s=\"1\"/><g data-s=\"2\" data-a=\"pop\"><path d=\"M27 104 v-6 a7 7 0 0 1 14 0 v6\" fill=\"none\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><rect x=\"20\" y=\"104\" width=\"28\" height=\"20\" rx=\"3\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"34\" y=\"138\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\"></text></g><text x=\"70\" y=\"152\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"start\" data-s=\"2\" data-a=\"fade\">②Bの公開鍵で暗号化</text><path id=\"cp6b\" class=\"sl-ar\" d=\"M54 114 L236 114\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#cp6b\" data-s=\"3\"/><text x=\"146\" y=\"106\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">③送る（盗まれても開かない）</text><g data-s=\"4\" data-a=\"pop\"><circle cx=\"250\" cy=\"126\" r=\"6\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2.5\"/><path d=\"M256 126 L272 126 M267 126 L267 132 M271 126 L271 131\" stroke=\"var(--ng)\" stroke-width=\"2.5\" fill=\"none\"/></g><text x=\"200\" y=\"180\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"fade\">④Bが自分の秘密鍵で復号</text></svg>",
    "say": "秘密鍵は一度もネットワークを通らない。だから鍵の受け渡しの問題が起きない。"
   },
   {
    "title": "共テではこう間違える",
    "html": "<div class=\"sl-box ok\" data-s=\"1\" data-a=\"pop\"><b>受信者の公開鍵</b>で暗号化<br><b>受信者の秘密鍵</b>で復号</div><p class=\"sl-ng\" data-s=\"2\"><s>送信者（A）の公開鍵で暗号化する</s></p><p class=\"sl-ng\" data-s=\"3\"><s>受信者（B）の公開鍵で復号する</s> → 公開鍵では開けられない</p><p class=\"sl-note\" data-s=\"4\">選択肢は「だれの」「公開か秘密か」「暗号化か復号か」の3点をチェック。</p>",
    "say": "主語（だれの鍵か）がすり替わった選択肢がいちばん多い罠。"
   },
   {
    "title": "2つを比べる",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\"><b>共通鍵</b><br>同じ鍵で閉めて開ける<br>処理が速い<br>鍵を安全に渡すのが難しい</div><div class=\"sl-box acc\" data-s=\"2\" data-a=\"up\"><b>公開鍵</b><br>公開鍵で閉め秘密鍵で開ける<br>鍵を公開できる<br>処理に時間がかかる</div></div><p class=\"sl-note\" data-s=\"3\">両方の長所を組み合わせる方法は、次のレッスンで。</p>",
    "say": "速さなら共通鍵、鍵の渡しやすさなら公開鍵。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 平文→暗号化→暗号文→復号→平文。どちらも鍵を使う</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 共通鍵は同じ鍵。速いが鍵の受け渡しが課題</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 公開鍵は受信者の公開鍵で閉じ、受信者の秘密鍵で開く</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0174",
   "cn-0175",
   "cn-0180",
   "cn-0179",
   "cn-0209"
  ]
 },
 {
  "id": "L-net-keys",
  "area": "セキュリティ",
  "title": "鍵の数・ハイブリッド暗号・電子証明書",
  "tier": 4,
  "minutes": 7,
  "k": [
   "k-symmetric-key",
   "k-public-key",
   "k-ssl-tls",
   "k-digital-certificate"
  ],
  "prereq": [
   "L-net-cipher"
  ],
  "sims": [
   "sec-keys"
  ],
  "goal": "人数から必要な鍵の数を求め、ハイブリッド暗号方式の手順と電子証明書の役割を説明できる",
  "slides": [
   {
    "title": "鍵の数・ハイブリッド暗号・証明書",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">人数から必要な鍵の数を計算できる</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">ハイブリッド暗号方式の手順を並べられる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">認証局と電子証明書が何を防ぐか言える</div></div><p class=\"sl-note\">前回：共通鍵と公開鍵。今回は満点を狙うための応用。</p>",
    "say": "鍵の数は公式1つ。ただし「どの2人の間でも」という条件を読んでから使うこと。"
   },
   {
    "title": "共通鍵はペアごとに1本",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><line x1=\"160\" y1=\"18\" x2=\"290\" y2=\"80\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"160\" y1=\"18\" x2=\"160\" y2=\"142\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"1\" data-a=\"draw\"/><line x1=\"160\" y1=\"18\" x2=\"30\" y2=\"80\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"2\" data-a=\"draw\"/><line x1=\"290\" y1=\"80\" x2=\"160\" y2=\"142\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"2\" data-a=\"draw\"/><line x1=\"290\" y1=\"80\" x2=\"30\" y2=\"80\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"3\" data-a=\"draw\"/><line x1=\"160\" y1=\"142\" x2=\"30\" y2=\"80\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"3\" data-a=\"draw\"/><circle cx=\"160\" cy=\"18\" r=\"14\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"160\" y=\"23\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">A</text><circle cx=\"290\" cy=\"80\" r=\"14\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"290\" y=\"85\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">B</text><circle cx=\"160\" cy=\"142\" r=\"14\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"160\" y=\"147\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">C</text><circle cx=\"30\" cy=\"80\" r=\"14\" fill=\"var(--surface2)\" stroke=\"var(--ink2)\" stroke-width=\"2\"/><text x=\"30\" y=\"85\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">D</text><text x=\"280\" y=\"150\" font-size=\"20\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">6本</text></svg><p data-s=\"4\">条件：どの2人の間でも、ほかの人に読まれずに通信したい（共通鍵だけを使う）。4人なら、2人の組の数だけ鍵が要る。</p>",
    "say": "線1本が鍵1本。A-B の鍵を C が持っていたら C に読まれてしまうから、組ごとに別の鍵。",
    "sim": "sec-keys"
   },
   {
    "title": "人数が増えると急に増える",
    "html": "<div class=\"sl-formula\" data-s=\"1\" data-a=\"pop\">共通鍵の数 ＝ n(n−1) ÷ 2</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">5人 → <b data-a=\"count\" data-to=\"10\" data-s=\"2\">0</b>本</div><div class=\"sl-box\" data-s=\"3\">10人 → <b data-a=\"count\" data-to=\"45\" data-s=\"3\">0</b>本</div><div class=\"sl-box warn\" data-s=\"4\">41人 → <b data-a=\"count\" data-to=\"820\" data-s=\"4\">0</b>本</div></div><p class=\"sl-note\" data-s=\"5\">1人が残り n−1 人と組む。A-B と B-A は同じなので 2 で割る。</p>",
    "say": "10人で45本。人数が2倍になると鍵はおよそ4倍になる。"
   },
   {
    "title": "公開鍵方式の鍵の数",
    "html": "<div class=\"sl-formula\" data-s=\"1\" data-a=\"pop\">公開鍵方式：1人に1組（公開鍵＋秘密鍵）</div><svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g data-s=\"2\" data-a=\"fade\"><rect x=\"40\" y=\"12\" width=\"40\" height=\"80\" fill=\"var(--accent)\" opacity=\"0.8\"/><rect x=\"100\" y=\"57\" width=\"40\" height=\"35\" fill=\"var(--warm)\" opacity=\"0.8\"/><text x=\"60\" y=\"108\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">共通鍵</text><text x=\"120\" y=\"108\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">公開鍵</text><text x=\"60\" y=\"8\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\">45本</text><text x=\"120\" y=\"52\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\">20本</text></g><text x=\"235\" y=\"40\" font-size=\"12\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">10人のとき</text><text x=\"235\" y=\"64\" font-size=\"13\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">公開鍵は 2n 本</text><text x=\"235\" y=\"84\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">（n 組）</text></svg><p class=\"sl-note\" data-s=\"4\">問題が数えているのは「鍵の本数」か「鍵の組」か、を確かめる。</p>",
    "say": "10人なら公開鍵10本＋秘密鍵10本で20本。人数に比例して増えるだけ。"
   },
   {
    "title": "ハイブリッド暗号方式",
    "html": "<p>公開鍵は鍵の受け渡しに強いが遅い。共通鍵は速いが受け渡しが弱い。→ 両方使う。</p><div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">①共通鍵を作る</div><div class=\"sl-box\" data-s=\"2\">②データを共通鍵で暗号化（速い）</div><div class=\"sl-box acc\" data-s=\"3\">③共通鍵を受信者の公開鍵で暗号化して送る</div><div class=\"sl-box ok\" data-s=\"4\">④受信者は秘密鍵で共通鍵を取り出し、データを復号</div></div>",
    "say": "大きなデータは速い共通鍵で、小さな共通鍵だけを公開鍵で守る。https でも使われる考え方。"
   },
   {
    "title": "その公開鍵、本物？",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><circle cx=\"30\" cy=\"10\" r=\"9\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M17 36 q13 -20 26 0\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"30\" y=\"52\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Aさん</text></g><g><circle cx=\"290\" cy=\"10\" r=\"9\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2\"/><path d=\"M277 36 q13 -20 26 0\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2\"/><text x=\"290\" y=\"52\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Bさん</text></g><g data-s=\"1\" data-a=\"pop\"><circle cx=\"160\" cy=\"70\" r=\"9\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\"/><path d=\"M147 96 q13 -20 26 0\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\"/><text x=\"160\" y=\"112\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">なりすまし</text></g><g data-s=\"1\" data-a=\"pop\"><circle cx=\"178\" cy=\"64\" r=\"6\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2.5\"/><path d=\"M184 64 L200 64 M195 64 L195 70 M199 64 L199 69\" stroke=\"var(--ng)\" stroke-width=\"2.5\" fill=\"none\"/></g><path class=\"sl-ar\" d=\"M146 92 L56 40\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--ng)\" data-s=\"2\" data-a=\"draw\"/><text x=\"80\" y=\"96\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">「Bの公開鍵です」</text><g data-s=\"3\" data-a=\"pop\"><rect x=\"214\" y=\"96\" width=\"100\" height=\"34\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--ok)\" stroke-width=\"1.5\"/><text x=\"264.0\" y=\"117.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">認証局（CA）</text></g><path class=\"sl-ar\" d=\"M262 94 L290 60\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--ok)\" data-s=\"3\" data-a=\"draw\"/></svg><p data-s=\"4\">偽の公開鍵を配られると、暗号文を盗み読まれる。<span class=\"sl-key\">認証局</span>が「この公開鍵は本当に B のもの」と<span class=\"sl-key\">電子証明書</span>で証明する。</p>",
    "say": "公開鍵を「だれのものか」確かめる仕組みが必要。それが電子証明書。"
   },
   {
    "title": "https で守られること",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">https のサイト</div><div class=\"sl-box\" data-s=\"2\">証明書でサーバを確認</div><div class=\"sl-box ok\" data-s=\"3\">通信を暗号化（TLS）</div></div><p class=\"sl-ng\" data-s=\"4\"><s>https なら運営者が信頼できる店だと保証される</s></p><p class=\"sl-note\" data-s=\"5\">保証されるのは「通信の暗号化」と「証明書の相手と通信していること」。</p>",
    "say": "鍵マークは「盗み見されにくい道」の印。お店が誠実かどうかまでは分からない。"
   },
   {
    "title": "共テではこう間違える",
    "html": "<p class=\"sl-ng\" data-s=\"1\"><s>10人の共通鍵は 10×10＝100本</s> → n(n−1)÷2＝45</p><p class=\"sl-ng\" data-s=\"2\"><s>共通鍵を暗号文と同じメールで送る</s> → 鍵ごと盗まれる</p><p class=\"sl-ng\" data-s=\"3\"><s>全部を公開鍵で暗号化した方が速い</s> → 公開鍵は処理が遅い</p><p class=\"sl-note\" data-s=\"4\">条件「どの2人の間でも」「鍵の本数」を確かめてから計算。</p>",
    "say": "式を覚えていても、数えるものを取り違えると落とす。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 共通鍵は n(n−1)÷2 本、公開鍵は 2n 本（n 組）</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. ハイブリッド：データは共通鍵、共通鍵は公開鍵で守る</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 電子証明書で公開鍵の持ち主を確かめる</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0177",
   "cn-0213",
   "cn-0178",
   "cn-0210",
   "cn-0211",
   "cn-0182"
  ]
 },
 {
  "id": "L-net-sign",
  "area": "セキュリティ",
  "title": "ハッシュ値とデジタル署名",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-hash",
   "k-digital-signature",
   "s-crypto-role",
   "k-public-key"
  ],
  "prereq": [
   "L-net-cipher"
  ],
  "sims": [
   "sec-sign"
  ],
  "goal": "デジタル署名の作成・検証の手順と鍵を言え、署名で確かめられること・確かめられないことを判断できる",
  "slides": [
   {
    "title": "ハッシュとデジタル署名",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">ハッシュ値の性質を3つ言える</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">デジタル署名の作り方と確かめ方を順に言える</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">署名で分かること・分からないことを区別できる</div></div><p class=\"sl-note\">前回：公開鍵暗号。署名では鍵の使い方が逆になる。</p>",
    "say": "暗号化は「秘密にする」、署名は「本人と改ざんなしを示す」。目的が違うと鍵の向きも違う。"
   },
   {
    "title": "ハッシュ関数",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"10\" width=\"120\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"66.0\" y=\"29.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">練習は3時から</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"6\" y=\"80\" width=\"120\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"66.0\" y=\"99.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">練習は4時から</text></g><g><rect x=\"140\" y=\"30\" width=\"56\" height=\"60\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"168.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">ハッシュ</text><text x=\"168.0\" y=\"72.0\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">関数</text></g><path class=\"sl-ar\" d=\"M128 25 L138 45\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M198 50 L214 30\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"268\" y=\"28\" font-size=\"12\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"type\">daf127abf5…</text><path class=\"sl-ar\" d=\"M128 95 L138 75\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M198 70 L214 92\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"268\" y=\"98\" font-size=\"12\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"type\">7119d9f776…</text><text x=\"240\" y=\"124\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">1文字違うだけで全く別の値</text></svg><p class=\"sl-note\" data-s=\"3\">（SHA-256 という実在の関数の結果の先頭10文字）</p>",
    "say": "文書を入れると、決まった長さの「指紋」のような値が出てくる。",
    "sim": "sec-sign"
   },
   {
    "title": "ハッシュ値の3つの性質",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">同じ文書 → いつも同じ値</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">少しでも変わる → 大きく違う値</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">値から元の文書には戻せない</div></div><p class=\"sl-note\" data-s=\"4\">だから、値を比べれば改ざんに気づける。パスワードの保存にも使われる。</p>",
    "say": "戻せないから、ハッシュ値を見られても元の文は分からない。"
   },
   {
    "title": "署名を作る（送信者）",
    "html": "<svg viewBox=\"0 0 320 150\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><circle cx=\"30\" cy=\"10\" r=\"9\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><path d=\"M17 36 q13 -20 26 0\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2\"/><text x=\"30\" y=\"52\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Aさん</text></g><g><rect x=\"70\" y=\"6\" width=\"76\" height=\"28\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"108.0\" y=\"24.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">文書</text></g><path class=\"sl-ar\" d=\"M108 36 L108 54\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"pop\"><rect x=\"70\" y=\"56\" width=\"76\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"108.0\" y=\"73.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">ハッシュ値</text></g><g data-s=\"2\" data-a=\"pop\"><circle cx=\"160\" cy=\"70\" r=\"6\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2.5\"/><path d=\"M166 70 L182 70 M177 70 L177 76 M181 70 L181 75\" stroke=\"var(--ng)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"168\" y=\"90\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\">A秘密鍵</text></g><path class=\"sl-ar\" d=\"M148 70 L196 70\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"pop\"><rect x=\"198\" y=\"56\" width=\"70\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"2.5\"/><text x=\"233.0\" y=\"73.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">署名</text></g><path class=\"sl-ar\" d=\"M232 84 L232 104\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"pop\"><rect x=\"150\" y=\"106\" width=\"166\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"233.0\" y=\"125.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">文書＋署名 を送る</text></g></svg><p class=\"sl-note\" data-s=\"4\">①文書のハッシュ値 → ②送信者の秘密鍵で署名にする → ③文書と一緒に送る</p>",
    "say": "署名に使うのは「送信者の秘密鍵」。本人しか持っていないから、本人の印になる。"
   },
   {
    "title": "署名を確かめる（受信者）",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"6\" width=\"70\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--warm)\" stroke-width=\"1.5\"/><text x=\"41.0\" y=\"23.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">署名</text></g><g><rect x=\"6\" y=\"96\" width=\"70\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"41.0\" y=\"113.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">文書</text></g><g data-s=\"1\" data-a=\"pop\"><circle cx=\"90\" cy=\"20\" r=\"6\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"2.5\"/><path d=\"M96 20 L112 20 M107 20 L107 26 M111 20 L111 25\" stroke=\"var(--ok)\" stroke-width=\"2.5\" fill=\"none\"/><text x=\"98\" y=\"40\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\">A公開鍵</text></g><path class=\"sl-ar\" d=\"M116 19 L160 19\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"pop\"><rect x=\"162\" y=\"6\" width=\"86\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"205.0\" y=\"23.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">値①</text></g><path class=\"sl-ar\" d=\"M78 109 L160 109\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"118\" y=\"100\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">ハッシュ関数</text><g data-s=\"2\" data-a=\"pop\"><rect x=\"162\" y=\"96\" width=\"86\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"205.0\" y=\"113.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">値②</text></g><text x=\"205\" y=\"66\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">比べる</text><path d=\"M205 34 L205 52 M205 74 L205 94\" fill=\"none\" stroke=\"var(--ink2)\" stroke-width=\"2\" data-s=\"3\" data-a=\"draw\"/><text x=\"286\" y=\"62\" font-size=\"12\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">一致</text><text x=\"286\" y=\"78\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"fade\">→改ざんなし</text><text x=\"286\" y=\"92\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"fade\">＆Aが作った</text></svg>",
    "say": "送信者の公開鍵で署名を戻した値と、届いた文書から作った値。2つが一致すればOK。"
   },
   {
    "title": "鍵の使い方を比べる",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\"><b>暗号化</b>（秘密にする）<br>受信者の公開鍵で閉じる<br>受信者の秘密鍵で開く</div><div class=\"sl-box acc\" data-s=\"2\" data-a=\"up\"><b>署名</b>（本人だと示す）<br>送信者の秘密鍵で作る<br>送信者の公開鍵で確かめる</div></div><p class=\"sl-note\" data-s=\"3\">目的が違うから、使う人と鍵の向きが逆になる。</p>",
    "say": "この表をそのまま頭に入れておけば、空欄補充はすぐ埋まる。"
   },
   {
    "title": "署名で分かること・分からないこと",
    "html": "<p>値が一致しなかったら…</p><div class=\"sl-flow v\"><div class=\"sl-box warn\" data-s=\"1\">文書が途中で書き換えられた</div><div class=\"sl-box warn\" data-s=\"2\">または A の秘密鍵で作られていない（なりすまし）</div></div><p data-s=\"3\">署名だけでは防げないこと：</p><p class=\"sl-ng\" data-s=\"3\"><s>内容を盗み見されない</s> → 文書は暗号化されていない</p><p class=\"sl-note\" data-s=\"4\">見られたくないなら、署名に加えて暗号化も使う。</p>",
    "say": "署名が守るのは「改ざん」と「なりすまし」。「盗み見」は暗号化の役目。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<p>場面：改ざんがないことと作成者本人であることを確かめたい。内容は見られてもよい。</p><div class=\"sl-box ok\" data-s=\"1\" data-a=\"pop\">→ <b>デジタル署名</b>だけで十分</div><p class=\"sl-ng\" data-s=\"2\"><s>ハッシュ値だけを一緒に送る</s> → 文書と値の両方を差し替えられる</p><p class=\"sl-ng\" data-s=\"3\"><s>受信者の公開鍵で署名を作る</s> → 送信者の秘密鍵</p><p class=\"sl-note\" data-s=\"4\">見られてもよいかで、暗号化の要否が決まる。</p>",
    "say": "何を確かめたいか、何は気にしなくてよいか。条件を読んでから方法を選ぶ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. ハッシュ値：同じ文書→同じ値、少しの変化で大きく変わる、戻せない</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 署名は送信者の秘密鍵で作り、送信者の公開鍵で確かめる</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 署名は改ざん・なりすましを見抜く。盗み見は防がない</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0183",
   "cn-0187",
   "cn-0185",
   "cn-0186",
   "cn-0189",
   "cn-0212"
  ]
 },
 {
  "id": "L-net-auth",
  "area": "セキュリティ",
  "title": "認証の要素と多要素認証・パスワードの強さ",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-authentication",
   "k-auth-knowledge",
   "k-auth-possession",
   "k-auth-biometric",
   "k-two-factor",
   "s-auth-classify",
   "k-strong-password",
   "s-password-strength",
   "k-access-right"
  ],
  "prereq": [],
  "sims": [
   "sec-auth",
   "sec-access"
  ],
  "goal": "認証方法を知識・所持・生体に分類して多要素認証か判定し、パスワードの組合せ数を計算して強さを比べられる",
  "slides": [
   {
    "title": "認証とパスワード",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">認証の3要素（知識・所持・生体）に分類できる</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">多要素認証になっているか判定できる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">パスワードの組合せ数を計算して強さを比べられる</div></div><p class=\"sl-note\">「本人かどうか」を確かめる仕組み。身近な例で問われる。</p>",
    "say": "分類の問題と、組合せ数の計算問題。両方とも型が決まっている。"
   },
   {
    "title": "認証の3つの要素",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>知識</b><br>知っていること<br><span class='sl-note'>パスワード・暗証番号・秘密の質問</span></div><div class=\"sl-box acc\" data-s=\"2\"><b>所持</b><br>持っているもの<br><span class='sl-note'>スマホに届くコード・ICカード</span></div><div class=\"sl-box warn\" data-s=\"3\"><b>生体</b><br>体の特徴<br><span class='sl-note'>指紋・顔・静脈</span></div></div><p class=\"sl-note\" data-s=\"4\">認証＝利用しようとしている人が本人かどうかを確かめること。</p>",
    "say": "「知っている」「持っている」「その人自身」。どれに当たるかで分類する。",
    "sim": "sec-auth"
   },
   {
    "title": "多要素認証とは",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">パスワード（知識）</div><div class=\"sl-box ok\" data-s=\"2\">＋ スマホのコード（所持）</div></div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"pop\">種類が違う → <b>二要素認証</b></div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"3\">パスワード（知識）</div><div class=\"sl-box warn\" data-s=\"3\">＋ 秘密の質問（知識）</div></div><div class=\"sl-box warn\" data-s=\"4\" data-a=\"pop\">同じ種類 → <b>二要素ではない</b></div>",
    "say": "数ではなく「種類」が2つ以上あるか。知識＋知識は、何回聞いても1要素。"
   },
   {
    "title": "二要素だと何がうれしい？",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><circle cx=\"30\" cy=\"30\" r=\"9\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\"/><path d=\"M17 56 q13 -20 26 0\" fill=\"none\" stroke=\"var(--ng)\" stroke-width=\"2\"/><text x=\"30\" y=\"72\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">攻撃者</text></g><g><rect x=\"90\" y=\"20\" width=\"80\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"130.0\" y=\"39.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">パスワード</text></g><text x=\"130\" y=\"72\" font-size=\"16\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"pop\">○</text><text x=\"130\" y=\"92\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">盗まれた</text><path class=\"sl-ar\" d=\"M60 40 L88 36\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g><rect x=\"200\" y=\"20\" width=\"110\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--ok)\" stroke-width=\"2\"/><text x=\"255.0\" y=\"39.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">スマホのコード</text></g><path class=\"sl-ar\" d=\"M172 36 L198 36\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"255\" y=\"76\" font-size=\"24\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"2\" data-a=\"pop\">×</text><text x=\"255\" y=\"104\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">スマホがないので</text><text x=\"255\" y=\"118\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">ログインできない</text></svg>",
    "say": "パスワードが漏れても、もう1つの種類の要素がなければ突破できない。"
   },
   {
    "title": "生体認証の特徴",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box ok\" data-s=\"1\"><b>生体認証の長所</b><br>忘れない・貸し借りできない</div><div class=\"sl-box warn\" data-s=\"2\"><b>注意点</b><br>変更できない<br>本人でも失敗することがある</div></div><p class=\"sl-note\" data-s=\"3\">例：顔認証に失敗したら暗証番号で解除できる → 便利だが、暗証番号が弱いとそこが弱点。</p>",
    "say": "指紋は盗まれても変えられない。だからほかの方法と組み合わせることが多い。"
   },
   {
    "title": "パスワードの強さ＝組合せ数",
    "html": "<p>組合せ数 ＝ 使える文字の種類 の 桁数 乗</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">数字4桁<br>10<sup>4</sup>＝<b data-a=\"count\" data-to=\"10000\" data-s=\"1\">0</b>通り</div><div class=\"sl-box acc\" data-s=\"2\">数字6桁<br>10<sup>6</sup>＝<b data-a=\"count\" data-to=\"1000000\" data-s=\"2\">0</b>通り</div></div><div class=\"sl-big\" data-s=\"3\" data-a=\"pop\">2桁増やすと 100倍</div><p class=\"sl-note\" data-s=\"4\">桁を1つ増やすごとに「種類の数」倍になる（足し算ではない）。</p>",
    "say": "総当たりで全部試すのにかかる回数が、組合せ数。多いほど破られにくい。"
   },
   {
    "title": "文字の種類を増やすと",
    "html": "<p>条件：6文字。英小文字だけ（26種類）→ 英大小文字＋数字（62種類）</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">26<sup>6</sup> ≒ 3.1億</div><div class=\"sl-box acc\" data-s=\"2\">62<sup>6</sup> ≒ 568億</div></div><div class=\"sl-big\" data-s=\"3\" data-a=\"pop\">約184倍</div><p class=\"sl-note\" data-s=\"4\">文字の種類を増やすのも、桁を増やすのも効く。</p>",
    "say": "62÷26 は約2.4倍だけど、それが6回掛かるので約184倍になる。"
   },
   {
    "title": "使い回しの危険",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"10\" y=\"10\" width=\"90\" height=\"30\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--ng)\" stroke-width=\"1.5\"/><text x=\"55.0\" y=\"29.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サービスX</text></g><text x=\"55\" y=\"58\" font-size=\"12\" fill=\"var(--ng)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"pulse\">流出！</text><g><rect x=\"220\" y=\"6\" width=\"90\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"265.0\" y=\"23.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サービスY</text></g><g><rect x=\"220\" y=\"46\" width=\"90\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"265.0\" y=\"63.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">サービスZ</text></g><g><rect x=\"220\" y=\"86\" width=\"90\" height=\"26\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"265.0\" y=\"103.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">SNS</text></g><path class=\"sl-ar\" d=\"M102 25 L218 19\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--ng)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M102 28 L218 58\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--ng)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M102 31 L218 98\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--ng)\" data-s=\"3\" data-a=\"draw\"/></svg><p data-s=\"4\">同じパスワードを使い回すと、1か所の流出でほかのサービスにも入られる。</p>",
    "say": "強いパスワードでも、使い回したら1か所の流出で全部危なくなる。"
   },
   {
    "title": "認証とアクセス権は別のこと",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\"><b>認証</b><br>本人かどうかを確かめる</div><div class=\"sl-box acc\" data-s=\"2\" data-a=\"up\"><b>アクセス制御（認可）</b><br>本人に何をしてよいか決める<br>（読む・書く・消す）</div></div><p class=\"sl-note\" data-s=\"3\">ログインできても、成績ファイルを書き換えられるとは限らない。</p>",
    "say": "門を通れるか（認証）と、中のどの部屋に入れるか（アクセス権）は別。",
    "sim": "sec-access"
   },
   {
    "title": "共テではこう間違える",
    "html": "<p class=\"sl-ng\" data-s=\"1\"><s>パスワード＋秘密の質問＝二要素認証</s> → どちらも知識</p><p class=\"sl-ng\" data-s=\"2\"><s>4桁→6桁で組合せ数は 1.5倍</s> → 10<sup>2</sup>＝100倍</p><p class=\"sl-ng\" data-s=\"3\"><s>二要素ならパスワードが漏れても気にしなくてよい</s> → すぐ変更する</p><p class=\"sl-note\" data-s=\"4\">分類は「種類」、強さは「掛け算」で考える。</p>",
    "say": "とくに「二要素かどうか」は会話文の中で何度も問われている。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 認証の要素は知識・所持・生体。種類が2つ以上で多要素</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 組合せ数＝種類<sup>桁数</sup>。桁や種類を増やすと掛け算で増える</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 認証（本人確認）とアクセス権（何をしてよいか）は別</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "cn-0167",
   "cn-0168",
   "cn-0171",
   "cn-0172",
   "cn-0169",
   "cn-0166"
  ]
 },
 {
  "id": "L-net-db",
  "area": "データベース・システム",
  "title": "リレーショナルデータベースと主キー",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-database",
   "k-dbms",
   "k-rdb",
   "k-db-key",
   "k-normalization",
   "k-record-format"
  ],
  "prereq": [],
  "sims": [
   "db-relational"
  ],
  "goal": "表・レコード・フィールド・主キーを使って表の構造を説明し、表を分ける理由を言える",
  "slides": [
   {
    "title": "データベースと主キー",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">表・レコード・フィールドの言葉を使える</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">主キーを選べる（重複しない列）</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">表を分ける理由を説明できる</div></div><p class=\"sl-note\">このあと「選択・射影・結合」で表を操作する。その準備。</p>",
    "say": "表の「行」と「列」を正しく呼べるだけで、選択肢の半分は読めるようになる。"
   },
   {
    "title": "データベースとは",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">大量のデータを整理して保存</div><div class=\"sl-box\" data-s=\"2\">検索・追加・更新がしやすい</div><div class=\"sl-box acc\" data-s=\"3\">DBMS が管理<br><span class='sl-note'>同時更新の調整・矛盾の防止・アクセス権</span></div></div><p class=\"sl-note\" data-s=\"4\">例：2人が同時に最後の1席を買おうとしても、DBMS が順番に処理して二重に売らない。</p>",
    "say": "データベースを管理するソフトが DBMS。同時に使われても矛盾しないようにしてくれる。"
   },
   {
    "title": "表・レコード・フィールド",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><text x=\"20\" y=\"25\" font-size=\"11\" fill=\"var(--ink2)\">生徒表</text><rect x=\"20\" y=\"30\" width=\"180\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"44.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"115.0\" y=\"44.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">氏名</text><text x=\"175.0\" y=\"44.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">組</text><g><rect x=\"20\" y=\"50\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"64.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"115.0\" y=\"64.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text><text x=\"175.0\" y=\"64.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><g><rect x=\"20\" y=\"70\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"84.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"115.0\" y=\"84.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">井上</text><text x=\"175.0\" y=\"84.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">2</text></g><g><rect x=\"20\" y=\"90\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"104.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S03</text><text x=\"115.0\" y=\"104.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">上田</text><text x=\"175.0\" y=\"104.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g></g><rect x=\"18\" y=\"49\" width=\"184\" height=\"22\" rx=\"3\" fill=\"none\" stroke=\"var(--warm)\" stroke-width=\"2.5\" data-s=\"1\" data-a=\"pop\"/><path class=\"sl-ar\" d=\"M204 60 L236 60\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"276\" y=\"64\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">レコード（行）</text><rect x=\"149\" y=\"28\" width=\"52\" height=\"84\" rx=\"3\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"2\" data-a=\"pop\"/><path class=\"sl-ar\" d=\"M176 114 L230 124\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"276\" y=\"128\" font-size=\"11\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">フィールド（列）</text></svg><p data-s=\"3\"><span class=\"sl-key\">リレーショナルデータベース</span>：データを表で管理し、表どうしを共通の列で関連づける。</p>",
    "say": "1行が1件分のデータ（レコード）。1列が1つの項目（フィールド）。",
    "sim": "db-relational"
   },
   {
    "title": "主キー＝1行を1つに決める列",
    "html": "<svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"20\" y=\"24\" width=\"180\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"115.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">氏名</text><text x=\"175.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">組</text><g><rect x=\"20\" y=\"44\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"115.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text><text x=\"175.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><g><rect x=\"20\" y=\"64\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"115.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">井上</text><text x=\"175.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">2</text></g><g><rect x=\"20\" y=\"84\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S03</text><text x=\"115.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">上田</text><text x=\"175.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><g><rect x=\"20\" y=\"104\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"118.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S04</text><text x=\"115.0\" y=\"118.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text><text x=\"175.0\" y=\"118.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">3</text></g><rect x=\"21\" y=\"22\" width=\"58\" height=\"104\" rx=\"3\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"1\" data-a=\"pop\"/></g><text x=\"262\" y=\"44\" font-size=\"12\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">生徒ID</text><text x=\"262\" y=\"60\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">重複しない→主キー</text><rect x=\"80\" y=\"44\" width=\"70\" height=\"20\" fill=\"var(--ng)\" opacity=\"0.2\" data-s=\"2\" data-a=\"fade\"/><rect x=\"80\" y=\"104\" width=\"70\" height=\"20\" fill=\"var(--ng)\" opacity=\"0.2\" data-s=\"2\" data-a=\"fade\"/><text x=\"262\" y=\"90\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">氏名は同じ人がいる</text><text x=\"262\" y=\"106\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">→主キーにできない</text></svg><p data-s=\"3\"><span class=\"sl-key\">主キー</span>：その値で1行を1つに決められる列。値が重複しない。</p>",
    "say": "同姓同名がありうる氏名や、同じ値が出る点数は主キーに向かない。"
   },
   {
    "title": "1列で決まらないとき",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"20\" y=\"20\" width=\"170\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"110.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">科目</text><text x=\"165.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">点数</text><g><rect x=\"20\" y=\"40\" width=\"170\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"110.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">数学</text><text x=\"165.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">70</text></g><g><rect x=\"20\" y=\"60\" width=\"170\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"110.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">国語</text><text x=\"165.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">82</text></g><g><rect x=\"20\" y=\"80\" width=\"170\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"50.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"110.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">数学</text><text x=\"165.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">65</text></g><rect x=\"21\" y=\"18\" width=\"58\" height=\"84\" rx=\"3\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"1\" data-a=\"pop\"/><rect x=\"81\" y=\"18\" width=\"58\" height=\"84\" rx=\"3\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"2\" data-a=\"pop\"/></g><text x=\"256\" y=\"40\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">生徒IDだけ→重複</text><text x=\"256\" y=\"58\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">科目だけ→重複</text><text x=\"256\" y=\"88\" font-size=\"12\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">2列の組で</text><text x=\"256\" y=\"104\" font-size=\"12\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">1行に決まる</text></svg><p class=\"sl-note\" data-s=\"4\">このように複数の列を組み合わせたキーを 複合キー という。</p>",
    "say": "1つの列では決まらなくても、組み合わせれば決まることがある。"
   },
   {
    "title": "なぜ表を分けるの？",
    "html": "<svg viewBox=\"0 0 320 150\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><text x=\"8\" y=\"15\" font-size=\"11\" fill=\"var(--ink2)\">1つの表に全部書くと…</text><rect x=\"8\" y=\"20\" width=\"194\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">貸出</text><text x=\"72.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"109.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">氏名</text><text x=\"144.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">組</text><text x=\"182.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">本</text><g><rect x=\"8\" y=\"40\" width=\"194\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L1</text><text x=\"72.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"109.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text><text x=\"144.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><text x=\"182.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B2</text></g><g><rect x=\"8\" y=\"60\" width=\"194\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L2</text><text x=\"72.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"109.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text><text x=\"144.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text><text x=\"182.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B1</text></g><g><rect x=\"8\" y=\"80\" width=\"194\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L3</text><text x=\"72.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"109.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">井上</text><text x=\"144.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">2</text><text x=\"182.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B2</text></g></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"92\" y=\"40\" width=\"34\" height=\"40\" fill=\"var(--warm)\" opacity=\"0.25\"/></g><text x=\"250\" y=\"50\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">同じ氏名・組を</text><text x=\"250\" y=\"64\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">何度も書く</text><text x=\"250\" y=\"100\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">組が変わったら</text><text x=\"250\" y=\"114\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">全行を直さないと</text><text x=\"250\" y=\"128\" font-size=\"11\" fill=\"var(--ng)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">食い違いが起きる</text></svg><p data-s=\"3\">→ 生徒の情報は生徒表に1回だけ書き、貸出表には生徒ID だけを書く。</p>",
    "say": "同じ情報をあちこちに書くと、直し忘れで矛盾が生まれる。1か所に1回だけ書くのがコツ。"
   },
   {
    "title": "共通の列で表をつなぐ",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><text x=\"6\" y=\"19\" font-size=\"11\" fill=\"var(--ink2)\">貸出表</text><rect x=\"6\" y=\"24\" width=\"126\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"26.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">貸出</text><text x=\"71.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"114.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">本</text><g><rect x=\"6\" y=\"44\" width=\"126\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"26.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L1</text><text x=\"71.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"114.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B2</text></g><g><rect x=\"6\" y=\"64\" width=\"126\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"26.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L2</text><text x=\"71.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"114.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B1</text></g><g><rect x=\"6\" y=\"84\" width=\"126\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"26.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L3</text><text x=\"71.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"114.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B2</text></g></g><g><text x=\"186\" y=\"19\" font-size=\"11\" fill=\"var(--ink2)\">生徒表</text><rect x=\"186\" y=\"24\" width=\"130\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"211.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"261.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">氏名</text><text x=\"301.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">組</text><g><rect x=\"186\" y=\"44\" width=\"130\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"211.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"261.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text><text x=\"301.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><g><rect x=\"186\" y=\"64\" width=\"130\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"211.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"261.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">井上</text><text x=\"301.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">2</text></g></g><path class=\"sl-ar\" d=\"M134 54 L186 54\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M134 74 L186 56\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M134 94 L186 74\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"3\" data-a=\"draw\"/><text x=\"160\" y=\"132\" font-size=\"12\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"up\">共通の列（生徒ID）でつながる</text></svg>",
    "say": "貸出表の生徒ID から、生徒表の同じ ID の行をたどれば氏名が分かる。"
   },
   {
    "title": "横持ちと縦持ち",
    "html": "<svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><text x=\"6\" y=\"19\" font-size=\"11\" fill=\"var(--ink2)\">クロス表（横持ち）</text><rect x=\"6\" y=\"24\" width=\"120\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"26.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">店</text><text x=\"66.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">4月</text><text x=\"106.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">5月</text><g><rect x=\"6\" y=\"44\" width=\"120\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"26.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">X</text><text x=\"66.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">3</text><text x=\"106.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">5</text></g><g><rect x=\"6\" y=\"64\" width=\"120\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"26.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Y</text><text x=\"66.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">2</text><text x=\"106.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">4</text></g></g><path class=\"sl-ar\" d=\"M132 54 L160 54\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g><text x=\"170\" y=\"19\" font-size=\"11\" fill=\"var(--ink2)\">レコード形式（縦持ち）</text><rect x=\"170\" y=\"24\" width=\"130\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"190.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">店</text><text x=\"230.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">月</text><text x=\"275.0\" y=\"38.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">販売数</text><g data-s=\"1\" data-a=\"left\"><rect x=\"170\" y=\"44\" width=\"130\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"190.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">X</text><text x=\"230.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">4月</text><text x=\"275.0\" y=\"58.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">3</text></g><g data-s=\"2\" data-a=\"left\"><rect x=\"170\" y=\"64\" width=\"130\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"190.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">X</text><text x=\"230.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">5月</text><text x=\"275.0\" y=\"78.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">5</text></g><g data-s=\"3\" data-a=\"left\"><rect x=\"170\" y=\"84\" width=\"130\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"190.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Y</text><text x=\"230.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">4月</text><text x=\"275.0\" y=\"98.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">2</text></g><g data-s=\"4\" data-a=\"left\"><rect x=\"170\" y=\"104\" width=\"130\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"190.0\" y=\"118.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">Y</text><text x=\"230.0\" y=\"118.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">5月</text><text x=\"275.0\" y=\"118.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">4</text></g></g></svg><p class=\"sl-note\" data-s=\"4\">1行に1件の記録にすると、月が増えても行を足すだけ。選択や集計もしやすい。</p>",
    "say": "横に広がる表を、1件ずつ縦に並べ直す。行の数＝値の個数になる。"
   },
   {
    "title": "共テではこう間違える",
    "html": "<p class=\"sl-ng\" data-s=\"1\"><s>主キーは氏名や点数の列</s> → 値が重複しない列</p><p class=\"sl-ng\" data-s=\"2\"><s>表を分けると結合が要らなくなる</s> → 分けた表は結合して使う</p><p class=\"sl-ng\" data-s=\"3\"><s>1つの表にまとめれば食い違いは起きない</s> → 同じ情報を何度も書くと起きる</p><p class=\"sl-note\" data-s=\"4\">資料の表に書いてある値だけで、重複するかを確かめる。</p>",
    "say": "主キーは「資料の表で実際に重複していないか」を確かめて選ぶ。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 表の行＝レコード、列＝フィールド</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 主キー＝重複しない列（または列の組）で1行を決める</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 同じ情報は1つの表に1回だけ書き、IDでつなぐ</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "sm-0176",
   "sm-0177",
   "sm-0224",
   "sm-0178",
   "sm-0182",
   "sm-0327"
  ]
 },
 {
  "id": "L-net-dbops",
  "area": "データベース・システム",
  "title": "表の操作：選択・射影・結合",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-relational-ops",
   "s-relational-ops",
   "s-db-join",
   "k-db-key"
  ],
  "prereq": [
   "L-net-db"
  ],
  "sims": [
   "db-relational"
  ],
  "goal": "選択・射影・結合を区別し、組み合わせて目的の結果の表とその行数を求められる",
  "slides": [
   {
    "title": "選択・射影・結合",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">選択（行）と射影（列）を区別できる</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">共通の列で2つの表を結合できる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">3つの操作を組み合わせて、ほしい結果の表を作れる</div></div><p class=\"sl-note\">前回：表と主キー。今回はその表を操作する。</p>",
    "say": "行を選ぶのが選択、列を選ぶのが射影。ここだけは取り違えないように。"
   },
   {
    "title": "3つの操作",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box acc\" data-s=\"1\"><b>選択</b><br>条件に合う<b>行</b>を取り出す</div><div class=\"sl-box\" data-s=\"2\"><b>射影</b><br>必要な<b>列</b>を取り出す</div><div class=\"sl-box ok\" data-s=\"3\"><b>結合</b><br>共通の列で表をつなぐ</div></div><p class=\"sl-note\" data-s=\"4\">「選択＝横の帯」「射影＝縦の帯」と図で覚える。</p>",
    "say": "操作の名前は3つだけ。図の帯の向きで覚えよう。",
    "sim": "db-relational"
   },
   {
    "title": "選択＝行を取り出す",
    "html": "<p>貸出表から「返却＝未」の行を選択する。</p><svg viewBox=\"0 0 320 150\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"40\" y=\"20\" width=\"220\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"65.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">貸出</text><text x=\"120.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"175.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">本</text><text x=\"230.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">返却</text><g><rect x=\"40\" y=\"40\" width=\"220\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"65.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L1</text><text x=\"120.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"175.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B2</text><text x=\"230.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">済</text></g><g><rect x=\"40\" y=\"60\" width=\"220\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"65.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L2</text><text x=\"120.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S03</text><text x=\"175.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B1</text><text x=\"230.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">未</text></g><g><rect x=\"40\" y=\"80\" width=\"220\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"65.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L3</text><text x=\"120.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"175.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B2</text><text x=\"230.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">未</text></g><g><rect x=\"40\" y=\"100\" width=\"220\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"65.0\" y=\"114.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L4</text><text x=\"120.0\" y=\"114.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"175.0\" y=\"114.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B1</text><text x=\"230.0\" y=\"114.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">未</text></g><rect x=\"38\" y=\"61\" width=\"224\" height=\"18\" rx=\"3\" fill=\"var(--warm)\" opacity=\"0.25\" data-s=\"1\" data-a=\"fade\"/><rect x=\"38\" y=\"81\" width=\"224\" height=\"18\" rx=\"3\" fill=\"var(--warm)\" opacity=\"0.25\" data-s=\"2\" data-a=\"fade\"/><rect x=\"38\" y=\"101\" width=\"224\" height=\"18\" rx=\"3\" fill=\"var(--warm)\" opacity=\"0.25\" data-s=\"3\" data-a=\"fade\"/></g><text x=\"160\" y=\"142\" font-size=\"13\" fill=\"var(--warm)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"4\" data-a=\"pop\">→ 3行が残る</text></svg>",
    "say": "1行ずつ条件に当てはめる。当てはまる行だけを残す。"
   },
   {
    "title": "射影＝列を取り出す",
    "html": "<p>生徒表から「氏名」「組」の列を射影する。</p><svg viewBox=\"0 0 320 125\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"60\" y=\"14\" width=\"180\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"90.0\" y=\"28.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"150.0\" y=\"28.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">氏名</text><text x=\"210.0\" y=\"28.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">組</text><g><rect x=\"60\" y=\"34\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"90.0\" y=\"48.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"150.0\" y=\"48.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text><text x=\"210.0\" y=\"48.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><g><rect x=\"60\" y=\"54\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"90.0\" y=\"68.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"150.0\" y=\"68.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">井上</text><text x=\"210.0\" y=\"68.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">2</text></g><g><rect x=\"60\" y=\"74\" width=\"180\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"90.0\" y=\"88.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S03</text><text x=\"150.0\" y=\"88.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">上田</text><text x=\"210.0\" y=\"88.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><rect x=\"121\" y=\"12\" width=\"58\" height=\"84\" rx=\"3\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"1\" data-a=\"pop\"/><rect x=\"181\" y=\"12\" width=\"58\" height=\"84\" rx=\"3\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.5\" data-s=\"1\" data-a=\"pop\"/></g><text x=\"160\" y=\"118\" font-size=\"12\" fill=\"var(--accent)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">行の数は変わらず、列だけ減る</text></svg><p class=\"sl-note\" data-s=\"3\">条件に「重複をまとめる」とあれば、同じ行は1つにする。</p>",
    "say": "縦の帯を切り出す。行は減らない。"
   },
   {
    "title": "結合＝共通の列でつなぐ",
    "html": "<p>貸出表と生徒表を「生徒ID」で結合する。</p><svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"4\" y=\"20\" width=\"114\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"22.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">貸出</text><text x=\"64.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"103.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">本</text><g><rect x=\"4\" y=\"40\" width=\"114\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"22.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L1</text><text x=\"64.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"103.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B2</text></g><g><rect x=\"4\" y=\"60\" width=\"114\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"22.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L2</text><text x=\"64.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S03</text><text x=\"103.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B1</text></g><g><rect x=\"4\" y=\"80\" width=\"114\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"22.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L3</text><text x=\"64.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"103.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B2</text></g><g><rect x=\"4\" y=\"100\" width=\"114\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"22.0\" y=\"114.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L4</text><text x=\"64.0\" y=\"114.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"103.0\" y=\"114.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">B1</text></g></g><g><rect x=\"196\" y=\"20\" width=\"118\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"220.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"264.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">氏名</text><text x=\"299.0\" y=\"34.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">組</text><g><rect x=\"196\" y=\"40\" width=\"118\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"220.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"264.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text><text x=\"299.0\" y=\"54.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g><g><rect x=\"196\" y=\"60\" width=\"118\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"220.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"264.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">井上</text><text x=\"299.0\" y=\"74.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">2</text></g><g><rect x=\"196\" y=\"80\" width=\"118\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"220.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S03</text><text x=\"264.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">上田</text><text x=\"299.0\" y=\"94.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">1</text></g></g><path class=\"sl-ar\" d=\"M118 50 L194 50\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M118 70 L194 90\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M118 90 L194 70\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"3\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M118 110 L194 52\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"4\" data-a=\"draw\"/></svg><p class=\"sl-note\" data-s=\"5\">各行の生徒ID と同じ値の行を、もう一方の表から探してくっつける。</p>",
    "say": "1行ずつ、生徒ID が同じ相手を探す。S01 は2回借りているので2回つながる。"
   },
   {
    "title": "組み合わせて使う",
    "html": "<p>ほしいもの：本 B2 を借りた生徒の氏名</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">①選択<br>本＝B2 の行</div><div class=\"sl-box\" data-s=\"2\">②結合<br>生徒IDで生徒表と</div><div class=\"sl-box ok\" data-s=\"3\">③射影<br>氏名の列</div></div><div class=\"sl-big\" data-s=\"4\" data-a=\"pop\">青木・井上</div>",
    "say": "条件をしぼって（選択）、情報をつないで（結合）、見たい列だけ（射影）。"
   },
   {
    "title": "結果の表を作ってみる",
    "html": "<p>ほしいもの：まだ返却していない生徒の氏名（重複なし）</p><svg viewBox=\"0 0 320 130\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"10\" y=\"18\" width=\"126\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"32.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">貸出</text><text x=\"75.0\" y=\"32.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"118.0\" y=\"32.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">返却</text><g opacity=\"0.35\"><rect x=\"10\" y=\"38\" width=\"126\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"52.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L1</text><text x=\"75.0\" y=\"52.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"118.0\" y=\"52.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">済</text></g><g><rect x=\"10\" y=\"58\" width=\"126\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"72.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L2</text><text x=\"75.0\" y=\"72.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S03</text><text x=\"118.0\" y=\"72.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">未</text></g><g><rect x=\"10\" y=\"78\" width=\"126\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"92.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L3</text><text x=\"75.0\" y=\"92.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"118.0\" y=\"92.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">未</text></g><g><rect x=\"10\" y=\"98\" width=\"126\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"30.0\" y=\"112.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">L4</text><text x=\"75.0\" y=\"112.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"118.0\" y=\"112.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">未</text></g><rect x=\"8\" y=\"59\" width=\"130\" height=\"18\" rx=\"3\" fill=\"var(--warm)\" opacity=\"0.25\" data-s=\"1\" data-a=\"fade\"/><rect x=\"8\" y=\"79\" width=\"130\" height=\"18\" rx=\"3\" fill=\"var(--warm)\" opacity=\"0.25\" data-s=\"1\" data-a=\"fade\"/><rect x=\"8\" y=\"99\" width=\"130\" height=\"18\" rx=\"3\" fill=\"var(--warm)\" opacity=\"0.25\" data-s=\"1\" data-a=\"fade\"/></g><path class=\"sl-ar\" d=\"M140 70 L170 70\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g><rect x=\"180\" y=\"18\" width=\"112\" height=\"20\" fill=\"var(--surface2)\" stroke=\"var(--line)\"/><text x=\"208.0\" y=\"32.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">生徒ID</text><text x=\"264.0\" y=\"32.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\">氏名</text><g data-s=\"2\" data-a=\"left\"><rect x=\"180\" y=\"38\" width=\"112\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"208.0\" y=\"52.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S03</text><text x=\"264.0\" y=\"52.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">上田</text></g><g data-s=\"2\" data-a=\"left\"><rect x=\"180\" y=\"58\" width=\"112\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"208.0\" y=\"72.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S02</text><text x=\"264.0\" y=\"72.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">井上</text></g><g data-s=\"3\" data-a=\"left\"><rect x=\"180\" y=\"78\" width=\"112\" height=\"20\" fill=\"none\" stroke=\"var(--line)\"/><text x=\"208.0\" y=\"92.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">S01</text><text x=\"264.0\" y=\"92.0\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\">青木</text></g></g></svg><p class=\"sl-note\" data-s=\"4\">条件「重複なし」があるので、同じ生徒は1回だけ並べる。</p>",
    "say": "選択で3行に、結合で氏名が付く。最後に同じ人をまとめる。"
   },
   {
    "title": "共テではこう間違える",
    "html": "<p class=\"sl-ng\" data-s=\"1\"><s>条件に合う行を取り出す＝射影</s> → それは選択</p><p class=\"sl-ng\" data-s=\"2\"><s>氏名の列で表を結合する</s> → 同姓同名がありうる。ID で結合</p><p class=\"sl-ng\" data-s=\"3\"><s>結合すると行の数は必ず減る</s> → 1対多なら増えることもある</p><p class=\"sl-note\" data-s=\"4\">操作の順と、結果の行数を問う形が多い。</p>",
    "say": "結果の行数は、1行ずつ手で確かめるのがいちばん確実。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 選択＝行、射影＝列を取り出す</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 結合＝共通の列（ID）で表をつなぐ</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 選択→結合→射影の順に組み合わせて結果を作る</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "sm-0179",
   "sm-0225",
   "sm-0228",
   "sm-0180",
   "sm-0181",
   "sm-0226"
  ]
 },
 {
  "id": "L-net-system",
  "area": "データベース・システム",
  "title": "情報システムの流れ図を読む",
  "tier": 1,
  "minutes": 6,
  "k": [
   "k-info-system",
   "k-data-flow-design",
   "s-system-flow",
   "c-system-design",
   "k-pos",
   "k-ecommerce",
   "k-cloud"
  ],
  "prereq": [],
  "sims": [],
  "goal": "情報システムの流れ図から情報の通り道をたどり、新しい機能に最低限必要な情報を判断できる",
  "slides": [
   {
    "title": "情報システムの流れ図を読む",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\" data-a=\"left\">流れ図の箱と矢印が何を表すか読める</div><div class=\"sl-box\" data-s=\"2\" data-a=\"left\">情報が通る順番を矢印でたどれる</div><div class=\"sl-box acc\" data-s=\"3\" data-a=\"left\">新しい機能に「最低限必要な情報」を判断できる</div></div><p class=\"sl-note\">共テの大問で、資料として流れ図が出る型。知識より読み取り。</p>",
    "say": "答えは必ず図の中にある。一般論ではなく、図に書いてあることだけで判断しよう。"
   },
   {
    "title": "情報システムとは",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">レジでバーコードを読む</div><div class=\"sl-box\" data-s=\"2\">販売データを本部へ送る</div><div class=\"sl-box ok\" data-s=\"3\">在庫・発注・売れ筋の分析</div></div><p class=\"sl-note\" data-s=\"4\">例：POS システム。ネットワークでつながった仕組み全体が 情報システム。</p>",
    "say": "入力→送信→保存→処理→出力。コンビニのレジもこの流れでできている。"
   },
   {
    "title": "流れ図の読み方",
    "html": "<svg viewBox=\"0 0 320 160\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"4\" y=\"62\" width=\"58\" height=\"38\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"33.0\" y=\"79.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">生徒の</text><text x=\"33.0\" y=\"93.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">スマホ</text></g><g><rect x=\"131\" y=\"62\" width=\"58\" height=\"38\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"160.0\" y=\"79.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">注文</text><text x=\"160.0\" y=\"93.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">サーバ</text></g><g><rect x=\"258\" y=\"62\" width=\"58\" height=\"38\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"287.0\" y=\"79.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">厨房の</text><text x=\"287.0\" y=\"93.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">端末</text></g><path class=\"sl-ar\" d=\"M64 70 L129 70\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"98\" y=\"58\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">①注文</text><path class=\"sl-ar\" d=\"M129 92 L64 92\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"98\" y=\"110\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">②受付番号</text><path class=\"sl-ar\" d=\"M191 70 L256 70\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><text x=\"224\" y=\"58\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"fade\">③注文一覧</text><path class=\"sl-ar\" d=\"M256 92 L191 92\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><text x=\"224\" y=\"110\" font-size=\"11\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"4\" data-a=\"fade\">④調理完了</text><text x=\"160\" y=\"142\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"5\" data-a=\"up\">箱＝機器や人、矢印＝情報の流れ、ラベル＝中身</text></svg>",
    "say": "例：学食の事前注文。矢印の向きと、ラベルに書かれた中身を確かめる。"
   },
   {
    "title": "情報の通り道をたどる",
    "html": "<p>問い：調理が終わったことを、生徒が知るまでの流れは？</p><svg viewBox=\"0 0 320 140\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"4\" y=\"62\" width=\"58\" height=\"38\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"33.0\" y=\"79.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">生徒の</text><text x=\"33.0\" y=\"93.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">スマホ</text></g><g><rect x=\"131\" y=\"62\" width=\"58\" height=\"38\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"160.0\" y=\"79.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">注文</text><text x=\"160.0\" y=\"93.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">サーバ</text></g><g><rect x=\"258\" y=\"62\" width=\"58\" height=\"38\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"287.0\" y=\"79.3\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\">厨房の</text><text x=\"287.0\" y=\"93.3\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">端末</text></g><path id=\"sy3a\" class=\"sl-ar\" d=\"M256 92 L191 92\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--warm)\" data-s=\"1\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#sy3a\" data-s=\"1\"/><text x=\"224\" y=\"110\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"1\" data-a=\"fade\">④調理完了</text><path id=\"sy3b\" class=\"sl-ar\" d=\"M129 92 L64 92\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--warm)\" data-s=\"2\" data-a=\"draw\"/><circle r=\"6\" fill=\"var(--warm)\" data-a=\"flow\" data-path=\"#sy3b\" data-s=\"2\"/><text x=\"98\" y=\"110\" font-size=\"11\" fill=\"var(--warm)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"fade\">⑤完了通知</text><text x=\"160\" y=\"136\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"3\" data-a=\"pop\">厨房 → サーバ → スマホ</text></svg><p class=\"sl-note\" data-s=\"4\">厨房とスマホは直接つながっていない。必ずサーバを通る。</p>",
    "say": "図に矢印がない所は、情報は流れない。ここを勝手に補うと間違える。"
   },
   {
    "title": "なぜその情報だけを送るのか",
    "html": "<svg viewBox=\"0 0 320 120\" width=\"100%\" style=\"max-width:440px;display:block;margin:4px auto\"><g><rect x=\"6\" y=\"6\" width=\"140\" height=\"40\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"1.5\"/><text x=\"76.0\" y=\"24.7\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">①注文</text><text x=\"76.0\" y=\"38.7\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">生徒番号・メニュー</text></g><g><rect x=\"174\" y=\"6\" width=\"140\" height=\"40\" rx=\"8\" fill=\"var(--surface2)\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"244.0\" y=\"24.7\" font-size=\"13\" fill=\"var(--ink)\" text-anchor=\"middle\">③注文一覧</text><text x=\"244.0\" y=\"38.7\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\">受付番号・メニュー</text></g><text x=\"250\" y=\"60\" font-size=\"11\" fill=\"var(--ok)\" text-anchor=\"middle\" font-weight=\"bold\" data-s=\"1\" data-a=\"fade\">生徒番号は送らない</text><text x=\"160\" y=\"88\" font-size=\"12\" fill=\"var(--ink)\" text-anchor=\"middle\" data-s=\"2\" data-a=\"up\">調理に必要なのは「どの注文か」だけ</text><text x=\"160\" y=\"108\" font-size=\"11\" fill=\"var(--ink2)\" text-anchor=\"middle\" data-s=\"3\" data-a=\"up\">個人を特定する情報を必要以上に広げない</text></svg><p class=\"sl-note\" data-s=\"4\">受付番号が「注文」と「調理完了」を結び付けるキーになっている。</p>",
    "say": "必要な情報だけを渡すのも設計のうち。共通の番号があれば、ちゃんと照合できる。"
   },
   {
    "title": "足りない情報を見つける",
    "html": "<p>新しくやりたいこと：時間帯ごとの売れ行きを分析したい。</p><div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">図の中に「時刻」はある？</div><div class=\"sl-box warn\" data-s=\"2\">ない → どこかで注文時刻を記録する必要</div><div class=\"sl-box ok\" data-s=\"3\">メニュー＋注文時刻 があれば集計できる</div></div><p class=\"sl-note\" data-s=\"4\">「最低限」と言われたら、目的に必要な項目だけを選ぶ。</p>",
    "say": "目的から逆算する。集計に要る項目が図のどこにも流れていなければ、追加が必要。"
   },
   {
    "title": "身近な情報システム",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>POS</b><br>販売時点の情報を集めて在庫・発注に使う</div><div class=\"sl-box\" data-s=\"2\"><b>電子商取引</b><br>B to C・C to C・B to B</div><div class=\"sl-box\" data-s=\"3\"><b>クラウド</b><br>自前でサーバを持たず、ネット経由で借りる</div></div><p class=\"sl-note\" data-s=\"4\">B＝企業、C＝消費者。フリマアプリは C to C。</p>",
    "say": "知識として問われるのはこのあたり。どれも「情報の流れ」で説明できる。"
   },
   {
    "title": "共テではこう間違える",
    "html": "<p class=\"sl-ng\" data-s=\"1\"><s>図にない経路で情報が届くと考える</s></p><p class=\"sl-ng\" data-s=\"2\"><s>「便利そう」という一般論で選ぶ</s> → 資料の設定で判断</p><p class=\"sl-ng\" data-s=\"3\"><s>最低限なのに、あると良い項目まで含める</s></p><p class=\"sl-note\" data-s=\"4\">矢印の向き・ラベルの中身・「最低限」の条件、の3点を確認。</p>",
    "say": "この型は知識より読解。資料に書いてあることだけを根拠にしよう。"
   },
   {
    "title": "まとめ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box ok\" data-s=\"1\" data-a=\"up\">1. 箱＝機器や人、矢印＝情報の流れ、ラベル＝中身</div><div class=\"sl-box ok\" data-s=\"2\" data-a=\"up\">2. 情報は矢印の通りにしか流れない。順にたどる</div><div class=\"sl-box ok\" data-s=\"3\" data-a=\"up\">3. 目的から逆算して、最低限必要な情報とキーを選ぶ</div></div><p class=\"sl-note\" data-s=\"4\" data-a=\"pop\">確認問題へ進もう →</p>"
   }
  ],
  "check": [
   "sm-0186",
   "sm-0190",
   "sm-0203",
   "sm-0204",
   "sm-0191"
  ]
 }
];
