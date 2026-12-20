// 情報社会・デザイン（＋情報モラル側のセキュリティ）の解説スライド。すべて自作。
// 形式: docs/LESSON_SCHEMA.md。生成後に手で直してもよい（JSON 互換を保つと検証しやすい）。
export default [
 {
  "id": "L-soc-info-media",
  "area": "情報社会・デザイン",
  "title": "情報の特性とメディアの役割",
  "tier": 1,
  "minutes": 6,
  "k": [
   "k-info-properties",
   "k-information",
   "k-data",
   "k-media",
   "k-media-expression",
   "k-media-transmission",
   "k-media-recording"
  ],
  "prereq": [],
  "sims": [],
  "goal": "情報の3つの特性（残存性・複製性・伝播性）を事例から言い当て、メディアを表現・伝達・記録の役割で分けられる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">「モノ」と「情報」の違いを知る</div><div class=\"sl-box\" data-s=\"2\">3つの特性を事例で見分ける</div><div class=\"sl-box acc\" data-s=\"3\">メディアを3つの役割で分ける</div></div>",
    "say": "情報社会の単元の土台だよ。まずは「情報ってモノと何が違うの？」から。"
   },
   {
    "title": "データ → 情報 → 知識",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\"><b>データ</b><br>「36.8」</div><div class=\"sl-box acc\" data-s=\"2\"><b>情報</b><br>「Aさんの今朝の体温36.8℃」</div><div class=\"sl-box\" data-s=\"3\"><b>知識</b><br>「37.5℃以上なら休む」</div></div><div class=\"sl-note\" data-s=\"4\">数値に<b>意味</b>（だれの・いつの・何の）が付くと情報。整理して<b>使える形</b>にすると知識。</div>",
    "say": "同じ「36.8」でも、意味が付くかどうかで呼び名が変わるよ。"
   },
   {
    "title": "モノは渡すと消える。情報は？",
    "html": "<svg viewBox=\"0 0 320 170\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><text x=\"80\" y=\"14\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">モノ（りんご）</text><text x=\"240\" y=\"14\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">情報（テスト範囲）</text><g data-hide=\"2\"><g><circle cx=\"40\" cy=\"60\" r=\"16\" style=\"fill:var(--ng);fill-opacity:0.18;stroke:var(--ng);stroke-width:1.5\"/><text x=\"40\" y=\"60\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:var(--ink)\">🍎</text></g></g><path class=\"sl-ar\" d=\"M60 60 H110\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"pop\"><circle cx=\"130\" cy=\"60\" r=\"16\" style=\"fill:var(--ng);fill-opacity:0.18;stroke:var(--ng);stroke-width:1.5\"/><text x=\"130\" y=\"60\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:var(--ink)\">🍎</text></g><text x=\"40\" y=\"100\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ng);font-weight:700\" data-s=\"2\" data-a=\"fade\">手元：なし</text><text x=\"130\" y=\"100\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\" data-s=\"2\" data-a=\"fade\">相手：あり</text><g><rect x=\"180\" y=\"44\" width=\"40\" height=\"32\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"200.0\" y=\"60.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">A</text></g><path class=\"sl-ar\" d=\"M222 60 H262\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"fade\"><rect x=\"264\" y=\"44\" width=\"40\" height=\"32\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"284.0\" y=\"60.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">B</text></g><text x=\"200\" y=\"100\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ok);font-weight:700\" data-s=\"4\" data-a=\"fade\">手元：残る</text><text x=\"284\" y=\"100\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\" data-s=\"4\" data-a=\"fade\">相手：あり</text><text x=\"160\" y=\"145\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:13px;fill:var(--ink);font-weight:700\" data-s=\"5\" data-a=\"fade\">情報は伝えても送り手から消えない</text></svg>",
    "say": "りんごはあげたら手元から消えるけど、教えた情報は自分の頭にも残る。ここが出発点。"
   },
   {
    "title": "情報の3つの特性",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box acc\" data-s=\"1\"><b>残存性</b><br>伝えても・消しても<br>どこかに残る</div><div class=\"sl-box acc\" data-s=\"2\"><b>複製性</b><br>簡単に・劣化なく<br>コピーできる</div><div class=\"sl-box acc\" data-s=\"3\"><b>伝播性</b><br>速く・広く<br>伝わる</div></div><div class=\"sl-note\" data-s=\"4\">もう1つ：受け手によって価値が変わる（同じ情報でも人により役立ち方が違う）</div>",
    "say": "「残る・増える・広がる」の3語で覚えよう。",
    "more": "<p>教科書によっては「個別性（受け手によって価値が変わる）」なども挙げる。共テの選択肢では、説明文と名前の対応を問う形が多い。</p>"
   },
   {
    "title": "1つの投稿で3つが同時に起きる",
    "html": "<svg viewBox=\"0 0 320 190\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"130\" y=\"6\" width=\"60\" height=\"28\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">投稿</text></g><path class=\"sl-ar\" d=\"M150 36 L70 76\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M160 36 V76\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M170 36 L250 76\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"40\" y=\"78\" width=\"60\" height=\"26\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"70.0\" y=\"91.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">転送</text></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"130\" y=\"78\" width=\"60\" height=\"26\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"160.0\" y=\"91.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">転送</text></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"220\" y=\"78\" width=\"60\" height=\"26\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"250.0\" y=\"91.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">転送</text></g><text x=\"160\" y=\"118\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--accent);font-weight:700\" data-s=\"1\" data-a=\"fade\">① 広がる＝伝播性</text><g data-s=\"2\" data-a=\"fade\"><rect x=\"40\" y=\"132\" width=\"60\" height=\"24\" rx=\"8\" style=\"fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:1.5\"/><text x=\"70.0\" y=\"144.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">スクショ</text></g><text x=\"160\" y=\"144\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--warm);font-weight:700\" data-s=\"2\" data-a=\"fade\">② 保存・コピー＝複製性</text><text x=\"160\" y=\"176\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ng);font-weight:700\" data-s=\"3\" data-a=\"fade\">③ 元を消しても残る＝残存性</text></svg>",
    "say": "消したつもりでも、誰かのコピーが残る。これが「デジタルタトゥー」と呼ばれる理由だよ。"
   },
   {
    "title": "メディアの3つの役割",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>表現</b><br>どう表す？<br>文字・音声・画像</div><div class=\"sl-box\" data-s=\"2\"><b>伝達</b><br>どう運ぶ？<br>電波・光ケーブル・紙</div><div class=\"sl-box\" data-s=\"3\"><b>記録</b><br>どう残す？<br>紙・SSD・クラウド</div></div><p data-s=\"4\"><span class=\"sl-key\">メディア</span>＝情報を伝える「なかだち」。役割で3つに分ける。</p>",
    "say": "「何で表すか」「何で運ぶか」「何に残すか」と3つの問いにすると分けやすい。"
   },
   {
    "title": "1つのものが複数の役割をもつ",
    "html": "<svg viewBox=\"0 0 320 170\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"120\" y=\"64\" width=\"80\" height=\"40\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"84.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:var(--ink);font-weight:700\">新聞</text></g><path class=\"sl-ar\" d=\"M120 74 L66 40\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"6\" y=\"14\" width=\"110\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"61.0\" y=\"29.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">文字・写真で表す</text></g><text x=\"60\" y=\"54\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--accent);font-weight:700\" data-s=\"1\" data-a=\"fade\">表現</text><path class=\"sl-ar\" d=\"M200 74 L252 40\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"204\" y=\"14\" width=\"110\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"259.0\" y=\"29.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">紙で各家庭へ運ぶ</text></g><text x=\"258\" y=\"54\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--accent);font-weight:700\" data-s=\"2\" data-a=\"fade\">伝達</text><path class=\"sl-ar\" d=\"M160 106 V128\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"fade\"><rect x=\"100\" y=\"130\" width=\"120\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"160.0\" y=\"145.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">とっておける</text></g><text x=\"250\" y=\"145\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--accent);font-weight:700\" data-s=\"3\" data-a=\"fade\">記録</text></svg>",
    "say": "「新聞＝記録メディア」と1つに決めつけないこと。どの観点で見ているかで答えが変わるよ。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-box\" data-s=\"1\">「投稿が数時間で多くの人に転送された」<br>→ 関係の深い特性は？</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">キーワード<br>「広がった」</div><div class=\"sl-box ok\" data-s=\"3\">伝播性</div></div><div class=\"sl-ng\" data-s=\"4\"><s>「保存できた」から複製性</s> → 文中で起きた現象は「広がる」</div><div class=\"sl-note\" data-s=\"5\">事例のどの動き（残る／増える／広がる）かで判断。語感で選ばない。</div>",
    "say": "選択肢の説明文と、事例の「動き」を1対1で照合しよう。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 情報は渡しても消えない（モノとの違い）</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 残る＝残存性、増える＝複製性、広がる＝伝播性</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> メディアは表現・伝達・記録の観点で分ける（1つが複数役割も）</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0001",
   "sm-0002",
   "sm-0003",
   "sm-0004",
   "sm-0249"
  ]
 },
 {
  "id": "L-soc-credibility",
  "area": "情報社会・デザイン",
  "title": "情報の信ぴょう性とグラフの印象操作",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-credibility",
   "k-cross-check",
   "k-media-literacy",
   "k-primary-secondary-info",
   "k-misinformation",
   "k-graph-axis-trick",
   "k-graph-3d-trick",
   "k-cumulative-graph-trick",
   "s-credibility"
  ],
  "prereq": [
   "L-soc-info-media"
  ],
  "sims": [
   "design-visual"
  ],
  "goal": "情報の確かさを確かめる手順を選び、グラフの見せ方による誤った印象を見抜ける",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-note\">前のレッスン：情報は速く広く伝わる（伝播性）</div><div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">情報の確かさを確かめる手順</div><div class=\"sl-box\" data-s=\"2\">一次情報・二次情報、偽情報・誤情報</div><div class=\"sl-box acc\" data-s=\"3\">グラフの「見せ方」のトリック</div></div>",
    "say": "広がりやすいからこそ、確かめる力（メディアリテラシー）が必要になるよ。"
   },
   {
    "title": "確かめる4つの手順",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">① 発信者はだれ？</div><div class=\"sl-box\" data-s=\"2\">② 根拠・元データは示されている？</div><div class=\"sl-box\" data-s=\"3\">③ いつの情報？（古くないか）</div><div class=\"sl-box acc\" data-s=\"4\">④ 別の独立した情報源と照合</div></div><div class=\"sl-note\" data-s=\"5\">④を<span class=\"sl-key\">クロスチェック</span>という</div>",
    "say": "発信者・根拠・時期・別の情報源。この4つを順に確かめよう。"
   },
   {
    "title": "一次情報と二次情報",
    "html": "<svg viewBox=\"0 0 320 150\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"10\" y=\"50\" width=\"80\" height=\"44\" rx=\"8\" style=\"fill:var(--ok);fill-opacity:.14;stroke:var(--ok);stroke-width:1.5\"/><text x=\"50.0\" y=\"72.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"50.0\" dy=\"-6.6\">調べた本人</tspan><tspan x=\"50.0\" dy=\"13.2\">の報告</tspan></text></g><text x=\"50\" y=\"110\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ok);font-weight:700\">一次情報</text><path class=\"sl-ar\" d=\"M92 72 H128\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"130\" y=\"50\" width=\"80\" height=\"44\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"170.0\" y=\"72.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"170.0\" dy=\"-6.6\">ニュース</tspan><tspan x=\"170.0\" dy=\"13.2\">記事</tspan></text></g><text x=\"170\" y=\"110\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\" data-s=\"1\" data-a=\"fade\">二次情報</text><path class=\"sl-ar\" d=\"M212 72 H248\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"250\" y=\"50\" width=\"64\" height=\"44\" rx=\"8\" style=\"fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:1.5\"/><text x=\"282.0\" y=\"72.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"282.0\" dy=\"-6.6\">SNSの</tspan><tspan x=\"282.0\" dy=\"13.2\">要約</tspan></text></g><text x=\"282\" y=\"110\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\" data-s=\"2\" data-a=\"fade\">さらに二次</text><text x=\"160\" y=\"138\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ng);font-weight:700\" data-s=\"3\" data-a=\"fade\">人を経るほど省略・変形が入りうる</text></svg>",
    "say": "迷ったら、元の一次情報までたどれるかを確かめよう。"
   },
   {
    "title": "「みんなが言っている」は根拠にならない",
    "html": "<svg viewBox=\"0 0 320 160\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"120\" y=\"8\" width=\"80\" height=\"30\" rx=\"8\" style=\"fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:1.5\"/><text x=\"160.0\" y=\"23.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">元の投稿1つ</text></g><path class=\"sl-ar\" d=\"M140 40 L60 92\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M160 40 V92\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M180 40 L260 92\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"20\" y=\"94\" width=\"80\" height=\"28\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"60.0\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">投稿A</text></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"120\" y=\"94\" width=\"80\" height=\"28\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"160.0\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">投稿B</text></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"220\" y=\"94\" width=\"80\" height=\"28\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"260.0\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">投稿C</text></g><text x=\"160\" y=\"146\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ng);font-weight:700\" data-s=\"2\" data-a=\"fade\">3件あっても元は1つ＝照合にならない</text></svg><div class=\"sl-ng\" data-s=\"3\"><s>拡散数が多い＝正しい</s></div>",
    "say": "クロスチェックは「独立した」情報源どうしで行うのがポイント。同じ元ネタのコピーを何件見ても確かめたことにならないよ。"
   },
   {
    "title": "偽情報と誤情報",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box warn\" data-s=\"1\"><b>偽情報</b><br>だますつもりで<br>わざと作った</div><div class=\"sl-box\" data-s=\"2\"><b>誤情報</b><br>だますつもりはない<br>うっかり間違い</div></div><p data-s=\"3\">どちらも広がると被害が出る。違いは<span data-s=\"3\" data-a=\"mark\">「意図」があるか</span></p>",
    "say": "「間違っている」ことは同じ。区別のポイントは意図だよ。"
   },
   {
    "title": "グラフのトリック①：縦軸の始まり",
    "html": "<svg viewBox=\"0 0 320 180\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M40 20 V150 H150\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\"/><text x=\"32\" y=\"150\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\">90</text><text x=\"32\" y=\"22\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\">95</text><rect x=\"60\" y=\"124\" width=\"30\" height=\"26\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.8\" data-s=\"1\" data-a=\"fade\"/><rect x=\"105\" y=\"46\" width=\"30\" height=\"104\" rx=\"2\" style=\"fill:var(--warm);fill-opacity:0.8\" data-s=\"1\" data-a=\"fade\"/><text x=\"75\" y=\"116\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"1\" data-a=\"fade\">91%</text><text x=\"120\" y=\"38\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"1\" data-a=\"fade\">94%</text><text x=\"95\" y=\"168\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ng);font-weight:700\">縦軸90%から</text><path d=\"M200 20 V150 H310\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\"/><text x=\"192\" y=\"150\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\">0</text><text x=\"192\" y=\"22\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\">100</text><rect x=\"220\" y=\"32\" width=\"30\" height=\"118\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.8\" data-s=\"2\" data-a=\"fade\"/><rect x=\"265\" y=\"28\" width=\"30\" height=\"122\" rx=\"2\" style=\"fill:var(--warm);fill-opacity:0.8\" data-s=\"2\" data-a=\"fade\"/><text x=\"235\" y=\"24\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"2\" data-a=\"fade\">91%</text><text x=\"280\" y=\"20\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"2\" data-a=\"fade\">94%</text><text x=\"255\" y=\"168\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ok);font-weight:700\">縦軸0%から</text></svg><div class=\"sl-note\" data-s=\"3\">同じ91%と94%。縦軸を90%から始めると差が4倍に見える</div>",
    "say": "左は棒の高さが約4倍。でも実際の差は3ポイントだけ。目盛を必ず見よう。"
   },
   {
    "title": "グラフのトリック②：累計",
    "html": "<svg viewBox=\"0 0 320 170\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M30 10 V140 H300\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\"/><rect x=\"48\" y=\"115\" width=\"26\" height=\"25\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.5\" data-s=\"1\" data-a=\"fade\"/><rect x=\"100\" y=\"120\" width=\"26\" height=\"20\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.5\" data-s=\"1\" data-a=\"fade\"/><rect x=\"152\" y=\"125\" width=\"26\" height=\"15\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.5\" data-s=\"1\" data-a=\"fade\"/><rect x=\"204\" y=\"130\" width=\"26\" height=\"10\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.5\" data-s=\"1\" data-a=\"fade\"/><rect x=\"256\" y=\"135\" width=\"26\" height=\"5\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.5\" data-s=\"1\" data-a=\"fade\"/><text x=\"240\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--accent);font-weight:700\" data-s=\"1\" data-a=\"fade\">毎月の新規：減っている</text><path d=\"M61 115 L113 95 L165 80 L217 70 L269 65\" style=\"fill:none;stroke:var(--warm);stroke-width:3\" data-s=\"2\" data-a=\"draw\"/><text x=\"240\" y=\"50\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--warm);font-weight:700\" data-s=\"2\" data-a=\"fade\">累計：右肩上がり</text></svg><div class=\"sl-note\" data-s=\"3\">累計は「減らない」グラフ。勢いが落ちていても上がり続ける</div>",
    "say": "累計グラフだけでは「伸びている」とは言えない。毎月の値を見る必要があるよ。",
    "more": "<p>図の値（例）：毎月 50,40,30,20,10 → 累計 50,90,120,140,150。毎月の数は減っているのに累計は増え続ける。</p><p>3D表示の円グラフも、手前の部分が大きく見えるので割合の比較には向かない。</p>"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-box\" data-s=\"1\">「このグラフ（資料）から言えること」を選ぶ</div><div class=\"sl-flow\"><div class=\"sl-box ok\" data-s=\"2\">資料にある<br>ことだけ</div><div class=\"sl-box acc\" data-s=\"3\">断定表現<br>を疑う</div></div><div class=\"sl-ng\" data-s=\"4\"><s>「必ず増える」「すべての人が」</s> → 資料からは言えない</div>",
    "say": "資料に書かれていない一般論や、「必ず」「すべて」と言い切る選択肢には要注意。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 発信者・根拠・時期を確かめ、独立した情報源でクロスチェック</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 偽情報＝意図的、誤情報＝うっかり</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> グラフは縦軸の始まり・累計かどうかを確認</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0007",
   "sm-0008",
   "sm-0009",
   "sm-0010",
   "sm-0354",
   "sm-0356"
  ]
 },
 {
  "id": "L-soc-comm",
  "area": "情報社会・デザイン",
  "title": "コミュニケーション手段とSNSの性質",
  "tier": 2,
  "minutes": 8,
  "k": [
   "k-sync-async",
   "k-one-to-many",
   "k-communication",
   "k-mass-media",
   "k-social-media",
   "k-interactive",
   "k-filter-personalization",
   "k-cyber-cascade",
   "k-stealth-marketing",
   "k-anonymity",
   "k-disclosure-request",
   "k-provider-liability-law",
   "s-media-classify"
  ],
  "prereq": [
   "L-soc-info-media"
  ],
  "sims": [],
  "goal": "条件に合うコミュニケーション手段を選び、SNS特有の現象（フィルターバブル・ステマ・匿名性）を説明できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">手段を2つの軸で分類する</div><div class=\"sl-box\" data-s=\"2\">条件に合う手段を選ぶ</div><div class=\"sl-box acc\" data-s=\"3\">SNSで起きる現象と法のルール</div></div>",
    "say": "「同期・非同期」「1対1・1対多」の2軸がこの単元の物差しだよ。"
   },
   {
    "title": "2つの軸で分ける",
    "html": "<svg viewBox=\"0 0 320 180\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M160 20 V176\" style=\"fill:none;stroke:var(--line);stroke-width:1.5\"/><path d=\"M20 98 H300\" style=\"fill:none;stroke:var(--line);stroke-width:1.5\"/><text x=\"90\" y=\"10\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--accent);font-weight:700\">1対1</text><text x=\"230\" y=\"10\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--accent);font-weight:700\">1対多</text><text x=\"8\" y=\"58\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--warm);font-weight:700\">同期</text><text x=\"8\" y=\"138\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--warm);font-weight:700\">非同期</text><g data-s=\"1\" data-a=\"fade\"><rect x=\"56\" y=\"40\" width=\"92\" height=\"40\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"102.0\" y=\"60.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">電話</text></g><g data-s=\"2\" data-a=\"fade\"><rect x=\"172\" y=\"40\" width=\"120\" height=\"40\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"232.0\" y=\"60.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"232.0\" dy=\"-6.6\">ライブ配信</tspan><tspan x=\"232.0\" dy=\"13.2\">オンライン授業</tspan></text></g><g data-s=\"3\" data-a=\"fade\"><rect x=\"56\" y=\"120\" width=\"92\" height=\"40\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"102.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"102.0\" dy=\"-6.6\">個人あての</tspan><tspan x=\"102.0\" dy=\"13.2\">メール</tspan></text></g><g data-s=\"4\" data-a=\"fade\"><rect x=\"172\" y=\"120\" width=\"120\" height=\"40\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"232.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"232.0\" dy=\"-6.6\">SNSの投稿</tspan><tspan x=\"232.0\" dy=\"13.2\">掲示板</tspan></text></g></svg><div class=\"sl-note\" data-s=\"5\">同期＝同時にやりとり／非同期＝都合のよいときに見る</div>",
    "say": "相手と同じ時間にいる必要があるか、相手が1人か大勢か。"
   },
   {
    "title": "条件から手段を選ぶ",
    "html": "<div class=\"sl-box\" data-s=\"1\">条件：帰宅時間がばらばら／後で見返したい／全員に伝える</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">ばらばら<br>→非同期</div><div class=\"sl-box\" data-s=\"3\">全員<br>→1対多</div><div class=\"sl-box ok\" data-s=\"4\">グループへの<br>投稿</div></div><div class=\"sl-ng\" data-s=\"5\"><s>電話で1人ずつ</s>：同期・1対1で条件に合わない</div>",
    "say": "条件を全部チェックしてから選ぶこと。1つでも外れたらアウトだよ。"
   },
   {
    "title": "マスメディアとソーシャルメディア",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>マスメディア</b><br>送り手：少数の組織<br>向き：主に一方向<br>例：テレビ・新聞</div><div class=\"sl-box acc\" data-s=\"2\"><b>ソーシャルメディア</b><br>送り手：だれでも<br>向き：双方向<br>例：SNS・動画共有</div></div><div class=\"sl-note\" data-s=\"3\">だれでも発信できる分、確認されていない情報も混ざりやすい</div>",
    "say": "「だれもが発信者」になったのがソーシャルメディアの特徴。"
   },
   {
    "title": "おすすめが同じ意見ばかりになる",
    "html": "<svg viewBox=\"0 0 320 170\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><circle cx=\"160\" cy=\"85\" r=\"70\" style=\"fill:var(--accent);fill-opacity:0.08;stroke:var(--accent);stroke-width:1.5\"/></g><g><rect x=\"120\" y=\"70\" width=\"80\" height=\"30\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"85.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">あなた</text></g><path class=\"sl-ar\" d=\"M200 78 C250 40, 250 40, 215 25\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"268\" y=\"40\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"1\" data-a=\"fade\">閲覧履歴</text><path class=\"sl-ar\" d=\"M140 22 C80 30, 70 50, 110 72\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"55\" y=\"30\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"2\" data-a=\"fade\"><tspan x=\"55\" dy=\"-6.6\">好みの</tspan><tspan x=\"55\" dy=\"13.2\">おすすめ</tspan></text><text x=\"160\" y=\"132\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--warm);font-weight:700\" data-s=\"3\" data-a=\"fade\">似た意見ばかり</text><text x=\"160\" y=\"164\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:var(--ng);font-weight:700\" data-s=\"4\" data-a=\"fade\">フィルターバブル</text></svg>",
    "say": "閲覧履歴をもとに表示が選ばれるので、気づかないうちに泡の中に閉じこもってしまう。",
    "more": "<p>似た考えの人どうしが集まって意見が強め合い、極端になっていく現象を<b>サイバーカスケード（集団極性化）</b>という。対策は、意識して異なる立場の情報源も見ること。</p>"
   },
   {
    "title": "ステルスマーケティング（ステマ）",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">企業が報酬</div><div class=\"sl-box warn\" data-s=\"2\">広告と示さず<br>「個人の感想」</div><div class=\"sl-box\" data-s=\"3\">受け手が<br>誤解</div></div><p data-s=\"4\">2023年10月から景品表示法の<span class=\"sl-key\">不当表示</span>として規制</p><div class=\"sl-note\" data-s=\"5\">「広告」「PR」と明示すれば宣伝として判断できる。規制の対象は広告主（事業者）</div>",
    "say": "問題は「宣伝」ではなく「宣伝だと隠すこと」だよ。"
   },
   {
    "title": "匿名の投稿でも特定されうる",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">① 投稿を画面保存（証拠）</div><div class=\"sl-box\" data-s=\"2\">② SNS運営者から接続記録（IPアドレス等）の開示</div><div class=\"sl-box\" data-s=\"3\">③ 接続事業者（プロバイダ）に契約者の氏名・住所の開示を求める</div><div class=\"sl-box acc\" data-s=\"4\">投稿者が分かる</div></div>",
    "say": "通信には記録（ログ）が残る。だから「匿名なら責任なし」は誤り。",
    "more": "<p>開示請求や削除依頼の手続きを定めた法律は「プロバイダ責任制限法」。2025年4月の改正で「情報流通プラットフォーム対処法」に名前が変わり、大規模なSNS事業者に削除申出への迅速な対応などが求められるようになった。</p>"
   },
   {
    "title": "共テでの罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\"><s>匿名だから絶対に分からない</s></div><div class=\"sl-ng\" data-s=\"2\"><s>たくさん共有されているから正しい</s></div><div class=\"sl-ng\" data-s=\"3\"><s>「非同期」だけ見て選ぶ</s>（1対多も必要だった）</div><div class=\"sl-note\" data-s=\"4\">条件・前提を1つずつ照合。満たさない条件が1つでもあれば×</div>",
    "say": "問題文の条件を書き出して、選択肢と1つずつ照らし合わせよう。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 同期/非同期 × 1対1/1対多 で分類し、条件で選ぶ</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> おすすめの偏り（フィルターバブル）、広告を隠すステマは規制対象</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 匿名でも記録（ログ）から開示請求で特定されうる</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0018",
   "sm-0016",
   "sm-0017",
   "sm-0268",
   "sm-0013",
   "sm-0264"
  ]
 },
 {
  "id": "L-soc-tech-society",
  "area": "情報社会・デザイン",
  "title": "情報技術が変える社会と課題",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-society-hunting",
   "k-super-smart-society",
   "k-iot",
   "k-sensor",
   "k-ai",
   "k-digital-divide",
   "k-telework",
   "k-telemedicine",
   "k-net-addiction",
   "k-vdt-syndrome"
  ],
  "prereq": [],
  "sims": [],
  "goal": "Society 5.0 とIoT・AIの仕組みを説明し、情報技術の利点と課題（デジタルデバイドなど）を両面から判断できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">社会の段階と Society 5.0</div><div class=\"sl-box\" data-s=\"2\">IoT・AIの仕組みと注意点</div><div class=\"sl-box acc\" data-s=\"3\">便利さの裏の課題を判断する</div></div>",
    "say": "共テでは「適当でないもの」を選ぶ形が多い単元。利点と課題の両面を押さえよう。"
   },
   {
    "title": "社会の段階",
    "html": "<svg viewBox=\"0 0 320 100\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M20 60 H300\" style=\"fill:none;stroke:var(--line);stroke-width:2\"/><g data-s=\"1\" data-a=\"pop\"><circle cx=\"30\" cy=\"60\" r=\"7\" style=\"fill:var(--ink2)\"/><text x=\"30\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink2);font-weight:700\">1.0</text><text x=\"30\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">狩猟</text></g><g data-s=\"2\" data-a=\"pop\"><circle cx=\"94\" cy=\"60\" r=\"7\" style=\"fill:var(--ink2)\"/><text x=\"94\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink2);font-weight:700\">2.0</text><text x=\"94\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">農耕</text></g><g data-s=\"3\" data-a=\"pop\"><circle cx=\"158\" cy=\"60\" r=\"7\" style=\"fill:var(--ink2)\"/><text x=\"158\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink2);font-weight:700\">3.0</text><text x=\"158\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">工業</text></g><g data-s=\"4\" data-a=\"pop\"><circle cx=\"222\" cy=\"60\" r=\"7\" style=\"fill:var(--ink2)\"/><text x=\"222\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink2);font-weight:700\">4.0</text><text x=\"222\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">情報</text></g><g data-s=\"5\" data-a=\"pop\"><circle cx=\"286\" cy=\"60\" r=\"7\" style=\"fill:var(--accent)\"/><text x=\"286\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--accent);font-weight:700\">5.0</text><text x=\"286\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">超スマート</text></g></svg>",
    "say": "5番目が「超スマート社会」。1〜4の順番もよく問われるよ。"
   },
   {
    "title": "Society 5.0 の仕組み",
    "html": "<svg viewBox=\"0 0 320 172\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"110\" y=\"4\" width=\"100\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"160.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">現実：センサで測る</text></g><path class=\"sl-ar\" d=\"M212 30 C260 40, 270 60, 262 78\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"220\" y=\"80\" width=\"96\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"268.0\" y=\"95.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">ネットで集める</text></g><path class=\"sl-ar\" d=\"M262 112 C260 140, 230 150, 212 150\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"110\" y=\"136\" width=\"100\" height=\"30\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"151.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">AIが分析</text></g><path class=\"sl-ar\" d=\"M108 150 C70 150, 50 130, 56 112\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"fade\"><rect x=\"4\" y=\"80\" width=\"100\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"54.0\" y=\"95.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">現実へ動作</text></g><path class=\"sl-ar\" d=\"M56 78 C60 50, 80 30, 108 22\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><text x=\"160\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:var(--accent);font-weight:700\" data-s=\"4\" data-a=\"fade\">IoT＋AI</text></svg>",
    "say": "現実を測る→集める→分析する→現実に返す。この循環で自動化が進む。",
    "more": "<p>例：畑の土の水分をセンサで測り、ネット経由で集め、AIが水やりの時刻を判断して自動で散水する。モノがネットにつながる部分がIoT（モノのインターネット）。</p>"
   },
   {
    "title": "AIは学習データの影響を受ける",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">過去のデータ</div><div class=\"sl-box\" data-s=\"2\">AIが規則を<br>学習</div><div class=\"sl-box\" data-s=\"3\">判断</div></div><div class=\"sl-box warn\" data-s=\"4\">過去のデータに偏りがある → 判断も同じように偏る</div><div class=\"sl-note\" data-s=\"5\">AIの判断を「公平」「正確」と決めつけない</div>",
    "say": "AIは過去から学ぶ。過去の偏りまでそのまま受け継ぐことがあるよ。"
   },
   {
    "title": "テレワーク・遠隔医療：利点と課題",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box ok\" data-s=\"1\"><b>利点</b><br>通勤・移動が不要<br>離れた場所でも<br>サービスを受けられる</div><div class=\"sl-box warn\" data-s=\"2\"><b>課題</b><br>通信環境が必要<br>情報漏えい対策<br>対面でしか分からない<br>こともある</div></div><div class=\"sl-note\" data-s=\"3\">どちらか一方だけを書いた選択肢に注意</div>",
    "say": "利点と課題はセット。片方だけで判断しないこと。"
   },
   {
    "title": "デジタルデバイド（情報格差）",
    "html": "<svg viewBox=\"0 0 320 150\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"10\" y=\"30\" width=\"110\" height=\"40\" rx=\"8\" style=\"fill:var(--ok);fill-opacity:.14;stroke:var(--ok);stroke-width:1.5\"/><text x=\"65.0\" y=\"50.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">使える人</text></g><g><rect x=\"200\" y=\"30\" width=\"110\" height=\"40\" rx=\"8\" style=\"fill:var(--ng);fill-opacity:.14;stroke:var(--ng);stroke-width:1.5\"/><text x=\"255.0\" y=\"50.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">使えない人</text></g><path class=\"sl-ar\" d=\"M122 50 H198\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--ng)\" data-s=\"1\" data-a=\"draw\"/><text x=\"160\" y=\"36\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ng);font-weight:700\" data-s=\"1\" data-a=\"fade\">格差</text><text x=\"160\" y=\"98\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\" data-s=\"2\" data-a=\"fade\">原因：年齢（世代）・地域・経済状況・障害</text><text x=\"160\" y=\"126\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--warm);font-weight:700\" data-s=\"3\" data-a=\"fade\">国と国の間だけでなく国内でも起きる</text></svg>",
    "say": "オンライン化を進めるときは、窓口や支援を残すといった配慮がセットになる。"
   },
   {
    "title": "心と体への影響",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>ネット依存</b><br>やめたくても<br>やめられず<br>生活に支障</div><div class=\"sl-box\" data-s=\"2\"><b>VDT症候群</b><br>長時間の画面作業で<br>目の疲れ・肩こり<br>・頭痛</div></div>",
    "say": "名前と症状の対応が問われるよ。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-box\" data-s=\"1\">「情報技術の普及の影響として<b>適当でないもの</b>」</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">問いの向きに<br>印を付ける</div><div class=\"sl-box\" data-s=\"3\">各選択肢を<br>○×判定</div><div class=\"sl-box ok\" data-s=\"4\">×を1つ選ぶ</div></div><div class=\"sl-ng\" data-s=\"5\"><s>デジタルデバイドは国どうしの問題だけ</s></div>",
    "say": "「適当でないもの」を探す問題では、正しい選択肢を選んでしまうミスが多いよ。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 狩猟→農耕→工業→情報→超スマート（5.0）</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> センサ・IoT・AIで現実を測り、分析し、返す。データの偏りに注意</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 利点と課題はセット。デジタルデバイドは国内でも起きる</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0058",
   "sm-0257",
   "sm-0057",
   "sm-0056",
   "sm-0258",
   "sm-0060"
  ]
 },
 {
  "id": "L-soc-copyright",
  "area": "情報社会・デザイン",
  "title": "著作権のしくみ（3つの権利と保護期間）",
  "tier": 1,
  "minutes": 8,
  "k": [
   "k-intellectual-property",
   "k-copyright",
   "k-copyright-law-art1",
   "k-mushiki",
   "k-copyright-property",
   "k-moral-right",
   "k-neighboring-right",
   "k-copyright-term"
  ],
  "prereq": [],
  "sims": [
   "society-rights"
  ],
  "goal": "著作権がいつ発生し、だれのどんな権利で、いつまで続くかを事例に当てはめられる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">知的財産権の全体図</div><div class=\"sl-box\" data-s=\"2\">著作者人格権・著作権（財産権）・著作隣接権</div><div class=\"sl-box acc\" data-s=\"3\">行為→侵害する権利、保護期間</div></div>",
    "say": "情報社会の中で一番よく出るのが著作権。ここは確実に取ろう。"
   },
   {
    "title": "知的財産権の地図",
    "html": "<svg viewBox=\"0 0 320 166\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"100\" y=\"4\" width=\"120\" height=\"30\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">知的財産権</text></g><path class=\"sl-ar\" d=\"M140 36 L80 66\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M180 36 L240 66\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"20\" y=\"68\" width=\"120\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"80.0\" y=\"83.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">著作権など</text></g><text x=\"80\" y=\"110\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink2)\" data-s=\"1\" data-a=\"fade\">文化（作品）</text><g data-s=\"2\" data-a=\"fade\"><rect x=\"180\" y=\"68\" width=\"120\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"240.0\" y=\"83.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">産業財産権</text></g><text x=\"240\" y=\"110\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink2)\" data-s=\"2\" data-a=\"fade\">産業（技術・マーク）</text><text x=\"80\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ok);font-weight:700\" data-s=\"3\" data-a=\"fade\">作った瞬間に発生</text><text x=\"240\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--warm);font-weight:700\" data-s=\"3\" data-a=\"fade\">出願・登録が必要</text><text x=\"80\" y=\"154\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"3\" data-a=\"fade\">（無方式主義）</text><text x=\"240\" y=\"154\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"3\" data-a=\"fade\">（方式主義）</text></svg>",
    "say": "著作権は登録いらず、産業財産権は登録が必要。この違いがまず大事。",
    "sim": "society-rights"
   },
   {
    "title": "何が著作物？",
    "html": "<p data-s=\"1\"><span class=\"sl-key\">著作物</span>＝考えや気持ちを、その人なりに表現したもの</p><div class=\"sl-cmp\"><div class=\"sl-box ok\" data-s=\"2\"><b>著作物</b><br>作文・絵・写真<br>音楽・プログラム</div><div class=\"sl-box warn\" data-s=\"3\"><b>著作物でない</b><br>ただの数値データ<br>アイデアそのもの</div></div><div class=\"sl-note\" data-s=\"4\">プロ・アマ、年齢は関係ない。生徒の作品も著作物</div>",
    "say": "守られるのは「表現」。アイデアや事実のデータそのものは守られないよ。"
   },
   {
    "title": "3つの権利",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>著作者人格権</b><br>作者の気持ち<br>公表権・氏名表示権・同一性保持権<br>譲渡できない</div><div class=\"sl-box acc\" data-s=\"2\"><b>著作権（財産権）</b><br>作品の財産<br>複製権・公衆送信権など<br>譲渡できる</div><div class=\"sl-box\" data-s=\"3\"><b>著作隣接権</b><br>作品を伝える人<br>実演家・レコード製作者・放送事業者</div></div>",
    "say": "「気持ち」を守る人格権と、「お金・財産」を守る財産権を分けて考えよう。"
   },
   {
    "title": "行為 → 侵害する権利",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">無断でコピー → <span class=\"sl-key\">複製権</span></div><div class=\"sl-box\" data-s=\"2\">ネットで公開 → <span class=\"sl-key\">公衆送信権</span></div><div class=\"sl-box\" data-s=\"3\">勝手に表情を変える → <span class=\"sl-key\">同一性保持権</span></div><div class=\"sl-box\" data-s=\"4\">作者名を外す → <span class=\"sl-key\">氏名表示権</span></div></div>",
    "say": "「何をしたか」から権利名を逆引きできるようにしよう。"
   },
   {
    "title": "保護期間（原則）",
    "html": "<svg viewBox=\"0 0 320 158\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M20 70 H300\" style=\"fill:none;stroke:var(--line);stroke-width:2\"/><g data-s=\"1\" data-a=\"fade\"><g><rect x=\"10\" y=\"50\" width=\"60\" height=\"40\" rx=\"8\" style=\"fill:var(--ok);fill-opacity:.14;stroke:var(--ok);stroke-width:1.5\"/><text x=\"40.0\" y=\"70.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">創作</text></g></g><g data-s=\"1\" data-a=\"fade\"><text x=\"95\" y=\"50\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">生存中</text><path d=\"M72 70 H120\" style=\"fill:none;stroke:var(--ok);stroke-width:6\"/></g><g data-s=\"2\" data-a=\"fade\"><g><rect x=\"120\" y=\"50\" width=\"50\" height=\"40\" rx=\"8\" style=\"fill:var(--ng);fill-opacity:.14;stroke:var(--ng);stroke-width:1.5\"/><text x=\"145.0\" y=\"70.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">死亡</text></g></g><g data-s=\"3\" data-a=\"fade\"><path d=\"M172 70 H262\" style=\"fill:none;stroke:var(--accent);stroke-width:6\"/><text x=\"217\" y=\"50\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--accent);font-weight:700\">翌年1/1から70年</text></g><g data-s=\"4\" data-a=\"fade\"><g><rect x=\"264\" y=\"50\" width=\"52\" height=\"40\" rx=\"8\" style=\"fill:var(--ok);fill-opacity:.14;stroke:var(--ok);stroke-width:1.5\"/><text x=\"290.0\" y=\"70.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"290.0\" dy=\"-6.6\">自由に</tspan><tspan x=\"290.0\" dy=\"13.2\">利用</tspan></text></g></g><text x=\"160\" y=\"120\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\" data-s=\"5\" data-a=\"fade\">例：2000年に死亡 → 2070年末まで保護</text><text x=\"160\" y=\"142\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\" data-s=\"5\" data-a=\"fade\">2071年1月1日から自由に使える</text></svg>",
    "say": "数え始めは「死亡した年の翌年1月1日」。作った日からではないよ。",
    "more": "<p>団体名義の著作物や映画は、公表後70年が原則。2018年12月30日に「死後50年」から「死後70年」に延長されたが、それより前に保護期間が切れていた作品は延長されない（問題文の条件をよく読む）。</p>"
   },
   {
    "title": "著作権法の目的",
    "html": "<svg viewBox=\"0 0 320 150\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M60 90 L260 90\" style=\"fill:none;stroke:var(--ink2);stroke-width:4\"/><polygon points=\"160,92 148,118 172,118\" style=\"fill:var(--ink2)\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"40\" y=\"50\" width=\"90\" height=\"34\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"85.0\" y=\"67.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">権利の保護</text></g><g data-s=\"2\" data-a=\"fade\"><rect x=\"190\" y=\"50\" width=\"90\" height=\"34\" rx=\"8\" style=\"fill:var(--ok);fill-opacity:.14;stroke:var(--ok);stroke-width:1.5\"/><text x=\"235.0\" y=\"67.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">公正な利用</text></g><text x=\"160\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:13px;fill:var(--ink);font-weight:700\" data-s=\"3\" data-a=\"fade\">バランス → 文化の発展</text></svg>",
    "say": "守りすぎると使えない、使わせすぎると作る人が報われない。だから例外規定や保護期間がある。"
   },
   {
    "title": "共テでの罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\"><s>登録しないと著作権は発生しない</s></div><div class=\"sl-ng\" data-s=\"2\"><s>CDを買ったから自由にネットに上げてよい</s></div><div class=\"sl-note\" data-s=\"3\">CDという「物」を買っても、曲の著作権は作者側に残る</div><div class=\"sl-ng\" data-s=\"4\"><s>作者が亡くなるとすぐ自由に使える</s></div>",
    "say": "物の持ち主になることと、著作権を持つことは別。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 著作権は創作と同時に発生（登録不要）</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 人格権＝気持ち、財産権＝複製・公衆送信など、隣接権＝伝える人</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 保護期間は原則、死後70年（翌年1月1日から数える）</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0022",
   "sm-0023",
   "sm-0028",
   "sm-0025",
   "sm-0027",
   "sm-0026"
  ]
 },
 {
  "id": "L-soc-copyright-exception",
  "area": "情報社会・デザイン",
  "title": "許諾なしで使える場合（例外規定と引用）",
  "tier": 1,
  "minutes": 8,
  "k": [
   "k-copyright-exception",
   "k-quotation",
   "k-creative-commons",
   "s-copyright-exception"
  ],
  "prereq": [
   "L-soc-copyright"
  ],
  "sims": [
   "society-rights"
  ],
  "goal": "著作物を許諾なしで使えるかを、保護期間→例外規定の条件の順に判定できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-note\">前のレッスン：著作権は作った瞬間に発生し、原則死後70年続く</div><div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">判定の順番を覚える</div><div class=\"sl-box\" data-s=\"2\">主な例外規定とその条件</div><div class=\"sl-box acc\" data-s=\"3\">引用の条件・CCライセンス</div></div>",
    "say": "「例外に当たるか」は条件が全部そろって初めてOK。条件のチェックが勝負だよ。"
   },
   {
    "title": "判定の順番",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">著作物？</div><div class=\"sl-box\" data-s=\"2\">保護期間内？</div><div class=\"sl-box\" data-s=\"3\">例外規定の条件をすべて満たす？</div><div class=\"sl-box warn\" data-s=\"4\">満たさない → 許諾が必要</div></div>",
    "say": "上から順に。どこかで「いいえ」なら、その時点で結論が出る。"
   },
   {
    "title": "主な例外（条件つき）",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">自分・家族のための複製（<span class=\"sl-key\">私的使用</span>）</div><div class=\"sl-box\" data-s=\"2\">学校の授業で必要な範囲の複製</div><div class=\"sl-box\" data-s=\"3\">ルールを守った<span class=\"sl-key\">引用</span></div><div class=\"sl-box\" data-s=\"4\">非営利・無料・無報酬の上演・演奏</div><div class=\"sl-box\" data-s=\"5\">撮影時の小さな写り込み</div></div>",
    "say": "どれも「条件つき」。条件の部分に線を引くつもりで読もう。",
    "sim": "society-rights"
   },
   {
    "title": "条件が1つ欠けたら？（私的使用）",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box ok\" data-s=\"1\">自分で聞くためにコピー</div><div class=\"sl-box warn\" data-s=\"2\">友達に配る</div><div class=\"sl-box warn\" data-s=\"3\">ネットで公開</div></div><div class=\"sl-note\" data-s=\"4\">「自分・家族など限られた範囲」を出た瞬間に例外ではなくなる</div>",
    "say": "同じ「コピー」でも、使う範囲で結論が変わるよ。",
    "more": "<p>私的使用でも、違法にアップロードされたものと知りながらダウンロードする行為や、コピーガードを外して複製する行為は認められない。</p>"
   },
   {
    "title": "引用の条件",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">自分の文章が主、引用は従</div><div class=\"sl-box\" data-s=\"2\">「」などで区別</div><div class=\"sl-box\" data-s=\"3\">必要な範囲だけ・改変しない</div><div class=\"sl-box\" data-s=\"4\">出典を明示</div></div><div class=\"sl-note\" data-s=\"5\">公表された作品が対象</div>",
    "say": "出典を書くのは条件の1つにすぎない。全部そろってはじめて引用。"
   },
   {
    "title": "引用の見た目",
    "html": "<svg viewBox=\"0 0 320 180\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"60\" y=\"6\" width=\"200\" height=\"168\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"76\" y=\"20\" width=\"168\" height=\"5\" rx=\"2\" style=\"fill:var(--ink2);fill-opacity:0.35\"/><rect x=\"76\" y=\"32\" width=\"148\" height=\"5\" rx=\"2\" style=\"fill:var(--ink2);fill-opacity:0.35\"/><rect x=\"76\" y=\"44\" width=\"128\" height=\"5\" rx=\"2\" style=\"fill:var(--ink2);fill-opacity:0.35\"/><rect x=\"76\" y=\"56\" width=\"168\" height=\"5\" rx=\"2\" style=\"fill:var(--ink2);fill-opacity:0.35\"/><rect x=\"76\" y=\"68\" width=\"148\" height=\"5\" rx=\"2\" style=\"fill:var(--ink2);fill-opacity:0.35\"/></g><text x=\"160\" y=\"88\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\" data-s=\"1\" data-a=\"fade\">自分の文章（主）</text><g data-s=\"2\" data-a=\"fade\"><rect x=\"84\" y=\"98\" width=\"152\" height=\"36\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"116.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">「引用部分（従）」</text></g><text x=\"160\" y=\"146\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--warm);font-weight:700\" data-s=\"3\" data-a=\"fade\">出典：著者名『書名』</text><g data-s=\"1\" data-a=\"fade\"><rect x=\"76\" y=\"156\" width=\"150\" height=\"4\" rx=\"2\" style=\"fill:var(--ink2);fill-opacity:0.35\"/><rect x=\"76\" y=\"164\" width=\"150\" height=\"4\" rx=\"2\" style=\"fill:var(--ink2);fill-opacity:0.35\"/></g><path class=\"sl-ar\" d=\"M268 116 H240\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><text x=\"290\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--accent);font-weight:700\" data-s=\"4\" data-a=\"fade\">区別</text><text x=\"290\" y=\"124\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--accent);font-weight:700\" data-s=\"4\" data-a=\"fade\">できる</text></svg>",
    "say": "引用部分が主役になっていたら引用とは言えないよ。"
   },
   {
    "title": "文化祭の上演",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">営利でない</div><div class=\"sl-box\" data-s=\"2\">観客から無料</div><div class=\"sl-box\" data-s=\"3\">出演者に無報酬</div></div><div class=\"sl-box ok\" data-s=\"4\">3つそろえば許諾なしで上演できる</div><div class=\"sl-box warn\" data-s=\"5\">入場料を取る → 条件外 → 許諾が必要</div>",
    "say": "条件を1つ変えると結論が変わる。共テはここを突いてくるよ。",
    "more": "<p>上演できても、脚本を大きく書き換えるのは別の問題（翻案権・同一性保持権）になりうる。</p>"
   },
   {
    "title": "CC（クリエイティブ・コモンズ）ライセンス",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>BY</b><br>作者名を表示</div><div class=\"sl-box\" data-s=\"2\"><b>NC</b><br>非営利のみ</div><div class=\"sl-box\" data-s=\"3\"><b>ND</b><br>改変しない</div></div><div class=\"sl-box\" data-s=\"4\"><b>SA</b>：改変したら同じライセンスで公開</div><div class=\"sl-note\" data-s=\"5\">作者が「この条件なら使ってよい」と先に示す仕組み</div>",
    "say": "例えばBY-NCなら「名前を表示して、非営利なら使ってOK」という意味。"
   },
   {
    "title": "共テでの罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\"><s>出典を書けば、どれだけ使ってもよい</s></div><div class=\"sl-ng\" data-s=\"2\"><s>無料・善意なら何をしてもよい</s></div><div class=\"sl-ng\" data-s=\"3\"><s>授業で使うから、どんな量でもコピーしてよい</s></div><div class=\"sl-note\" data-s=\"4\">どの例外か → その条件を全部満たすか、を順に照合</div>",
    "say": "「〜なら何でもOK」という言い切りは、ほぼ罠だよ。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 著作物？→期間内？→例外の条件を全部満たす？の順に判定</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 私的使用・授業・引用・非営利上演・写り込みは条件つき</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 引用は主従・区別・必要な範囲・改変なし・出典明示</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0032",
   "sm-0031",
   "sm-0035",
   "sm-0034",
   "sm-0036",
   "sm-0033"
  ]
 },
 {
  "id": "L-soc-rights-map",
  "area": "情報社会・デザイン",
  "title": "どの権利？産業財産権と肖像権",
  "tier": 2,
  "minutes": 7,
  "k": [
   "k-industrial-property",
   "k-patent",
   "k-utility-model",
   "k-design-right",
   "k-trademark",
   "k-portrait-right",
   "k-publicity-right",
   "s-right-judge",
   "c-legal-judge"
  ],
  "prereq": [
   "L-soc-copyright"
  ],
  "sims": [
   "society-rights"
  ],
  "goal": "事例の「だれの・何についての権利か」から、特許・実用新案・意匠・商標・肖像権・パブリシティ権を特定できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-note\">前のレッスン：著作権は登録不要（無方式主義）</div><div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">産業財産権の4つ</div><div class=\"sl-box\" data-s=\"2\">1つの商品・写真に複数の権利</div><div class=\"sl-box acc\" data-s=\"3\">「だれの・何の」で権利を特定</div></div>",
    "say": "権利の名前と「守るもの」をペアで覚えるのがコツ。"
   },
   {
    "title": "産業財産権の4つ",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>特許権</b><br>発明<br>（高度な技術のアイデア）</div><div class=\"sl-box\" data-s=\"2\"><b>実用新案権</b><br>物の形・構造の<br>考案</div><div class=\"sl-box\" data-s=\"3\"><b>意匠権</b><br>見た目の<br>デザイン</div></div><div class=\"sl-box\" data-s=\"4\"><b>商標権</b>：商品名・マークなど（目印）</div><div class=\"sl-note\" data-s=\"5\">どれも特許庁に出願・登録して得る（方式主義）</div>",
    "say": "技術なら特許・実用新案、見た目なら意匠、目印なら商標。"
   },
   {
    "title": "1つの商品に3つの権利",
    "html": "<svg viewBox=\"0 0 320 170\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><rect x=\"130\" y=\"40\" width=\"60\" height=\"120\" rx=\"14\" style=\"fill:var(--surface2);stroke:var(--ink2);stroke-width:1.5\"/><rect x=\"140\" y=\"20\" width=\"40\" height=\"22\" rx=\"5\" style=\"fill:var(--accent);fill-opacity:.3;stroke:var(--accent)\"/><text x=\"160\" y=\"100\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">ロゴ</text><path class=\"sl-ar\" d=\"M126 30 H70\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"4\" y=\"16\" width=\"64\" height=\"30\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"36.0\" y=\"31.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">特許権</text></g><text x=\"36\" y=\"60\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\" data-s=\"1\" data-a=\"fade\"><tspan x=\"36\" dy=\"-6.0\">自動で閉まる</tspan><tspan x=\"36\" dy=\"12.0\">仕組み</tspan></text><path class=\"sl-ar\" d=\"M194 120 H244\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"246\" y=\"106\" width=\"70\" height=\"30\" rx=\"8\" style=\"fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:1.5\"/><text x=\"281.0\" y=\"121.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">意匠権</text></g><text x=\"281\" y=\"150\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\" data-s=\"2\" data-a=\"fade\">外観の形</text><path class=\"sl-ar\" d=\"M126 100 H70\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"fade\"><rect x=\"4\" y=\"86\" width=\"64\" height=\"30\" rx=\"8\" style=\"fill:var(--ok);fill-opacity:.14;stroke:var(--ok);stroke-width:1.5\"/><text x=\"36.0\" y=\"101.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">商標権</text></g><text x=\"36\" y=\"130\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\" data-s=\"3\" data-a=\"fade\"><tspan x=\"36\" dy=\"-6.0\">商品名</tspan><tspan x=\"36\" dy=\"12.0\">マーク</tspan></text></svg>",
    "say": "同じ水筒でも、守りたい部分ごとに別々の権利を使うよ。"
   },
   {
    "title": "守られる期間",
    "html": "<svg viewBox=\"0 0 320 150\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g data-s=\"1\" data-a=\"fade\"><text x=\"70\" y=\"24\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">特許権</text><rect x=\"78\" y=\"14\" width=\"160\" height=\"20\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.55\"/><text x=\"244\" y=\"24\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">20年</text><text x=\"78\" y=\"42\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:9px;fill:var(--ink2)\">出願から</text></g><g data-s=\"2\" data-a=\"fade\"><text x=\"70\" y=\"60\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">実用新案権</text><rect x=\"78\" y=\"50\" width=\"80\" height=\"20\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.55\"/><text x=\"164\" y=\"60\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">10年</text><text x=\"78\" y=\"78\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:9px;fill:var(--ink2)\">出願から</text></g><g data-s=\"3\" data-a=\"fade\"><text x=\"70\" y=\"96\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">意匠権</text><rect x=\"78\" y=\"86\" width=\"200\" height=\"20\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.55\"/><text x=\"284\" y=\"96\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">25年</text><text x=\"78\" y=\"114\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:9px;fill:var(--ink2)\">出願から</text></g><g data-s=\"4\" data-a=\"fade\"><text x=\"70\" y=\"132\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">商標権</text><rect x=\"78\" y=\"122\" width=\"80\" height=\"20\" rx=\"2\" style=\"fill:var(--accent);fill-opacity:0.55\"/><text x=\"164\" y=\"132\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">10年</text><text x=\"78\" y=\"150\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:9px;fill:var(--ink2)\">登録から・更新可</text></g></svg><div class=\"sl-note\" data-s=\"5\">起点に注意：商標だけ「登録から」で更新できる</div>",
    "say": "特許20・実用新案10・意匠25・商標10（更新可）。"
   },
   {
    "title": "肖像権とパブリシティ権",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>肖像権</b><br>だれでも<br>顔や姿を無断で撮られ<br>・公開されない</div><div class=\"sl-box acc\" data-s=\"2\"><b>パブリシティ権</b><br>主に有名人<br>名前・写真が持つ<br>お客を集める力</div></div><div class=\"sl-note\" data-s=\"3\">どちらも法律の条文ではなく判例（裁判）で認められてきた</div>",
    "say": "有名人の写真を無断で商品に使うのは、パブリシティ権の問題になる。"
   },
   {
    "title": "1枚の写真にも複数の権利",
    "html": "<svg viewBox=\"0 0 320 160\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><rect x=\"20\" y=\"10\" width=\"200\" height=\"140\" rx=\"6\" style=\"fill:var(--surface2);stroke:var(--ink2)\"/><circle cx=\"80\" cy=\"70\" r=\"18\" style=\"fill:var(--accent);fill-opacity:.35\"/><rect x=\"60\" y=\"92\" width=\"40\" height=\"50\" rx=\"10\" style=\"fill:var(--accent);fill-opacity:.35\"/><rect x=\"160\" y=\"30\" width=\"44\" height=\"34\" rx=\"3\" style=\"fill:var(--warm);fill-opacity:.4\"/><text x=\"182\" y=\"47\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\">キャラ</text><path class=\"sl-ar\" d=\"M100 70 H236\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><text x=\"276\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink);font-weight:700\" data-s=\"1\" data-a=\"fade\"><tspan x=\"276\" dy=\"-6.0\">写っている人</tspan><tspan x=\"276\" dy=\"12.0\">→肖像権</tspan></text><path class=\"sl-ar\" d=\"M206 47 H236\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><text x=\"276\" y=\"32\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink);font-weight:700\" data-s=\"2\" data-a=\"fade\"><tspan x=\"276\" dy=\"-6.0\">背景の絵</tspan><tspan x=\"276\" dy=\"12.0\">→著作権</tspan></text><path class=\"sl-ar\" d=\"M120 150 L236 128\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><text x=\"276\" y=\"128\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink);font-weight:700\" data-s=\"3\" data-a=\"fade\"><tspan x=\"276\" dy=\"-6.0\">撮った人</tspan><tspan x=\"276\" dy=\"12.0\">→著作権</tspan></text></svg>",
    "say": "「だれの」権利かを登場人物ごとに分けて考えよう。",
    "more": "<p>背景に小さく写り込んだだけの絵などは、写り込みの例外として許されることが多い。主役として大きく写すと別。</p>"
   },
   {
    "title": "判定の手順",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">だれの？</div><div class=\"sl-box\" data-s=\"2\">何について？</div><div class=\"sl-box acc\" data-s=\"3\">権利名</div></div><div class=\"sl-ng\" data-s=\"4\"><s>商品の形のデザイン → 商標権</s>（正しくは意匠権）</div><div class=\"sl-ng\" data-s=\"5\"><s>特許も作った瞬間に発生</s>（出願・登録が必要）</div>",
    "say": "名前の雰囲気で選ばず、「何を守るか」に戻って判定しよう。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 特許＝発明、実用新案＝形・構造、意匠＝見た目、商標＝目印</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 産業財産権は出願・登録が必要（方式主義）</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 写っている人＝肖像権、有名人の経済的価値＝パブリシティ権</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0038",
   "sm-0039",
   "sm-0041",
   "sm-0048",
   "sm-0243",
   "sm-0241"
  ]
 },
 {
  "id": "L-soc-privacy",
  "area": "情報社会・デザイン",
  "title": "個人情報とプライバシーポリシー",
  "tier": 1,
  "minutes": 8,
  "k": [
   "k-personal-info",
   "k-privacy-right",
   "k-privacy-policy",
   "k-anonymization",
   "k-privacy-mark",
   "k-identification-by-combination",
   "s-privacy-judge"
  ],
  "prereq": [],
  "sims": [],
  "goal": "個人情報に当たるかを判定し、プライバシーポリシーの条項（利用目的・第三者提供・委託）に事例を当てはめられる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">「個人情報」の範囲</div><div class=\"sl-box\" data-s=\"2\">事業者が守るルール</div><div class=\"sl-box acc\" data-s=\"3\">匿名化と粒度のトレードオフ</div></div>",
    "say": "共テでは長いプライバシーポリシーを読ませる形が出ている。条項と事例の照合が鍵。"
   },
   {
    "title": "個人情報とは",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">生きている個人の情報</div><div class=\"sl-box\" data-s=\"2\">特定の個人だと分かる</div><div class=\"sl-box acc\" data-s=\"3\">他の情報と照らし合わせて分かるものも含む</div></div><div class=\"sl-note\" data-s=\"4\">例：氏名、顔写真、指紋のデータ、マイナンバー</div>",
    "say": "名前が書いていなくても、照らし合わせて分かるなら個人情報。"
   },
   {
    "title": "名前がなくても1人に絞れる",
    "html": "<svg viewBox=\"0 0 320 170\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"20.0\" y=\"6\" width=\"280\" height=\"26\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"19.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">全校：600人</text></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"45.0\" y=\"38\" width=\"230\" height=\"26\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"51.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">2年生：200人</text></g><g data-s=\"2\" data-a=\"fade\"><rect x=\"70.0\" y=\"70\" width=\"180\" height=\"26\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"83.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">吹奏楽部：12人</text></g><g data-s=\"3\" data-a=\"fade\"><rect x=\"95.0\" y=\"102\" width=\"130\" height=\"26\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"115.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">A駅を使う：3人</text></g><g data-s=\"4\" data-a=\"fade\"><rect x=\"120.0\" y=\"134\" width=\"80\" height=\"26\" rx=\"8\" style=\"fill:var(--ng);fill-opacity:.14;stroke:var(--ng);stroke-width:1.5\"/><text x=\"160.0\" y=\"147.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">5月生まれ：1人</text></g></svg>",
    "say": "1つ1つはありふれた情報でも、重ねると1人に絞れてしまう。"
   },
   {
    "title": "個人情報とプライバシーの違い",
    "html": "<svg viewBox=\"0 0 320 140\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><circle cx=\"120\" cy=\"70\" r=\"58\" style=\"fill:var(--accent);fill-opacity:0.15;stroke:var(--accent);stroke-width:1.5\"/></g><g data-s=\"1\" data-a=\"pop\"><circle cx=\"200\" cy=\"70\" r=\"58\" style=\"fill:var(--warm);fill-opacity:0.15;stroke:var(--warm);stroke-width:1.5\"/></g><text x=\"95\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"95\" dy=\"-13.2\">個人情報</tspan><tspan x=\"95\" dy=\"13.2\">（だれか</tspan><tspan x=\"95\" dy=\"13.2\">分かる）</tspan></text><text x=\"225\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"1\" data-a=\"fade\"><tspan x=\"225\" dy=\"-13.2\">プライバシー</tspan><tspan x=\"225\" dy=\"13.2\">（私生活を</tspan><tspan x=\"225\" dy=\"13.2\">知られない）</tspan></text><text x=\"160\" y=\"132\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\" data-s=\"2\" data-a=\"fade\">重なるが同じではない</text></svg>",
    "say": "個人情報は「識別できる情報」、プライバシーは「私生活をみだりに公開されない権利」。"
   },
   {
    "title": "事業者が守るルール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">利用目的を示す</div><div class=\"sl-box\" data-s=\"2\">目的の範囲で使う</div><div class=\"sl-box acc\" data-s=\"3\">第三者に渡すには原則、本人の同意</div></div><div class=\"sl-note\" data-s=\"4\">例外：法令に基づく場合、人の命を守るために必要な場合など</div>",
    "say": "この3つを書いたものがプライバシーポリシー。"
   },
   {
    "title": "委託と第三者提供",
    "html": "<svg viewBox=\"0 0 320 150\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"110\" y=\"60\" width=\"100\" height=\"40\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"80.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">会社（会員情報）</text></g><path class=\"sl-ar\" d=\"M108 80 H58\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"4\" y=\"60\" width=\"52\" height=\"40\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"30.0\" y=\"80.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"30.0\" dy=\"-6.6\">配送</tspan><tspan x=\"30.0\" dy=\"13.2\">業者</tspan></text></g><text x=\"30\" y=\"116\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ok);font-weight:700\" data-s=\"2\" data-a=\"fade\">委託（目的のため）</text><text x=\"30\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ok)\" data-s=\"2\" data-a=\"fade\">第三者提供ではない</text><path class=\"sl-ar\" d=\"M212 80 H262\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"fade\"><rect x=\"264\" y=\"60\" width=\"52\" height=\"40\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"290.0\" y=\"80.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"290.0\" dy=\"-6.6\">提携</tspan><tspan x=\"290.0\" dy=\"13.2\">企業</tspan></text></g><text x=\"290\" y=\"116\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ng);font-weight:700\" data-s=\"4\" data-a=\"fade\">広告用に提供</text><text x=\"290\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ng)\" data-s=\"4\" data-a=\"fade\">原則、本人の同意</text></svg>",
    "say": "配送を頼むのは「目的を果たすための委託」。広告用に別会社へ渡すのは第三者提供。"
   },
   {
    "title": "匿名化と粒度",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>元データ</b><br>住所：○市△町1-2<br>年齢：16歳</div><div class=\"sl-box ok\" data-s=\"2\"><b>粗くする</b><br>住所：○市<br>年齢：10代</div></div><div class=\"sl-flow\"><div class=\"sl-box ok\" data-s=\"3\">特定されにくい</div><div class=\"sl-box warn\" data-s=\"4\">細かい分析は<br>できない</div></div>",
    "say": "守ることと役立てることはトレードオフ。どこまで粗くするかを目的で決める。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-box\" data-s=\"1\">ポリシーの文章＋事例 → 「どの条項に当たるか」</div><div class=\"sl-ng\" data-s=\"2\"><s>氏名を消せば必ず特定できない</s></div><div class=\"sl-ng\" data-s=\"3\"><s>業務の委託先への提供も第三者提供</s></div><div class=\"sl-note\" data-s=\"4\">資料（ポリシー）に書いてある言葉で判断する</div>",
    "say": "一般常識ではなく、問題文のポリシーの文言に当てはめよう。",
    "more": "<p>人種・信条・病歴・犯罪の経歴など、差別や偏見につながりうる情報は「要配慮個人情報」として、取得に原則本人の同意が必要。個人情報を適切に扱う事業者に付けられる目安として「プライバシーマーク」がある。</p>"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 生きている個人を特定できる情報（照合して分かるものも）</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 目的の範囲で使い、第三者提供は原則同意。委託は第三者提供ではない</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 粒度を粗くすると守れるが、細かい分析はできなくなる</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0043",
   "sm-0047",
   "sm-0046",
   "sm-0051",
   "sm-0332",
   "sm-0045"
  ]
 },
 {
  "id": "L-soc-sns-identify",
  "area": "情報社会・デザイン",
  "title": "SNSの投稿から特定される流れ",
  "tier": 1,
  "minutes": 7,
  "k": [
   "k-identification-by-combination",
   "k-geotag",
   "k-metadata",
   "k-app-permission",
   "k-portrait-right",
   "s-privacy-judge"
  ],
  "prereq": [
   "L-soc-privacy",
   "L-soc-info-media"
  ],
  "sims": [],
  "goal": "無害に見える投稿の組合せや写真の付加情報から個人が特定される流れを説明し、防ぐ行動を選べる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-note\">前のレッスン：照らし合わせて分かる情報も個人情報</div><div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">組合せで特定される流れ</div><div class=\"sl-box\" data-s=\"2\">写真に隠れた情報</div><div class=\"sl-box acc\" data-s=\"3\">防ぐための行動</div></div>",
    "say": "共テでは、投稿を少しずつ重ねて特定していく推理の流れを追わせる問題が出ているよ。"
   },
   {
    "title": "1つ1つは無害に見える",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\">🏆<br>大会で優勝！</div><div class=\"sl-box\" data-s=\"2\">📷<br>友達と制服で</div><div class=\"sl-box\" data-s=\"3\">🚉<br>いつもの駅</div></div><p data-s=\"4\">どれも名前や住所は書いていない……</p>",
    "say": "どれか1つなら、たしかに特定は難しい。でも……"
   },
   {
    "title": "重ねると特定される",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">① 大会の結果を投稿</div><div class=\"sl-box\" data-s=\"2\">② 出場校が数校にしぼれる</div><div class=\"sl-box\" data-s=\"3\">③ 制服の写真 → 学校が決まる</div><div class=\"sl-box\" data-s=\"4\">④ 部の記事・名簿 → 名前</div><div class=\"sl-box warn\" data-s=\"5\">⑤ 最寄り駅の写真 → 生活圏</div></div>",
    "say": "各段で「何から何が分かったか」を対応させて読むのが共テの解き方。"
   },
   {
    "title": "写真に隠れた情報",
    "html": "<svg viewBox=\"0 0 320 162\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><rect x=\"30\" y=\"20\" width=\"150\" height=\"110\" rx=\"6\" style=\"fill:var(--surface2);stroke:var(--ink2)\"/><text x=\"105\" y=\"75\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:13px;fill:var(--ink)\">庭の写真</text><path class=\"sl-ar\" d=\"M182 75 H214\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"216\" y=\"30\" width=\"100\" height=\"90\" rx=\"8\" style=\"fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:1.5;stroke-dasharray:4 3\"/></g><text x=\"266\" y=\"50\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"2\" data-a=\"fade\">撮影日時</text><text x=\"266\" y=\"74\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ng);font-weight:700\" data-s=\"2\" data-a=\"fade\">緯度・経度</text><text x=\"266\" y=\"98\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\" data-s=\"2\" data-a=\"fade\">機種名</text><text x=\"160\" y=\"150\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\" data-s=\"3\" data-a=\"fade\">見えない付加情報＝メタデータ</text></svg>",
    "say": "位置情報を記録する設定のまま撮ると、写真に撮影地点が残る。",
    "more": "<p>撮影地点の緯度・経度を写真に記録したものをジオタグという。投稿時に自動で消すサービスもあるが、設定やサービスによっては残ったまま公開される。</p>"
   },
   {
    "title": "高画質の写真にも注意",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">高解像度で撮影</div><div class=\"sl-box\" data-s=\"2\">拡大すると窓の外・瞳の映り込み・指先が見える</div><div class=\"sl-box warn\" data-s=\"3\">場所や指紋の情報が読み取られるおそれ</div></div>",
    "say": "写っている「背景」や「映り込み」も情報になるよ。"
   },
   {
    "title": "アプリの権限",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>懐中電灯アプリ</b><br>カメラのライトだけ<br>使えれば十分</div><div class=\"sl-box warn\" data-s=\"2\"><b>求められた権限</b><br>連絡先・位置情報</div></div><div class=\"sl-box ok\" data-s=\"3\">機能に必要のない権限は許可しない</div>",
    "say": "判断基準は「その機能に本当に必要か」。"
   },
   {
    "title": "消せない・広がる",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">保存・転送される<br>（複製性・伝播性）</div><div class=\"sl-box\" data-s=\"2\">元を消しても残る<br>（残存性）</div></div><div class=\"sl-box\" data-s=\"3\">友達が写っている写真は<span class=\"sl-key\">本人の許可</span>をとってから（肖像権）</div>",
    "say": "投稿する前に「ずっと残ってもよいか」を考えよう。"
   },
   {
    "title": "共テでの罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\"><s>鍵アカウントだから安全</s>（フォロワーが保存・転送しうる）</div><div class=\"sl-ng\" data-s=\"2\"><s>名前を書いていないから特定されない</s></div><div class=\"sl-note\" data-s=\"3\">推理の各段で「使った手がかり」を問題文から確認する</div>",
    "say": "「限定公開」も、見た人が保存すれば外に出てしまうよ。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 無害な投稿も組み合わせると個人が特定される</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 写真には位置などのメタデータや映り込みが含まれうる</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 必要のない権限は許可しない・人を写すなら許可をとる</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0044",
   "sm-0245",
   "sm-0050",
   "sm-0246",
   "sm-0049"
  ]
 },
 {
  "id": "L-soc-sec-cia",
  "area": "セキュリティ",
  "title": "情報セキュリティの3要素と対策",
  "tier": 1,
  "minutes": 7,
  "k": [
   "k-info-security",
   "k-confidentiality",
   "k-integrity",
   "k-availability",
   "k-access-right",
   "k-security-policy",
   "s-security-match"
  ],
  "prereq": [],
  "sims": [
   "sec-cia",
   "sec-access"
  ],
  "goal": "事例で損なわれた要素（機密性・完全性・可用性）を判定し、対策と主に守られる要素を対応付けられる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">3要素の意味</div><div class=\"sl-box\" data-s=\"2\">事例 → 損なわれた要素</div><div class=\"sl-box acc\" data-s=\"3\">対策 → 守られる要素</div></div>",
    "say": "3要素の対応付けは毎年のように出る基本。表で整理しよう。"
   },
   {
    "title": "3つの要素",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box acc\" data-s=\"1\"><b>機密性</b><br>許可された人<br>だけが見られる</div><div class=\"sl-box acc\" data-s=\"2\"><b>完全性</b><br>壊れていない<br>書き換えられていない</div><div class=\"sl-box acc\" data-s=\"3\"><b>可用性</b><br>必要なときに<br>使える</div></div><div class=\"sl-note\" data-s=\"4\">「見せない・変えない・止めない」と覚える</div>",
    "say": "英語の頭文字からCIAとも呼ぶよ。"
   },
   {
    "title": "事例 → 損なわれた要素",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">成績表が外部に流出 → <span class=\"sl-key\">機密性</span></div><div class=\"sl-box\" data-s=\"2\">点数が書き換えられた → <span class=\"sl-key\">完全性</span></div><div class=\"sl-box\" data-s=\"3\">サーバが止まり使えない → <span class=\"sl-key\">可用性</span></div></div>",
    "say": "「見られた」「変わった」「使えない」のどれかで判定。",
    "sim": "sec-cia"
   },
   {
    "title": "対策 → 主に守られる要素",
    "html": "<svg viewBox=\"0 0 320 166\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"4\" y=\"14\" width=\"140\" height=\"34\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"74.0\" y=\"31.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">アクセス権・暗号化</text></g><g><rect x=\"220\" y=\"14\" width=\"96\" height=\"34\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"268.0\" y=\"31.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">機密性</text></g><path class=\"sl-ar\" d=\"M146 31 H216\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"1\" data-a=\"draw\"/><g><rect x=\"4\" y=\"66\" width=\"140\" height=\"34\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"74.0\" y=\"83.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">デジタル署名</text></g><g><rect x=\"220\" y=\"66\" width=\"96\" height=\"34\" rx=\"8\" style=\"fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:1.5\"/><text x=\"268.0\" y=\"83.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">完全性</text></g><path class=\"sl-ar\" d=\"M146 83 H216\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--warm)\" data-s=\"2\" data-a=\"draw\"/><g><rect x=\"4\" y=\"118\" width=\"140\" height=\"34\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"74.0\" y=\"135.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">バックアップ・予備の機器</text></g><g><rect x=\"220\" y=\"118\" width=\"96\" height=\"34\" rx=\"8\" style=\"fill:var(--ok);fill-opacity:.14;stroke:var(--ok);stroke-width:1.5\"/><text x=\"268.0\" y=\"135.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">可用性</text></g><path class=\"sl-ar\" d=\"M146 135 H216\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--ok)\" data-s=\"3\" data-a=\"draw\"/></svg>",
    "say": "「主に」何を守るかで答える。バックアップは壊れても復旧して使い続けるため＝可用性。"
   },
   {
    "title": "ランサムウェアの例",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">ファイルが暗号化され開けない</div><div class=\"sl-box warn\" data-s=\"2\">使えない＝可用性</div></div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"3\">データを盗み出して公開すると脅す</div><div class=\"sl-box warn\" data-s=\"4\">見られる＝機密性</div></div><div class=\"sl-note\" data-s=\"5\">1つの事件で複数の要素が損なわれることもある。問いが何を聞いているかを確認</div>",
    "say": "同じ攻撃でも、どの被害に注目するかで答える要素が変わる。"
   },
   {
    "title": "アクセス権：必要な人に必要なだけ",
    "html": "<svg viewBox=\"0 0 320 130\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"10\" y=\"10\" width=\"100\" height=\"30\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"60.0\" y=\"25.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">成績ファイル</text></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"140\" y=\"10\" width=\"80\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"180.0\" y=\"25.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">担任</text></g><text x=\"275\" y=\"25\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ok);font-weight:700\" data-s=\"1\" data-a=\"fade\">読む・書く</text><g data-s=\"2\" data-a=\"fade\"><rect x=\"140\" y=\"50\" width=\"80\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"180.0\" y=\"65.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">他の先生</text></g><text x=\"275\" y=\"65\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--warm);font-weight:700\" data-s=\"2\" data-a=\"fade\">読むだけ</text><g data-s=\"3\" data-a=\"fade\"><rect x=\"140\" y=\"90\" width=\"80\" height=\"30\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"180.0\" y=\"105.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">生徒</text></g><text x=\"275\" y=\"105\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ng);font-weight:700\" data-s=\"3\" data-a=\"fade\">見られない</text></svg>",
    "say": "最小限の権限だけを与えると、乗っ取られても被害を小さくできる。",
    "sim": "sec-access"
   },
   {
    "title": "情報セキュリティポリシー",
    "html": "<svg viewBox=\"0 0 320 156\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><polygon points=\"160,8 210,58 110,58\" style=\"fill:var(--accent);fill-opacity:.25;stroke:var(--accent)\"/><text x=\"160\" y=\"42\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">基本方針</text><g data-s=\"1\" data-a=\"fade\"><polygon points=\"108,62 212,62 254,104 66,104\" style=\"fill:var(--accent);fill-opacity:.15;stroke:var(--accent)\"/><text x=\"160\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">対策基準</text></g><g data-s=\"2\" data-a=\"fade\"><polygon points=\"64,108 256,108 300,150 20,150\" style=\"fill:var(--accent);fill-opacity:.08;stroke:var(--accent)\"/><text x=\"160\" y=\"130\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">実施手順（具体的なやり方）</text></g></svg>",
    "say": "組織として「何を・どう守るか」を決めた方針。上ほど抽象的、下ほど具体的。"
   },
   {
    "title": "共テでの罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\"><s>サーバの増強は機密性の対策</s>（止まらないため＝可用性）</div><div class=\"sl-ng\" data-s=\"2\"><s>残存性はセキュリティの要素</s>（情報の特性）</div><div class=\"sl-note\" data-s=\"3\">「主に」守られる要素を1つ選ぶ。他の要素にも少し効く、では選ばない</div>",
    "say": "用語が似ている「情報の特性」と混ぜないように。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 機密性＝見せない、完全性＝変えない、可用性＝止めない</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> アクセス権・暗号化→機密性、署名→完全性、バックアップ→可用性</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 「主に」どの要素かを事例の被害から判定</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "cn-0155",
   "cn-0156",
   "cn-0157",
   "cn-0158",
   "cn-0165",
   "cn-0164"
  ]
 },
 {
  "id": "L-soc-sec-behavior",
  "area": "セキュリティ",
  "title": "だましの手口・パスワード・不正アクセス禁止法",
  "tier": 1,
  "minutes": 9,
  "k": [
   "k-phishing",
   "k-social-engineering",
   "k-malware",
   "k-software-update",
   "k-strong-password",
   "k-password-cracking",
   "k-two-factor",
   "k-unauthorized-access-law",
   "s-sec-behavior",
   "s-password-strength",
   "s-law-match"
  ],
  "prereq": [
   "L-soc-sec-cia"
  ],
  "sims": [
   "sec-auth"
  ],
  "goal": "フィッシングなどの手口と適切な行動を選び、パスワードの強さを計算し、行為と法律を対応付けられる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-note\">前のレッスン：機密性・完全性・可用性</div><div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">だましの手口と正しい行動</div><div class=\"sl-box\" data-s=\"2\">パスワードの強さを計算する</div><div class=\"sl-box acc\" data-s=\"3\">不正アクセス禁止法に当たる行為</div></div>",
    "say": "身近な場面の判断問題として出るよ。手口の「流れ」を押さえよう。"
   },
   {
    "title": "フィッシングの流れ",
    "html": "<svg viewBox=\"0 0 320 140\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"4\" y=\"10\" width=\"80\" height=\"34\" rx=\"8\" style=\"fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:1.5\"/><text x=\"44.0\" y=\"27.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">偽のSMS</text></g><path class=\"sl-ar\" d=\"M86 27 H120\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"122\" y=\"10\" width=\"86\" height=\"34\" rx=\"8\" style=\"fill:var(--ng);fill-opacity:.14;stroke:var(--ng);stroke-width:1.5\"/><text x=\"165.0\" y=\"27.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\"><tspan x=\"165.0\" dy=\"-6.0\">本物そっくり</tspan><tspan x=\"165.0\" dy=\"12.0\">の偽サイト</tspan></text></g><path class=\"sl-ar\" d=\"M210 27 H244\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"246\" y=\"10\" width=\"70\" height=\"34\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"281.0\" y=\"27.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\"><tspan x=\"281.0\" dy=\"-6.0\">ID・PW</tspan><tspan x=\"281.0\" dy=\"12.0\">入力</tspan></text></g><path class=\"sl-ar\" d=\"M280 46 V80 H230\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><g data-s=\"3\" data-a=\"fade\"><rect x=\"150\" y=\"64\" width=\"78\" height=\"34\" rx=\"8\" style=\"fill:var(--ng);fill-opacity:.14;stroke:var(--ng);stroke-width:1.5\"/><text x=\"189.0\" y=\"81.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">攻撃者</text></g><path class=\"sl-ar\" d=\"M150 81 H96\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/><g data-s=\"4\" data-a=\"fade\"><rect x=\"4\" y=\"64\" width=\"90\" height=\"34\" rx=\"8\" style=\"fill:var(--ng);fill-opacity:.14;stroke:var(--ng);stroke-width:1.5\"/><text x=\"49.0\" y=\"81.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\"><tspan x=\"49.0\" dy=\"-6.0\">本物のサイト</tspan><tspan x=\"49.0\" dy=\"12.0\">に不正ログイン</tspan></text></g><text x=\"160\" y=\"124\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\" data-s=\"5\" data-a=\"fade\">だまして入力させる＝フィッシング</text></svg>",
    "say": "入力したIDとパスワードは攻撃者に送られ、本物のサイトで使われる。"
   },
   {
    "title": "見抜く・入れてしまったら",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">リンクは開かず、公式アプリやブックマークから確認</div><div class=\"sl-box\" data-s=\"2\">入力してしまったら、すぐにパスワードを変更</div><div class=\"sl-box acc\" data-s=\"3\">同じパスワードの他のサービスも変更・運営へ連絡</div></div>",
    "say": "「本物そっくり」なので見た目では見抜けない。入口を自分で選ぶのが基本。"
   },
   {
    "title": "ICTを使わない手口",
    "html": "<p data-s=\"1\"><span class=\"sl-key\">ソーシャルエンジニアリング</span>＝人の油断やすきをつく</p><div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"2\">入力を<br>のぞき見</div><div class=\"sl-box\" data-s=\"3\">管理者を装う<br>電話</div><div class=\"sl-box\" data-s=\"4\">捨てた書類<br>をあさる</div></div>",
    "say": "技術ではなく「人」をだます。対策も人の行動になるよ。"
   },
   {
    "title": "パスワードの強さ＝組合せの数",
    "html": "<div class=\"sl-formula\" data-s=\"1\">文字の種類<sup>文字数</sup></div><div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"2\">数字4桁<br>10<sup>4</sup>＝<b data-a=\"count\" data-to=\"10000\">0</b>通り</div><div class=\"sl-box acc\" data-s=\"3\">数字6桁<br>10<sup>6</sup>＝<b data-a=\"count\" data-to=\"1000000\">0</b>通り</div></div><div class=\"sl-big\" data-s=\"4\" data-a=\"pop\">100倍</div>",
    "say": "1文字増えるごとに「文字の種類」倍になる。足し算ではなくかけ算だよ。",
    "more": "<p>8文字で、使える文字を英小文字26種類から英大小文字＋数字の62種類に増やすと、26<sup>8</sup>→62<sup>8</sup>で約1000倍（(62/26)<sup>8</sup>≒1046）。</p>"
   },
   {
    "title": "使い回しの危険",
    "html": "<svg viewBox=\"0 0 320 156\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"10\" y=\"50\" width=\"80\" height=\"40\" rx=\"8\" style=\"fill:var(--ng);fill-opacity:.14;stroke:var(--ng);stroke-width:1.5\"/><text x=\"50.0\" y=\"70.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\"><tspan x=\"50.0\" dy=\"-6.6\">サービスA</tspan><tspan x=\"50.0\" dy=\"13.2\">から流出</tspan></text></g><g data-s=\"1\" data-a=\"fade\"><rect x=\"110\" y=\"56\" width=\"90\" height=\"28\" rx=\"8\" style=\"fill:var(--warm);fill-opacity:.14;stroke:var(--warm);stroke-width:1.5\"/><text x=\"155.0\" y=\"70.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">ID・PW一覧</text></g><path class=\"sl-ar\" d=\"M92 70 H108\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M202 64 L244 26\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M202 70 H244\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M202 76 L244 114\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"246\" y=\"10\" width=\"70\" height=\"28\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"281.0\" y=\"24.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">B</text></g><g data-s=\"2\" data-a=\"fade\"><rect x=\"246\" y=\"56\" width=\"70\" height=\"28\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"281.0\" y=\"70.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">C</text></g><g data-s=\"2\" data-a=\"fade\"><rect x=\"246\" y=\"100\" width=\"70\" height=\"28\" rx=\"8\" style=\"fill:var(--surface2);stroke:var(--line);stroke-width:1.2\"/><text x=\"281.0\" y=\"114.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">D</text></g><text x=\"160\" y=\"142\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ng);font-weight:700\" data-s=\"3\" data-a=\"fade\">使い回していると全部入られる</text></svg>",
    "say": "1か所の流出が、他のサービスの乗っ取りにつながる。"
   },
   {
    "title": "多要素認証で止める",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">知識<br>パスワード</div><div class=\"sl-box acc\" data-s=\"2\">所持<br>スマホに届くコード</div></div><div class=\"sl-box ok\" data-s=\"3\">パスワードが盗まれても、スマホがなければ入れない</div><div class=\"sl-ng\" data-s=\"4\"><s>パスワード＋秘密の質問＝二要素</s>（どちらも知識）</div>",
    "say": "「違う種類」の要素を組み合わせるのが二要素認証。",
    "sim": "sec-auth"
   },
   {
    "title": "不正アクセス禁止法",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">他人のID・パスワードで無断ログイン</div><div class=\"sl-box\" data-s=\"2\">他人のID・パスワードを無断で人に教える</div><div class=\"sl-box\" data-s=\"3\">偽サイトでID・パスワードを入力させる</div></div><div class=\"sl-note\" data-s=\"4\">ログインしただけ・見ただけでも違反。被害の有無は関係ない</div>",
    "say": "「中身を見ただけ」でも、ログインした時点でアウト。"
   },
   {
    "title": "行為と法律の対応",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">他人のPWでログイン → 不正アクセス禁止法</div><div class=\"sl-box\" data-s=\"2\">漫画を無断でアップロード → 著作権法</div><div class=\"sl-box\" data-s=\"3\">会員情報を同意なく他社へ → 個人情報保護法</div></div><div class=\"sl-note\" data-s=\"4\">ウイルスなどのマルウェアには、OS・アプリの更新（修正）で穴をふさぐ</div>",
    "say": "「どんな行為を規制する法律か」で区別しよう。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> リンクを開かず公式の入口から。入力したらすぐ変更</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 強さ＝文字の種類^文字数。使い回さない、多要素認証</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 無断ログインは被害がなくても不正アクセス禁止法違反</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0259",
   "sm-0053",
   "cn-0173",
   "cn-0171",
   "cn-0168",
   "sm-0263"
  ]
 },
 {
  "id": "L-soc-problem",
  "area": "情報社会・デザイン",
  "title": "問題解決の進め方（PDCA・PPDAC・発想法）",
  "tier": 4,
  "minutes": 7,
  "k": [
   "k-problem",
   "k-problem-solving",
   "k-problem-process",
   "k-pdca",
   "k-ppdac",
   "k-brainstorming",
   "k-diverge-converge",
   "k-kj-method",
   "k-tree-methods"
  ],
  "prereq": [],
  "sims": [
   "society-problem"
  ],
  "goal": "問題解決の各段階（PDCA・PPDAC）で何をするかを事例に当てはめ、発想・整理の手法を使い分けられる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">「問題」とは何か</div><div class=\"sl-box\" data-s=\"2\">PDCAとPPDACの各段階</div><div class=\"sl-box acc\" data-s=\"3\">発想を広げる・まとめる手法</div></div>",
    "say": "出題は少なめだけど、用語と段階の対応はすぐ取れる。"
   },
   {
    "title": "問題＝理想と現状のギャップ",
    "html": "<svg viewBox=\"0 0 320 150\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M20 30 H300\" style=\"fill:none;stroke:var(--ok);stroke-width:3\"/><text x=\"30\" y=\"18\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ok);font-weight:700\">理想（あるべき姿）</text><path d=\"M20 120 H300\" style=\"fill:none;stroke:var(--ng);stroke-width:3\" data-s=\"1\" data-a=\"draw\"/><text x=\"30\" y=\"136\" text-anchor=\"start\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ng);font-weight:700\" data-s=\"1\" data-a=\"fade\">現状</text><path class=\"sl-ar\" d=\"M200 116 V36\" marker-end=\"url(#sl-ah)\" style=\"stroke:var(--accent)\" data-s=\"2\" data-a=\"draw\"/><text x=\"250\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--accent);font-weight:700\" data-s=\"2\" data-a=\"fade\">ギャップ＝問題</text></svg>",
    "say": "「困っていること」ではなく、あるべき姿との差が問題。"
   },
   {
    "title": "問題解決の流れ",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">問題の発見</div><div class=\"sl-box\" data-s=\"2\">問題の明確化</div><div class=\"sl-box\" data-s=\"3\">解決案の検討</div><div class=\"sl-box\" data-s=\"4\">決定・実行</div><div class=\"sl-box acc\" data-s=\"5\">評価 → 次の改善へ</div></div>",
    "say": "評価で終わりではなく、次の改善につなげるのがポイント。",
    "sim": "society-problem"
   },
   {
    "title": "PDCAサイクル",
    "html": "<svg viewBox=\"0 0 320 160\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g><rect x=\"116\" y=\"4\" width=\"88\" height=\"32\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"20.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">P 計画</text></g><g data-s=\"2\" data-a=\"fade\"><rect x=\"236\" y=\"64\" width=\"88\" height=\"32\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"280.0\" y=\"80.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">D 実行</text></g><g data-s=\"3\" data-a=\"fade\"><rect x=\"116\" y=\"124\" width=\"88\" height=\"32\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160.0\" y=\"140.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">C 評価</text></g><g data-s=\"4\" data-a=\"fade\"><rect x=\"-4\" y=\"64\" width=\"88\" height=\"32\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"40.0\" y=\"80.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\">A 改善</text></g><path class=\"sl-ar\" d=\"M206 26 C250 34, 270 46, 278 62\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M278 98 C270 120, 250 130, 206 136\" marker-end=\"url(#sl-ah)\" data-s=\"2\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M114 136 C70 130, 50 120, 42 98\" marker-end=\"url(#sl-ah)\" data-s=\"3\" data-a=\"draw\"/><path class=\"sl-ar\" d=\"M42 62 C50 46, 70 34, 114 26\" marker-end=\"url(#sl-ah)\" data-s=\"4\" data-a=\"draw\"/></svg>",
    "say": "Aは「Action＝改善」。Dの「実行」と混同しないで。"
   },
   {
    "title": "PPDAC（データで調べるとき）",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">Problem<br>問題</div><div class=\"sl-box acc\" data-s=\"2\">Plan<br>計画</div><div class=\"sl-box\" data-s=\"3\">Data<br>収集</div></div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"4\">Analysis<br>分析</div><div class=\"sl-box\" data-s=\"5\">Conclusion<br>結論</div></div><div class=\"sl-note\" data-s=\"6\">Planでは「何のデータを・どう集めるか」を決める（まだ集めない）</div>",
    "say": "Planとデータ収集を混同しやすい。集める前に計画を立てるんだ。"
   },
   {
    "title": "広げてから、まとめる",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>発散</b>：ブレーンストーミング<br>批判しない・量を出す<br>自由に・人の案に乗る</div><div class=\"sl-box acc\" data-s=\"2\"><b>収束</b>：KJ法<br>カードを似たもので<br>グループ化→名前→関係を図に</div></div><div class=\"sl-ng\" data-s=\"3\"><s>ブレストで出た案をその場で批判する</s></div>",
    "say": "最初は量。整理はそのあと。順番が大事だよ。"
   },
   {
    "title": "原因を整理する図",
    "html": "<svg viewBox=\"0 0 320 166\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M20 80 H250\" style=\"fill:none;stroke:var(--ink2);stroke-width:3\"/><g><rect x=\"252\" y=\"62\" width=\"64\" height=\"36\" rx=\"8\" style=\"fill:var(--ng);fill-opacity:.14;stroke:var(--ng);stroke-width:1.5\"/><text x=\"284.0\" y=\"80.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\"><tspan x=\"284.0\" dy=\"-6.0\">結果</tspan><tspan x=\"284.0\" dy=\"12.0\">（問題）</tspan></text></g><path d=\"M60 30 L100 80\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\" data-s=\"1\" data-a=\"draw\"/><path d=\"M140 30 L180 80\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\" data-s=\"1\" data-a=\"draw\"/><path d=\"M60 130 L100 80\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\" data-s=\"1\" data-a=\"draw\"/><path d=\"M140 130 L180 80\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\" data-s=\"1\" data-a=\"draw\"/><text x=\"56\" y=\"22\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\" data-s=\"1\" data-a=\"fade\">人</text><text x=\"136\" y=\"22\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\" data-s=\"1\" data-a=\"fade\">方法</text><text x=\"56\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\" data-s=\"1\" data-a=\"fade\">設備</text><text x=\"136\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\" data-s=\"1\" data-a=\"fade\">材料</text><text x=\"160\" y=\"158\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--accent);font-weight:700\" data-s=\"2\" data-a=\"fade\">原因を大分類→細かい要因へ</text></svg>",
    "say": "魚の骨の形なので「フィッシュボーン図」とも呼ぶ特性要因図。",
    "more": "<p>ロジックツリーは、左に目的や問題を置き、右へ「なぜ？」（原因の分解）や「どうやって？」（手段の分解）をくり返して枝分かれさせる図。</p>"
   },
   {
    "title": "共テでの罠",
    "html": "<div class=\"sl-box\" data-s=\"1\">貸出数を増やす計画 → 実施 → 比べたら増えていない</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">今はC（評価）</div><div class=\"sl-box ok\" data-s=\"3\">次はA：原因を考え改善策</div></div><div class=\"sl-ng\" data-s=\"4\"><s>評価したから終わり</s></div>",
    "say": "事例の今の段階を特定してから、次にすることを選ぼう。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 問題＝理想と現状のギャップ</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> PDCAのAは改善。PPDACのPlanは集め方を決める段階</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 発散（ブレスト）→収束（KJ法）の順</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0069",
   "sm-0061",
   "sm-0065",
   "sm-0066",
   "sm-0062",
   "sm-0064"
  ]
 },
 {
  "id": "L-soc-design-structure",
  "area": "情報社会・デザイン",
  "title": "情報デザイン：整理の基準と構造化",
  "tier": 1,
  "minutes": 8,
  "k": [
   "k-information-design",
   "k-latch",
   "k-structuring",
   "k-visualization",
   "k-diagram-types",
   "k-visual-hierarchy",
   "s-latch",
   "s-doc-structure",
   "s-diagram-choose",
   "c-info-design"
  ],
  "prereq": [],
  "sims": [
   "design-visual"
  ],
  "goal": "整理の基準（LATCH）を判別し、関係に合う図解の型と、見出し・箇条書き・字下げによる文書の構造を選べる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">情報デザインの3つの手法</div><div class=\"sl-box\" data-s=\"2\">LATCHで並べ方を見分ける</div><div class=\"sl-box acc\" data-s=\"3\">図解の型・文書の構造化</div></div>",
    "say": "共テの情報デザインは「目的に合う整理か」を判断させる問題が中心。"
   },
   {
    "title": "情報デザインの3つの手法",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>抽象化</b><br>要点だけ残す<br>例：路線図・ピクトグラム</div><div class=\"sl-box\" data-s=\"2\"><b>可視化</b><br>見える形に<br>例：グラフ</div><div class=\"sl-box\" data-s=\"3\"><b>構造化</b><br>関係を整理<br>例：見出し・箇条書き</div></div>",
    "say": "伝わるように「形を整える」のが情報デザイン。",
    "sim": "design-visual"
   },
   {
    "title": "整理の5つの基準（LATCH）",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\"><b>L</b> 場所：近い順・地図上</div><div class=\"sl-box\" data-s=\"2\"><b>A</b> 五十音・アルファベット順</div><div class=\"sl-box\" data-s=\"3\"><b>T</b> 時間：日付順・時刻順</div><div class=\"sl-box\" data-s=\"4\"><b>C</b> カテゴリー：種類別</div><div class=\"sl-box acc\" data-s=\"5\"><b>H</b> 階層：量の大小・順位</div></div>",
    "say": "Hの「階層」は量の大小や順位のこと。ここが一番まちがえやすい。"
   },
   {
    "title": "どの基準？",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">売上の多い順 → <span data-s=\"1\" data-a=\"mark\">H</span></div><div class=\"sl-box\" data-s=\"2\">行事を月ごと → <span data-s=\"2\" data-a=\"mark\">T</span></div><div class=\"sl-box\" data-s=\"3\">現在地から近い順 → <span data-s=\"3\" data-a=\"mark\">L</span></div><div class=\"sl-box\" data-s=\"4\">ジャンル別 → <span data-s=\"4\" data-a=\"mark\">C</span></div></div><div class=\"sl-ng\" data-s=\"5\"><s>人気ランキング → カテゴリー</s>（順位はH）</div>",
    "say": "「何を軸に並べているか」を一語で言ってから基準を選ぼう。"
   },
   {
    "title": "関係に合う図解の型",
    "html": "<svg viewBox=\"0 0 320 104\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g data-s=\"1\" data-a=\"pop\"><circle cx=\"24\" cy=\"40\" r=\"14\" style=\"fill:var(--accent);fill-opacity:.2;stroke:var(--accent)\"/><circle cx=\"40\" cy=\"40\" r=\"14\" style=\"fill:var(--warm);fill-opacity:.2;stroke:var(--warm)\"/><text x=\"32\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink);font-weight:700\">ベン図</text><text x=\"32\" y=\"94\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--accent)\">重なり</text></g><g data-s=\"2\" data-a=\"pop\"><path d=\"M96 28 L82 52 M96 28 L110 52\" style=\"fill:none;stroke:var(--accent);stroke-width:1.5\"/><circle cx=\"96\" cy=\"26\" r=\"5\" style=\"fill:var(--accent)\"/><circle cx=\"82\" cy=\"54\" r=\"5\" style=\"fill:var(--accent)\"/><circle cx=\"110\" cy=\"54\" r=\"5\" style=\"fill:var(--accent)\"/><text x=\"96\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink);font-weight:700\">ツリー</text><text x=\"96\" y=\"94\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--accent)\">階層</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"142\" y=\"22\" width=\"36\" height=\"36\" style=\"fill:none;stroke:var(--accent)\"/><path d=\"M160 22 V58 M142 40 H178\" style=\"fill:none;stroke:var(--accent);stroke-width:1.5\"/><text x=\"160\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink);font-weight:700\">マトリックス</text><text x=\"160\" y=\"94\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--accent)\">2つの軸</text></g><g data-s=\"4\" data-a=\"pop\"><circle cx=\"224\" cy=\"40\" r=\"16\" style=\"fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:20 5\"/><text x=\"224\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink);font-weight:700\">サイクル</text><text x=\"224\" y=\"94\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--accent)\">循環</text></g><g data-s=\"5\" data-a=\"pop\"><rect x=\"266\" y=\"33\" width=\"12\" height=\"14\" style=\"fill:var(--accent);fill-opacity:.4\"/><rect x=\"282\" y=\"33\" width=\"12\" height=\"14\" style=\"fill:var(--accent);fill-opacity:.4\"/><rect x=\"298\" y=\"33\" width=\"12\" height=\"14\" style=\"fill:var(--accent);fill-opacity:.4\"/><text x=\"288\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink);font-weight:700\">フロー</text><text x=\"288\" y=\"94\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--accent)\">順序</text></g></svg>",
    "say": "要素の数ではなく「関係」で選ぶ。両方持つ人を示すならベン図、手順ならフロー。"
   },
   {
    "title": "文書の構造化",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box warn\" data-s=\"1\">体育祭は6月10日で雨なら12日、持ち物は体操服と水筒…</div><div class=\"sl-box ok\" data-s=\"2\"><b>■ 日時</b><br>　・6月10日（雨天12日）<br><b>■ 持ち物</b><br>　・体操服　・水筒</div></div><div class=\"sl-note\" data-s=\"3\">並列は同じ記号、下位は字下げ</div>",
    "say": "見出し・箇条書き・字下げで、上下関係と並列関係を見た目に表す。"
   },
   {
    "title": "強調と抑制",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box warn\" data-s=\"1\"><b>全部太字・全部赤</b><br>→ どれも目立たない</div><div class=\"sl-box ok\" data-s=\"2\"><b>大事な1か所だけ</b>強く、<br>補足は小さく</div></div><div class=\"sl-note\" data-s=\"3\">強調は「差」があってはじめて効く</div>",
    "say": "飾りを増やすほど伝わる、は誤り。"
   },
   {
    "title": "共テではこう問われる",
    "html": "<div class=\"sl-box\" data-s=\"1\">問題文で「行頭の記号」などの<span class=\"sl-key\">ルール</span>が与えられる</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">ルールを読む</div><div class=\"sl-box\" data-s=\"3\">1行ずつ当てはめる</div><div class=\"sl-box ok\" data-s=\"4\">表示結果・構造を選ぶ</div></div><div class=\"sl-note\" data-s=\"5\">自分の知っている書き方ではなく、問題文のルールに従う</div>",
    "say": "初めて見る記法でも、ルールが書いてあれば解ける。前提を読み飛ばさないこと。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> 抽象化・可視化・構造化で伝わる形に</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> LATCH：場所・五十音・時間・カテゴリー・階層（量・順位）</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 図解は関係で選び、文書は見出し・記号・字下げで構造を示す</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0091",
   "sm-0090",
   "sm-0092",
   "sm-0093",
   "sm-0094",
   "sm-0089"
  ]
 },
 {
  "id": "L-soc-design-ui",
  "area": "情報社会・デザイン",
  "title": "UIと使いやすさ（フィッツの法則・初期値）",
  "tier": 2,
  "minutes": 9,
  "k": [
   "k-ui",
   "k-cui-gui-vui",
   "k-usability",
   "k-signifier",
   "k-failsafe-foolproof",
   "k-logic-design",
   "k-fitts-law",
   "k-default-value-design",
   "s-ui-evaluate"
  ],
  "prereq": [
   "L-soc-design-structure"
  ],
  "sims": [
   "design-uilab"
  ],
  "goal": "問題文で与えられた基準（フィッツの法則・操作量など）をUIの配置や初期値に当てはめて評価できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">UIの種類と「使いやすさ」の考え方</div><div class=\"sl-box\" data-s=\"2\">うっかりを防ぐ設計</div><div class=\"sl-box acc\" data-s=\"3\">フィッツの法則・初期値を条件どおりに使う</div></div>",
    "say": "本試ではUIの問題が続けて出ている。法則や前提は問題文に書かれるので、それに従うのが鉄則。"
   },
   {
    "title": "UIの種類",
    "html": "<div class=\"sl-grid3\"><div class=\"sl-box\" data-s=\"1\"><b>CUI</b><br>文字で命令を入力</div><div class=\"sl-box\" data-s=\"2\"><b>GUI</b><br>アイコン・ボタンを操作</div><div class=\"sl-box\" data-s=\"3\"><b>VUI</b><br>声で操作</div></div><div class=\"sl-note\" data-s=\"4\">手がぬれている料理中 → 声で操作できるVUIが向く</div>",
    "say": "「どんな状況の人が使うか」で向いているUIが変わる。",
    "sim": "design-uilab"
   },
   {
    "title": "見ただけで使い方が分かる",
    "html": "<svg viewBox=\"0 0 320 176\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><rect x=\"30\" y=\"10\" width=\"110\" height=\"140\" rx=\"4\" style=\"fill:var(--surface2);stroke:var(--ink2)\"/><rect x=\"180\" y=\"10\" width=\"110\" height=\"140\" rx=\"4\" style=\"fill:var(--surface2);stroke:var(--ink2)\"/><g data-s=\"1\" data-a=\"fade\"><rect x=\"110\" y=\"70\" width=\"18\" height=\"34\" rx=\"3\" style=\"fill:var(--accent);fill-opacity:.4;stroke:var(--accent)\"/></g><g data-s=\"2\" data-a=\"fade\"><path d=\"M260 66 h14 v42 h-14\" style=\"fill:none;stroke:var(--warm);stroke-width:5\"/></g><text x=\"85\" y=\"168\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\" data-s=\"1\" data-a=\"fade\">平らな板 → 押す</text><text x=\"235\" y=\"168\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\" data-s=\"2\" data-a=\"fade\">取っ手 → 引く</text></svg><div class=\"sl-note\" data-s=\"3\">操作の手がかりになる見た目＝<span class=\"sl-key\">シグニファイア</span></div>",
    "say": "文字で説明しなくても、形が「こう使って」と伝えている。"
   },
   {
    "title": "うっかり・故障に備える",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>フールプルーフ</b><br>まちがえた操作を<br>させない<br>例：削除前の確認画面</div><div class=\"sl-box acc\" data-s=\"2\"><b>フェイルセーフ</b><br>故障しても<br>安全な側に止まる<br>例：故障時は信号を赤に</div></div>",
    "say": "「人のミス」に備えるのがフールプルーフ、「機械の故障」に備えるのがフェイルセーフ。"
   },
   {
    "title": "フィッツの法則",
    "html": "<svg viewBox=\"0 0 320 150\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><circle cx=\"30\" cy=\"80\" r=\"6\" style=\"fill:var(--ink)\"/><text x=\"30\" y=\"102\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink)\">今の位置</text><g data-s=\"1\" data-a=\"fade\"><rect x=\"120\" y=\"64\" width=\"30\" height=\"30\" rx=\"8\" style=\"fill:var(--accent);fill-opacity:.14;stroke:var(--accent);stroke-width:1.5\"/><text x=\"135.0\" y=\"79.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink)\">A</text></g><path class=\"sl-ar\" d=\"M38 80 H116\" marker-end=\"url(#sl-ah)\" data-s=\"1\" data-a=\"draw\"/><g data-s=\"2\" data-a=\"fade\"><rect x=\"250\" y=\"50\" width=\"60\" height=\"60\" rx=\"8\" style=\"fill:var(--ok);fill-opacity:.14;stroke:var(--ok);stroke-width:1.5\"/><text x=\"280.0\" y=\"80.0\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink)\">B</text></g><path class=\"sl-ar\" d=\"M38 86 C120 120, 200 120, 246 96\" marker-end=\"url(#sl-ah)\" style=\";stroke-dasharray:5 4\" data-s=\"2\" data-a=\"draw\"/><text x=\"160\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:12px;fill:var(--ink);font-weight:700\" data-s=\"3\" data-a=\"fade\">近いほど・大きいほど速く指せる</text></svg>",
    "say": "目標までの距離が短いほど、目標が大きいほど、指すまでの時間が短くなる。"
   },
   {
    "title": "前提が変わると答えが変わる",
    "html": "<div class=\"sl-box\" data-s=\"1\">問題文の前提：「画面の端ではカーソルが止まる」</div><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"2\">端のボタンは行きすぎない</div><div class=\"sl-box\" data-s=\"3\">実質の大きさが<br>とても大きい</div><div class=\"sl-box ok\" data-s=\"4\">端は速く指せる</div></div><div class=\"sl-ng\" data-s=\"5\"><s>端は遠いから遅い</s>（前提を無視した常識判断）</div>",
    "say": "この前提が書いてあれば必ず使う。書いていなければ使わない。"
   },
   {
    "title": "初期値はどこがよい？",
    "html": "<svg viewBox=\"0 0 320 164\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><text x=\"16\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">1</text><text x=\"46\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">2</text><text x=\"76\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">3</text><text x=\"106\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">4</text><text x=\"136\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">5</text><text x=\"166\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">6</text><text x=\"196\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">7</text><text x=\"226\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">8</text><text x=\"256\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">9</text><text x=\"286\" y=\"104\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ink2)\">10</text><circle cx=\"16\" cy=\"76\" r=\"6\" style=\"fill:var(--accent)\"/><circle cx=\"46\" cy=\"76\" r=\"6\" style=\"fill:var(--accent)\"/><circle cx=\"46\" cy=\"62\" r=\"6\" style=\"fill:var(--accent)\"/><circle cx=\"76\" cy=\"76\" r=\"6\" style=\"fill:var(--accent)\"/><circle cx=\"286\" cy=\"76\" r=\"6\" style=\"fill:var(--accent)\"/><path d=\"M4 94 H316\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\"/><g data-s=\"1\" data-a=\"fade\"><path d=\"M46 112 V124\" style=\"stroke:var(--ok);stroke-width:3\"/><text x=\"46\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ok);font-weight:700\">中央値2：合計10</text></g><g data-s=\"2\" data-a=\"fade\"><path d=\"M94 112 V150\" style=\"stroke:var(--warm);stroke-width:3\"/><text x=\"150\" y=\"158\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--warm);font-weight:700\">平均3.6：合計12.8</text></g></svg><div class=\"sl-note\" data-s=\"3\">前提：操作量＝｜選びたい値−初期値｜。5人の希望 1,2,2,3,10</div>",
    "say": "差の合計を最小にするのは中央値。平均は外れ値10に引っぱられる。",
    "more": "<p>計算：初期値2 → 1+0+0+1+8＝10、初期値3.6 → 2.6+1.6+1.6+0.6+6.4＝12.8。</p><p>もし選択肢が円形につながっていて（端と端が隣）、希望が全部の値に均等にあるなら、どこを初期値にしても合計は同じになる。前提で結論が変わる例。</p>"
   },
   {
    "title": "初期値の設計：本人の意思",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box warn\" data-s=\"1\">メルマガ受信<br>初期値：<b>オン</b><br>→ 気づかず登録</div><div class=\"sl-box ok\" data-s=\"2\">写真の掲載可否<br>初期値：<b>未選択・オフ</b><br>→ 本人が選ぶ</div></div><div class=\"sl-note\" data-s=\"3\">多くの人の手間を減らす値を選ぶ。ただし同意が必要な項目は本人に選ばせる</div>",
    "say": "初期値は利用者の行動を大きく左右する。だから設計の対象になる。"
   },
   {
    "title": "共テでの罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\"><s>問題文の法則に、自分の常識を足して判断する</s></div><div class=\"sl-ng\" data-s=\"2\"><s>平均値にすれば操作量の合計は最小</s></div><div class=\"sl-note\" data-s=\"3\">「この法則のみに従うと」などの条件に線を引く</div>",
    "say": "与えられた基準だけで機械的に比べる。これがUI問題の解き方。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> シグニファイア・フールプルーフ・フェイルセーフの区別</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> フィッツ：近いほど・大きいほど速い。端の前提は問題文に従う</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> 差の合計を最小にする初期値は中央値（前提つき）</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0072",
   "sm-0082",
   "sm-0083",
   "sm-0081",
   "sm-0085",
   "sm-0080"
  ]
 },
 {
  "id": "L-soc-design-ud",
  "area": "情報社会・デザイン",
  "title": "ユニバーサルデザインと配色・ピクトグラム",
  "tier": 2,
  "minutes": 8,
  "k": [
   "k-universal-design",
   "k-barrier-free",
   "k-accessibility",
   "k-color-barrier-free",
   "k-color-attributes",
   "k-pictogram",
   "k-color-code",
   "k-alt-attribute",
   "s-color-design",
   "s-accessibility",
   "s-color-code"
  ],
  "prereq": [
   "L-soc-design-structure"
  ],
  "sims": [
   "design-uilab"
  ],
  "goal": "UD・アクセシビリティの観点で設計を評価し、明度差・安全色・カラーコードから配色を判断できる",
  "slides": [
   {
    "title": "このレッスンのゴール",
    "html": "<div class=\"sl-flow v\"><div class=\"sl-box\" data-s=\"1\">バリアフリーとユニバーサルデザイン</div><div class=\"sl-box\" data-s=\"2\">見やすい配色・色だけに頼らない</div><div class=\"sl-box acc\" data-s=\"3\">安全色・ピクトグラム・カラーコード</div></div>",
    "say": "「だれにでも伝わるか」という観点で設計を評価する単元だよ。"
   },
   {
    "title": "バリアフリーとUD",
    "html": "<div class=\"sl-cmp\"><div class=\"sl-box\" data-s=\"1\"><b>バリアフリー</b><br>今ある障壁を<br>あとから取り除く<br>例：段差にスロープを追加</div><div class=\"sl-box acc\" data-s=\"2\"><b>ユニバーサルデザイン</b><br>最初から<br>だれでも使える形に<br>例：段差のない入口</div></div><div class=\"sl-note\" data-s=\"3\">ちがいは「あとから」か「最初から」か</div>",
    "say": "UDは特定の人のためではなく、はじめから全員を想定した設計。"
   },
   {
    "title": "見やすさは明度差で決まる",
    "html": "<svg viewBox=\"0 0 320 100\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><rect x=\"10\" y=\"10\" width=\"140\" height=\"60\" rx=\"6\" style=\"fill:#1f2f6b\"/><text x=\"80\" y=\"42\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:16px;fill:#000;font-weight:700\">お知らせ</text><rect x=\"170\" y=\"10\" width=\"140\" height=\"60\" rx=\"6\" style=\"fill:#1f2f6b\"/><text x=\"240\" y=\"42\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:16px;fill:#fff;font-weight:700\">お知らせ</text><text x=\"80\" y=\"88\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ng);font-weight:700\" data-s=\"1\" data-a=\"fade\">濃い青＋黒：明度差小</text><text x=\"240\" y=\"88\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:10px;fill:var(--ok);font-weight:700\" data-s=\"2\" data-a=\"fade\">濃い青＋白：明度差大</text></svg><div class=\"sl-note\" data-s=\"3\">色の三属性：色相・明度・彩度。文字と背景は明度の差を大きく</div>",
    "say": "同じ「濃い色どうし」は、色相がちがっても読みにくい。"
   },
   {
    "title": "色だけに頼らない",
    "html": "<svg viewBox=\"0 0 320 120\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><path d=\"M20 110 H300 M20 10 V110\" style=\"fill:none;stroke:var(--ink2);stroke-width:1.5\"/><path d=\"M30 90 L110 60 L190 70 L290 30\" style=\"fill:none;stroke:#d33;stroke-width:3\"/><path d=\"M30 100 L110 80 L190 50 L290 60\" style=\"fill:none;stroke:#3a3;stroke-width:3\"/><g data-s=\"1\" data-a=\"fade\"><path d=\"M30 100 L110 80 L190 50 L290 60\" style=\"fill:none;stroke:var(--ink);stroke-width:3;stroke-dasharray:6 5\"/></g><g data-s=\"2\" data-a=\"fade\"><text x=\"296\" y=\"26\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">1組</text><text x=\"296\" y=\"74\" text-anchor=\"end\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">2組</text></g><g data-s=\"3\" data-a=\"fade\"><circle cx=\"110\" cy=\"60\" r=\"5\" style=\"fill:#d33\"/><rect x=\"105\" y=\"75\" width=\"10\" height=\"10\" style=\"fill:#3a3\"/></g></svg><div class=\"sl-note\" data-s=\"4\">線の種類・ラベル・マークの形でも区別できるようにする</div>",
    "say": "赤と緑は、色の見え方によっては区別しにくい。色以外の手がかりを足そう。"
   },
   {
    "title": "安全色：意味が決まっている色",
    "html": "<svg viewBox=\"0 0 320 84\" style=\"width:100%;height:auto;display:block\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"inherit\"><g data-s=\"1\" data-a=\"pop\"><rect x=\"10\" y=\"10\" width=\"70\" height=\"44\" rx=\"6\" style=\"fill:#d32f2f\"/><text x=\"45\" y=\"33\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:#fff;font-weight:700\">赤</text><text x=\"45\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">禁止・停止</text></g><g data-s=\"2\" data-a=\"pop\"><rect x=\"88\" y=\"10\" width=\"70\" height=\"44\" rx=\"6\" style=\"fill:#f2c200\"/><text x=\"123\" y=\"33\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:#000;font-weight:700\">黄</text><text x=\"123\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">注意</text></g><g data-s=\"3\" data-a=\"pop\"><rect x=\"166\" y=\"10\" width=\"70\" height=\"44\" rx=\"6\" style=\"fill:#2e9d4a\"/><text x=\"201\" y=\"33\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:#fff;font-weight:700\">緑</text><text x=\"201\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">安全・避難</text></g><g data-s=\"4\" data-a=\"pop\"><rect x=\"244\" y=\"10\" width=\"70\" height=\"44\" rx=\"6\" style=\"fill:#1e5fbf\"/><text x=\"279\" y=\"33\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:14px;fill:#fff;font-weight:700\">青</text><text x=\"279\" y=\"70\" text-anchor=\"middle\" dominant-baseline=\"middle\" style=\"font-size:11px;fill:var(--ink);font-weight:700\">指示</text></g></svg><div class=\"sl-note\" data-s=\"5\">非常口の案内が緑なのは「安全・避難」の色だから</div>",
    "say": "安全標識の色には決まった意味がある。意味に合う色かで評価する。"
   },
   {
    "title": "ピクトグラム",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">言葉に頼らず<br>意味を伝える</div><div class=\"sl-box warn\" data-s=\"2\">意味があいまい<br>だと誤解される</div><div class=\"sl-box ok\" data-s=\"3\">人物・動作を<br>加えて具体化</div></div>",
    "say": "言語がちがう人にも伝わるのが長所。ただし形があいまいだと逆効果。"
   },
   {
    "title": "カラーコード #RRGGBB",
    "html": "<div class=\"sl-formula\" data-s=\"1\"># <span style=\"color:#d33\">RR</span> <span style=\"color:#3a3\">GG</span> <span style=\"color:#36c\">BB</span></div><p data-s=\"2\">各2桁の16進数 00〜FF（0〜255）</p><div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"3\">#FF0000<br>赤</div><div class=\"sl-box\" data-s=\"4\">#00FF00<br>緑</div><div class=\"sl-box acc\" data-s=\"5\">#FFFF00<br>赤＋緑＝黄</div></div>",
    "say": "光の三原色を足していく加法混色。赤と緑の光を混ぜると黄色になる。",
    "more": "<p>1色8ビット×3色＝24ビット → 2<sup>24</sup>＝16,777,216 通り（約1677万色）。</p>"
   },
   {
    "title": "Webページのアクセシビリティ",
    "html": "<div class=\"sl-flow\"><div class=\"sl-box\" data-s=\"1\">画像に<span class=\"sl-key\">alt属性</span>（代わりの文章）</div><div class=\"sl-box ok\" data-s=\"2\">読み上げソフトが内容を伝えられる</div></div><div class=\"sl-note\" data-s=\"3\">見出しタグ（h1など）で構造を示すと、読み上げでも見出しへ移動しやすい</div>",
    "say": "見えない・見えにくい人にも同じ情報が届くかを考えよう。"
   },
   {
    "title": "共テでの罠",
    "html": "<div class=\"sl-ng\" data-s=\"1\"><s>赤と緑で分ければだれでも区別できる</s></div><div class=\"sl-ng\" data-s=\"2\"><s>UDは障害のある人だけのための設計</s></div><div class=\"sl-ng\" data-s=\"3\"><s>装飾をそろえれば見やすい</s>（明度差がなければ読みにくい）</div>",
    "say": "「だれでも」「必ず」と言い切る選択肢は疑おう。"
   },
   {
    "title": "まとめ",
    "html": "<div><div class=\"sl-box ok\" data-s=\"1\"><b>1.</b> バリアフリー＝あとから除く、UD＝最初からだれでも</div><div class=\"sl-box ok\" data-s=\"2\"><b>2.</b> 明度差を大きく・色だけに頼らない・安全色の意味に合わせる</div><div class=\"sl-box ok\" data-s=\"3\"><b>3.</b> #RRGGBBは光の三原色の強さ（00〜FF）</div></div><div class=\"sl-note\" data-s=\"4\">→ 確認問題へ</div>",
    "say": "確認問題で、条件を1つずつ照合する練習をしよう。"
   }
  ],
  "check": [
   "sm-0075",
   "sm-0096",
   "sm-0076",
   "sm-0097",
   "sm-0077",
   "sm-0101"
  ]
 }
];
