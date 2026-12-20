// 自作問題：プログラミング・アルゴリズム（DNCL）。生成: scratchpad q_prog/gen.py。答えはすべて app/js/sims/_dncl.js で実行して検算済み。
export default [
 {
  "id": "prog-0001",
  "k": [
   "k-pat-swap-temp",
   "k-variable",
   "s-trace-vars"
  ],
  "pattern": 5,
  "level": 1,
  "format": "choice",
  "stem": "次のプログラムを実行したとき、表示される内容として正しいものを選べ。",
  "choices": [
   "5 8",
   "8 8",
   "8 5",
   "5 5"
  ],
  "answer": 1,
  "time": 45,
  "hints": [
   "1行ずつ、各変数の値を表に書いてみよう。",
   "(03) を実行した直後の a の値は？"
  ],
  "explain": "(03) で a ← b なので a = 8。このとき元の a の値 5 は消える。(04) の b ← a は今の a（8）を入れるので b = 8。表示は「8 8」。値を入れ替えるには一時変数に元の値を避難させる必要がある。",
  "traps": {
   "①": {
    "note": "代入は実行されると値が変わる。1行ずつ追おう。",
    "hypotheses": [
     "代入文を比較と読んだ"
    ]
   },
   "③": {
    "note": "3行目で a が上書きされたことを見落としていないか。4行目の a はもう元の値ではない。",
    "hypotheses": [
     "代入を「入れ替え」と思っている",
     "古い値が残ると考えた"
    ]
   },
   "④": {
    "note": "3行目は a に b の値を入れる。右辺→左辺の向きを確認しよう。",
    "hypotheses": [
     "代入の向きの逆転"
    ]
   }
  },
  "why": {
   "q": "(04) の後で b が元の a の値にならない根拠は？",
   "choices": [
    "(03) の代入で a の元の値が上書きされて残っていないから",
    "代入は右から左へ同時に行われるから",
    "b は整数型でないから",
    "表示する で順番が逆になるから"
   ],
   "answer": 0
  },
  "steps": [
   {
    "q": "(03) を実行した直後の a の値は？",
    "choices": [
     "13",
     "8",
     "5"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "代入した瞬間に古い値は消える。トレース表に書き込む。"
   },
   {
    "q": "(04) を実行した直後の b の値は？",
    "choices": [
     "0",
     "8",
     "5"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "(04) の右辺 a はその時点の a の値を使う。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>a = 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>b = 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>a = b</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>b = a</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(a, \" \", b)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0002",
  "k": [
   "k-pat-swap-temp",
   "k-variable",
   "s-trace-vars"
  ],
  "pattern": 5,
  "level": 1,
  "format": "choice",
  "stem": "次のプログラムを実行したとき、表示される内容として正しいものを選べ。",
  "choices": [
   "12 12",
   "12 3",
   "3 3",
   "3 12"
  ],
  "answer": 2,
  "time": 45,
  "hints": [
   "1行ずつ、各変数の値を表に書いてみよう。",
   "(03) を実行した直後の a の値は？"
  ],
  "explain": "(03) で a ← b なので a = 3。このとき元の a の値 12 は消える。(04) の b ← a は今の a（3）を入れるので b = 3。表示は「3 3」。値を入れ替えるには一時変数に元の値を避難させる必要がある。",
  "traps": {
   "①": {
    "note": "3行目は a に b の値を入れる。右辺→左辺の向きを確認しよう。",
    "hypotheses": [
     "代入の向きの逆転"
    ]
   },
   "②": {
    "note": "代入は実行されると値が変わる。1行ずつ追おう。",
    "hypotheses": [
     "代入文を比較と読んだ"
    ]
   },
   "④": {
    "note": "3行目で a が上書きされたことを見落としていないか。4行目の a はもう元の値ではない。",
    "hypotheses": [
     "代入を「入れ替え」と思っている",
     "古い値が残ると考えた"
    ]
   }
  },
  "why": {
   "q": "(04) の後で b が元の a の値にならない根拠は？",
   "choices": [
    "(03) の代入で a の元の値が上書きされて残っていないから",
    "表示する で順番が逆になるから",
    "代入は右から左へ同時に行われるから",
    "b は整数型でないから"
   ],
   "answer": 0
  },
  "steps": [
   {
    "q": "(03) を実行した直後の a の値は？",
    "choices": [
     "15",
     "3",
     "12"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "代入した瞬間に古い値は消える。トレース表に書き込む。"
   },
   {
    "q": "(04) を実行した直後の b の値は？",
    "choices": [
     "0",
     "3",
     "12"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "(04) の右辺 a はその時点の a の値を使う。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>a = 12</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>b = 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>a = b</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>b = a</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(a, \" \", b)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0003",
  "k": [
   "k-pat-swap-temp",
   "c-dncl-fill",
   "s-fill-expression"
  ],
  "pattern": 9,
  "level": 1,
  "format": "choice",
  "stem": "a と b の値を入れ替えて「8 5」と表示したい。空欄［ア］に入る文を選べ。",
  "choices": [
   "<code>a = tmp</code>",
   "<code>tmp = a</code>",
   "<code>tmp = b</code>",
   "<code>b = a</code>"
  ],
  "answer": 1,
  "time": 60,
  "hints": [
   "(04) で値が消えるのはどの変数？",
   "消える前にどこかへ写しておく。"
  ],
  "explain": "(04) で a が b の値で上書きされるので、その前に a の元の値（5）を tmp に避難させる。(05) で b ← tmp とすれば b = 5。よって「tmp = a」。",
  "traps": {
   "①": {
    "note": "tmp にはまだ値が入っていないのでエラーになる。",
    "hypotheses": [
     "代入の向きの逆転"
    ]
   },
   "③": {
    "note": "この文だと結果は「8 8」になる。避難させるのは先に上書きされる側の値。",
    "hypotheses": [
     "どの値が消えるかを考えていない"
    ]
   },
   "④": {
    "note": "この文だと結果は「エラー」になる。",
    "hypotheses": [
     "一時変数の役割を理解していない"
    ]
   }
  },
  "why": {
   "q": "［ア］で避難させるのが a の値である根拠は？",
   "choices": [
    "tmp は最初に宣言しなければならないから",
    "直後の (04) で a が上書きされ、元の値が必要なのは (05) だから",
    "a のほうが小さい値だから",
    "b は最後に表示されるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(04) で上書きされて消える値は？",
    "choices": [
     "tmp の値",
     "a の元の値 5",
     "b の元の値 8"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "代入の左辺の変数の古い値が消える。"
   },
   {
    "q": "(05) で b に入れたい値は？",
    "choices": [
     "13",
     "5",
     "8"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "入れ替え後に b に入るべき値を先に決める。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>a = 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>b = 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span><span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>a = b</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>b = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(a, \" \", b)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0004",
  "k": [
   "k-dncl-int-div",
   "k-arith-op",
   "s-div-mod"
  ],
  "pattern": 13,
  "level": 1,
  "format": "number",
  "stem": "次の文を実行した後の変数 x の値を答えよ。ただし ÷ は商（小数点以下切り捨て）、% は余りを求める演算子である。",
  "answer": 8,
  "unit": "",
  "time": 50,
  "hints": [
   "まず ** 、次に * / ÷ % を左から、最後に + − 。",
   "÷ は商だけを残す（小数にしない）。"
  ],
  "explain": "÷ と * は同じ優先順位で左から計算する。17÷5=3、3×2=6、17%5=2 なので 6+2=8。 ÷ ・ % ・ * ・ / は同じ優先順位で左から、+ − はその後、べき乗 ** はさらに先。",
  "traps": {
   "9.0": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "÷ を普通の割り算と同じに扱った（17/5*2+2=8.8 を丸めた等）"
    ]
   },
   "3": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "5*2 を先に計算した（17÷10+2）"
    ]
   },
   "8.8": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "÷ を / と同じ小数の割り算にした"
    ]
   }
  },
  "why": {
   "q": "この式の計算順を決めている根拠は？",
   "choices": [
    "右から順に計算するという決まり",
    "* ・ ÷ ・ % は同じ優先順位で、左から順に計算するという決まり",
    "% は必ず最後に計算するという決まり",
    "÷ は * より必ず先に計算するという決まり"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最初に計算するのはどの部分？",
    "choices": [
     "2 + 17",
     "17 ÷ 5",
     "5 * 2"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "括弧→べき乗→（* / ÷ %）→（+ −）の順。同じ順位は左から。"
   },
   {
    "q": "÷ の結果について正しいのは？",
    "choices": [
     "四捨五入される",
     "小数点以下を切り捨てた商になる",
     "小数のまま残る"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "÷ は商、/ は小数を含む割り算。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>x = 17 ÷ 5 * 2 + 17 % 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(x)</span></pre>"
 },
 {
  "id": "prog-0005",
  "k": [
   "k-dncl-int-div",
   "k-arith-op",
   "s-div-mod"
  ],
  "pattern": 1,
  "level": 1,
  "format": "number",
  "stem": "次の文を実行した後の変数 y の値を答えよ。ただし ÷ は商（小数点以下切り捨て）、% は余りを求める演算子である。",
  "answer": 4,
  "unit": "",
  "time": 50,
  "hints": [
   "まず ** 、次に * / ÷ % を左から、最後に + − 。",
   "÷ は商だけを残す（小数にしない）。"
  ],
  "explain": "* と % は同じ優先順位で左から。3×4=12、12%5=2、最後に + で 2+2=4。 ÷ ・ % ・ * ・ / は同じ優先順位で左から、+ − はその後、べき乗 ** はさらに先。",
  "traps": {
   "0": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "左から順に (2+3)*4%5 と計算した"
    ]
   },
   "14": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "% を * より先に計算した（4%5=4）"
    ]
   }
  },
  "why": {
   "q": "この式の計算順を決めている根拠は？",
   "choices": [
    "÷ は * より必ず先に計算するという決まり",
    "* ・ ÷ ・ % は同じ優先順位で、左から順に計算するという決まり",
    "右から順に計算するという決まり",
    "% は必ず最後に計算するという決まり"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最初に計算するのはどの部分？",
    "choices": [
     "4 % 5",
     "3 * 4",
     "2 + 3"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "括弧→べき乗→（* / ÷ %）→（+ −）の順。同じ順位は左から。"
   },
   {
    "q": "÷ の結果について正しいのは？",
    "choices": [
     "四捨五入される",
     "小数点以下を切り捨てた商になる",
     "小数のまま残る"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "÷ は商、/ は小数を含む割り算。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>y = 2 + 3 * 4 % 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(y)</span></pre>"
 },
 {
  "id": "prog-0006",
  "k": [
   "k-dncl-int-div",
   "k-arith-op",
   "s-div-mod"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "次の文を実行した後の変数 z の値を答えよ。ただし ÷ は商（小数点以下切り捨て）、% は余りを求める演算子である。",
  "answer": 90,
  "unit": "",
  "time": 50,
  "hints": [
   "まず ** 、次に * / ÷ % を左から、最後に + − 。",
   "÷ は商だけを残す（小数にしない）。"
  ],
  "explain": "7×3=21、21÷2=10（商）。100−10=90。 ÷ ・ % ・ * ・ / は同じ優先順位で左から、+ − はその後、べき乗 ** はさらに先。",
  "traps": {
   "93": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "3÷2 を先に計算した（7×1）"
    ]
   },
   "89.5": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "÷ を小数の割り算にした"
    ]
   },
   "46": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "100-7 を先に計算した"
    ]
   }
  },
  "why": {
   "q": "この式の計算順を決めている根拠は？",
   "choices": [
    "% は必ず最後に計算するという決まり",
    "右から順に計算するという決まり",
    "÷ は * より必ず先に計算するという決まり",
    "* ・ ÷ ・ % は同じ優先順位で、左から順に計算するという決まり"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "最初に計算するのはどの部分？",
    "choices": [
     "3 ÷ 2",
     "7 * 3",
     "100 - 7"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "括弧→べき乗→（* / ÷ %）→（+ −）の順。同じ順位は左から。"
   },
   {
    "q": "÷ の結果について正しいのは？",
    "choices": [
     "四捨五入される",
     "小数点以下を切り捨てた商になる",
     "小数のまま残る"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "÷ は商、/ は小数を含む割り算。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>z = 100 - 7 * 3 ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(z)</span></pre>"
 },
 {
  "id": "prog-0007",
  "k": [
   "k-dncl-int-div",
   "k-arith-op",
   "s-div-mod"
  ],
  "pattern": 1,
  "level": 2,
  "format": "number",
  "stem": "次の文を実行した後の変数 w の値を答えよ。ただし ÷ は商（小数点以下切り捨て）、% は余りを求める演算子である。",
  "answer": 6,
  "unit": "",
  "time": 50,
  "hints": [
   "まず ** 、次に * / ÷ % を左から、最後に + − 。",
   "÷ は商だけを残す（小数にしない）。"
  ],
  "explain": "括弧の中が先で 33。33%6=3、3×2=6。 ÷ ・ % ・ * ・ / は同じ優先順位で左から、+ − はその後、べき乗 ** はさらに先。",
  "traps": {
   "9": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "% と * の順を逆にした（33%12）"
    ]
   },
   "31": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "括弧を無視した（25+8%6*2）"
    ]
   }
  },
  "why": {
   "q": "この式の計算順を決めている根拠は？",
   "choices": [
    "÷ は * より必ず先に計算するという決まり",
    "* ・ ÷ ・ % は同じ優先順位で、左から順に計算するという決まり",
    "右から順に計算するという決まり",
    "% は必ず最後に計算するという決まり"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最初に計算するのはどの部分？",
    "choices": [
     "8 % 6",
     "(25 + 8)",
     "6 * 2"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "括弧→べき乗→（* / ÷ %）→（+ −）の順。同じ順位は左から。"
   },
   {
    "q": "÷ の結果について正しいのは？",
    "choices": [
     "四捨五入される",
     "小数点以下を切り捨てた商になる",
     "小数のまま残る"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "÷ は商、/ は小数を含む割り算。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>w = (25 + 8) % 6 * 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(w)</span></pre>"
 },
 {
  "id": "prog-0008",
  "k": [
   "k-dncl-int-div",
   "k-arith-op",
   "s-div-mod"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "次の文を実行した後の変数 v の値を答えよ。ただし ÷ は商（小数点以下切り捨て）、% は余りを求める演算子である。",
  "answer": 16,
  "unit": "",
  "time": 50,
  "hints": [
   "まず ** 、次に * / ÷ % を左から、最後に + − 。",
   "÷ は商だけを残す（小数にしない）。"
  ],
  "explain": "べき乗が先で 2³=8。9÷4=2、2×4=8。8+8=16。 ÷ ・ % ・ * ・ / は同じ優先順位で左から、+ − はその後、べき乗 ** はさらに先。",
  "traps": {
   "17": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "9÷4 を 2.25 として計算した"
    ]
   },
   "8": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "4*4 を先に計算した（9÷16=0）"
    ]
   },
   "20": {
    "note": "計算の順番か、÷ の扱いを確認しよう。",
    "hypotheses": [
     "÷ を余りと取り違えた"
    ]
   }
  },
  "why": {
   "q": "この式の計算順を決めている根拠は？",
   "choices": [
    "右から順に計算するという決まり",
    "* ・ ÷ ・ % は同じ優先順位で、左から順に計算するという決まり",
    "÷ は * より必ず先に計算するという決まり",
    "% は必ず最後に計算するという決まり"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最初に計算するのはどの部分？",
    "choices": [
     "3 + 9",
     "2 ** 3",
     "9 ÷ 4"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "括弧→べき乗→（* / ÷ %）→（+ −）の順。同じ順位は左から。"
   },
   {
    "q": "÷ の結果について正しいのは？",
    "choices": [
     "四捨五入される",
     "小数点以下を切り捨てた商になる",
     "小数のまま残る"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "÷ は商、/ は小数を含む割り算。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>v = 2 ** 3 + 9 ÷ 4 * 4</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(v)</span></pre>"
 },
 {
  "id": "prog-0009",
  "k": [
   "k-dncl-int-div",
   "k-py-division-float",
   "s-div-mod"
  ],
  "pattern": 4,
  "level": 1,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "5.75 5 0.75",
   "5.75 6 3",
   "5 5 3",
   "5.75 5 3"
  ],
  "answer": 3,
  "time": 40,
  "hints": [
   "/ と ÷ は記号が違えば意味も違う。",
   "商×割る数＋余り＝元の数 で検算。"
  ],
  "explain": "23/4=5.75（小数まで）、23÷4=5（商）、23%4=3（余り）。4×5+3=23 で検算できる。",
  "traps": {
   "①": {
    "note": "% は小数部分ではなく、整数の余り。23 = 4×5 + 3。",
    "hypotheses": [
     "% を小数部分と考えた"
    ]
   },
   "②": {
    "note": "÷ は四捨五入ではなく切り捨て。",
    "hypotheses": [
     "÷ を四捨五入と考えた"
    ]
   },
   "③": {
    "note": "/ は小数まで計算する割り算。÷ が商（切り捨て）。",
    "hypotheses": [
     "/ と ÷ の混同"
    ]
   }
  },
  "why": {
   "q": "c が 3 になる根拠は？",
   "choices": [
    "23 と 4 の差の1の位だから",
    "23 = 4 × 5 + 3 で、% は割り算の余りを求めるから",
    "23/4 の小数部分 0.75 を4倍すると3だから",
    "四捨五入した結果だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "23 ÷ 4 の値は？",
    "choices": [
     "6",
     "5",
     "5.75"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "÷ は商。小数点以下は切り捨て。"
   },
   {
    "q": "23 % 4 の値は？",
    "choices": [
     "5",
     "3",
     "0.75"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "余り＝元の数 − 割る数×商。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>a = 23 / 4</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>b = 23 ÷ 4</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>c = 23 % 4</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>表示する(a, \" \", b, \" \", c)</span></pre>"
 },
 {
  "id": "prog-0010",
  "k": [
   "s-div-mod",
   "k-dncl-int-div",
   "c-dncl-fill"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "整数 n の十の位の数字を keta に入れたい。n = 4827 のとき 2 と表示される。空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>n ÷ 10 % 10</code>",
   "<code>n % 100</code>",
   "<code>n ÷ 100 % 10</code>",
   "<code>n % 10 ÷ 10</code>"
  ],
  "answer": 0,
  "time": 60,
  "hints": [
   "÷ 10 は「一の位を切り落とす」、% 10 は「一の位だけ残す」。",
   "4827 で実際に計算して確かめよう。"
  ],
  "explain": "<code>n ÷ 10 % 10</code> は、まず ÷ で十の位より下の桁を切り落とし、次に % 10 で一の位だけを残す。4827 → 482 → 2。",
  "traps": {
   "②": {
    "note": "この式だと 27 になる。",
    "hypotheses": [
     "下の桁を切り落とす処理が足りない"
    ]
   },
   "③": {
    "note": "この式だと 8 になる。",
    "hypotheses": [
     "取り出す位を1つずらした"
    ]
   },
   "④": {
    "note": "この式だと 0 になる。",
    "hypotheses": [
     "÷ と % の順番を逆にした"
    ]
   }
  },
  "why": {
   "q": "÷ を先に、% 10 を後に使う根拠は？",
   "choices": [
    "÷ を後にすると小数になるため",
    "÷ で十の位を一の位まで下ろしてから、% 10 でその1桁だけを取り出すため",
    "% は ÷ より優先順位が高いため",
    "% 10 は十の位を取り出す演算だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "4827 ÷ 10 の値は？",
    "choices": [
     "4",
     "482",
     "7"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商（切り捨て）。"
   },
   {
    "q": "ある整数 m に対して m % 10 は何を表す？",
    "choices": [
     "m を10で割った商",
     "m の一の位",
     "m の十の位"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "10 で割った余り＝一の位。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 4827</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>keta = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>表示する(keta)</span></pre>"
 },
 {
  "id": "prog-0011",
  "k": [
   "s-div-mod",
   "k-dncl-int-div",
   "c-dncl-fill"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "整数 n の百の位の数字を keta に入れたい。n = 59316 のとき 3 と表示される。空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>n ÷ 100 % 10</code>",
   "<code>n ÷ 100</code>",
   "<code>n % 100 ÷ 10</code>",
   "<code>n % 1000</code>"
  ],
  "answer": 0,
  "time": 60,
  "hints": [
   "÷ 10 は「一の位を切り落とす」、% 10 は「一の位だけ残す」。",
   "59316 で実際に計算して確かめよう。"
  ],
  "explain": "<code>n ÷ 100 % 10</code> は、まず ÷ で百の位より下の桁を切り落とし、次に % 10 で一の位だけを残す。59316 → 593 → 3。",
  "traps": {
   "②": {
    "note": "この式だと 593 になる。",
    "hypotheses": [
     "下の桁を切り落とす処理が足りない"
    ]
   },
   "③": {
    "note": "この式だと 1 になる。",
    "hypotheses": [
     "÷ と % の順番を逆にした"
    ]
   },
   "④": {
    "note": "この式だと 316 になる。",
    "hypotheses": [
     "取り出す位を1つずらした"
    ]
   }
  },
  "why": {
   "q": "÷ を先に、% 10 を後に使う根拠は？",
   "choices": [
    "÷ を後にすると小数になるため",
    "÷ で百の位を一の位まで下ろしてから、% 10 でその1桁だけを取り出すため",
    "% は ÷ より優先順位が高いため",
    "% 10 は十の位を取り出す演算だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "59316 ÷ 100 の値は？",
    "choices": [
     "59",
     "593",
     "16"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商（切り捨て）。"
   },
   {
    "q": "ある整数 m に対して m % 10 は何を表す？",
    "choices": [
     "m を10で割った商",
     "m の一の位",
     "m の十の位"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "10 で割った余り＝一の位。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 59316</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>keta = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>表示する(keta)</span></pre>"
 },
 {
  "id": "prog-0012",
  "k": [
   "s-div-mod",
   "k-while",
   "s-trace-vars",
   "k-pat-accumulator"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したときに表示される値を答えよ。",
  "answer": 18,
  "unit": "",
  "time": 90,
  "hints": [
   "n % 10 と n ÷ 10 をそれぞれ1回目について計算しよう。",
   "n と wa のトレース表を作る。"
  ],
  "explain": "% 10 で一の位を取り出して wa に足し、÷ 10 で一の位を切り落とす。これを n が 0 になるまで繰り返すので、各位の数字の和 2+7+1+8 = 18 が表示される。繰り返しは桁数と同じ 4 回。",
  "traps": {
   "8": {
    "note": "1回目だけで止めていないか。",
    "hypotheses": [
     "繰り返し回数の誤認"
    ]
   },
   "271": {
    "note": "÷ と % を取り違えていないか。",
    "hypotheses": [
     "÷ と % の混同"
    ]
   }
  },
  "why": {
   "q": "このプログラムが各位の数字の和を求めていると言える根拠は？",
   "choices": [
    "wa に n を足しているから",
    "繰り返しが10回行われるから",
    "毎回 一の位を足してから、その位を ÷10 で消しているから",
    "n を10で割った余りの合計は常に各位の和になるという公式があるから"
   ],
   "answer": 2
  },
  "steps": [
   {
    "q": "1回目の繰り返しで wa に足される値は？",
    "choices": [
     "2",
     "8",
     "271"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "n % 10 は一の位。"
   },
   {
    "q": "繰り返しは何回行われる？",
    "choices": [
     "10回",
     "4回",
     "5回"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "n が 0 になったら条件 n > 0 が偽になって終わる。桁数と同じ回数。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 2718</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>wa = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>n &gt; 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜wa = wa + n % 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿n = n ÷ 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(wa)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0013",
  "k": [
   "s-div-mod",
   "k-while",
   "s-trace-vars",
   "k-pat-accumulator"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したときに表示される値を答えよ。",
  "answer": 18,
  "unit": "",
  "time": 90,
  "hints": [
   "n % 10 と n ÷ 10 をそれぞれ1回目について計算しよう。",
   "n と wa のトレース表を作る。"
  ],
  "explain": "% 10 で一の位を取り出して wa に足し、÷ 10 で一の位を切り落とす。これを n が 0 になるまで繰り返すので、各位の数字の和 9+0+4+0+5 = 18 が表示される。繰り返しは桁数と同じ 5 回。",
  "traps": {
   "5": {
    "note": "1回目だけで止めていないか。",
    "hypotheses": [
     "繰り返し回数の誤認"
    ]
   },
   "9040": {
    "note": "÷ と % を取り違えていないか。",
    "hypotheses": [
     "÷ と % の混同"
    ]
   }
  },
  "why": {
   "q": "このプログラムが各位の数字の和を求めていると言える根拠は？",
   "choices": [
    "毎回 一の位を足してから、その位を ÷10 で消しているから",
    "n を10で割った余りの合計は常に各位の和になるという公式があるから",
    "wa に n を足しているから",
    "繰り返しが10回行われるから"
   ],
   "answer": 0
  },
  "steps": [
   {
    "q": "1回目の繰り返しで wa に足される値は？",
    "choices": [
     "9",
     "5",
     "9040"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "n % 10 は一の位。"
   },
   {
    "q": "繰り返しは何回行われる？",
    "choices": [
     "10回",
     "5回",
     "6回"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "n が 0 になったら条件 n > 0 が偽になって終わる。桁数と同じ回数。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 90405</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>wa = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>n &gt; 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜wa = wa + n % 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿n = n ÷ 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(wa)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0014",
  "k": [
   "s-div-mod",
   "k-dncl-int-div",
   "c-dncl-fill",
   "s-fill-expression"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "秒数 byou を「○時間○分○秒」に直して表示したい。byou = 3725 のとき「1時間2分5秒」と表示されるように、空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>byou % 60</code>",
   "<code>byou ÷ 60 % 60</code>",
   "<code>byou ÷ 3600 % 60</code>",
   "<code>byou ÷ 60</code>"
  ],
  "answer": 1,
  "time": 70,
  "hints": [
   "まず 3725 秒は全部で何分？",
   "62 分のうち、1時間を除いた残りは？"
  ],
  "explain": "byou ÷ 60 で「全部で何分か」（62分）を求め、% 60 で時間に繰り上がらない分（2分）だけを残す。3725 = 3600×1 + 60×2 + 5。",
  "traps": {
   "①": {
    "note": "表示は「1時間5分5秒」。これは秒の部分。",
    "hypotheses": [
     "分と秒の取り違え"
    ]
   },
   "③": {
    "note": "表示は「1時間1分5秒」。3600 で割ると時間になる。",
    "hypotheses": [
     "割る数の取り違え"
    ]
   },
   "④": {
    "note": "表示は「1時間62分5秒」。60分以上の部分（時間）が分に残っている。",
    "hypotheses": [
     "時間に繰り上がる分を除いていない"
    ]
   }
  },
  "why": {
   "q": "% 60 を最後に付ける根拠は？",
   "choices": [
    "÷ の結果を整数にするため",
    "60分ごとに1時間に繰り上がるので、残る分は60で割った余りだから",
    "60秒で1分になるから",
    "3600 の約数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "3725 ÷ 60 の値は？",
    "choices": [
     "5",
     "62",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "62 分を「時間と分」に分けると分の部分は？",
    "choices": [
     "1",
     "2",
     "62"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "60 で割った余りが残りの分。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>byou = 3725</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ji = byou ÷ 3600</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>fun = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>nokori = byou % 60</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(ji, \"時間\", fun, \"分\", nokori, \"秒\")</span></pre>"
 },
 {
  "id": "prog-0015",
  "k": [
   "s-trace-vars",
   "k-variable",
   "k-sequential"
  ],
  "pattern": 3,
  "level": 1,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "14 7",
   "0 7",
   "0 10",
   "1 7"
  ],
  "answer": 1,
  "time": 70,
  "hints": [
   "変数ごとに列を作り、1行実行するたびに新しい値を書く。",
   "右辺はその行を実行する時点の値で計算する。"
  ],
  "explain": "1行ずつ実行し、そのとき変数に入っている値で右辺を計算する。トレース: x=4 → y=7 → x=14 → y=7 → x=0。表示は「0 7」。",
  "traps": {
   "①": {
    "note": "各行の直後の値をトレース表に書いて確かめよう。",
    "hypotheses": [
     "(04)(05) を飛ばしたか、x % y を計算し忘れた"
    ]
   },
   "③": {
    "note": "各行の直後の値をトレース表に書いて確かめよう。",
    "hypotheses": [
     "(04) の y を元の x を使って計算した"
    ]
   },
   "④": {
    "note": "各行の直後の値をトレース表に書いて確かめよう。",
    "hypotheses": [
     "% を ÷ と取り違えた"
    ]
   }
  },
  "why": {
   "q": "右辺の計算に使う値として正しいのは？",
   "choices": [
    "最後に代入される値",
    "その行を実行する直前に変数に入っている値",
    "プログラムの最初に代入した値",
    "表示するで表示される値"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(03) を実行した直後の x の値は？",
    "choices": [
     "7",
     "14",
     "8"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "代入した変数だけが変わる。トレース表に1行ずつ書く。"
   },
   {
    "q": "(04) を実行した直後の y の値は？",
    "choices": [
     "10",
     "7",
     "3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "右辺はその時点の最新の値で計算する。"
   },
   {
    "q": "右辺の計算に使う値は？",
    "choices": [
     "最後に代入される値",
     "その行の直前に入っている最新の値",
     "最初に代入した値"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "古い値を使っていないか、トレース表で確認。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>x = 4</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>y = x + 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>x = y * 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>y = x - y</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>x = x % y</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(x, \" \", y)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0016",
  "k": [
   "s-trace-vars",
   "k-variable",
   "k-sequential"
  ],
  "pattern": 14,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "3 10",
   "13 10",
   "7 13",
   "10 3"
  ],
  "answer": 0,
  "time": 70,
  "hints": [
   "変数ごとに列を作り、1行実行するたびに新しい値を書く。",
   "右辺はその行を実行する時点の値で計算する。"
  ],
  "explain": "1行ずつ実行し、そのとき変数に入っている値で右辺を計算する。トレース: p=10 → q=3 → p=13 → q=10 → p=3。表示は「3 10」。（このプログラムは一時変数を使わずに p と q を入れ替えている。）",
  "traps": {
   "②": {
    "note": "各行の直後の値をトレース表に書いて確かめよう。",
    "hypotheses": [
     "最後の p = p − q を計算し忘れた"
    ]
   },
   "③": {
    "note": "各行の直後の値をトレース表に書いて確かめよう。",
    "hypotheses": [
     "各行で最初の値を使った"
    ]
   },
   "④": {
    "note": "各行の直後の値をトレース表に書いて確かめよう。",
    "hypotheses": [
     "代入しても値が変わらないと考えた"
    ]
   }
  },
  "why": {
   "q": "右辺の計算に使う値として正しいのは？",
   "choices": [
    "表示するで表示される値",
    "その行を実行する直前に変数に入っている値",
    "最後に代入される値",
    "プログラムの最初に代入した値"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(03) を実行した直後の p の値は？",
    "choices": [
     "3",
     "13",
     "10"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "代入した変数だけが変わる。トレース表に1行ずつ書く。"
   },
   {
    "q": "(04) を実行した直後の q の値は？",
    "choices": [
     "7",
     "10",
     "3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "右辺はその時点の最新の値で計算する。"
   },
   {
    "q": "右辺の計算に使う値は？",
    "choices": [
     "最後に代入される値",
     "その行の直前に入っている最新の値",
     "最初に代入した値"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "古い値を使っていないか、トレース表で確認。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>p = 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>q = 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>p = p + q</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>q = p - q</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>p = p - q</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(p, \" \", q)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0017",
  "k": [
   "k-assign-vs-equal",
   "k-variable",
   "k-dncl-notation"
  ],
  "pattern": 1,
  "level": 1,
  "format": "choice",
  "stem": "DNCL の文 <code>x = x + 1</code> の意味として正しいものを選べ。",
  "choices": [
   "x の今の値に 1 を足した結果を、x に入れ直す",
   "x と x + 1 が等しいかどうかを調べる（常に偽になる）",
   "x に 1 を入れる",
   "x + 1 という名前の新しい変数を作る"
  ],
  "answer": 0,
  "time": 30,
  "hints": [
   "= の左と右で役割が違う。",
   "x = 5 の後に実行するとどうなる？"
  ],
  "explain": "= は「右辺を計算して左辺の変数に入れる（代入）」。x が 5 なら右辺は 6、それが新しい x になる。上のプログラムの表示は 6。等しいかの比較には == を使う。",
  "traps": {
   "②": {
    "note": "比較は == 。= は代入。",
    "hypotheses": [
     "数学の等号と混同"
    ]
   },
   "③": {
    "note": "右辺 x + 1 全体を計算してから入れる。",
    "hypotheses": [
     "右辺の一部だけを見た"
    ]
   },
   "④": {
    "note": "左辺は変数 x。x + 1 は右辺の式。",
    "hypotheses": [
     "左辺と右辺の取り違え"
    ]
   }
  },
  "why": {
   "q": "この文が矛盾した式にならない根拠は？",
   "choices": [
    "+1 は無視されるから",
    "= は等しさではなく「右辺の値を左辺に入れる」命令だから",
    "x は常に 0 として扱われるから",
    "DNCL では両辺を交換して読むから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "右辺 x + 1 を計算するときの x は？",
    "choices": [
     "常に 0",
     "代入する前の x の値",
     "代入した後の x の値"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "右辺を先に計算してから代入する。"
   },
   {
    "q": "x が 5 のとき、この文の後の x は？",
    "choices": [
     "1",
     "6",
     "5"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "右辺 5+1=6 を x に入れる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>x = 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>x = x + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>表示する(x)</span></pre>"
 },
 {
  "id": "prog-0018",
  "k": [
   "k-assign-vs-equal",
   "k-comparison-op",
   "k-if"
  ],
  "pattern": 8,
  "level": 1,
  "format": "choice",
  "stem": "「得点 ten が 100 のときだけ『満点』と表示する」つもりで <code>もし ten = 100 ならば:</code> と書いた。正しい書き方を選べ。",
  "choices": [
   "<code>もし ten =&gt; 100 ならば:</code>",
   "<code>もし ten != 100 ならば:</code>",
   "<code>もし 100 = ten ならば:</code>",
   "<code>もし ten == 100 ならば:</code>"
  ],
  "answer": 3,
  "time": 30,
  "hints": [
   "= と == は役割が違う。",
   "条件は「真か偽」になる式でなければならない。"
  ],
  "explain": "条件の中で等しいかを調べるときは ==（比較）を使う。= は代入なので条件にならない。",
  "traps": {
   "①": {
    "note": "=> は使わない。>= は「以上」で、100 より大きい値も含んでしまう。",
    "hypotheses": [
     "比較演算子の書き方の混同"
    ]
   },
   "②": {
    "note": "!= は「等しくない」。逆の条件になる。",
    "hypotheses": [
     "!= の意味の取り違え"
    ]
   },
   "③": {
    "note": "= は向きに関係なく代入。比較は == 。",
    "hypotheses": [
     "= を左右入れ替えれば比較になると考えた"
    ]
   }
  },
  "why": {
   "q": "ten = 100 が条件として使えない根拠は？",
   "choices": [
    "もし の後に変数を書けないから",
    "= は代入を表し、真・偽の値にならないから",
    "100 は文字列だから",
    "ten は配列でないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "値が等しいかどうかを調べる演算子は？",
    "choices": [
     "!=",
     "==",
     "="
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "== は比較、= は代入。"
   },
   {
    "q": "条件の部分に必要な値の種類は？",
    "choices": [
     "文字列",
     "真か偽",
     "数"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "比較の結果は真か偽。"
   }
  ]
 },
 {
  "id": "prog-0019",
  "k": [
   "k-plus-operator",
   "k-var-type",
   "k-print"
  ],
  "pattern": 4,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ（\" \" で囲んだものは文字列）。",
  "choices": [
   "1234 1234",
   "a+b 46",
   "46 46",
   "1234 46"
  ],
  "answer": 3,
  "time": 40,
  "hints": [
   "\"12\" と 12 は種類が違う。",
   "文字列 + 文字列は何になる？"
  ],
  "explain": "a、b は文字列なので + は連結で \"1234\"。x、y は数値なので + は足し算で 46。表示する の中のカンマは並べて表示するだけ。",
  "traps": {
   "①": {
    "note": "数値どうしの + は足し算。",
    "hypotheses": [
     "+ は常に連結と考えた"
    ]
   },
   "②": {
    "note": "a、b は変数名。中身の文字列が連結される。",
    "hypotheses": [
     "変数名と値の混同"
    ]
   },
   "③": {
    "note": "文字列どうしの + は足し算ではなく連結。",
    "hypotheses": [
     "文字列と数値の区別がない"
    ]
   }
  },
  "why": {
   "q": "a + b が 46 にならない根拠は？",
   "choices": [
    "a と b は配列だから",
    "a と b は文字列で、文字列どうしの + はつなげる（連結）演算だから",
    "表示する の中では計算できないから",
    "+ は後ろから計算されるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "a の値の種類は？",
    "choices": [
     "配列",
     "文字列",
     "数値"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "\" \" で囲めば文字列。"
   },
   {
    "q": "x + y の値は？",
    "choices": [
     "3412",
     "46",
     "1234"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "数値どうしは足し算。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>a = \"12\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>b = \"34\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>x = 12</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>y = 34</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(a + b, \" \", x + y)</span></pre>"
 },
 {
  "id": "prog-0020",
  "k": [
   "s-index-as-value",
   "k-array-index",
   "k-dncl-array-base"
  ],
  "pattern": 13,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したときに表示される値を答えよ。配列の添字は 0 から始まる。",
  "answer": 1,
  "unit": "",
  "time": 60,
  "hints": [
   "いちばん内側の Data[ ] から順に値を求める。",
   "添字の表（0:3, 1:0, 2:4, 3:1, 4:2）を書いておく。"
  ],
  "explain": "内側から順に計算する。Data[0] の値を求め、それを添字にして Data[ ] を読む。Data は添字0〜4に 3, 0, 4, 1, 2 が入っているので、答えは 1。",
  "traps": {
   "3": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "外側の Data[ ] を読み忘れ、Data[0] で止めた"
    ]
   },
   "4": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "1から数える添字で Data[3] を読んだ"
    ]
   },
   "0": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "添字と値を取り違えた"
    ]
   }
  },
  "why": {
   "q": "Data[Data[k]] の計算の順番として正しいのは？",
   "choices": [
    "k に 1 を足してから読む",
    "内側の Data[k] の値を先に求め、その値を添字として外側を読む",
    "外側の Data[ ] から先に読む",
    "Data[k] と k を掛ける"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Data[1] の値は？",
    "choices": [
     "4",
     "0",
     "3"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字は0から。Data[0]=3, Data[1]=0。"
   },
   {
    "q": "最初に求める部分は？",
    "choices": [
     "Data",
     "Data[0]",
     "x"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "括弧の内側から順に値にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 0, 4, 1, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>x = Data[Data[0]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>表示する(x)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0021",
  "k": [
   "s-index-as-value",
   "k-array-index",
   "k-dncl-array-base"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したときに表示される値を答えよ。配列の添字は 0 から始まる。",
  "answer": 4,
  "unit": "",
  "time": 60,
  "hints": [
   "いちばん内側の Data[ ] から順に値を求める。",
   "添字の表（0:3, 1:0, 2:4, 3:1, 4:2）を書いておく。"
  ],
  "explain": "内側から順に計算する。Data[1] + 2 の値を求め、それを添字にして Data[ ] を読む。Data は添字0〜4に 3, 0, 4, 1, 2 が入っているので、答えは 4。",
  "traps": {
   "2": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "Data[1] + 2 を値として答えた"
    ]
   },
   "1": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "添字を1始まりで数えた"
    ]
   },
   "3": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "Data[1] を 3 と読んだ"
    ]
   }
  },
  "why": {
   "q": "Data[Data[k]] の計算の順番として正しいのは？",
   "choices": [
    "Data[k] と k を掛ける",
    "内側の Data[k] の値を先に求め、その値を添字として外側を読む",
    "k に 1 を足してから読む",
    "外側の Data[ ] から先に読む"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Data[1] の値は？",
    "choices": [
     "4",
     "0",
     "3"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字は0から。Data[0]=3, Data[1]=0。"
   },
   {
    "q": "最初に求める部分は？",
    "choices": [
     "Data",
     "Data[1] + 2",
     "x"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "括弧の内側から順に値にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 0, 4, 1, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>x = Data[Data[1] + 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>表示する(x)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0022",
  "k": [
   "s-index-as-value",
   "k-array-index",
   "k-dncl-array-base"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したときに表示される値を答えよ。配列の添字は 0 から始まる。",
  "answer": 4,
  "unit": "",
  "time": 60,
  "hints": [
   "いちばん内側の Data[ ] から順に値を求める。",
   "添字の表（0:3, 1:0, 2:4, 3:1, 4:2）を書いておく。"
  ],
  "explain": "内側から順に計算する。Data[Data[2]] の値を求め、それを添字にして Data[ ] を読む。Data は添字0〜4に 3, 0, 4, 1, 2 が入っているので、答えは 4。",
  "traps": {
   "2": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "Data[ ] を1回分読み落とした"
    ]
   },
   "1": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "最後の Data[ ] で添字を1ずらして読んだ"
    ]
   },
   "0": {
    "note": "添字と値を区別して、内側から1段ずつ求めよう。",
    "hypotheses": [
     "添字と値を取り違えた"
    ]
   }
  },
  "why": {
   "q": "Data[Data[k]] の計算の順番として正しいのは？",
   "choices": [
    "外側の Data[ ] から先に読む",
    "k に 1 を足してから読む",
    "Data[k] と k を掛ける",
    "内側の Data[k] の値を先に求め、その値を添字として外側を読む"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "Data[1] の値は？",
    "choices": [
     "4",
     "0",
     "3"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字は0から。Data[0]=3, Data[1]=0。"
   },
   {
    "q": "最初に求める部分は？",
    "choices": [
     "Data",
     "Data[Data[2]]",
     "x"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "括弧の内側から順に値にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 0, 4, 1, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>x = Data[Data[Data[2]]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>表示する(x)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0023",
  "k": [
   "s-index-as-value",
   "k-while",
   "s-loop-cond"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "配列 Tsugi は、各部屋（番号0〜4）から次に進む部屋の番号を表す。部屋0から出発し、部屋1に着くまでに進む回数を求めるプログラムを実行したとき、表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 100,
  "hints": [
   "p の値を添字にして Tsugi を読む、を繰り返す。",
   "p の値の列を書き出し、1 が出るまでの回数を数える。"
  ],
  "explain": "p は 0 → 3 → 2 → 4 → 1 と変わる。p の値を添字にして Tsugi を読むので、例えば p=0 のとき次は Tsugi[0]=3。p が 1 になった時点で条件 p != 1 が偽になり終了。進んだ回数は 4。",
  "traps": {
   "3": {
    "note": "最後の1回（1 に着く移動）を数え忘れていないか。",
    "hypotheses": [
     "終了判定のタイミングの誤認"
    ]
   },
   "5": {
    "note": "最初の位置（部屋0）を移動として数えていないか。",
    "hypotheses": [
     "回数の数え方の1ずれ"
    ]
   }
  },
  "why": {
   "q": "p = Tsugi[p] の働きとして正しいのは？",
   "choices": [
    "Tsugi の中で p と等しい値を探す",
    "今いる部屋の番号を添字にして、次の部屋の番号を取り出す",
    "p に 1 を足して次の部屋へ進む",
    "Tsugi の p 番目を p 回読む"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の繰り返しの後の p は？",
    "choices": [
     "0",
     "3",
     "1"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "p=0 のとき Tsugi[0] を読む。"
   },
   {
    "q": "2回目の繰り返しの後の p は？",
    "choices": [
     "2",
     "4"
    ],
    "answer": 0,
    "cause": "index",
    "fix": "直前の p の値を添字にする。"
   },
   {
    "q": "繰り返しが終わるのはいつ？",
    "choices": [
     "Tsugi を最後まで読んだとき",
     "p が 1 になった直後の判定",
     "kaisu が 5 になったとき"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "条件 p != 1 が偽になったとき。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Tsugi = [3, 0, 4, 2, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>p = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>p != 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜p = Tsugi[p]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0024",
  "k": [
   "k-dncl-array-base",
   "k-array-index",
   "k-len",
   "s-index-ref"
  ],
  "pattern": 3,
  "level": 1,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。配列の添字は 0 から始まる。",
  "choices": [
   "72 58",
   "85 58",
   "72 90",
   "85 90"
  ],
  "answer": 1,
  "time": 40,
  "hints": [
   "添字と「何番目」は1ずれる。",
   "要素数が n なら最後の添字は？"
  ],
  "explain": "添字0が72なので Tokuten[1]=85。要素数(Tokuten)=5 なので最後の要素は Tokuten[4]=58。",
  "traps": {
   "①": {
    "note": "Tokuten[1] は2番目の要素。添字は0から。",
    "hypotheses": [
     "添字を1始まりで数えた"
    ]
   },
   "③": {
    "note": "添字0始まりを両方で見落としていないか。",
    "hypotheses": [
     "1始まりで数えた"
    ]
   },
   "④": {
    "note": "要素数は5、最後の添字は 5−1=4。",
    "hypotheses": [
     "最後の要素の添字を1ずらした"
    ]
   }
  },
  "why": {
   "q": "最後の要素の添字が 要素数(Tokuten) − 1 になる根拠は？",
   "choices": [
    "−1 は最後から数える記号だから",
    "添字が0から始まるので、n 個の要素の添字は 0〜n−1 だから",
    "要素数は最後の要素を含まないから",
    "配列の最後には空の要素があるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Tokuten[0] の値は？",
    "choices": [
     "58",
     "72",
     "85"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字0が先頭。"
   },
   {
    "q": "要素数(Tokuten) の値は？",
    "choices": [
     "6",
     "5",
     "4"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "要素の個数。"
   },
   {
    "q": "最後の要素の添字は？",
    "choices": [
     "3",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "要素数−1。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Tokuten = [72, 85, 64, 90, 58]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(Tokuten[1], \" \", Tokuten[要素数(Tokuten) - 1])</span></pre>"
 },
 {
  "id": "prog-0025",
  "k": [
   "k-dncl-array-base",
   "k-len",
   "s-loop-count",
   "k-array-index"
  ],
  "pattern": 8,
  "level": 1,
  "format": "choice",
  "stem": "配列 Data の要素の合計を表示するつもりで次のプログラムを実行したところ、(04) で「範囲の外」というエラーになった。(03) の「要素数(Data)」を何に直せば正しく 21 と表示されるか。",
  "choices": [
   "<code>要素数(Data) ÷ 2</code>",
   "<code>要素数(Data) - 1</code>",
   "<code>要素数(Data) + 1</code>",
   "<code>3 - 1</code>"
  ],
  "answer": 1,
  "time": 60,
  "hints": [
   "i が最後にとる値は？",
   "Data の添字の範囲は？"
  ],
  "explain": "要素数(Data)=4 なので、元のプログラムは i=4 まで繰り返し Data[4] を読もうとしてエラーになる。添字は 0〜3 なので終了値は 要素数(Data)−1。",
  "traps": {
   "①": {
    "note": "半分しか足されない。",
    "hypotheses": [
     "終了値の意味の誤解"
    ]
   },
   "③": {
    "note": "さらに範囲外が増える。添字は 0〜3。",
    "hypotheses": [
     "終了値の方向の誤り"
    ]
   },
   "④": {
    "note": "エラーは出ないが合計は 12（最後の要素が足されない）。",
    "hypotheses": [
     "終了値を1つ小さくしすぎた"
    ]
   }
  },
  "why": {
   "q": "エラーの原因として正しいのは？",
   "choices": [
    "i を 0 から始めたから",
    "i が 要素数(Data)=4 になったとき、存在しない Data[4] を読んだから",
    "goukei の初期値が 0 だから",
    "Data に 9 より大きい数がないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "元のプログラムで i が最後にとる値は？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「から〜まで」は終了値を含む。"
   },
   {
    "q": "Data の最後の添字は？",
    "choices": [
     "1",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "要素数4 → 添字0〜3。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [4, 7, 1, 9]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿goukei = goukei + Data[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(goukei)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0026",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-dncl-array-base",
   "s-boundary-check"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "配列 Nedan の合計を表示したい。空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>i &lt;= 要素数(Nedan) + 1</code>",
   "<code>i &lt; 要素数(Nedan) - 1</code>",
   "<code>i &lt; 要素数(Nedan)</code>",
   "<code>i &lt;= 要素数(Nedan)</code>"
  ],
  "answer": 2,
  "time": 60,
  "hints": [
   "中に入るときの i は何から何まで？",
   "i = 3 のとき条件はどうなるべき？"
  ],
  "explain": "中に入るたびに Nedan[i] を読むので、i が取ってよいのは 0〜2。i < 要素数(Nedan)（= i < 3）なら i=3 で終わる。合計は 120+300+80=500。",
  "traps": {
   "①": {
    "note": "範囲外を読んでエラーになる。",
    "hypotheses": [
     "終了条件の向きの誤り"
    ]
   },
   "②": {
    "note": "最後の要素を足す前に終わり、420 になる。",
    "hypotheses": [
     "要素数−1 を二重に引いた"
    ]
   },
   "④": {
    "note": "i = 3 のときも中に入り、Nedan[3] を読んでエラーになる。",
    "hypotheses": [
     "以下と未満の取り違え"
    ]
   }
  },
  "why": {
   "q": "i < 要素数(Nedan) が正しい根拠は？",
   "choices": [
    "< は <= より速いから",
    "i が最後の添字 2 までは真、i = 3 で偽になるから",
    "要素数(Nedan) は最後の添字と等しいから",
    "i は1から始まるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "条件が真で中に入るとき、i が取るべき最大値は？",
    "choices": [
     "1",
     "2",
     "3"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "最後の添字＝要素数−1。"
   },
   {
    "q": "i = 3 のとき条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "境界値 i=3 を代入して確かめる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Nedan = [120, 300, 80]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span><span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜goukei = goukei + Nedan[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿i = i + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(goukei)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0027",
  "k": [
   "s-index-as-value",
   "c-array-aggregate",
   "k-pat-counting"
  ],
  "pattern": 9,
  "level": 2,
  "format": "number",
  "stem": "アンケートの回答（選択肢の番号 0〜3）が配列 Kaito に入っている。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 70,
  "hints": [
   "Kosu[Kaito[i]] は「回答の番号」の場所を1増やす。",
   "Kaito の中に 2 はいくつある？"
  ],
  "explain": "Kaito[i] の値（回答の番号）を Kosu の添字に使うので、Kosu[k] は「k と答えた人数」になる。2 と答えたのは 3 人。実行後の Kosu は [2, 1, 3, 1]。",
  "traps": {
   "2": {
    "note": "Kaito[2]（2番目の人の回答）を答えていないか。",
    "hypotheses": [
     "添字と値の取り違え"
    ]
   },
   "10": {
    "note": "回答の合計ではない。",
    "hypotheses": [
     "集計の意味の誤解"
    ]
   }
  },
  "why": {
   "q": "Kosu[Kaito[i]] の添字に Kaito[i] を使う根拠は？",
   "choices": [
    "Kosu の要素数を Kaito とそろえるため",
    "回答の番号ごとに数を数えたいので、回答の値そのものを数える場所の番号にするため",
    "i 番目の人の回答を順番に保存するため",
    "Kaito[i] を合計するため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i = 0 のとき増えるのは Kosu の何番目？",
    "choices": [
     "Kosu[3]",
     "Kosu[2]",
     "Kosu[0]"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Kaito[0] の値が添字になる。"
   },
   {
    "q": "最終的に Kosu[2] が表すものは？",
    "choices": [
     "回答の合計",
     "2 と答えた人数",
     "2 番目の人の回答"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "値を添字に使う集計の意味を言葉にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kaito = [2, 0, 2, 1, 3, 2, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kosu = [0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Kaito) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿Kosu[Kaito[i]] = Kosu[Kaito[i]] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(Kosu[2])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0028",
  "k": [
   "s-index-as-value",
   "c-array-aggregate",
   "k-pat-counting"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "アンケートの回答（選択肢の番号 0〜3）が配列 Kaito に入っている。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 70,
  "hints": [
   "Kosu[Kaito[i]] は「回答の番号」の場所を1増やす。",
   "Kaito の中に 3 はいくつある？"
  ],
  "explain": "Kaito[i] の値（回答の番号）を Kosu の添字に使うので、Kosu[k] は「k と答えた人数」になる。3 と答えたのは 4 人。実行後の Kosu は [1, 2, 1, 4]。",
  "traps": {
   "0": {
    "note": "Kaito[3]（3番目の人の回答）を答えていないか。",
    "hypotheses": [
     "添字と値の取り違え"
    ]
   },
   "16": {
    "note": "回答の合計ではない。",
    "hypotheses": [
     "集計の意味の誤解"
    ]
   }
  },
  "why": {
   "q": "Kosu[Kaito[i]] の添字に Kaito[i] を使う根拠は？",
   "choices": [
    "Kaito[i] を合計するため",
    "回答の番号ごとに数を数えたいので、回答の値そのものを数える場所の番号にするため",
    "Kosu の要素数を Kaito とそろえるため",
    "i 番目の人の回答を順番に保存するため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i = 0 のとき増えるのは Kosu の何番目？",
    "choices": [
     "Kosu[2]",
     "Kosu[1]",
     "Kosu[0]"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Kaito[0] の値が添字になる。"
   },
   {
    "q": "最終的に Kosu[3] が表すものは？",
    "choices": [
     "回答の合計",
     "3 と答えた人数",
     "3 番目の人の回答"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "値を添字に使う集計の意味を言葉にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kaito = [1, 1, 3, 0, 3, 3, 3, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kosu = [0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Kaito) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿Kosu[Kaito[i]] = Kosu[Kaito[i]] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(Kosu[3])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0029",
  "k": [
   "s-index-as-value",
   "k-dncl-array-base",
   "c-dncl-fill",
   "c-array-aggregate"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "サイコロの出た目（1〜6）が配列 Me に入っている。Kosu[0] に1の目の回数、Kosu[1] に2の目の回数、…、Kosu[5] に6の目の回数を数えたい。空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>Me[i] - 1</code>",
   "<code>Me[i - 1]</code>",
   "<code>Me[i]</code>",
   "<code>i - 1</code>"
  ],
  "answer": 0,
  "time": 70,
  "hints": [
   "目の数と Kosu の添字の対応表を書こう（1→0, 2→1, …）。",
   "6の目のとき k はいくつであるべき？"
  ],
  "explain": "目が m なら数える場所は Kosu[m−1]。よって k = Me[i] − 1。実行結果は Kosu = [1, 1, 2, 0, 0, 3]（1の目1回、2の目1回、3の目2回、6の目3回）。",
  "traps": {
   "②": {
    "note": "i=0 のとき Me[-1] となり範囲外。",
    "hypotheses": [
     "1ずらす位置の誤り"
    ]
   },
   "③": {
    "note": "6の目のとき Kosu[6] となり範囲外（エラー）。目の数と添字が1ずれている。",
    "hypotheses": [
     "1始まりと0始まりの対応を見落とした"
    ]
   },
   "④": {
    "note": "何の目かではなく何回目かで数えている（表示 エラー）。",
    "hypotheses": [
     "添字と値の取り違え"
    ]
   }
  },
  "why": {
   "q": "−1 を Me[i] の後に付ける根拠は？",
   "choices": [
    "Kosu の最初の要素を使わないため",
    "目の数（1〜6）を添字（0〜5）に変換するには値から1を引く必要があるから",
    "i が1から始まるから",
    "要素数(Me) が7だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "6の目のときに増やしたいのは？",
    "choices": [
     "Kosu[0]",
     "Kosu[5]",
     "Kosu[6]"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Kosu[5] が6の目の回数。"
   },
   {
    "q": "i = 0 のとき Me[i] の値は？",
    "choices": [
     "6",
     "3",
     "0"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Me の先頭の値。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Me = [3, 6, 1, 6, 2, 6, 3]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kosu = [0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Me) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜k = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿Kosu[k] = Kosu[k] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(Kosu)</span></pre>"
 },
 {
  "id": "prog-0030",
  "k": [
   "k-py-2d-array",
   "k-array-index",
   "s-index-ref",
   "k-pat-2d-parallel-loop"
  ],
  "pattern": 10,
  "level": 1,
  "format": "number",
  "stem": "2次元配列 Ten の Ten[i, j] は、生徒 i の科目 j の得点である（i, j は0から）。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 225,
  "unit": "",
  "time": 70,
  "hints": [
   "Ten[i, j] の i と j のどちらが動くかを確認。",
   "表に行番号・列番号を書き込んでから足す。"
  ],
  "explain": "国語（科目1）の3人の合計を求めている。Ten[i, j] の前の添字が行（生徒）、後ろの添字が列（科目）。答えは 225。",
  "traps": {
   "240": {
    "note": "行と列（前と後ろの添字）の対応を確認しよう。",
    "hypotheses": [
     "Ten[1, i]（生徒1の行）を足した"
    ]
   },
   "215": {
    "note": "行と列（前と後ろの添字）の対応を確認しよう。",
    "hypotheses": [
     "科目0の列を足した"
    ]
   },
   "220": {
    "note": "行と列（前と後ろの添字）の対応を確認しよう。",
    "hypotheses": [
     "科目2の列を足した"
    ]
   }
  },
  "why": {
   "q": "Ten[i, 1] が「科目1の列」を表す根拠は？",
   "choices": [
    "1は2番目の生徒を表すから",
    "後ろの添字が科目（列）を表すので、後ろが1に固定され前（生徒）だけが動くから",
    "前の添字が列を表すから",
    "Ten は1次元配列だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Ten[1, 2] の値は？",
    "choices": [
     "75",
     "80",
     "65"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "前の添字1で行（2つ目の [ ]）を選び、後ろの添字2でその中の要素を選ぶ。"
   },
   {
    "q": "繰り返しの中で変わる添字は？",
    "choices": [
     "常に後ろの添字",
     "繰り返しの変数が入っている位置",
     "常に前の添字"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "固定の添字と動く添字を分ける。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [[70, 85, 60], [90, 75, 80], [55, 65, 95]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>s = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿s = s + Ten[i, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(s)</span></pre>"
 },
 {
  "id": "prog-0031",
  "k": [
   "k-py-2d-array",
   "k-array-index",
   "s-index-ref",
   "k-pat-2d-parallel-loop"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "2次元配列 Ten の Ten[i, j] は、生徒 i の科目 j の得点である（i, j は0から）。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 215,
  "unit": "",
  "time": 70,
  "hints": [
   "Ten[i, j] の i と j のどちらが動くかを確認。",
   "表に行番号・列番号を書き込んでから足す。"
  ],
  "explain": "生徒2の3科目の合計を求めている。Ten[i, j] の前の添字が行（生徒）、後ろの添字が列（科目）。答えは 215。",
  "traps": {
   "240": {
    "note": "行と列（前と後ろの添字）の対応を確認しよう。",
    "hypotheses": [
     "Ten[j, 2]（科目2の列）を足した"
    ]
   },
   "245": {
    "note": "行と列（前と後ろの添字）の対応を確認しよう。",
    "hypotheses": [
     "生徒1の行を足した"
    ]
   }
  },
  "why": {
   "q": "このプログラムで動く添字と固定の添字の関係として正しいのは？",
   "choices": [
    "後ろの添字を2に固定している",
    "前の添字（生徒）を2に固定し、後ろの添字（科目）だけを動かしている",
    "両方の添字を独立に動かして全要素を読んでいる",
    "前の添字を動かして列を読んでいる"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Ten[1, 2] の値は？",
    "choices": [
     "75",
     "80",
     "65"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "前の添字1で行（2つ目の [ ]）を選び、後ろの添字2でその中の要素を選ぶ。"
   },
   {
    "q": "繰り返しの中で変わる添字は？",
    "choices": [
     "常に後ろの添字",
     "繰り返しの変数が入っている位置",
     "常に前の添字"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "固定の添字と動く添字を分ける。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [[70, 85, 60], [90, 75, 80], [55, 65, 95]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>s = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>j を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿s = s + Ten[2, j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(s)</span></pre>"
 },
 {
  "id": "prog-0032",
  "k": [
   "k-py-2d-array",
   "k-array-index",
   "s-index-ref",
   "k-pat-2d-parallel-loop"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "2次元配列 Ten の Ten[i, j] は、生徒 i の科目 j の得点である（i, j は0から）。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 240,
  "unit": "",
  "time": 70,
  "hints": [
   "Ten[i, j] の i と j のどちらが動くかを確認。",
   "表に行番号・列番号を書き込んでから足す。"
  ],
  "explain": "Ten[0, 0]、Ten[1, 1]、Ten[2, 2] の合計を求めている。Ten[i, j] の前の添字が行（生徒）、後ろの添字が列（科目）。答えは 240。",
  "traps": {
   "210": {
    "note": "行と列（前と後ろの添字）の対応を確認しよう。",
    "hypotheses": [
     "Ten[i, 2−i] の並び（右上から左下）を足した"
    ]
   },
   "215": {
    "note": "行と列（前と後ろの添字）の対応を確認しよう。",
    "hypotheses": [
     "列0を足した"
    ]
   },
   "225": {
    "note": "行と列（前と後ろの添字）の対応を確認しよう。",
    "hypotheses": [
     "列1を足した"
    ]
   }
  },
  "why": {
   "q": "このプログラムで動く添字と固定の添字の関係として正しいのは？",
   "choices": [
    "前の添字を動かして列を読んでいる",
    "両方の添字を独立に動かして全要素を読んでいる",
    "後ろの添字を2に固定している",
    "前と後ろの添字が常に同じ値で、対角線上の要素を読んでいる"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "Ten[1, 2] の値は？",
    "choices": [
     "75",
     "80",
     "65"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "前の添字1で行（2つ目の [ ]）を選び、後ろの添字2でその中の要素を選ぶ。"
   },
   {
    "q": "繰り返しの中で変わる添字は？",
    "choices": [
     "常に後ろの添字",
     "繰り返しの変数が入っている位置",
     "常に前の添字"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "固定の添字と動く添字を分ける。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [[70, 85, 60], [90, 75, 80], [55, 65, 95]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>s = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿s = s + Ten[i, i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(s)</span></pre>"
 },
 {
  "id": "prog-0033",
  "k": [
   "k-py-2d-array",
   "c-dncl-fill",
   "s-max-min",
   "s-index-ref"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "2次元配列 Ten の Ten[i, j] は生徒 i の科目 j の得点である。科目 k（ここでは k=2）の最高点を表示したい。空欄［ア］（2か所とも同じ）に入る式を選べ。",
  "choices": [
   "<code>Ten[k, i]</code>",
   "<code>Ten[i, 0]</code>",
   "<code>Ten[0, i]</code>",
   "<code>Ten[i, k]</code>"
  ],
  "answer": 3,
  "time": 70,
  "hints": [
   "科目 k の得点は、どの添字を固定し、どの添字を動かせば並ぶ？",
   "Ten[i, j] の後ろが科目。"
  ],
  "explain": "科目 k の列を上から下へ見るので、生徒 i を動かし科目は k に固定：Ten[i, k]。科目2の得点は 60, 80, 65 なので最高点は 80。",
  "traps": {
   "①": {
    "note": "生徒 k の3科目の最高点（98）になる。",
    "hypotheses": [
     "行と列の取り違え"
    ]
   },
   "②": {
    "note": "科目0の最高点（90）になる。",
    "hypotheses": [
     "固定する添字の取り違え"
    ]
   },
   "③": {
    "note": "生徒0の最高点（85）になる。",
    "hypotheses": [
     "動かす添字の取り違え"
    ]
   }
  },
  "why": {
   "q": "Ten[i, k] とする根拠は？",
   "choices": [
    "k は生徒の番号だから",
    "科目は後ろの添字なので k に固定し、生徒を表す前の添字 i を動かすから",
    "前の添字が科目を表すから",
    "i と k は入れ替えても同じだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "科目2の得点の並びは？",
    "choices": [
     "70, 85, 60",
     "60, 80, 65",
     "55, 98, 65"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "各行の添字2を縦に読む。"
   },
   {
    "q": "繰り返しで動かす添字は？",
    "choices": [
     "両方",
     "前の添字（生徒）",
     "後ろの添字（科目）"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "固定するもの・動かすものを先に決める。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [[70, 85, 60], [90, 75, 80], [55, 98, 65]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>k = 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>saidai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿saidai = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(saidai)</span></pre>"
 },
 {
  "id": "prog-0034",
  "k": [
   "k-array-index",
   "s-trace-vars",
   "s-index-ref"
  ],
  "pattern": 5,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ（表示する(A) は配列全体を [ ] の形で表示する）。",
  "choices": [
   "[4, 5, 8, 2, 9]",
   "[8, 2, 9, 4, 4]",
   "[8, 2, 9, 4, 5]",
   "[8, 8, 8, 8, 5]"
  ],
  "answer": 2,
  "time": 70,
  "hints": [
   "i=0 のとき A[0] に入るのは？",
   "(02) の t は何のため？"
  ],
  "explain": "A[i] ← A[i+1] で各要素が左へ1つずれ、最後に (02) で避難させた元の A[0]=5 を末尾に入れる。左回転して [8, 2, 9, 4, 5]。",
  "traps": {
   "①": {
    "note": "要素は左へ1つずつずれる（A[i] ← A[i+1]）。右へずらしたのではない。",
    "hypotheses": [
     "ずらす向きの誤認"
    ]
   },
   "②": {
    "note": "(05) で最後に t（最初の A[0]）を入れる。",
    "hypotheses": [
     "一時変数の役割の見落とし"
    ]
   },
   "④": {
    "note": "A[i+1] はまだ書き換えていない右隣の値。",
    "hypotheses": [
     "上書きの順序の誤解"
    ]
   }
  },
  "why": {
   "q": "右隣の値がまだ元のまま読める根拠は？",
   "choices": [
    "A[i+1] は t に保存してあるから",
    "i を小さい方から動かすので、A[i+1] はまだ書き換えられていないから",
    "配列は書き換えると自動で元に戻るから",
    "繰り返しの中では読み書きが同時に行われるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=0 の処理の後の A[0] は？",
    "choices": [
     "2",
     "8",
     "5"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "A[0] ← A[1]。"
   },
   {
    "q": "(05) の直前の A[4] の値は？",
    "choices": [
     "9",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "繰り返しでは A[4] は書き換えていない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [5, 8, 2, 9, 4]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>t = A[0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿A[i] = A[i + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>A[4] = t</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(A)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0035",
  "k": [
   "k-array-index",
   "s-trace-vars",
   "k-loop",
   "k-pat-countdown"
  ],
  "pattern": 6,
  "level": 3,
  "format": "choice",
  "stem": "配列 A の要素を右へ1つずつずらし、末尾の要素を先頭に移して [4, 5, 8, 2, 9] にしたかったが、実行すると [4, 5, 5, 5, 5] と表示された。原因と直し方として正しいものを選べ。",
  "choices": [
   "(05) が誤り。A[4] = t にする",
   "左から順に上書きしたため A[0] の値が次々に写された。(03) を「i を 4 から 1 まで 1 ずつ減らしながら繰り返す:」にする",
   "t に入れる値が誤り。(02) を t = A[0] にする",
   "(04) の添字が誤り。A[i] = A[i + 1] にする"
  ],
  "answer": 1,
  "time": 120,
  "hints": [
   "i=2 のとき A[1] にはもう何が入っている？",
   "上書きする前に読む必要がある値はどれか。"
  ],
  "explain": "i=1 で A[1] ← A[0]（5）。i=2 で A[2] ← A[1] だが、A[1] はもう 5 に書き換わっているので 5…と同じ値が写っていく。右へずらすときは右端から（i を減らしながら）処理すれば、読む値がまだ書き換わっていない。直した実行結果は [4, 5, 8, 2, 9]。",
  "traps": {
   "①": {
    "note": "先頭に末尾の値を入れたいので (05) は正しい。",
    "hypotheses": [
     "回転の向きの誤認"
    ]
   },
   "③": {
    "note": "t の値は (05) で先頭に入れる値で、正しい。問題は上書きの順番。",
    "hypotheses": [
     "症状と原因の取り違え"
    ]
   },
   "④": {
    "note": "左へずらすことになり、i=4 で A[5] が範囲外になる。",
    "hypotheses": [
     "向きの取り違え"
    ]
   }
  },
  "why": {
   "q": "右端から処理すれば正しくなる根拠は？",
   "choices": [
    "減らしながらだと A[0] が保存されるから",
    "A[i] に写す A[i−1] は、まだ書き換えられていない値になるから",
    "i を減らすと繰り返し回数が増えるから",
    "右端から読むと t が不要になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=1 の処理の後の A[1] は？",
    "choices": [
     "4",
     "5",
     "8"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "A[1] ← A[0]。"
   },
   {
    "q": "i=2 の処理で A[2] に入る値は？",
    "choices": [
     "2",
     "5",
     "8"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "A[1] はすでに5になっている。"
   },
   {
    "q": "上書き前の値を読むには、どちらの端から処理する？",
    "choices": [
     "どちらでも同じ",
     "右端から",
     "左端から"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "ずらす向きと逆の端から処理する。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [5, 8, 2, 9, 4]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>t = A[4]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 1 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿A[i] = A[i - 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>A[0] = t</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(A)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0036",
  "k": [
   "k-pat-swap-temp",
   "k-array-index",
   "c-dncl-fill",
   "s-boundary-check"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "配列 A の並びを逆順にしたい。先頭から i 番目の要素と、末尾から i 番目の要素を交換する。空欄［ア］（2か所とも同じ）に入る式を選べ。",
  "choices": [
   "<code>i + 1</code>",
   "<code>n - i</code>",
   "<code>n - 1 + i</code>",
   "<code>n - 1 - i</code>"
  ],
  "answer": 3,
  "time": 90,
  "hints": [
   "i=0 と i=1 のとき、交換相手の添字は？",
   "境界 i=0 を式に代入して確かめる。"
  ],
  "explain": "i=0 の相手は最後の添字 n−1=5、i=1 の相手は 4 …と、i が1増えると相手は1減る。よって n−1−i。結果 [11, 9, 7, 5, 3, 1]。繰り返しを n÷2−1 までにしているのは、全部交換すると元に戻ってしまうから。",
  "traps": {
   "①": {
    "note": "隣どうしの交換になり、逆順にならない（[3, 5, 7, 1, 9, 11]）。",
    "hypotheses": [
     "交換相手の取り違え"
    ]
   },
   "②": {
    "note": "i=0 のとき A[6] となり範囲外（エラー）。最後の添字は n−1。",
    "hypotheses": [
     "最後の添字を n とした"
    ]
   },
   "③": {
    "note": "i が増えると相手も右へ動き、範囲外になる。",
    "hypotheses": [
     "相手の添字の向きの誤り"
    ]
   }
  },
  "why": {
   "q": "相手の添字が n−1−i になる根拠は？",
   "choices": [
    "交換は隣どうしで行うから",
    "i=0 の相手が最後の添字 n−1 で、i が1増えるごとに相手は1減るから",
    "n は最後の添字だから",
    "i と相手の和が n になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=0 のときの交換相手の添字は？",
    "choices": [
     "1",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "最後の添字は n−1。"
   },
   {
    "q": "繰り返しを n−1 まで続けると結果は？",
    "choices": [
     "エラーになる",
     "元の並びに戻る",
     "逆順になる"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "2回交換すると元に戻る。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [1, 3, 5, 7, 9, 11]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から n ÷ 2 - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜tmp = A[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜A[i] = A[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿A[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(A)</span></pre>"
 },
 {
  "id": "prog-0037",
  "k": [
   "k-branch",
   "k-if",
   "s-branch-cond",
   "k-control-structures"
  ],
  "pattern": 6,
  "level": 2,
  "format": "choice",
  "stem": "80点以上を A、60点以上80点未満を B、60点未満を C と表示するつもりで次のプログラムを作った。しかし、ある得点を入力すると意図と違う表示になる。意図と違う表示になる入力を選べ。",
  "choices": [
   "75",
   "85",
   "59",
   "60"
  ],
  "answer": 1,
  "time": 70,
  "hints": [
   "85 のとき、最初に調べる条件は真？偽？",
   "そうでなくもし は、いつ調べられる？"
  ],
  "explain": "85 は最初の条件 ten >= 60 が真になり、そこで B に決まる。「そうでなくもし」は前の条件が偽のときだけ調べるので、ten >= 80 は調べられない。80点以上の得点はすべて B になってしまう。条件の厳しい（範囲の狭い）方を先に書く必要がある。",
  "traps": {
   "①": {
    "note": "75 は B で意図どおり。",
    "hypotheses": [
     "elif の意味の誤解"
    ]
   },
   "③": {
    "note": "59 は C で意図どおり。",
    "hypotheses": [
     "条件の真偽の判定ミス"
    ]
   },
   "④": {
    "note": "60 は B で意図どおり。",
    "hypotheses": [
     "境界値の評価ミス"
    ]
   }
  },
  "why": {
   "q": "80点以上が A にならない根拠は？",
   "choices": [
    "そうでなければ の位置が誤っているから",
    "80点以上は必ず先の条件 ten >= 60 も真になり、後の条件まで進まないから",
    "ten >= 80 の比較演算子が誤っているから",
    "hyoka の初期値がないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "85 を入力したとき (02) の条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "85 >= 60 は真。"
   },
   {
    "q": "(02) が真のとき (04) の条件は調べる？",
    "choices": [
     "調べない",
     "調べる"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "最初に真になった枝だけ実行し、残りは飛ばす。"
   },
   {
    "q": "正しく直すには？",
    "choices": [
     "そうでなければ を消す",
     "ten >= 80 を先に調べる",
     "ten >= 60 を ten > 60 にする"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "範囲の狭い条件から順に並べる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>ten = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし ten &gt;= 60 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜hyoka = \"B\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>そうでなくもし ten &gt;= 80 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜hyoka = \"A\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿hyoka = \"C\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(hyoka)</span></pre>"
 },
 {
  "id": "prog-0038",
  "k": [
   "s-boundary-check",
   "k-comparison-op",
   "k-pat-range-judge"
  ],
  "pattern": 9,
  "level": 1,
  "format": "choice",
  "stem": "80点以上を A、60点以上80点未満を B、60点未満を C と表示したい。空欄［ア］に入る比較演算子を選べ。",
  "choices": [
   "<code>&gt;=</code>",
   "<code>&gt;</code>",
   "<code>&lt;=</code>",
   "<code>==</code>"
  ],
  "answer": 0,
  "time": 40,
  "hints": [
   "「以上」は境界の値を含む？",
   "80 を代入して確かめる。"
  ],
  "explain": "「80点以上」は 80 を含むので >=。境界値 80 を入れると、>= なら A、> なら B になって区別できる。",
  "traps": {
   "②": {
    "note": "80 点ちょうどが B になる（境界値を代入して確かめよう）。",
    "hypotheses": [
     "以上と超えるの混同"
    ]
   },
   "③": {
    "note": "80点以下が A になってしまう。",
    "hypotheses": [
     "不等号の向きの誤り"
    ]
   },
   "④": {
    "note": "80点ちょうどしか A にならない（95 は B）。",
    "hypotheses": [
     "範囲と1点の混同"
    ]
   }
  },
  "why": {
   "q": ">= を選ぶ根拠は？",
   "choices": [
    "A は最も高い評価だから",
    "「以上」は 80 を含むので、80 のとき条件が真になる必要があるから",
    "> は DNCL で使えないから",
    "60 の条件と同じ演算子にそろえるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "80 を入力したとき表示したいのは？",
    "choices": [
     "C",
     "A",
     "B"
    ],
    "answer": 1,
    "cause": "misread",
    "fix": "問題文の「以上」を確認。"
   },
   {
    "q": "80 > 80 は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "等しいとき > は偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>ten = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし ten <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> 80 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜hyoka = \"A\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>そうでなくもし ten &gt;= 60 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜hyoka = \"B\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿hyoka = \"C\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(hyoka)</span></pre>"
 },
 {
  "id": "prog-0039",
  "k": [
   "k-pat-fizzbuzz",
   "k-branch",
   "s-branch-cond",
   "k-pat-odd-even-mod"
  ],
  "pattern": 5,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき、「Buzz」と表示される回数を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 80,
  "hints": [
   "15 と 30 はどの条件で最初に真になる？",
   "そうでなくもし は前の条件がすべて偽のときだけ調べる。"
  ],
  "explain": "3の倍数（15・30 も含む）は最初の条件で Fizz になる。Buzz になるのは「5の倍数で3の倍数でない」5, 10, 20, 25 の 4 回。15 の倍数の条件 (07) は、15の倍数がすべて (03) で先に真になるため一度も実行されない（FizzBuzz は 0 回）。",
  "traps": {
   "6": {
    "note": "15 と 30 は先に Fizz と表示されるので Buzz にならない。",
    "hypotheses": [
     "条件の順序を無視した"
    ]
   },
   "5": {
    "note": "30 も 3 の倍数。",
    "hypotheses": [
     "数え落とし"
    ]
   }
  },
  "why": {
   "q": "15 のときに Buzz と表示されない根拠は？",
   "choices": [
    "15 は (07) で FizzBuzz になるから",
    "15 は 3 の倍数なので (03) が先に真になり、後の条件は調べられないから",
    "15 % 5 は 0 にならないから",
    "i は 30 までしか増えないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i = 15 のとき実行される表示は？",
    "choices": [
     "FizzBuzz",
     "Fizz",
     "Buzz"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "上の条件から順に調べ、最初に真になった所だけ実行。"
   },
   {
    "q": "1〜30 の5の倍数は何個？",
    "choices": [
     "4",
     "6",
     "5"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "5, 10, 15, 20, 25, 30。"
   },
   {
    "q": "そのうち3の倍数でもあるものは？",
    "choices": [
     "なし",
     "15 と 30",
     "30 だけ"
    ],
    "answer": 1,
    "cause": "overlook",
    "fix": "15の倍数は3の倍数でもある。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kazu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 30 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜もし i % 3 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜｜表示する(\"Fizz\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜そうでなくもし i % 5 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜表示する(\"Buzz\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜そうでなくもし i % 15 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜表示する(\"FizzBuzz\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜kazu = kazu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿⎿表示する(i)</span></pre>"
 },
 {
  "id": "prog-0040",
  "k": [
   "s-compound-cond",
   "k-pat-fizzbuzz",
   "k-py-logical-op",
   "c-dncl-fill"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "1〜15 について、3の倍数かつ5の倍数なら「FizzBuzz」、3の倍数なら「Fizz」、5の倍数なら「Buzz」、どれでもなければその数を表示したい。空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>i % 8 == 0</code>",
   "<code>i % 3 == 0 or i % 5 == 0</code>",
   "<code>i % 3 == 0 and i % 5 != 0</code>",
   "<code>i % 3 == 0 and i % 5 == 0</code>"
  ],
  "answer": 3,
  "time": 60,
  "hints": [
   "「かつ」は and、「または」は or。",
   "i = 3 を代入すると各選択肢はどうなる？"
  ],
  "explain": "「3の倍数かつ5の倍数」は and で結ぶ（i % 15 == 0 と同じ）。この条件は Fizz・Buzz の条件より先に調べる必要がある。",
  "traps": {
   "①": {
    "note": "3+5=8 の倍数は条件と無関係。3でも5でも割り切れる＝15の倍数。",
    "hypotheses": [
     "倍数の条件の誤解"
    ]
   },
   "②": {
    "note": "3 や 5 も FizzBuzz になる。or はどちらか一方で真。",
    "hypotheses": [
     "and と or の混同"
    ]
   },
   "③": {
    "note": "3の倍数で5の倍数でない数が FizzBuzz になってしまう。",
    "hypotheses": [
     "!= の意味の誤解"
    ]
   }
  },
  "why": {
   "q": "FizzBuzz の条件を最初に置く根拠は？",
   "choices": [
    "15 は最後の数だから",
    "15の倍数は3の倍数の条件も満たすので、後に置くと先に Fizz になってしまうから",
    "最初の条件は and しか使えないから",
    "表示する の順番を守るため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i = 3 のとき i % 3 == 0 or i % 5 == 0 は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "or はどちらかが真なら真。"
   },
   {
    "q": "i = 3 のとき i % 3 == 0 and i % 5 == 0 は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "and は両方が真のときだけ真。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>i を 1 から 15 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜｜表示する(\"FizzBuzz\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜そうでなくもし i % 3 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜｜表示する(\"Fizz\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜そうでなくもし i % 5 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜表示する(\"Buzz\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿表示する(i)</span></pre>"
 },
 {
  "id": "prog-0041",
  "k": [
   "s-compound-cond",
   "k-pat-range-judge",
   "k-py-logical-op",
   "s-boundary-check"
  ],
  "pattern": 9,
  "level": 1,
  "format": "choice",
  "stem": "配列 Data の中で「60以上80未満」の値の個数を数えたい。空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>60 &lt;= x and x &lt; 80</code>",
   "<code>60 &lt; x and x &lt;= 80</code>",
   "<code>60 &lt;= x or x &lt; 80</code>",
   "<code>x &gt;= 60 and x &gt; 80</code>"
  ],
  "answer": 0,
  "time": 60,
  "hints": [
   "「以上」は <=（>=）、「未満」は < 。",
   "「かつ」は and、「または」は or。"
  ],
  "explain": "「60以上80未満」は <code>60 &lt;= x and x &lt; 80</code>。Data の中で当てはまるのは 60, 72, 60 の 3 個。",
  "traps": {
   "②": {
    "note": "この条件だと個数は 2 になる。境界値（60 と 80）を代入して確かめよう。",
    "hypotheses": [
     "以上・未満の境界の取り違え"
    ]
   },
   "③": {
    "note": "この条件だと個数は 7 になる。境界値（60 と 80）を代入して確かめよう。",
    "hypotheses": [
     "and と or の混同"
    ]
   },
   "④": {
    "note": "この条件だと個数は 2 になる。境界値（60 と 80）を代入して確かめよう。",
    "hypotheses": [
     "不等号の向きの誤り"
    ]
   }
  },
  "why": {
   "q": "この条件の組み立ての根拠は？",
   "choices": [
    "未満は <= で表すから",
    "範囲の内側（両方満たす）なら and、外側（どちらか満たす）なら or で、境界を含むかを等号で表すから",
    "範囲を表すときは必ず or を使うから",
    "数の小さい方を必ず左に書くから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "x = 80 のとき、条件は真？偽？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "境界値を問題文の言葉で判定する。"
   },
   {
    "q": "x = 60 のとき、条件は真？偽？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "以上・未満の境界を確認。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [45, 60, 72, 80, 81, 90, 60]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜x = Data[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0042",
  "k": [
   "s-compound-cond",
   "k-pat-range-judge",
   "k-py-logical-op",
   "s-boundary-check"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "配列 Data の中で「20未満または70以上」の値の個数を数えたい。空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>x &lt; 20 or x &gt;= 70</code>",
   "<code>x &lt;= 20 or x &gt; 70</code>",
   "<code>x &gt;= 20 and x &lt; 70</code>",
   "<code>x &lt; 20 and x &gt;= 70</code>"
  ],
  "answer": 0,
  "time": 60,
  "hints": [
   "「以上」は <=（>=）、「未満」は < 。",
   "「かつ」は and、「または」は or。"
  ],
  "explain": "「20未満または70以上」は <code>x &lt; 20 or x &gt;= 70</code>。Data の中で当てはまるのは 15, 70, 88 の 3 個。",
  "traps": {
   "②": {
    "note": "この条件だと個数は 4 になる。境界値（20 と 70）を代入して確かめよう。",
    "hypotheses": [
     "以上・未満の境界の取り違え"
    ]
   },
   "③": {
    "note": "この条件だと個数は 4 になる。境界値（20 と 70）を代入して確かめよう。",
    "hypotheses": [
     "不等号の向きの誤り"
    ]
   },
   "④": {
    "note": "この条件だと個数は 0 になる。境界値（20 と 70）を代入して確かめよう。",
    "hypotheses": [
     "and と or の混同"
    ]
   }
  },
  "why": {
   "q": "この条件の組み立ての根拠は？",
   "choices": [
    "数の小さい方を必ず左に書くから",
    "範囲の内側（両方満たす）なら and、外側（どちらか満たす）なら or で、境界を含むかを等号で表すから",
    "未満は <= で表すから",
    "範囲を表すときは必ず or を使うから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "x = 70 のとき、条件は真？偽？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "境界値を問題文の言葉で判定する。"
   },
   {
    "q": "x = 20 のとき、条件は真？偽？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "以上・未満の境界を確認。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [15, 20, 35, 70, 69, 88, 20]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜x = Data[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0043",
  "k": [
   "s-compound-cond",
   "k-py-logical-op",
   "s-branch-cond"
  ],
  "pattern": 4,
  "level": 3,
  "format": "choice",
  "stem": "条件 <code>not (a &gt;= 50 and b &gt;= 50)</code>（「2科目とも50点以上」でない」）と、どんな a, b でも真偽が一致する条件を選べ。",
  "choices": [
   "<code>a &lt; 50 or b &lt; 50</code>",
   "<code>a &gt;= 50 or b &gt;= 50</code>",
   "<code>a &lt;= 50 or b &lt;= 50</code>",
   "<code>a &lt; 50 and b &lt; 50</code>"
  ],
  "answer": 0,
  "time": 70,
  "hints": [
   "not を中に配ると and と or はどうなる？",
   "a=40, b=60 のように片方だけ満たす例で確かめる。"
  ],
  "explain": "not (P and Q) は (not P) or (not Q)、not (P or Q) は (not P) and (not Q)（ド・モルガンの法則）。>= の否定は <、< の否定は >=。 a, b に 29〜51 の値を入れた全36通りを実行して、真偽が一致するのは <code>a &lt; 50 or b &lt; 50</code> だけであることを確かめた。",
  "traps": {
   "②": {
    "note": "a, b に境界付近の値を入れて、元の条件と真偽を比べよう。",
    "hypotheses": [
     "not を外し忘れた"
    ]
   },
   "③": {
    "note": "a, b に境界付近の値を入れて、元の条件と真偽を比べよう。",
    "hypotheses": [
     "境界の値（等号）の扱いの誤り"
    ]
   },
   "④": {
    "note": "a, b に境界付近の値を入れて、元の条件と真偽を比べよう。",
    "hypotheses": [
     "not を付けても and/or が入れ替わることを見落とした"
    ]
   }
  },
  "why": {
   "q": "and と or が入れ替わる根拠は？",
   "choices": [
    "and は or より優先順位が高いから",
    "「両方満たす」の否定は「少なくとも一方が満たさない」になるから",
    "not は直後の比較だけに付くから",
    "not を付けると不等号だけが逆になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "a >= 50 の否定は？",
    "choices": [
     "a > 50",
     "a < 50",
     "a <= 50"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "等号はどちらか一方にだけ付く。"
   },
   {
    "q": "a=40, b=60 のとき元の条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "具体的な値で確かめる。"
   }
  ]
 },
 {
  "id": "prog-0044",
  "k": [
   "s-compound-cond",
   "k-py-logical-op",
   "s-branch-cond"
  ],
  "pattern": 4,
  "level": 3,
  "format": "choice",
  "stem": "条件 <code>not (a &lt; 30 or b &lt; 30)</code>（「どちらかが30点未満」でない」）と、どんな a, b でも真偽が一致する条件を選べ。",
  "choices": [
   "<code>a &gt; 30 and b &gt; 30</code>",
   "<code>a &gt;= 30 or b &gt;= 30</code>",
   "<code>a &gt;= 30 and b &gt;= 30</code>",
   "<code>a &lt; 30 and b &lt; 30</code>"
  ],
  "answer": 2,
  "time": 70,
  "hints": [
   "not を中に配ると and と or はどうなる？",
   "a=40, b=60 のように片方だけ満たす例で確かめる。"
  ],
  "explain": "not (P and Q) は (not P) or (not Q)、not (P or Q) は (not P) and (not Q)（ド・モルガンの法則）。>= の否定は <、< の否定は >=。 a, b に 29〜51 の値を入れた全36通りを実行して、真偽が一致するのは <code>a &gt;= 30 and b &gt;= 30</code> だけであることを確かめた。",
  "traps": {
   "①": {
    "note": "a, b に境界付近の値を入れて、元の条件と真偽を比べよう。",
    "hypotheses": [
     "境界の値（等号）の扱いの誤り"
    ]
   },
   "②": {
    "note": "a, b に境界付近の値を入れて、元の条件と真偽を比べよう。",
    "hypotheses": [
     "not を付けても and/or が入れ替わることを見落とした"
    ]
   },
   "④": {
    "note": "a, b に境界付近の値を入れて、元の条件と真偽を比べよう。",
    "hypotheses": [
     "not を外し忘れた"
    ]
   }
  },
  "why": {
   "q": "and と or が入れ替わる根拠は？",
   "choices": [
    "not を付けると不等号だけが逆になるから",
    "「両方満たす」の否定は「少なくとも一方が満たさない」になるから",
    "and は or より優先順位が高いから",
    "not は直後の比較だけに付くから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "a < 30 の否定は？",
    "choices": [
     "a <= 30",
     "a >= 30",
     "a > 30"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "等号はどちらか一方にだけ付く。"
   },
   {
    "q": "a=20, b=40 のとき元の条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "具体的な値で確かめる。"
   }
  ]
 },
 {
  "id": "prog-0045",
  "k": [
   "s-compound-cond",
   "k-py-logical-op",
   "k-pat-multiple-and",
   "s-trace-vars"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "うるう年は「4で割り切れて100で割り切れない年、または400で割り切れる年」である。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 90,
  "hints": [
   "年ごとに y%4, y%100, y%400 を表にする。",
   "and の部分と or の部分に分けて判定。"
  ],
  "explain": "1900（100で割り切れ400で割り切れない）→偽、2000（400で割り切れる）→真、2024→真、2100→偽、2023→偽、2400→真。よって 3。",
  "traps": {
   "4": {
    "note": "1900 か 2100 を数えていないか（100で割り切れる）。",
    "hypotheses": [
     "100の条件の見落とし"
    ]
   },
   "2": {
    "note": "2000 か 2400 を落としていないか（400で割り切れる）。",
    "hypotheses": [
     "or の右側の見落とし"
    ]
   },
   "6": {
    "note": "全部数えている。条件を1つずつ判定しよう。",
    "hypotheses": [
     "条件判定の省略"
    ]
   }
  },
  "why": {
   "q": "2000 が数えられる根拠は？",
   "choices": [
    "2000 は 100 で割り切れないから",
    "y % 400 == 0 が真なので、or の右側だけで条件全体が真になるから",
    "2000 は 4 で割り切れるから",
    "and の部分が真だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "y = 1900 のとき (y % 4 == 0 and y % 100 != 0) は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "1900 は100で割り切れる。"
   },
   {
    "q": "y = 1900 のとき y % 400 == 0 は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "calc",
    "fix": "1900 = 400×4 + 300。"
   },
   {
    "q": "y = 2000 のとき条件全体は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "or はどちらかが真で真。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Nen = [1900, 2000, 2024, 2100, 2023, 2400]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Nen) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜y = Nen[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし (y % 4 == 0 and y % 100 != 0) or y % 400 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0046",
  "k": [
   "k-pat-tiered-fee",
   "s-boundary-check",
   "k-dncl-int-div",
   "k-if"
  ],
  "pattern": 9,
  "level": 2,
  "format": "number",
  "stem": "駐輪場の料金は、最初の30分は無料、その後は30分ごと（30分に満たない分も30分とする）に100円である。次のプログラムに 61 を入力したとき表示される値を答えよ。",
  "answer": 200,
  "unit": "",
  "time": 70,
  "hints": [
   "無料の30分を除いた時間は？",
   "+29 してから ÷30 すると何が起こる？"
  ],
  "explain": "61 分のうち無料の30分を除くと 31 分。(31 + 29) ÷ 30 = 2 で、+29 してから ÷ 30 することで「30分に満たない分も1区切り」と切り上げている。2 × 100 = 200 円。ほかの入力では 30→0円、31→100円、60→100円。",
  "traps": {
   "100": {
    "note": "区切りの数え方（切り上げ）と ÷ の意味を確認しよう。",
    "hypotheses": [
     "30分ごとの区切りで、1分でも超えたら次の100円がかかることを見落とした"
    ]
   },
   "300": {
    "note": "区切りの数え方（切り上げ）と ÷ の意味を確認しよう。",
    "hypotheses": [
     "61÷30 を切り上げて3とした"
    ]
   },
   "103": {
    "note": "区切りの数え方（切り上げ）と ÷ の意味を確認しよう。",
    "hypotheses": [
     "÷ を / と同じに考えた"
    ]
   }
  },
  "why": {
   "q": "+ 29 を加えてから ÷ 30 する根拠は？",
   "choices": [
    "÷ が四捨五入になるのを防ぐため",
    "端数が1分でもあれば商が1増えるようにして、切り上げを行うため",
    "29 分までは無料にするため",
    "最初の30分を引くため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(fun − 30) の値は？",
    "choices": [
     "32",
     "31",
     "61"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "無料分を引く。"
   },
   {
    "q": "(31 + 29) ÷ 30 は？",
    "choices": [
     "3",
     "2",
     "1"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商（切り捨て）。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>fun = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし fun &lt;= 30 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜ryokin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿ryokin = (fun - 30 + 29) ÷ 30 * 100</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(ryokin)</span></pre>"
 },
 {
  "id": "prog-0047",
  "k": [
   "k-pat-tiered-fee",
   "s-boundary-check",
   "k-dncl-int-div",
   "k-if"
  ],
  "pattern": 11,
  "level": 2,
  "format": "number",
  "stem": "駐輪場の料金は、最初の30分は無料、その後は30分ごと（30分に満たない分も30分とする）に100円である。次のプログラムに 95 を入力したとき表示される値を答えよ。",
  "answer": 300,
  "unit": "",
  "time": 70,
  "hints": [
   "無料の30分を除いた時間は？",
   "+29 してから ÷30 すると何が起こる？"
  ],
  "explain": "95 分のうち無料の30分を除くと 65 分。(65 + 29) ÷ 30 = 3 で、+29 してから ÷ 30 することで「30分に満たない分も1区切り」と切り上げている。3 × 100 = 300 円。ほかの入力では 30→0円、31→100円、60→100円。",
  "traps": {
   "200": {
    "note": "区切りの数え方（切り上げ）と ÷ の意味を確認しよう。",
    "hypotheses": [
     "切り上げを切り捨てにした（(95−30)÷30=2）"
    ]
   },
   "400": {
    "note": "区切りの数え方（切り上げ）と ÷ の意味を確認しよう。",
    "hypotheses": [
     "最初の30分も料金に入れた"
    ]
   },
   "316": {
    "note": "区切りの数え方（切り上げ）と ÷ の意味を確認しよう。",
    "hypotheses": [
     "÷ を小数の割り算にした"
    ]
   }
  },
  "why": {
   "q": "+ 29 を加えてから ÷ 30 する根拠は？",
   "choices": [
    "最初の30分を引くため",
    "端数が1分でもあれば商が1増えるようにして、切り上げを行うため",
    "÷ が四捨五入になるのを防ぐため",
    "29 分までは無料にするため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(fun − 30) の値は？",
    "choices": [
     "66",
     "65",
     "95"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "無料分を引く。"
   },
   {
    "q": "(65 + 29) ÷ 30 は？",
    "choices": [
     "4",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商（切り捨て）。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>fun = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし fun &lt;= 30 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜ryokin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿ryokin = (fun - 30 + 29) ÷ 30 * 100</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(ryokin)</span></pre>"
 },
 {
  "id": "prog-0048",
  "k": [
   "k-pat-range-judge",
   "s-boundary-check",
   "k-if",
   "s-branch-cond"
  ],
  "pattern": 7,
  "level": 2,
  "format": "choice",
  "stem": "荷物の送料は、2kg以下は800円、2kgを超え5kg以下は1000円、5kgを超えると1300円である。空欄［ア］に入る条件を選べ（入力は整数）。",
  "choices": [
   "<code>kg &gt;= 2</code>",
   "<code>kg &lt;= 5</code>",
   "<code>kg &gt; 2 and kg &gt; 5</code>",
   "<code>kg &lt; 5</code>"
  ],
  "answer": 1,
  "time": 60,
  "hints": [
   "(04) の条件が調べられるのはどんなとき？",
   "境界値 5 と 6 を代入する。"
  ],
  "explain": "(04) に来るのは (02) が偽、つまり kg > 2 のときだけ。だから「2kgを超え」は書かなくてよく、上限の「5kg以下」＝ kg <= 5 だけ書けばよい。入力 2, 3, 5, 6 の表示は 800, 1000, 1000, 1300。",
  "traps": {
   "①": {
    "note": "(04) に来る時点で kg > 2 なので kg >= 2 は常に真。6kg でも 1000円になる。",
    "hypotheses": [
     "上限の条件の見落とし"
    ]
   },
   "③": {
    "note": "2kgを超え5kg以下が1300円になる。",
    "hypotheses": [
     "範囲の向きの誤り"
    ]
   },
   "④": {
    "note": "5kg ちょうどが 1300円になる。",
    "hypotheses": [
     "以下と未満の混同"
    ]
   }
  },
  "why": {
   "q": "「2kgを超え」の部分を書かなくてよい根拠は？",
   "choices": [
    "そうでなくもし は自動で and を付けるから",
    "(04) は (02) の kg <= 2 が偽のときだけ調べられるので、すでに kg > 2 が成り立っているから",
    "2kg は料金に関係ないから",
    "入力は整数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(04) が調べられるときの kg の範囲は？",
    "choices": [
     "すべての値",
     "2 より大きい",
     "2 以下"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "前の条件が偽のときだけ次へ進む。"
   },
   {
    "q": "kg = 5 のときの送料は？",
    "choices": [
     "800円",
     "1000円",
     "1300円"
    ],
    "answer": 1,
    "cause": "misread",
    "fix": "「5kg以下」は5を含む。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kg = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし kg &lt;= 2 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜ryokin = 800</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>そうでなくもし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜ryokin = 1000</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿ryokin = 1300</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(ryokin)</span></pre>"
 },
 {
  "id": "prog-0049",
  "k": [
   "s-loop-count",
   "k-dncl-loop",
   "k-loop",
   "k-loop-counter-update"
  ],
  "pattern": 3,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したとき、最後に表示される「回数:」の後の値を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 50,
  "hints": [
   "i がとる値を最初から順に書き出そう。",
   "終了値ちょうどになる場合も繰り返しに含まれる。"
  ],
  "explain": "i は 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 と変わり、次の値 11 は終了値 10 を超えるので終わる。回数は 10。式で求めるなら (|終了−開始| ÷ 増分) + 1 = 9 ÷ 1 + 1 = 10（÷ は商）。",
  "traps": {
   "9": {
    "note": "最初の値（開始値）を数えていないか。両端を含めて数える。",
    "hypotheses": [
     "植木算の1ずれ"
    ]
   },
   "11": {
    "note": "差を増分で割るだけでは回数にならない。実際の値を並べよう。",
    "hypotheses": [
     "回数の公式の誤用"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "増分で割った商がそのまま回数だから",
    "開始値から増分ずつ変化させ、終了値を超えない（減らすときは下回らない）値の個数だから",
    "終了値 − 開始値 が回数だから",
    "終了値と同じ値になったとき、その回は実行しないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i が最初にとる値は？",
    "choices": [
     "0",
     "1",
     "2"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「〜から」の値で始まる。"
   },
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "10",
     "11"
    ],
    "answer": 0,
    "cause": "loop",
    "fix": "終了値を超えない（減らすときは下回らない）最後の値。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "11",
     "10",
     "9"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "書き出した値の個数を数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 10 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(i)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(\"回数:\", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0050",
  "k": [
   "s-loop-count",
   "k-dncl-loop",
   "k-loop",
   "k-loop-counter-update"
  ],
  "pattern": 9,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したとき、最後に表示される「回数:」の後の値を答えよ。",
  "answer": 6,
  "unit": "",
  "time": 50,
  "hints": [
   "i がとる値を最初から順に書き出そう。",
   "終了値ちょうどになる場合も繰り返しに含まれる。"
  ],
  "explain": "i は 0, 2, 4, 6, 8, 10 と変わり、次の値 12 は終了値 10 を超えるので終わる。回数は 6。式で求めるなら (|終了−開始| ÷ 増分) + 1 = 10 ÷ 2 + 1 = 6（÷ は商）。",
  "traps": {
   "5": {
    "note": "差を増分で割るだけでは回数にならない。実際の値を並べよう。",
    "hypotheses": [
     "回数の公式の誤用"
    ]
   },
   "7": {
    "note": "終了値を超える値まで数えていないか。",
    "hypotheses": [
     "終了判定の誤認"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "終了値と同じ値になったとき、その回は実行しないから",
    "開始値から増分ずつ変化させ、終了値を超えない（減らすときは下回らない）値の個数だから",
    "増分で割った商がそのまま回数だから",
    "終了値 − 開始値 が回数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i が最初にとる値は？",
    "choices": [
     "1",
     "0",
     "2"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「〜から」の値で始まる。"
   },
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "10",
     "12"
    ],
    "answer": 0,
    "cause": "loop",
    "fix": "終了値を超えない（減らすときは下回らない）最後の値。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "7",
     "6",
     "5"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "書き出した値の個数を数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 0 から 10 まで 2 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(i)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(\"回数:\", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0051",
  "k": [
   "s-loop-count",
   "k-dncl-loop",
   "k-loop",
   "k-loop-counter-update"
  ],
  "pattern": 11,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき、最後に表示される「回数:」の後の値を答えよ。",
  "answer": 5,
  "unit": "",
  "time": 50,
  "hints": [
   "i がとる値を最初から順に書き出そう。",
   "終了値ちょうどになる場合も繰り返しに含まれる。"
  ],
  "explain": "i は 3, 7, 11, 15, 19 と変わり、次の値 23 は終了値 20 を超えるので終わる。回数は 5。式で求めるなら (|終了−開始| ÷ 増分) + 1 = 17 ÷ 4 + 1 = 5（÷ は商）。",
  "traps": {
   "4": {
    "note": "差を増分で割るだけでは回数にならない。実際の値を並べよう。",
    "hypotheses": [
     "回数の公式の誤用"
    ]
   },
   "6": {
    "note": "終了値を超える値まで数えていないか。",
    "hypotheses": [
     "終了判定の誤認"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "終了値 − 開始値 が回数だから",
    "増分で割った商がそのまま回数だから",
    "終了値と同じ値になったとき、その回は実行しないから",
    "開始値から増分ずつ変化させ、終了値を超えない（減らすときは下回らない）値の個数だから"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "i が最初にとる値は？",
    "choices": [
     "0",
     "3",
     "7"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「〜から」の値で始まる。"
   },
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "23",
     "19",
     "20"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "終了値を超えない（減らすときは下回らない）最後の値。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "6",
     "5",
     "4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "書き出した値の個数を数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 3 から 20 まで 4 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(i)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(\"回数:\", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0052",
  "k": [
   "s-loop-count",
   "k-dncl-loop",
   "k-loop",
   "k-loop-counter-update",
   "k-pat-countdown"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき、最後に表示される「回数:」の後の値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 50,
  "hints": [
   "i がとる値を最初から順に書き出そう。",
   "終了値ちょうどになる場合も繰り返しに含まれる。"
  ],
  "explain": "i は 10, 7, 4, 1 と変わり、次の値 -2 は終了値 1 を下回るので終わる。回数は 4。式で求めるなら (|終了−開始| ÷ 増分) + 1 = 9 ÷ 3 + 1 = 4（÷ は商）。",
  "traps": {
   "3": {
    "note": "差を増分で割るだけでは回数にならない。実際の値を並べよう。",
    "hypotheses": [
     "回数の公式の誤用"
    ]
   },
   "5": {
    "note": "終了値を超える値まで数えていないか。",
    "hypotheses": [
     "終了判定の誤認"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "終了値と同じ値になったとき、その回は実行しないから",
    "開始値から増分ずつ変化させ、終了値を超えない（減らすときは下回らない）値の個数だから",
    "増分で割った商がそのまま回数だから",
    "終了値 − 開始値 が回数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i が最初にとる値は？",
    "choices": [
     "0",
     "10",
     "7"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「〜から」の値で始まる。"
   },
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "1",
     "-2"
    ],
    "answer": 0,
    "cause": "loop",
    "fix": "終了値を超えない（減らすときは下回らない）最後の値。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "書き出した値の個数を数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 10 から 1 まで 3 ずつ減らしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(i)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(\"回数:\", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0053",
  "k": [
   "s-loop-count",
   "k-dncl-loop",
   "k-loop",
   "k-loop-counter-update"
  ],
  "pattern": 3,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき、最後に表示される「回数:」の後の値を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 50,
  "hints": [
   "i がとる値を最初から順に書き出そう。",
   "終了値ちょうどになる場合も繰り返しに含まれる。"
  ],
  "explain": "i は 5, 10, 15, 20, 25, 30, 35, 40, 45, 50 と変わり、次の値 55 は終了値 50 を超えるので終わる。回数は 10。式で求めるなら (|終了−開始| ÷ 増分) + 1 = 45 ÷ 5 + 1 = 10（÷ は商）。",
  "traps": {
   "9": {
    "note": "差を増分で割るだけでは回数にならない。実際の値を並べよう。",
    "hypotheses": [
     "回数の公式の誤用"
    ]
   },
   "11": {
    "note": "終了値を超える値まで数えていないか。",
    "hypotheses": [
     "終了判定の誤認"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "増分で割った商がそのまま回数だから",
    "開始値から増分ずつ変化させ、終了値を超えない（減らすときは下回らない）値の個数だから",
    "終了値と同じ値になったとき、その回は実行しないから",
    "終了値 − 開始値 が回数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i が最初にとる値は？",
    "choices": [
     "0",
     "5",
     "10"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「〜から」の値で始まる。"
   },
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "50",
     "55"
    ],
    "answer": 0,
    "cause": "loop",
    "fix": "終了値を超えない（減らすときは下回らない）最後の値。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "11",
     "10",
     "9"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "書き出した値の個数を数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 5 から 50 まで 5 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(i)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(\"回数:\", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0054",
  "k": [
   "s-loop-count",
   "k-dncl-loop",
   "k-loop",
   "k-loop-counter-update",
   "k-pat-countdown"
  ],
  "pattern": 11,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき、最後に表示される「回数:」の後の値を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 50,
  "hints": [
   "i がとる値を最初から順に書き出そう。",
   "終了値ちょうどになる場合も繰り返しに含まれる。"
  ],
  "explain": "i は 100, 90, 80, 70, 60, 50, 40, 30, 20, 10 と変わり、次の値 0 は終了値 7 を下回るので終わる。回数は 10。式で求めるなら (|終了−開始| ÷ 増分) + 1 = 93 ÷ 10 + 1 = 10（÷ は商）。",
  "traps": {
   "9": {
    "note": "差を増分で割るだけでは回数にならない。実際の値を並べよう。",
    "hypotheses": [
     "回数の公式の誤用"
    ]
   },
   "11": {
    "note": "終了値を超える値まで数えていないか。",
    "hypotheses": [
     "終了判定の誤認"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "開始値から増分ずつ変化させ、終了値を超えない（減らすときは下回らない）値の個数だから",
    "終了値 − 開始値 が回数だから",
    "終了値と同じ値になったとき、その回は実行しないから",
    "増分で割った商がそのまま回数だから"
   ],
   "answer": 0
  },
  "steps": [
   {
    "q": "i が最初にとる値は？",
    "choices": [
     "0",
     "100",
     "90"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「〜から」の値で始まる。"
   },
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "0",
     "10",
     "7"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "終了値を超えない（減らすときは下回らない）最後の値。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "11",
     "10",
     "9"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "書き出した値の個数を数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 100 から 7 まで 10 ずつ減らしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(i)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(\"回数:\", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0055",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-loop-counter-update",
   "s-trace-vars"
  ],
  "pattern": 3,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ（n と kaisu を空白区切りで表示）。",
  "choices": [
   "81 4",
   "243 5",
   "729 6",
   "243 6"
  ],
  "answer": 1,
  "time": 70,
  "hints": [
   "判定 → 中の処理 → 判定 … の順に表を作る。",
   "条件が偽になった瞬間の値で終わる。"
  ],
  "explain": "条件「n < 100」は繰り返しの最初に調べ、真なら中を1回実行する。毎回の変化をトレースすると、最後に条件が偽になった時点の値は「243 5」。",
  "traps": {
   "①": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "条件を満たさなくなる直前で止めた"
    ]
   },
   "③": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "条件が偽になってももう1回実行すると考えた"
    ]
   },
   "④": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "kaisu の最初の値 0 を見落とした"
    ]
   }
  },
  "why": {
   "q": "この表示になる根拠は？",
   "choices": [
    "条件が偽になってからもう1回実行されるから",
    "n < 100 が偽になったときに初めて繰り返しを抜けるので、そのときの値が表示されるから",
    "繰り返しは必ず決まった回数だけ行われるから",
    "最後に条件を満たした値が表示されるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の判定で条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "最初の値を代入して判定。"
   },
   {
    "q": "繰り返しを抜けるのは？",
    "choices": [
     "中の処理を10回実行したとき",
     "条件が偽になったとき",
     "条件が真になったとき"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「の間」は真の間だけ続く。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "6",
     "5",
     "4"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "回数を数える変数の最後の値。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>n &lt; 100 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜n = n * 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(n, \" \", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0056",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-loop-counter-update",
   "s-trace-vars"
  ],
  "pattern": 11,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ（n と kaisu を空白区切りで表示）。",
  "choices": [
   "27 3",
   "243 5",
   "81 4",
   "81 5"
  ],
  "answer": 2,
  "time": 70,
  "hints": [
   "判定 → 中の処理 → 判定 … の順に表を作る。",
   "条件が偽になった瞬間の値で終わる。"
  ],
  "explain": "条件「n < 81」は繰り返しの最初に調べ、真なら中を1回実行する。毎回の変化をトレースすると、最後に条件が偽になった時点の値は「81 4」。",
  "traps": {
   "①": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "条件を満たさなくなる直前で止めた"
    ]
   },
   "②": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "条件が偽になってももう1回実行すると考えた"
    ]
   },
   "④": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "kaisu の最初の値 0 を見落とした"
    ]
   }
  },
  "why": {
   "q": "この表示になる根拠は？",
   "choices": [
    "最後に条件を満たした値が表示されるから",
    "n < 81 が偽になったときに初めて繰り返しを抜けるので、そのときの値が表示されるから",
    "条件が偽になってからもう1回実行されるから",
    "繰り返しは必ず決まった回数だけ行われるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の判定で条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "最初の値を代入して判定。"
   },
   {
    "q": "繰り返しを抜けるのは？",
    "choices": [
     "中の処理を10回実行したとき",
     "条件が偽になったとき",
     "条件が真になったとき"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「の間」は真の間だけ続く。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "回数を数える変数の最後の値。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>n &lt; 81 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜n = n * 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(n, \" \", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0057",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-loop-counter-update",
   "s-trace-vars"
  ],
  "pattern": 14,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ（n と kaisu を空白区切りで表示）。",
  "choices": [
   "1 7",
   "0 7",
   "1 6",
   "1 5"
  ],
  "answer": 2,
  "time": 70,
  "hints": [
   "判定 → 中の処理 → 判定 … の順に表を作る。",
   "条件が偽になった瞬間の値で終わる。"
  ],
  "explain": "条件「n > 1」は繰り返しの最初に調べ、真なら中を1回実行する。毎回の変化をトレースすると、最後に条件が偽になった時点の値は「1 6」。",
  "traps": {
   "①": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "n=1 になった後もう1回繰り返すと考えた"
    ]
   },
   "②": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "n が 0 になるまで続くと考えた"
    ]
   },
   "④": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "1回目の繰り返しを数え忘れた"
    ]
   }
  },
  "why": {
   "q": "この表示になる根拠は？",
   "choices": [
    "繰り返しは必ず決まった回数だけ行われるから",
    "条件が偽になってからもう1回実行されるから",
    "最後に条件を満たした値が表示されるから",
    "n > 1 が偽になったときに初めて繰り返しを抜けるので、そのときの値が表示されるから"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "1回目の判定で条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "最初の値を代入して判定。"
   },
   {
    "q": "繰り返しを抜けるのは？",
    "choices": [
     "中の処理を10回実行したとき",
     "条件が偽になったとき",
     "条件が真になったとき"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「の間」は真の間だけ続く。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "7",
     "6",
     "5"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "回数を数える変数の最後の値。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 100</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>n &gt; 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜n = n ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(n, \" \", kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0058",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-loop-counter-update",
   "s-trace-vars"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ（tsuki と chokin を空白区切りで表示）。",
  "choices": [
   "7 10500",
   "7 7000",
   "6 9000",
   "8 12000"
  ],
  "answer": 0,
  "time": 70,
  "hints": [
   "判定 → 中の処理 → 判定 … の順に表を作る。",
   "条件が偽になった瞬間の値で終わる。"
  ],
  "explain": "条件「chokin < 10000」は繰り返しの最初に調べ、真なら中を1回実行する。毎回の変化をトレースすると、最後に条件が偽になった時点の値は「7 10500」。",
  "traps": {
   "②": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "1か月の額を取り違えた"
    ]
   },
   "③": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "条件 chokin < 10000 が偽になる最後の判定を見落とした"
    ]
   },
   "④": {
    "note": "判定は繰り返しの最初に行う。毎回の判定で真偽を書き出そう。",
    "hypotheses": [
     "等しくなった後もう1回繰り返すと考えた"
    ]
   }
  },
  "why": {
   "q": "この表示になる根拠は？",
   "choices": [
    "最後に条件を満たした値が表示されるから",
    "chokin < 10000 が偽になったときに初めて繰り返しを抜けるので、そのときの値が表示されるから",
    "条件が偽になってからもう1回実行されるから",
    "繰り返しは必ず決まった回数だけ行われるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の判定で条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "最初の値を代入して判定。"
   },
   {
    "q": "繰り返しを抜けるのは？",
    "choices": [
     "中の処理を10回実行したとき",
     "条件が偽になったとき",
     "条件が真になったとき"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「の間」は真の間だけ続く。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "8",
     "7",
     "6"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "回数を数える変数の最後の値。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>chokin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>tsuki = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>chokin &lt; 10000 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜tsuki = tsuki + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿chokin = chokin + 1500</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(tsuki, \" \", chokin)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0059",
  "k": [
   "s-nested-loop",
   "k-py-nested-for",
   "s-loop-count",
   "c-dncl-trace"
  ],
  "pattern": 3,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値（(04) が実行される回数）を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 90,
  "hints": [
   "i = 最初の値のとき、j は何回動く？",
   "i ごとの回数を表にして合計する。"
  ],
  "explain": "外側の i ごとに内側の j が何回動くかを表にして足す：i=1:4回, i=2:3回, i=3:2回, i=4:1回 → 4+3+2+1 = 10 回。内側の範囲が外側の変数 i によって変わる点に注意。",
  "traps": {
   "16": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "j がいつも1から4まで動くと考えた"
    ]
   },
   "6": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "j が i+1 から始まると考えた"
    ]
   },
   "4": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "内側の繰り返しを1回と考えた"
    ]
   }
  },
  "why": {
   "q": "二重ループの回数をこう数える根拠は？",
   "choices": [
    "外側と内側の回数を足せばよいから",
    "外側の1回ごとに内側の繰り返しが最初から最後まで行われるから",
    "内側の繰り返しは最初の1回だけ行われるから",
    "内側の変数は外側が終わるまで変わらないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "外側の繰り返しの回数は？",
    "choices": [
     "3",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "開始値〜終了値の個数。"
   },
   {
    "q": "外側の1回目で、内側の (04) は何回実行される？",
    "choices": [
     "3",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "そのときの i を内側の範囲に代入。"
   },
   {
    "q": "全体の回数の求め方は？",
    "choices": [
     "外側の回数＋内側の回数",
     "i ごとの内側の回数を合計する",
     "外側の回数×最後の内側の回数"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "i ごとに表にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜j を i から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0060",
  "k": [
   "s-nested-loop",
   "k-py-nested-for",
   "s-loop-count",
   "c-dncl-trace"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値（(04) が実行される回数）を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 90,
  "hints": [
   "i = 最初の値のとき、j は何回動く？",
   "i ごとの回数を表にして合計する。"
  ],
  "explain": "外側の i ごとに内側の j が何回動くかを表にして足す：i=1:0回, i=2:1回, i=3:2回, i=4:3回, i=5:4回 → 0+1+2+3+4 = 10 回。内側の範囲が外側の変数 i によって変わる点に注意。",
  "traps": {
   "15": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "j が i まで動くと考えた"
    ]
   },
   "25": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "内側を毎回5回と考えた"
    ]
   },
   "5": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "外側の回数だけ数えた"
    ]
   }
  },
  "why": {
   "q": "二重ループの回数をこう数える根拠は？",
   "choices": [
    "内側の変数は外側が終わるまで変わらないから",
    "外側の1回ごとに内側の繰り返しが最初から最後まで行われるから",
    "外側と内側の回数を足せばよいから",
    "内側の繰り返しは最初の1回だけ行われるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "外側の繰り返しの回数は？",
    "choices": [
     "4",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "開始値〜終了値の個数。"
   },
   {
    "q": "外側の1回目で、内側の (04) は何回実行される？",
    "choices": [
     "2",
     "0",
     "1"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "そのときの i を内側の範囲に代入。"
   },
   {
    "q": "全体の回数の求め方は？",
    "choices": [
     "外側の回数＋内側の回数",
     "i ごとの内側の回数を合計する",
     "外側の回数×最後の内側の回数"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "i ごとに表にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 5 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜j を 1 から i - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0061",
  "k": [
   "s-nested-loop",
   "k-py-nested-for",
   "s-loop-count",
   "c-dncl-trace"
  ],
  "pattern": 1,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値（(04) が実行される回数）を答えよ。",
  "answer": 12,
  "unit": "",
  "time": 90,
  "hints": [
   "i = 最初の値のとき、j は何回動く？",
   "i ごとの回数を表にして合計する。"
  ],
  "explain": "外側の i ごとに内側の j が何回動くかを表にして足す：i=0〜3 の各回で3回 → 3+3+3+3 = 12 回。内側の回数は i によらず一定なので 4回×3回 でもよい。",
  "traps": {
   "6": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "0から始まる回数を1ずつ少なく数えた"
    ]
   },
   "20": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "それぞれ1回多く数えた"
    ]
   },
   "7": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "回数を足した"
    ]
   }
  },
  "why": {
   "q": "二重ループの回数をこう数える根拠は？",
   "choices": [
    "内側の繰り返しは最初の1回だけ行われるから",
    "外側と内側の回数を足せばよいから",
    "内側の変数は外側が終わるまで変わらないから",
    "外側の1回ごとに内側の繰り返しが最初から最後まで行われるから"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "外側の繰り返しの回数は？",
    "choices": [
     "3",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "開始値〜終了値の個数。"
   },
   {
    "q": "外側の1回目で、内側の (04) は何回実行される？",
    "choices": [
     "2",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "そのときの i を内側の範囲に代入。"
   },
   {
    "q": "全体の回数の求め方は？",
    "choices": [
     "外側の回数＋内側の回数",
     "i ごとの内側の回数を合計する",
     "外側の回数×最後の内側の回数"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "i ごとに表にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 0 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜j を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0062",
  "k": [
   "s-nested-loop",
   "k-py-nested-for",
   "s-loop-count",
   "c-dncl-trace"
  ],
  "pattern": 11,
  "level": 3,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値（(04) が実行される回数）を答えよ。",
  "answer": 30,
  "unit": "",
  "time": 90,
  "hints": [
   "i = 最初の値のとき、j は何回動く？",
   "i ごとの回数を表にして合計する。"
  ],
  "explain": "外側の i ごとに内側の j が何回動くかを表にして足す：i=2:2回, i=4:4回, i=6:6回, i=8:8回, i=10:10回 → 2+4+6+8+10 = 30 回。内側の範囲が外側の変数 i によって変わる点に注意。",
  "traps": {
   "55": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "i が 1 ずつ増えると考えた"
    ]
   },
   "25": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "外側の回数×5 と見積もった"
    ]
   },
   "20": {
    "note": "i ごとの内側の回数を表にして確かめよう。",
    "hypotheses": [
     "i=10 の回を数えなかった"
    ]
   }
  },
  "why": {
   "q": "二重ループの回数をこう数える根拠は？",
   "choices": [
    "内側の変数は外側が終わるまで変わらないから",
    "外側の1回ごとに内側の繰り返しが最初から最後まで行われるから",
    "外側と内側の回数を足せばよいから",
    "内側の繰り返しは最初の1回だけ行われるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "外側の繰り返しの回数は？",
    "choices": [
     "4",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "開始値〜終了値の個数。"
   },
   {
    "q": "外側の1回目で、内側の (04) は何回実行される？",
    "choices": [
     "1",
     "2",
     "3"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "そのときの i を内側の範囲に代入。"
   },
   {
    "q": "全体の回数の求め方は？",
    "choices": [
     "外側の回数＋内側の回数",
     "i ごとの内側の回数を合計する",
     "外側の回数×最後の内側の回数"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "i ごとに表にする。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 2 から 10 まで 2 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜j を 1 から i まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0063",
  "k": [
   "s-nested-loop",
   "k-pat-for-if-nest",
   "k-py-nested-for",
   "s-trace-vars"
  ],
  "pattern": 3,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したとき、表示される値を表示順に並べたものを選べ。",
  "choices": [
   "21, 31, 32",
   "12, 13, 23",
   "11, 12, 13, 22, 23, 33",
   "12, 23"
  ],
  "answer": 1,
  "time": 70,
  "hints": [
   "i=1 の間に j はどう変わる？",
   "条件 j > i を i ごとに調べる。"
  ],
  "explain": "外側 i=1 で j=1,2,3 → j>i は j=2,3（12, 13）。i=2 で j=3（23）。i=3 では j>3 がない。",
  "traps": {
   "①": {
    "note": "j > i のときだけ表示。i=2, j=1 は j < i なので表示しない。",
    "hypotheses": [
     "条件の向きの取り違え"
    ]
   },
   "③": {
    "note": "j > i は等しいときを含まない。",
    "hypotheses": [
     "> と >= の混同"
    ]
   },
   "④": {
    "note": "i=1 のとき j=2, 3 の2回表示される。",
    "hypotheses": [
     "内側を1回で止めた"
    ]
   }
  },
  "why": {
   "q": "12 が 21 より先に表示される根拠は？",
   "choices": [
    "j が外側の繰り返しだから",
    "外側の i が1の間に、内側の j が1〜3まで全部動くから",
    "表示は小さい数から並べ替えられるから",
    "i と j は同時に増えるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最初に表示されるときの (i, j) は？",
    "choices": [
     "(1, 1)",
     "(1, 2)",
     "(2, 1)"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "内側が先に動く。"
   },
   {
    "q": "i=3 のときに表示される回数は？",
    "choices": [
     "3回",
     "0回",
     "1回"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "j>3 となる j はない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>i を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>｜j を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜｜もし j &gt; i ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿⎿⎿表示する(i * 10 + j)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0064",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-loop-counter-update"
  ],
  "pattern": 8,
  "level": 1,
  "format": "choice",
  "stem": "1 から 5 までの和を表示したいが、(05) の行を書き忘れて繰り返しが終わらなくなった。空欄［ア］に入れる文を選べ。",
  "choices": [
   "<code>i = i - 1</code>",
   "<code>goukei = goukei + 1</code>",
   "<code>i = 1</code>",
   "<code>i = i + 1</code>"
  ],
  "answer": 3,
  "time": 45,
  "hints": [
   "繰り返しを終わらせるのはどの変数？",
   "その変数は中で変化している？"
  ],
  "explain": "条件 i <= 5 が偽になるには、繰り返しの中で i を増やす必要がある。i = i + 1 を入れると i=6 で終わり、表示は 15。他の選択肢はどれも i が6以上にならず、繰り返しが終わらない（アプリの実行で確認）。",
  "traps": {
   "①": {
    "note": "i が減り続けるので i <= 5 はずっと真。",
    "hypotheses": [
     "更新の向きの誤り"
    ]
   },
   "②": {
    "note": "i が変わらないので条件 i <= 5 はずっと真のまま。",
    "hypotheses": [
     "条件に使う変数の更新を見落とした"
    ]
   },
   "③": {
    "note": "i が毎回1に戻るので終わらない。",
    "hypotheses": [
     "初期化と更新の混同"
    ]
   }
  },
  "why": {
   "q": "i = i + 1 が必要な根拠は？",
   "choices": [
    "DNCL では繰り返しの最後に必ず +1 を書く決まりだから",
    "条件に使う i が変化しないと、条件がずっと真のままで繰り返しが終わらないから",
    "goukei を表示するには i が必要だから",
    "i が0から始まるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "繰り返しの条件に使われている変数は？",
    "choices": [
     "i と goukei",
     "i",
     "goukei"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "条件式を読む。"
   },
   {
    "q": "空欄がないとき、i の値は？",
    "choices": [
     "5 になる",
     "ずっと 1",
     "1ずつ増える"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "中で i に代入していない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>i = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i &lt;= 5 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜goukei = goukei + i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(goukei)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0065",
  "k": [
   "k-pat-sum-1-to-n",
   "s-loop-count",
   "k-dncl-loop",
   "k-pat-accumulator"
  ],
  "pattern": 9,
  "level": 1,
  "format": "choice",
  "stem": "1 から n までの整数の和を表示したい（n = 10 なら 55）。空欄［ア］に入るものを選べ。",
  "choices": [
   "<code>1 から n</code>",
   "<code>1 から n - 1</code>",
   "<code>0 から n - 1</code>",
   "<code>2 から n</code>"
  ],
  "answer": 0,
  "time": 40,
  "hints": [
   "i が最後にとる値は？",
   "Python の range(1, n) とは違い、終了値を含む。"
  ],
  "explain": "DNCL の「a から b まで」は b を含む。1, 2, …, 10 を足すので「1 から n」。",
  "traps": {
   "②": {
    "note": "和は 45 になる。i がとる値の両端を確認しよう。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   },
   "③": {
    "note": "和は 45 になる。i がとる値の両端を確認しよう。",
    "hypotheses": [
     "Python の range と混同した（終了値を含まないと考えた）"
    ]
   },
   "④": {
    "note": "和は 54 になる。i がとる値の両端を確認しよう。",
    "hypotheses": [
     "開始値の1ずれ"
    ]
   }
  },
  "why": {
   "q": "「1 から n」でよい根拠は？",
   "choices": [
    "wa の初期値が 0 だから",
    "DNCL の「〜まで」は終了値 n を含むので、i が 1〜n のすべての値をとるから",
    "DNCL の繰り返しは終了値の1つ前で止まるから",
    "n が偶数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "「1 から n - 1 まで」のとき i の最後の値は？",
    "choices": [
     "8",
     "9",
     "10"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "終了値を含む。"
   },
   {
    "q": "足したい最後の数は？",
    "choices": [
     "11",
     "10",
     "9"
    ],
    "answer": 1,
    "cause": "misread",
    "fix": "「1 から n まで」の n。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>wa = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿wa = wa + i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(wa)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0066",
  "k": [
   "k-pat-countdown",
   "k-dncl-loop",
   "s-loop-count"
  ],
  "pattern": 3,
  "level": 1,
  "format": "choice",
  "stem": "次のプログラムで表示される値を、表示順に並べたものを選べ。",
  "choices": [
   "0, 3, 6, 9",
   "9, 6, 3, 0, -3",
   "9, 6, 3, 0",
   "9, 6, 3"
  ],
  "answer": 2,
  "time": 40,
  "hints": [
   "開始値と増分は？",
   "終了値と等しいとき実行するか？"
  ],
  "explain": "i は 9 から 3 ずつ減り、0 を下回る（−3）と終わる。0 ちょうどは含む。",
  "traps": {
   "①": {
    "note": "減らしながら繰り返すので 9 から始まる。",
    "hypotheses": [
     "向きの誤認"
    ]
   },
   "②": {
    "note": "0 を下回る値では実行しない。",
    "hypotheses": [
     "終了判定の誤認"
    ]
   },
   "④": {
    "note": "終了値 0 ちょうどになるときも実行する。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   }
  },
  "why": {
   "q": "0 が表示される根拠は？",
   "choices": [
    "−3 を表示しないために 0 で止めるから",
    "「0 まで」は 0 を含み、i が 0 以上の間は繰り返すから",
    "0 は特別に必ず表示されるから",
    "s が4文字になるまで繰り返すから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i の最初の値は？",
    "choices": [
     "6",
     "9",
     "0"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "「9 から」。"
   },
   {
    "q": "i = 0 のとき、中を実行する？",
    "choices": [
     "する",
     "しない"
    ],
    "answer": 0,
    "cause": "loop",
    "fix": "減らすときは i >= 終了値 の間続く。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>s = \"\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 9 から 0 まで 3 ずつ減らしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜s = s + \"*\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(i)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0067",
  "k": [
   "k-pat-accumulator",
   "s-accumulate",
   "s-trace-vars"
  ],
  "pattern": 5,
  "level": 1,
  "format": "number",
  "stem": "売上の合計を表示するつもりで次のプログラムを作った。実行したとき表示される値を答えよ。",
  "answer": 17,
  "unit": "",
  "time": 50,
  "hints": [
   "(03) は何回実行される？",
   "最後の繰り返しの直前に goukei は何になる？"
  ],
  "explain": "(03) の goukei = 0 が繰り返しの中にあるので、毎回 0 に戻ってから Uriage[i] を足す。最後の回（i=4）の 0+17=17 が表示される。正しくは goukei = 0 を繰り返しの前に置く（その場合 92）。",
  "traps": {
   "92": {
    "note": "(03) が繰り返しの中にあることを見落としていないか。",
    "hypotheses": [
     "初期化の位置の見落とし"
    ]
   },
   "0": {
    "note": "(04) は (03) の後に実行される。",
    "hypotheses": [
     "実行順の誤認"
    ]
   },
   "30": {
    "note": "最大値ではなく最後の値。",
    "hypotheses": [
     "最大値探索と混同"
    ]
   }
  },
  "why": {
   "q": "17 になる根拠は？",
   "choices": [
    "goukei = goukei + Uriage[i] が1回しか実行されないから",
    "繰り返しのたびに goukei が 0 に戻るので、最後の要素しか残らないから",
    "Uriage の最大値が表示されるから",
    "i が 4 のときだけ足されるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(03) の実行回数は？",
    "choices": [
     "0回",
     "5回",
     "1回"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "繰り返しの中の行は毎回実行される。"
   },
   {
    "q": "i = 1 の処理が終わった直後の goukei は？",
    "choices": [
     "12",
     "30",
     "42"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "直前に 0 に戻っている。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Uriage = [12, 30, 8, 25, 17]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 0 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿goukei = goukei + Uriage[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(goukei)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0068",
  "k": [
   "k-pat-counting",
   "s-accumulate",
   "s-update-state"
  ],
  "pattern": 6,
  "level": 2,
  "format": "choice",
  "stem": "8点以上の人数（3人）を表示するつもりで次のプログラムを作ったが、1 と表示された。原因として正しいものを選べ。",
  "choices": [
   "(04) の >= を > にすべきだから",
   "繰り返しの終了値が 要素数(Ten) − 1 だから",
   "(05) が「kosu = 1」になっていて、当てはまるたびに 1 を入れ直しているから。kosu = kosu + 1 にする",
   "(02) の kosu = 0 が繰り返しの外にあるから"
  ],
  "answer": 2,
  "time": 60,
  "hints": [
   "当てはまる人がいるたびに kosu はどう変わる？",
   "kosu = 1 を3回実行するといくつ？"
  ],
  "explain": "カウンタは「自分に1を足す」kosu = kosu + 1 で増やす。kosu = 1 では何人当てはまっても 1 のまま。直すと 9, 10, 8 の3人で 3 と表示される。",
  "traps": {
   "①": {
    "note": "「8点以上」なので >= で正しい。> にすると 2 になる。",
    "hypotheses": [
     "境界の誤り"
    ]
   },
   "②": {
    "note": "添字 0〜5 で全員を調べている。",
    "hypotheses": [
     "終了値の誤解"
    ]
   },
   "④": {
    "note": "初期化は繰り返しの前で正しい。",
    "hypotheses": [
     "初期化の位置の誤解"
    ]
   }
  },
  "why": {
   "q": "カウンタを kosu = kosu + 1 と書く根拠は？",
   "choices": [
    "最後に当てはまった人の番号を残すため",
    "今までの数に1を加えた値を入れ直すことで、当てはまるたびに1ずつ増やせるから",
    "kosu を 1 で初期化するため",
    "比較の結果を真偽で残すため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "8点以上は何人？",
    "choices": [
     "2",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "material",
    "fix": "9, 10, 8。"
   },
   {
    "q": "kosu = 1 を3回実行した後の kosu は？",
    "choices": [
     "0",
     "1",
     "3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "代入は前の値と関係なく上書き。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [6, 9, 4, 10, 7, 8]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Ten) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Ten[i] &gt;= 8 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿kosu = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0069",
  "k": [
   "k-pat-average",
   "k-dncl-int-div",
   "k-py-division-float",
   "s-accumulate"
  ],
  "pattern": 4,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "7.5 7.5",
   "7 7.5",
   "8 7.5",
   "7 7"
  ],
  "answer": 1,
  "time": 50,
  "hints": [
   "まず合計を求める。",
   "÷ と / の違いは？"
  ],
  "explain": "合計 30。30÷4=7（商）、30/4=7.5。平均を小数まで求めたいときは / を使う。",
  "traps": {
   "①": {
    "note": "÷ は商（小数点以下切り捨て）。",
    "hypotheses": [
     "÷ と / の混同"
    ]
   },
   "③": {
    "note": "÷ は四捨五入ではない。",
    "hypotheses": [
     "切り捨てと四捨五入の混同"
    ]
   },
   "④": {
    "note": "/ は小数まで求める。",
    "hypotheses": [
     "/ も切り捨てと考えた"
    ]
   }
  },
  "why": {
   "q": "heikin1 と heikin2 が違う根拠は？",
   "choices": [
    "÷ は四捨五入だから",
    "÷ は小数点以下を切り捨てた商、/ は小数まで求める割り算だから",
    "heikin1 は合計を4回足したものだから",
    "/ は余りを求めるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "goukei の最終値は？",
    "choices": [
     "9",
     "30",
     "29"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "7+8+6+9。"
   },
   {
    "q": "30 ÷ 4 は？",
    "choices": [
     "8",
     "7",
     "7.5"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "÷ は商。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kiroku = [7, 8, 6, 9]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿goukei = goukei + Kiroku[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>heikin1 = goukei ÷ 4</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>heikin2 = goukei / 4</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(heikin1, \" \", heikin2)</span></pre>"
 },
 {
  "id": "prog-0070",
  "k": [
   "k-pat-counting",
   "s-accumulate",
   "k-pat-for-if-nest"
  ],
  "pattern": 9,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 50,
  "hints": [
   "要素を1つずつ条件に当てはめ、○×を付ける。",
   "○の数がカウンタの値。"
  ],
  "explain": "条件 Data[i] >= 80（80以上）が真になる要素 80, 91, 80 のたびに kosu が1増える。3。",
  "traps": {
   "2": {
    "note": "要素ごとに条件の真偽を書き出そう。",
    "hypotheses": [
     "80 を数えなかった（> と考えた）"
    ]
   },
   "4": {
    "note": "要素ごとに条件の真偽を書き出そう。",
    "hypotheses": [
     "77 を80以上と見誤った"
    ]
   }
  },
  "why": {
   "q": "kosu が数えている根拠は？",
   "choices": [
    "kosu に Data[i] を足しているから",
    "条件が真のときだけ kosu = kosu + 1 が実行されるから",
    "繰り返しの回数だけ kosu が増えるから",
    "条件が偽のときに kosu が増えるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Data[0] で条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "値を代入して判定。"
   },
   {
    "q": "kosu が増えるのは？",
    "choices": [
     "条件が偽のとき",
     "条件が真のとき",
     "毎回"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "もし の中だけ実行される。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [58, 72, 80, 64, 91, 80, 77]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Data[i] &gt;= 80 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0071",
  "k": [
   "k-pat-counting",
   "s-accumulate",
   "k-pat-for-if-nest",
   "k-pat-odd-even-mod"
  ],
  "pattern": 9,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 50,
  "hints": [
   "要素を1つずつ条件に当てはめ、○×を付ける。",
   "○の数がカウンタの値。"
  ],
  "explain": "条件 Data[i] % 2 == 0（偶数）が真になる要素 8, 12, 10, 2 のたびに kosu が1増える。4。",
  "traps": {
   "5": {
    "note": "要素ごとに条件の真偽を書き出そう。",
    "hypotheses": [
     "12 や 10 を見落とした／2 を偶数と思わなかった"
    ]
   }
  },
  "why": {
   "q": "kosu が数えている根拠は？",
   "choices": [
    "条件が偽のときに kosu が増えるから",
    "条件が真のときだけ kosu = kosu + 1 が実行されるから",
    "kosu に Data[i] を足しているから",
    "繰り返しの回数だけ kosu が増えるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Data[0] で条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "値を代入して判定。"
   },
   {
    "q": "kosu が増えるのは？",
    "choices": [
     "条件が偽のとき",
     "条件が真のとき",
     "毎回"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "もし の中だけ実行される。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 8, 5, 12, 7, 10, 2, 9]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Data[i] % 2 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0072",
  "k": [
   "k-pat-counting",
   "k-array-index",
   "s-index-ref",
   "s-loop-count"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "配列 Kion は7日間の最高気温である。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 60,
  "hints": [
   "比べているのはどの2つの要素？",
   "i は 1 から 6 まで動く。"
  ],
  "explain": "前日（i−1）より高い日を数える。15>12, 18>14, 20>18, 23>19 の4回。i を 1 から始めるのは、i=0 だと Kion[−1] を読んでしまうから。",
  "traps": {
   "5": {
    "note": "等しい・下がった日を数えていないか。",
    "hypotheses": [
     "条件の向きの誤認"
    ]
   },
   "2": {
    "note": "前日との比較になっているか確認。",
    "hypotheses": [
     "比較対象の誤認"
    ]
   },
   "3": {
    "note": "1つ見落としている。",
    "hypotheses": [
     "数え落とし"
    ]
   }
  },
  "why": {
   "q": "i を 1 から始める根拠は？",
   "choices": [
    "添字は1から始まるから",
    "Kion[i−1] と比べるので、i=0 だと存在しない添字 −1 を読んでしまうから",
    "1日目は気温を測っていないから",
    "kosu を 1 から数えるため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i = 1 のとき比べる2つの値は？",
    "choices": [
     "15 と 14",
     "15 と 12",
     "12 と 15"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Kion[1] と Kion[0]。"
   },
   {
    "q": "比較は何回行われる？",
    "choices": [
     "5回",
     "6回",
     "7回"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "i=1〜6。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kion = [12, 15, 14, 18, 20, 19, 23]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 1 から 要素数(Kion) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Kion[i] &gt; Kion[i - 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0073",
  "k": [
   "k-pat-max-min",
   "s-max-min",
   "s-boundary-check"
  ],
  "pattern": 8,
  "level": 2,
  "format": "choice",
  "stem": "冬のある4日間の最高気温（すべて氷点下）のうち最も高い値を表示したいが、0 と表示された。直し方として正しいものを選べ。",
  "choices": [
   "(04) の > を >= にする",
   "(02) を saikou = Kion[0] にする",
   "(04) の > を < にする",
   "(02) を saikou = 100 にする"
  ],
  "answer": 1,
  "time": 60,
  "hints": [
   "最初の saikou の値と各データを比べると？",
   "暫定値の初期値はどう決めるべき？"
  ],
  "explain": "初期値 0 がどのデータより大きいので一度も更新されず 0 が表示される。暫定の最大値の初期値は、データの最初の要素にする（直すと -1）。",
  "traps": {
   "①": {
    "note": "どの要素も 0 より小さいので、>= でも更新されない。",
    "hypotheses": [
     "初期値の問題に気づいていない"
    ]
   },
   "③": {
    "note": "最小値を探すことになる（ただし初期値 0 のままでは -8 になる）。",
    "hypotheses": [
     "最大と最小の混同"
    ]
   },
   "④": {
    "note": "どの要素も100より小さく、100 のまま。",
    "hypotheses": [
     "初期値の役割の誤解"
    ]
   }
  },
  "why": {
   "q": "Kion[0] を初期値にする根拠は？",
   "choices": [
    "Kion[0] が最大だと決まっているから",
    "データの中の値から始めれば、データの範囲に関係なく正しく比べられるから",
    "0 は配列の添字だから",
    "初期値は必ず負の数にする決まりだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Kion[2] > 0 は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "−1 は 0 より小さい。"
   },
   {
    "q": "(05) は何回実行される？",
    "choices": [
     "4回",
     "0回",
     "1回"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "条件が一度も真にならない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kion = [-3, -8, -1, -5]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>saikou = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Kion[i] &gt; saikou ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿saikou = Kion[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(saikou)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0074",
  "k": [
   "s-max-min",
   "k-pat-max-min",
   "k-comparison-op",
   "s-index-ref"
  ],
  "pattern": 3,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値（最大値の位置の添字）を答えよ。",
  "answer": 1,
  "unit": "",
  "time": 70,
  "hints": [
   "最大値 9 はどこにある？",
   "Data[i] と Data[ichi] が等しいとき、> は真？偽？"
  ],
  "explain": "9 は添字 1, 3, 5 にある。比較が > だと、等しい値では更新しないので最初に見つけた添字 1 のまま。（> なら 1、>= なら 5）",
  "traps": {
   "5": {
    "note": "等しいときの扱い（> と >=）を確認しよう。",
    "hypotheses": [
     "> と >= の混同"
    ]
   },
   "9": {
    "note": "答えるのは値ではなく添字。",
    "hypotheses": [
     "添字と値の混同"
    ]
   },
   "2": {
    "note": "添字は0から数える。",
    "hypotheses": [
     "1始まりで数えた"
    ]
   }
  },
  "why": {
   "q": "> のときにこの添字になる根拠は？",
   "choices": [
    "ichi は値を記録しているから",
    "等しい値のとき更新しないので、最初の位置が残るから",
    "最大値は必ず最後に見つかるから",
    "i が1から始まるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "ichi は何を記録している？",
    "choices": [
     "比較の回数",
     "暫定の最大値の添字",
     "暫定の最大値そのもの"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Data[ichi] が暫定の最大値。"
   },
   {
    "q": "i = 3 のとき条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "9 と 9 を比べる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [7, 9, 4, 9, 2, 9, 5]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 1 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Data[i] &gt; Data[ichi] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿ichi = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(ichi)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0075",
  "k": [
   "s-max-min",
   "k-pat-max-min",
   "k-comparison-op",
   "s-index-ref"
  ],
  "pattern": 11,
  "level": 3,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値（最大値の位置の添字）を答えよ。",
  "answer": 5,
  "unit": "",
  "time": 70,
  "hints": [
   "最大値 9 はどこにある？",
   "Data[i] と Data[ichi] が等しいとき、>= は真？偽？"
  ],
  "explain": "9 は添字 1, 3, 5 にある。比較が >= だと、等しい値でも更新するので最後の添字 5 になる。（> なら 1、>= なら 5）",
  "traps": {
   "1": {
    "note": "等しいときの扱い（> と >=）を確認しよう。",
    "hypotheses": [
     "> と >= の混同"
    ]
   },
   "9": {
    "note": "答えるのは値ではなく添字。",
    "hypotheses": [
     "添字と値の混同"
    ]
   },
   "6": {
    "note": "添字は0から数える。",
    "hypotheses": [
     "1始まりで数えた"
    ]
   }
  },
  "why": {
   "q": ">= のときにこの添字になる根拠は？",
   "choices": [
    "i が1から始まるから",
    "等しい値のときも更新するので、後ろの位置に置き換わるから",
    "ichi は値を記録しているから",
    "最大値は必ず最後に見つかるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "ichi は何を記録している？",
    "choices": [
     "比較の回数",
     "暫定の最大値の添字",
     "暫定の最大値そのもの"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Data[ichi] が暫定の最大値。"
   },
   {
    "q": "i = 3 のとき条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "9 と 9 を比べる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [7, 9, 4, 9, 2, 9, 5]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 1 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Data[i] &gt;= Data[ichi] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿ichi = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(ichi)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0076",
  "k": [
   "s-max-min",
   "k-pat-max-min",
   "c-dncl-fill",
   "k-comparison-op"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "50m走のタイム（秒）が配列 Taimu に入っている。最も速いタイムと、その番号（同じタイムなら小さい番号）を表示したい。空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>Taimu[i] &lt; Taimu[i - 1]</code>",
   "<code>Taimu[i] &lt; saisho</code>",
   "<code>Taimu[i] &gt; saisho</code>",
   "<code>Taimu[i] &lt;= saisho</code>"
  ],
  "answer": 1,
  "time": 70,
  "hints": [
   "速い＝タイムの値は大きい？小さい？",
   "49.8 が2回出てくる。どちらの番号を残したい？"
  ],
  "explain": "タイムは小さいほど速いので、暫定の最小値 saisho より小さいときに更新する。同じタイムで更新しないよう < を使う。表示は「1番が49.8秒」。",
  "traps": {
   "①": {
    "note": "直前の人とだけ比べている（3番が49.8秒）。暫定の最小値と比べる。",
    "hypotheses": [
     "隣どうしの比較と混同"
    ]
   },
   "③": {
    "note": "最も遅いタイムを探してしまう（0番が52.4秒）。",
    "hypotheses": [
     "速い＝値が大きいと誤解"
    ]
   },
   "④": {
    "note": "同じタイムのとき後ろの番号に置き換わる（3番が49.8秒）。",
    "hypotheses": [
     "同値のときの扱いの誤り"
    ]
   }
  },
  "why": {
   "q": "< を使う根拠は？",
   "choices": [
    "タイムは小数だから",
    "より小さいときだけ更新すれば、同じタイムのときは先に見つけた小さい番号が残るから",
    "<= は DNCL で使えないから",
    "saisho の初期値が Taimu[0] だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最も速いタイムは？",
    "choices": [
     "50.3",
     "49.8",
     "52.4"
    ],
    "answer": 1,
    "cause": "misread",
    "fix": "速い＝値が小さい。"
   },
   {
    "q": "i = 3 のとき、更新すべき？",
    "choices": [
     "しない",
     "する"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "同じタイムなら小さい番号を残す。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Taimu = [52.4, 49.8, 51.0, 49.8, 50.3]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>saisho = Taimu[0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>bango = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 1 から 要素数(Taimu) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜saisho = Taimu[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿⎿bango = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(bango, \"番が\", saisho, \"秒\")</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0077",
  "k": [
   "s-update-state",
   "s-max-min",
   "k-pat-counting",
   "c-dncl-trace"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "配列 Kiroku は毎日の記録である。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 90,
  "hints": [
   "ren がリセットされるのはいつ？",
   "ren と saidai をトレース表に書く。"
  ],
  "explain": "ren は「今日までに前日より増え続けている日数（その日を含む）」、saidai はその最大値。3→5→6 で3日、4→7→8→9 で4日続くので 4。",
  "traps": {
   "3": {
    "note": "ren は最初の日も含めて数える（初期値 1）。",
    "hypotheses": [
     "数え始めの1ずれ"
    ]
   },
   "5": {
    "note": "等しい日・下がった日で ren が 1 に戻ることを確認。",
    "hypotheses": [
     "リセット条件の見落とし"
    ]
   }
  },
  "why": {
   "q": "ren = 1 に戻す根拠は？",
   "choices": [
    "saidai を更新するため",
    "増加が途切れたら、その日から新しく数え直すため（その日自身で1日）",
    "ren を初期化し忘れないため",
    "最後の日を数えないため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "ren が1に戻る条件は？",
    "choices": [
     "saidai を更新したとき",
     "前日より大きくないとき",
     "前日より大きいとき"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "そうでなければ の中。"
   },
   {
    "q": "等しい値が続いたとき ren は？",
    "choices": [
     "変わらない",
     "1 に戻る",
     "増える"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "> は等しいとき偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kiroku = [3, 5, 6, 4, 7, 8, 9, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ren = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>saidai = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 1 から 要素数(Kiroku) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし Kiroku[i] &gt; Kiroku[i - 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜ren = ren + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜⎿ren = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜もし ren &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿saidai = ren</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(saidai)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0078",
  "k": [
   "s-update-state",
   "s-max-min",
   "k-pat-counting",
   "c-dncl-trace"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "配列 Kiroku は毎日の記録である。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 90,
  "hints": [
   "ren がリセットされるのはいつ？",
   "ren と saidai をトレース表に書く。"
  ],
  "explain": "ren は「今日までに前日より増え続けている日数（その日を含む）」、saidai はその最大値。12→12 は増えていない（> は等しいとき偽）ので ren が1に戻る。12→13→14→15 の4日が最長。",
  "traps": {
   "3": {
    "note": "ren は最初の日も含めて数える（初期値 1）。",
    "hypotheses": [
     "数え始めの1ずれ"
    ]
   },
   "5": {
    "note": "等しい日・下がった日で ren が 1 に戻ることを確認。",
    "hypotheses": [
     "リセット条件の見落とし"
    ]
   }
  },
  "why": {
   "q": "ren = 1 に戻す根拠は？",
   "choices": [
    "最後の日を数えないため",
    "増加が途切れたら、その日から新しく数え直すため（その日自身で1日）",
    "saidai を更新するため",
    "ren を初期化し忘れないため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "ren が1に戻る条件は？",
    "choices": [
     "saidai を更新したとき",
     "前日より大きくないとき",
     "前日より大きいとき"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "そうでなければ の中。"
   },
   {
    "q": "等しい値が続いたとき ren は？",
    "choices": [
     "変わらない",
     "1 に戻る",
     "増える"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "> は等しいとき偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kiroku = [10, 9, 11, 12, 12, 13, 14, 15, 11]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ren = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>saidai = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 1 から 要素数(Kiroku) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし Kiroku[i] &gt; Kiroku[i - 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜ren = ren + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜⎿ren = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜もし ren &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿saidai = ren</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(saidai)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0079",
  "k": [
   "s-max-min",
   "k-pat-max-min",
   "s-update-state",
   "c-dncl-trace"
  ],
  "pattern": 14,
  "level": 3,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ（値はすべて正の整数）。",
  "choices": [
   "77 41",
   "77 77",
   "77 70",
   "77 63"
  ],
  "answer": 2,
  "time": 120,
  "hints": [
   "ichiban が更新されるとき、元の ichiban はどこへ行く？",
   "等しい 77 のとき、どちらの条件も偽になる。"
  ],
  "explain": "i=1: 77>41 → niban=41, ichiban=77。i=2: 63 → niban=63。i=3: 77 は ichiban より大きくなく、77<77 も偽 → 変化なし。i=4: 58 → 変化なし。i=5: 70>63 → niban=70。表示「77 70」（異なる値の中で2番目に大きい値）。",
  "traps": {
   "①": {
    "note": "(06) で niban は更新されるが、その後も (08) で更新される。",
    "hypotheses": [
     "途中で止めた"
    ]
   },
   "②": {
    "note": "2回目の 77 は Data[i] < ichiban が偽なので niban にならない。",
    "hypotheses": [
     "同じ値の扱いの見落とし"
    ]
   },
   "④": {
    "note": "70 は後から来て niban を更新する。",
    "hypotheses": [
     "最後まで追っていない"
    ]
   }
  },
  "why": {
   "q": "(06) で niban = ichiban とする根拠は？",
   "choices": [
    "ichiban と niban を入れ替えるため",
    "新しい最大値が見つかると、それまでの最大値が2番目になるから",
    "niban の初期値を0にするため",
    "等しい値を数えるため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i = 1 の処理の後の (ichiban, niban) は？",
    "choices": [
     "(41, 77)",
     "(77, 41)",
     "(77, 0)"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "(06)(07) の順に実行。"
   },
   {
    "q": "i = 3（値77）の処理で変わる変数は？",
    "choices": [
     "ichiban が 77 になる",
     "どれも変わらない",
     "niban が 77 になる"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "77 > 77 も 77 < 77 も偽。"
   },
   {
    "q": "i = 5（値70）の処理の後の niban は？",
    "choices": [
     "77",
     "70",
     "63"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "70 > 63 かつ 70 < 77。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [41, 77, 63, 77, 58, 70]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ichiban = Data[0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>niban = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 1 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし Data[i] &gt; ichiban ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜niban = ichiban</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ichiban = Data[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜そうでなくもし Data[i] &gt; niban and Data[i] &lt; ichiban ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿niban = Data[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>表示する(ichiban, \" \", niban)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0080",
  "k": [
   "k-pat-test-summary",
   "k-pat-average",
   "k-pat-counting",
   "s-accumulate"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき、表示される2つの値のうち後ろの値（kosu）を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 90,
  "hints": [
   "まず合計と平均を求める。",
   "平均より大きい要素に○を付ける。"
  ],
  "explain": "合計 430、平均 430/6 ≒ 71.67。平均より高いのは 85, 91, 74 の3人。平均を求めてから数えるので、繰り返しを2回に分けている。",
  "traps": {
   "4": {
    "note": "70 は平均 71.67 より小さい。",
    "hypotheses": [
     "平均の計算ミス"
    ]
   },
   "2": {
    "note": "74 を見落としていないか。",
    "hypotheses": [
     "比較の誤り"
    ]
   }
  },
  "why": {
   "q": "繰り返しを2回に分ける根拠は？",
   "choices": [
    "kosu を初期化するため",
    "平均は全員分を足し終えないと決まらないので、比べるのはその後になるから",
    "1回の繰り返しでは要素数を使えないから",
    "DNCL では繰り返しの中に条件分岐を書けないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "合計 goukei は？",
    "choices": [
     "440",
     "430",
     "420"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "62+85+70+48+91+74。"
   },
   {
    "q": "74 は平均より大きい？",
    "choices": [
     "大きい",
     "小さい"
    ],
    "answer": 0,
    "cause": "calc",
    "fix": "平均は約71.67。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [62, 85, 70, 48, 91, 74]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Ten) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿goukei = goukei + Ten[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>heikin = goukei / 要素数(Ten)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>i を 0 から 要素数(Ten) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし Ten[i] &gt; heikin ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>表示する(heikin, \" \", kosu)</span></pre>"
 },
 {
  "id": "prog-0081",
  "k": [
   "k-parameter-return",
   "k-function-def",
   "s-function-io"
  ],
  "pattern": 1,
  "level": 1,
  "format": "number",
  "stem": "関数 nibai(x) は x を2倍した値を、関数 tasu(a, b) は a + b の値を、関数 hiku(a, b) は a − b の値を返す。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 21,
  "unit": "",
  "time": 60,
  "hints": [
   "いちばん内側の関数の呼び出しから値にする。",
   "戻り値を、その呼び出しがあった場所に書き込んでいく。"
  ],
  "explain": "関数の呼び出しは内側（引数の中）から順に値に置きかえる。nibai(5)=10、nibai(10)=20、20+1=21。",
  "traps": {
   "11": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "nibai を1回しか適用しなかった"
    ]
   },
   "22": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "+1 を先に計算した（nibai(nibai(6)) と同じに考えた）"
    ]
   },
   "20": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "+1 を忘れた"
    ]
   }
  },
  "why": {
   "q": "内側から計算する根拠は？",
   "choices": [
    "外側の関数は最後の行で実行されるから",
    "外側の関数に渡す引数の値は、内側の関数の戻り値が決まらないと分からないから",
    "関数は右から順に実行する決まりだから",
    "nibai は tasu より優先順位が高いから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最初に値が決まる呼び出しは？",
    "choices": [
     "y",
     "nibai(5)",
     "nibai(nibai(5))"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "引数に関数がない呼び出しから。"
   },
   {
    "q": "関数が返した値はどう使われる？",
    "choices": [
     "画面に表示される",
     "呼び出しの部分がその値に置きかわる",
     "変数 y に自動で入る"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "戻り値は式の中の値になる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>y = nibai(nibai(5)) + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(y)</span></pre>"
 },
 {
  "id": "prog-0082",
  "k": [
   "k-parameter-return",
   "k-function-def",
   "s-function-io"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "関数 nibai(x) は x を2倍した値を、関数 tasu(a, b) は a + b の値を、関数 hiku(a, b) は a − b の値を返す。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 12,
  "unit": "",
  "time": 60,
  "hints": [
   "いちばん内側の関数の呼び出しから値にする。",
   "戻り値を、その呼び出しがあった場所に書き込んでいく。"
  ],
  "explain": "関数の呼び出しは内側（引数の中）から順に値に置きかえる。nibai(3)=6、tasu(1,2)=3、nibai(3)=6、tasu(6,6)=12。",
  "traps": {
   "9": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "nibai(tasu(1,2)) を tasu(1,2) のまま足した"
    ]
   },
   "10": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "内側から順に計算していない"
    ]
   },
   "18": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "外側の tasu を掛け算と取り違えた"
    ]
   }
  },
  "why": {
   "q": "内側から計算する根拠は？",
   "choices": [
    "nibai は tasu より優先順位が高いから",
    "外側の関数に渡す引数の値は、内側の関数の戻り値が決まらないと分からないから",
    "外側の関数は最後の行で実行されるから",
    "関数は右から順に実行する決まりだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最初に値が決まる呼び出しは？",
    "choices": [
     "y",
     "nibai(3) または tasu(1, 2)",
     "tasu(nibai(3), nibai(tasu(1, 2)))"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "引数に関数がない呼び出しから。"
   },
   {
    "q": "関数が返した値はどう使われる？",
    "choices": [
     "画面に表示される",
     "呼び出しの部分がその値に置きかわる",
     "変数 y に自動で入る"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "戻り値は式の中の値になる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>y = tasu(nibai(3), nibai(tasu(1, 2)))</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(y)</span></pre>"
 },
 {
  "id": "prog-0083",
  "k": [
   "k-parameter-return",
   "k-function-def",
   "s-function-io"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "関数 nibai(x) は x を2倍した値を、関数 tasu(a, b) は a + b の値を、関数 hiku(a, b) は a − b の値を返す。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 60,
  "hints": [
   "いちばん内側の関数の呼び出しから値にする。",
   "戻り値を、その呼び出しがあった場所に書き込んでいく。"
  ],
  "explain": "関数の呼び出しは内側（引数の中）から順に値に置きかえる。hiku(7,4)=7−4=3、nibai(3)=6、hiku(10,6)=4。引数の順番（a−b の a, b）を守る。",
  "traps": {
   "-2": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "hiku(7,4) を 4−7 と逆に計算し、引く順も逆にした"
    ]
   },
   "16": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "hiku(7,4) を 4−7=−3 として計算した"
    ]
   },
   "7": {
    "note": "引数の中の呼び出しから1つずつ値にしよう。",
    "hypotheses": [
     "nibai を適用し忘れた"
    ]
   }
  },
  "why": {
   "q": "内側から計算する根拠は？",
   "choices": [
    "関数は右から順に実行する決まりだから",
    "外側の関数は最後の行で実行されるから",
    "nibai は tasu より優先順位が高いから",
    "外側の関数に渡す引数の値は、内側の関数の戻り値が決まらないと分からないから"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "最初に値が決まる呼び出しは？",
    "choices": [
     "y",
     "hiku(7, 4)",
     "hiku(10, nibai(hiku(7, 4)))"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "引数に関数がない呼び出しから。"
   },
   {
    "q": "関数が返した値はどう使われる？",
    "choices": [
     "画面に表示される",
     "呼び出しの部分がその値に置きかわる",
     "変数 y に自動で入る"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "戻り値は式の中の値になる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>y = hiku(10, nibai(hiku(7, 4)))</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(y)</span></pre>"
 },
 {
  "id": "prog-0084",
  "k": [
   "k-pat-array-arg-function",
   "k-parameter-return",
   "s-max-min",
   "s-function-io"
  ],
  "pattern": 13,
  "level": 2,
  "format": "choice",
  "stem": "関数 kazoeru(A, x) は、配列 A の中で x と等しい要素の個数を返す。候補 1〜3 への投票が配列 Hyo に入っている。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "8番が4票",
   "2番が3票",
   "3番が4票",
   "3番が9票"
  ],
  "answer": 2,
  "time": 70,
  "hints": [
   "k = 1, 2, 3 それぞれで kazoeru の戻り値を求める。",
   "その中の最大値と、そのときの k は？"
  ],
  "explain": "kazoeru(Hyo,1)=2、kazoeru(Hyo,2)=3、kazoeru(Hyo,3)=4。最多は候補3の4票。",
  "traps": {
   "①": {
    "note": "toban には k（候補番号）を入れている。添字ではない。",
    "hypotheses": [
     "値と位置の混同"
    ]
   },
   "②": {
    "note": "3 も数えよう。3 は4票ある。",
    "hypotheses": [
     "数え落とし"
    ]
   },
   "④": {
    "note": "kazoeru は配列の要素数ではなく、x と等しい要素の個数を返す。",
    "hypotheses": [
     "関数の戻り値の誤解"
    ]
   }
  },
  "why": {
   "q": "toban に k を入れる根拠は？",
   "choices": [
    "n が候補の番号だから",
    "kazoeru の引数 x に k を渡しており、k が候補の番号そのものだから",
    "k が Hyo の添字だから",
    "toban は票数を表すから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "kazoeru(Hyo, 2) の値は？",
    "choices": [
     "4",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "material",
    "fix": "2 の個数を数える。"
   },
   {
    "q": "n > saita が真になる k は？",
    "choices": [
     "1 だけ",
     "1, 2, 3 すべて",
     "3 だけ"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "2票→3票→4票と毎回増える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Hyo = [2, 1, 3, 2, 3, 2, 1, 3, 3]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>saita = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>toban = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>k を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜n = kazoeru(Hyo, k)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし n &gt; saita ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜saita = n</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>⎿⎿toban = k</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>表示する(toban, \"番が\", saita, \"票\")</span></pre>"
 },
 {
  "id": "prog-0085",
  "k": [
   "k-parameter-return",
   "k-pat-array-arg-function",
   "c-dncl-fill",
   "s-index-as-value"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "関数 kazoeru(A, x) は、配列 A の中で x と等しい要素の個数を返す。候補 1〜3 の得票数を、Tokuhyo[0]〜Tokuhyo[2] に入れたい。空欄［ア］に入るものを選べ。",
  "choices": [
   "<code>Hyo, k + 1</code>",
   "<code>Tokuhyo, k + 1</code>",
   "<code>Hyo, k</code>",
   "<code>k + 1, Hyo</code>"
  ],
  "answer": 0,
  "time": 60,
  "hints": [
   "k = 0 のとき、何番の候補を数えたい？",
   "引数の順番は関数の説明どおりに。"
  ],
  "explain": "Tokuhyo[k] には候補 k+1 の票数を入れるので、kazoeru(Hyo, k + 1)。引数は説明どおり (配列, 値) の順で渡す。結果 [2, 3, 4]。",
  "traps": {
   "②": {
    "note": "数える対象は投票の配列 Hyo。結果 [0, 0, 0]。",
    "hypotheses": [
     "引数に渡す配列の取り違え"
    ]
   },
   "③": {
    "note": "候補番号は1〜3、添字 k は0〜2。1ずれて [0, 2, 3] になる。",
    "hypotheses": [
     "添字と候補番号の1ずれ"
    ]
   },
   "④": {
    "note": "引数の順番が説明と違う（A, x の順）。",
    "hypotheses": [
     "引数の順序の誤り"
    ]
   }
  },
  "why": {
   "q": "k + 1 を渡す根拠は？",
   "choices": [
    "Hyo の添字が1から始まるから",
    "添字 k は0から、候補番号は1からなので、添字 k の場所には候補 k+1 の票数を入れるから",
    "kazoeru は1つ大きい値を数える関数だから",
    "k は最後に1増えるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "k = 0 のとき数えたい候補は？",
    "choices": [
     "候補2",
     "候補1",
     "候補0"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字と番号の対応表を書く。"
   },
   {
    "q": "kazoeru の1つ目の引数は？",
    "choices": [
     "結果を入れる配列",
     "数える対象の配列",
     "数えたい値"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "問題文の関数の説明を読む。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Hyo = [2, 1, 3, 2, 3, 2, 1, 3, 3]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Tokuhyo = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿Tokuhyo[k] = kazoeru(<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(Tokuhyo)</span></pre>"
 },
 {
  "id": "prog-0086",
  "k": [
   "k-parameter-return",
   "s-function-io",
   "k-pat-accumulator"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "関数 最小値(a, b) は a と b のうち小さい方の値を返す。1回の買い物でもらえるポイントは最大10点とする。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 40,
  "unit": "",
  "time": 60,
  "hints": [
   "最小値(15, 10) はいくつ？",
   "各回のポイントを上限10で置きかえてから足す。"
  ],
  "explain": "最小値(Point[i], 10) は、10 を超える値を 10 に抑える（上限）。7+10+3+10+10=40。",
  "traps": {
   "47": {
    "note": "上限を超える値（15, 12）を10に抑えていない。",
    "hypotheses": [
     "関数の働きの誤解"
    ]
   },
   "3": {
    "note": "合計を求めるプログラム。最小値は各回の値に使う。",
    "hypotheses": [
     "関数の適用範囲の誤解"
    ]
   },
   "50": {
    "note": "すべて10点にしていないか。",
    "hypotheses": [
     "最小値と最大値の混同"
    ]
   }
  },
  "why": {
   "q": "最小値(Point[i], 10) で上限を表せる根拠は？",
   "choices": [
    "Point の中の最小値を探すから",
    "10 より大きい値のときは 10 が、10 以下のときは元の値が返るから",
    "10 より小さい値を 10 にするから",
    "10 点ずつ足すから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最小値(15, 10) は？",
    "choices": [
     "5",
     "10",
     "15"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "小さい方を返す。"
   },
   {
    "q": "最小値(7, 10) は？",
    "choices": [
     "3",
     "7",
     "10"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "小さい方を返す。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Point = [7, 15, 3, 12, 10]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Point) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿goukei = goukei + 最小値(Point[i], 10)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(goukei)</span></pre>"
 },
 {
  "id": "prog-0087",
  "k": [
   "s-max-min",
   "k-parameter-return",
   "k-pat-max-min",
   "s-function-io"
  ],
  "pattern": 3,
  "level": 2,
  "format": "number",
  "stem": "関数 最大値(a, b) は大きい方、最小値(a, b) は小さい方の値を返す。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 7,
  "unit": "",
  "time": 60,
  "hints": [
   "takai = 最大値(takai, Kion[i]) は何をしている？",
   "最後の takai と hikui は？"
  ],
  "explain": "takai は「今までの最高」、hikui は「今までの最低」を保つ。最高25、最低18 なので 25−18=7（範囲）。もし を使わずに最大値・最小値の探索が書ける。",
  "traps": {
   "6": {
    "note": "最後の値19を最低と取り違えていないか。",
    "hypotheses": [
     "最後の値と最小値の混同"
    ]
   },
   "4": {
    "note": "最初と最後の値の差ではない。",
    "hypotheses": [
     "処理の意味の誤解"
    ]
   },
   "-7": {
    "note": "takai − hikui の順。",
    "hypotheses": [
     "引く順の誤り"
    ]
   }
  },
  "why": {
   "q": "takai = 最大値(takai, Kion[i]) で最大値が求まる根拠は？",
   "choices": [
    "最大値は配列全体を一度に調べる関数だから",
    "今までの最大と新しい値の大きい方を残し続けるので、最後には全体の最大が残るから",
    "Kion[i] が毎回最大になるから",
    "takai の初期値が0だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最後の takai は？",
    "choices": [
     "22",
     "25",
     "19"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "暫定の最大を更新し続ける。"
   },
   {
    "q": "最後の hikui は？",
    "choices": [
     "21",
     "18",
     "19"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "最初の値18より小さい値はない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kion = [18, 22, 21, 25, 19]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>takai = Kion[0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hikui = Kion[0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 1 から 要素数(Kion) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜takai = 最大値(takai, Kion[i])</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿hikui = 最小値(hikui, Kion[i])</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(takai - hikui)</span></pre>"
 },
 {
  "id": "prog-0088",
  "k": [
   "k-type-conversion",
   "k-parameter-return",
   "c-dncl-fill"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "関数 整数(x) は x の小数点以下を切り捨てた値を返す（x は正の数）。配列 X の値を小数第1位で四捨五入した整数を表示したい。空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>整数(X[i] + 0.5)</code>",
   "<code>整数(X[i]) + 0.5</code>",
   "<code>整数(X[i] * 0.5)</code>",
   "<code>整数(X[i]) + 1</code>"
  ],
  "answer": 0,
  "time": 60,
  "hints": [
   "2.5 と 3.49 でそれぞれ試す。",
   "切り捨ての前に何を足せば四捨五入になる？"
  ],
  "explain": "0.5 を足してから切り捨てると、小数部分が 0.5 以上なら次の整数に、0.5 未満ならそのままになる。2.5→3、3.49→3、7.51→8、6.0→6。",
  "traps": {
   "②": {
    "note": "切り捨ててから 0.5 を足すと 2.5, 3.5 … のように小数になる（2.5 3.5 7.5 6.5）。",
    "hypotheses": [
     "足す順の誤り"
    ]
   },
   "③": {
    "note": "半分にしてしまう（1 1 3 3）。",
    "hypotheses": [
     "0.5 の使い方の誤解"
    ]
   },
   "④": {
    "note": "常に切り上げになり、6.0 も 7 になる（3 4 8 7）。",
    "hypotheses": [
     "四捨五入と切り上げの混同"
    ]
   }
  },
  "why": {
   "q": "+0.5 を 整数( ) の中に入れる根拠は？",
   "choices": [
    "0.5 は整数( ) の引数にしか書けないから",
    "小数部分が0.5以上のときだけ整数部分が1繰り上がるようにしてから切り捨てるため",
    "整数( ) の外で足すと計算が速いから",
    "負の数に対応するため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "整数(3.49 + 0.5) は？",
    "choices": [
     "3.99",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "3.99 を切り捨て。"
   },
   {
    "q": "整数(2.5 + 0.5) は？",
    "choices": [
     "3.5",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "3.0 を切り捨て。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>X = [2.5, 3.49, 7.51, 6.0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 0 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>⎿表示する(<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>)</span></pre>"
 },
 {
  "id": "prog-0089",
  "k": [
   "k-parameter-return",
   "k-function-def",
   "k-print"
  ],
  "pattern": 4,
  "level": 1,
  "format": "choice",
  "stem": "DNCL の関数について、正しい説明を選べ。",
  "choices": [
   "要素数(Data) は画面に要素の数を表示する関数である",
   "要素数(Data) は値を返すので、n = 要素数(Data) のように代入できる。表示する( ) は値を返さないので、x = 表示する(5) とは書けない",
   "関数の引数には変数しか書けない",
   "表示する( ) も要素数( ) も値を返すので、どちらも変数に代入できる"
  ],
  "answer": 1,
  "time": 40,
  "hints": [
   "関数の結果を変数に入れられるのはどんな関数？",
   "表示する の働きは？"
  ],
  "explain": "値を返す関数（要素数・整数・乱数 など）は式の中で使える。表示する は値を返さない関数で、文として単独で書く。アプリの処理系でも x = 表示する(5) は「表示する() は値を返しません」というエラーになる。",
  "traps": {
   "①": {
    "note": "要素数 は値を返すだけ。画面に出すには 表示する が必要。",
    "hypotheses": [
     "戻り値と表示の混同"
    ]
   },
   "③": {
    "note": "要素数(Data) のように配列、整数(x + 0.5) のように式も書ける。",
    "hypotheses": [
     "引数の理解不足"
    ]
   },
   "④": {
    "note": "表示する は画面に出すだけで、値を返さない。",
    "hypotheses": [
     "表示と戻り値の混同"
    ]
   }
  },
  "why": {
   "q": "x = 表示する(5) が書けない根拠は？",
   "choices": [
    "x が配列でないから",
    "表示する は画面に出す処理をするだけで、代入できる戻り値がないから",
    "表示する の引数には文字列しか書けないから",
    "表示する は最後の行にしか書けないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "要素数([4, 1, 6]) の値は？",
    "choices": [
     "2",
     "3",
     "6"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "要素の個数。"
   },
   {
    "q": "表示する(5) を実行すると？",
    "choices": [
     "何も起こらない",
     "画面に 5 が出る",
     "5 が返される"
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "表示する は画面に出す。"
   }
  ]
 },
 {
  "id": "prog-0090",
  "k": [
   "s-function-io",
   "k-parameter-return",
   "k-pat-counting"
  ],
  "pattern": 7,
  "level": 2,
  "format": "number",
  "stem": "関数 keta(n) について、keta(7) は 1、keta(40) は 2、keta(305) は 3、keta(1200) は 4 を返すことが分かっている（n は正の整数）。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 60,
  "hints": [
   "例の入力と出力を並べて、規則を見つける。",
   "keta(10) はいくつ？"
  ],
  "explain": "入出力の例から、keta(n) は n の桁数を返す関数と分かる。2桁の数は 40, 99, 10 の3個。",
  "traps": {
   "2": {
    "note": "10 も2桁。",
    "hypotheses": [
     "境界（10）の見落とし"
    ]
   },
   "4": {
    "note": "7 や 305 を数えていないか。",
    "hypotheses": [
     "関数の働きの誤推定"
    ]
   }
  },
  "why": {
   "q": "keta が桁数を返すと判断できる根拠は？",
   "choices": [
    "305 の最初の数字が3だから",
    "入力の桁数と出力がすべての例で一致しているから",
    "出力が入力より小さいから",
    "1200 を300で割ると4だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "keta(99) の値は？",
    "choices": [
     "18",
     "2",
     "9"
    ],
    "answer": 1,
    "cause": "apply",
    "fix": "99 は2桁。"
   },
   {
    "q": "keta(10) の値は？",
    "choices": [
     "10",
     "2",
     "1"
    ],
    "answer": 1,
    "cause": "apply",
    "fix": "10 は2桁。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [7, 40, 305, 99, 1200, 10]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし keta(Data[i]) == 2 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0091",
  "k": [
   "k-pat-array-arg-function",
   "k-pat-average",
   "k-parameter-return"
  ],
  "pattern": 13,
  "level": 2,
  "format": "choice",
  "stem": "関数 goukei(X) は配列 X の要素の合計を返す。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "A",
   "エラーになる",
   "B",
   "A と B の両方"
  ],
  "answer": 0,
  "time": 50,
  "hints": [
   "それぞれの平均（合計÷要素数）を求める。",
   "条件の真偽を判定する。"
  ],
  "explain": "goukei(A)=21、要素数3 → 平均7。goukei(B)=24、要素数4 → 平均6。7 > 6 は真なので「A」。合計だけなら B の方が大きい点に注意。",
  "traps": {
   "②": {
    "note": "関数の戻り値どうしの割り算も式として書ける。",
    "hypotheses": [
     "関数を式の中で使えないと考えた"
    ]
   },
   "③": {
    "note": "合計は B の方が大きい（24 > 21）が、比べているのは平均（7 と 6）。",
    "hypotheses": [
     "合計で比べた"
    ]
   },
   "④": {
    "note": "もし〜そうでなければ はどちらか一方だけを実行する。",
    "hypotheses": [
     "分岐の誤解"
    ]
   }
  },
  "why": {
   "q": "「A」と表示される根拠は？",
   "choices": [
    "A の要素数の方が少ないから",
    "条件は平均を比べており、A の平均7が B の平均6より大きいから",
    "A の合計の方が大きいから",
    "A が先に書かれているから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "goukei(A) / 要素数(A) は？",
    "choices": [
     "6",
     "7",
     "21"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "21÷3。"
   },
   {
    "q": "goukei(B) / 要素数(B) は？",
    "choices": [
     "8",
     "6",
     "24"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "24÷4。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [9, 8, 4]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>B = [10, 2, 6, 6]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>もし goukei(A) / 要素数(A) &gt; goukei(B) / 要素数(B) ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜表示する(\"A\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿表示する(\"B\")</span></pre>"
 },
 {
  "id": "prog-0092",
  "k": [
   "k-function-def",
   "k-parameter-return",
   "s-function-io"
  ],
  "pattern": 9,
  "level": 1,
  "format": "choice",
  "stem": "同じ計算（例えば「税込み価格を求める」）をプログラムの何か所でも使うとき、それを関数にまとめる利点として最も適切なものを選べ。",
  "choices": [
   "関数にすると計算結果が必ず整数になる",
   "計算方法を変更するとき、関数の中の1か所を直せばすべての使用箇所に反映される",
   "関数の中では誤りが起きないので、テストが不要になる",
   "関数を使うと変数を使わずに済むので、データ量が減る"
  ],
  "answer": 1,
  "time": 30,
  "hints": [
   "同じ式を10か所に書いた場合と比べる。",
   "税率が変わったら何か所直す？"
  ],
  "explain": "処理を関数にまとめると、名前で呼び出して何度でも使え、引数を変えるだけで別の値にも使える。変更が1か所で済むので修正漏れも防げる。",
  "traps": {
   "①": {
    "note": "関数にしても計算の内容は変わらない。",
    "hypotheses": [
     "関数の働きの誤解"
    ]
   },
   "③": {
    "note": "関数の中身も検証が必要。",
    "hypotheses": [
     "過信"
    ]
   },
   "④": {
    "note": "関数の利点は再利用と修正のしやすさ。",
    "hypotheses": [
     "利点の取り違え"
    ]
   }
  },
  "why": {
   "q": "修正が1か所で済む根拠は？",
   "choices": [
    "関数を呼ぶと元のプログラムが書きかわるから",
    "使う側はすべて同じ関数を呼び出していて、計算の手順は関数の中にしか書かれていないから",
    "関数は自動で最新の税率を調べるから",
    "引数がないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "関数に渡す値を何という？",
    "choices": [
     "添字",
     "引数",
     "戻り値"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "入力＝引数、出力＝戻り値。"
   },
   {
    "q": "関数が返す結果を何という？",
    "choices": [
     "変数名",
     "戻り値",
     "引数"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "呼び出しの場所がその値になる。"
   }
  ]
 },
 {
  "id": "prog-0093",
  "k": [
   "k-linear-search",
   "s-linear-search",
   "s-loop-cond",
   "c-dncl-trace"
  ],
  "pattern": 3,
  "level": 2,
  "format": "number",
  "stem": "次のプログラム（atai = 33）を実行したとき、(04) の条件判定が行われる回数を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 80,
  "hints": [
   "i ごとに条件の真偽を表にする。",
   "最後に偽になった判定も1回と数える。"
  ],
  "explain": "i=0 から順に判定し、Data[3]=33 のとき Data[i] != atai が偽になって終わる。判定は i=0〜3 の 4 回（最後の偽の判定も1回と数える）。表示は「3番目にあります」。",
  "traps": {
   "3": {
    "note": "最後の偽になる判定を数え忘れていないか。",
    "hypotheses": [
     "終了判定の数え落とし"
    ]
   },
   "5": {
    "note": "見つかった後は判定しない。",
    "hypotheses": [
     "1ずれ"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "要素数と同じ回数だけ必ず判定するから",
    "条件が真の間は判定と i の更新をくり返し、偽になった判定で終わるので、更新回数より1回多く判定するから",
    "判定は i の更新と同じ回数だけ行われるから",
    "見つかったときは判定しないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "2",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "偽になった時点の i。"
   },
   {
    "q": "判定回数と (05) の実行回数の関係は？",
    "choices": [
     "判定の方が1回少ない",
     "判定の方が1回多い",
     "同じ"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "最後の判定（偽）の後は中を実行しない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [14, 27, 9, 33, 27, 18, 41]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 33</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i &lt; 要素数(Data) and Data[i] != atai の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿i = i + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>もし i &lt; 要素数(Data) ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜表示する(i, \"番目にあります\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿表示する(\"見つかりません\")</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0094",
  "k": [
   "k-linear-search",
   "s-linear-search",
   "s-loop-cond",
   "c-dncl-trace"
  ],
  "pattern": 11,
  "level": 2,
  "format": "number",
  "stem": "次のプログラム（atai = 27）を実行したとき、(04) の条件判定が行われる回数を答えよ。",
  "answer": 2,
  "unit": "",
  "time": 80,
  "hints": [
   "i ごとに条件の真偽を表にする。",
   "最後に偽になった判定も1回と数える。"
  ],
  "explain": "i=0 から順に判定し、Data[1]=27 のとき Data[i] != atai が偽になって終わる。判定は i=0〜1 の 2 回（最後の偽の判定も1回と数える）。表示は「1番目にあります」。27 は添字1と4にあるが、最初に見つけた添字1で止まる。",
  "traps": {
   "1": {
    "note": "最後の偽になる判定を数え忘れていないか。",
    "hypotheses": [
     "終了判定の数え落とし"
    ]
   },
   "3": {
    "note": "見つかった後は判定しない。",
    "hypotheses": [
     "1ずれ"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "見つかったときは判定しないから",
    "条件が真の間は判定と i の更新をくり返し、偽になった判定で終わるので、更新回数より1回多く判定するから",
    "要素数と同じ回数だけ必ず判定するから",
    "判定は i の更新と同じ回数だけ行われるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "0",
     "1",
     "2"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "偽になった時点の i。"
   },
   {
    "q": "判定回数と (05) の実行回数の関係は？",
    "choices": [
     "判定の方が1回少ない",
     "判定の方が1回多い",
     "同じ"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "最後の判定（偽）の後は中を実行しない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [14, 27, 9, 33, 27, 18, 41]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 27</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i &lt; 要素数(Data) and Data[i] != atai の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿i = i + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>もし i &lt; 要素数(Data) ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜表示する(i, \"番目にあります\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿表示する(\"見つかりません\")</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0095",
  "k": [
   "k-linear-search",
   "s-linear-search",
   "s-loop-cond",
   "c-dncl-trace"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "次のプログラム（atai = 50）を実行したとき、(04) の条件判定が行われる回数を答えよ。",
  "answer": 8,
  "unit": "",
  "time": 80,
  "hints": [
   "i ごとに条件の真偽を表にする。",
   "最後に偽になった判定も1回と数える。"
  ],
  "explain": "atai は Data にないので i=0〜6 の7回は真、i=7 で i < 要素数(Data) が偽になって終わる。判定は 8 回。and は左が偽なら右（Data[7]、範囲外）を調べないのでエラーにならない。表示は「見つかりません」。",
  "traps": {
   "7": {
    "note": "最後の偽になる判定を数え忘れていないか。",
    "hypotheses": [
     "終了判定の数え落とし"
    ]
   },
   "9": {
    "note": "見つかった後は判定しない。",
    "hypotheses": [
     "1ずれ"
    ]
   }
  },
  "why": {
   "q": "この回数になる根拠は？",
   "choices": [
    "判定は i の更新と同じ回数だけ行われるから",
    "要素数と同じ回数だけ必ず判定するから",
    "見つかったときは判定しないから",
    "条件が真の間は判定と i の更新をくり返し、偽になった判定で終わるので、更新回数より1回多く判定するから"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "i が最後にとる値は？",
    "choices": [
     "6",
     "7",
     "8"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "偽になった時点の i。"
   },
   {
    "q": "判定回数と (05) の実行回数の関係は？",
    "choices": [
     "判定の方が1回少ない",
     "判定の方が1回多い",
     "同じ"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "最後の判定（偽）の後は中を実行しない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [14, 27, 9, 33, 27, 18, 41]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 50</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i &lt; 要素数(Data) and Data[i] != atai の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿i = i + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>もし i &lt; 要素数(Data) ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜表示する(i, \"番目にあります\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿表示する(\"見つかりません\")</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0096",
  "k": [
   "k-linear-search",
   "s-compound-cond",
   "k-py-logical-op",
   "k-array-index"
  ],
  "pattern": 8,
  "level": 3,
  "format": "choice",
  "stem": "次のプログラムの (04) を「Data[i] != atai and i < 要素数(Data) の間繰り返す:」と書きかえて atai = 50 で実行すると、エラーになった。理由として正しいものを選べ。（and は左側が偽なら右側を調べない）",
  "choices": [
   "i = 7 のとき、左側の Data[7] を先に読もうとして範囲外になるから",
   "50 が Data の最大値より大きいから",
   "and の両側を入れ替えると意味が変わり、見つかっても止まらなくなるから",
   "i を 0 から始めているから"
  ],
  "answer": 0,
  "time": 80,
  "hints": [
   "見つからないとき、i は最後にいくつになる？",
   "and はどちら側から調べる？"
  ],
  "explain": "元の順なら i=7 で左側 i < 7 が偽になり、右側の Data[7] は調べない。入れ替えると i=7 で先に Data[7] を読もうとして範囲外のエラーになる（アプリの処理系で確認）。範囲のチェックを先に書くのが定石。",
  "traps": {
   "②": {
    "note": "値の大小は関係ない。存在しない値で最後まで進むことが原因。",
    "hypotheses": [
     "原因の取り違え"
    ]
   },
   "③": {
    "note": "見つかる場合の結果は変わらない。問題は見つからない場合の評価順。",
    "hypotheses": [
     "論理の意味と評価順の混同"
    ]
   },
   "④": {
    "note": "i=0 は正しい開始値。",
    "hypotheses": [
     "開始値の誤解"
    ]
   }
  },
  "why": {
   "q": "元の書き方ならエラーにならない根拠は？",
   "choices": [
    "見つからない値は自動的にとばされるから",
    "左側の i < 要素数(Data) が偽になった時点で、右側の Data[i] を調べずに全体が偽と決まるから",
    "Data[7] は 0 として扱われるから",
    "and は右側から調べるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "見つからないとき i が最後にとる値は？",
    "choices": [
     "8",
     "7",
     "6"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "要素数＝7。"
   },
   {
    "q": "Data[7] は存在する？",
    "choices": [
     "しない",
     "する"
    ],
    "answer": 0,
    "cause": "index",
    "fix": "添字は0〜6。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [14, 27, 9, 33, 27, 18, 41]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 50</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i &lt; 要素数(Data) and Data[i] != atai の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿i = i + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>もし i &lt; 要素数(Data) ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜表示する(i, \"番目にあります\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿表示する(\"見つかりません\")</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0097",
  "k": [
   "k-linear-search",
   "c-algorithm-use",
   "s-trace-vars",
   "c-dncl-trace",
   "k-dncl-int-div"
  ],
  "pattern": 3,
  "level": 2,
  "format": "number",
  "stem": "昇順に並んだ配列 Data（要素数15）から値を探す次のプログラム（atai = 45）を実行したとき、表示される値（(08) が実行された回数）を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 120,
  "hints": [
   "最初の aida は (0 + 14) ÷ 2。",
   "Data[aida] と atai を比べ、範囲の左半分・右半分のどちらを残すか決める。"
  ],
  "explain": "aida は 7 → 11 → 9 と変わる（Data[aida] は 34 → 58 → 45）。3 回目に Data[9]=45 と一致して owari=1 になる。回数は 3。毎回探す範囲がおよそ半分になるので、15個でも最大4回で済む。",
  "traps": {
   "4": {
    "note": "一致した回・範囲が空になった時点を数えすぎていないか。",
    "hypotheses": [
     "終了条件の誤認"
    ]
   },
   "2": {
    "note": "最後の比較も1回と数える。",
    "hypotheses": [
     "数え落とし"
    ]
   },
   "10": {
    "note": "線形探索の回数と混同していないか。",
    "hypotheses": [
     "探索方法の混同"
    ]
   }
  },
  "why": {
   "q": "Data[aida] < atai のとき hidari = aida + 1 とする根拠は？",
   "choices": [
    "hidari は常に1ずつ増やすから",
    "昇順なので、aida 以下の位置にはすべて atai より小さい値しかないから",
    "aida の値は2回調べる必要があるから",
    "migi を変えると範囲外になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の aida は？",
    "choices": [
     "8",
     "7",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(0+14)÷2=7。"
   },
   {
    "q": "1回目の比較の後、残る範囲は？",
    "choices": [
     "変わらない",
     "右半分（hidari=8）",
     "左半分（migi=6）"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "Data[7]=34 と 45 を比べる。"
   },
   {
    "q": "2回目の aida は？",
    "choices": [
     "10",
     "11",
     "12"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "新しい hidari と migi で (hidari+migi)÷2。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 8, 12, 17, 21, 26, 30, 34, 39, 45, 52, 58, 61, 67, 73]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 45</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Data) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and owari == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = (hidari + migi) ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Data[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜owari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Data[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜hidari = aida + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0098",
  "k": [
   "k-linear-search",
   "c-algorithm-use",
   "s-trace-vars",
   "c-dncl-trace",
   "k-dncl-int-div"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "昇順に並んだ配列 Data（要素数15）から値を探す次のプログラム（atai = 8）を実行したとき、表示される値（(08) が実行された回数）を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 120,
  "hints": [
   "最初の aida は (0 + 14) ÷ 2。",
   "Data[aida] と atai を比べ、範囲の左半分・右半分のどちらを残すか決める。"
  ],
  "explain": "aida は 7 → 3 → 1 と変わる（Data[aida] は 34 → 17 → 8）。3 回目に Data[1]=8 と一致して owari=1 になる。回数は 3。毎回探す範囲がおよそ半分になるので、15個でも最大4回で済む。",
  "traps": {
   "4": {
    "note": "一致した回・範囲が空になった時点を数えすぎていないか。",
    "hypotheses": [
     "終了条件の誤認"
    ]
   },
   "2": {
    "note": "線形探索の回数と混同していないか。",
    "hypotheses": [
     "探索方法の混同"
    ]
   }
  },
  "why": {
   "q": "Data[aida] < atai のとき hidari = aida + 1 とする根拠は？",
   "choices": [
    "migi を変えると範囲外になるから",
    "昇順なので、aida 以下の位置にはすべて atai より小さい値しかないから",
    "hidari は常に1ずつ増やすから",
    "aida の値は2回調べる必要があるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の aida は？",
    "choices": [
     "8",
     "7",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(0+14)÷2=7。"
   },
   {
    "q": "1回目の比較の後、残る範囲は？",
    "choices": [
     "変わらない",
     "左半分（migi=6）",
     "右半分（hidari=8）"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "Data[7]=34 と 8 を比べる。"
   },
   {
    "q": "2回目の aida は？",
    "choices": [
     "2",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "新しい hidari と migi で (hidari+migi)÷2。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 8, 12, 17, 21, 26, 30, 34, 39, 45, 52, 58, 61, 67, 73]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Data) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and owari == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = (hidari + migi) ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Data[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜owari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Data[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜hidari = aida + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0099",
  "k": [
   "k-linear-search",
   "c-algorithm-use",
   "s-trace-vars",
   "c-dncl-trace",
   "k-dncl-int-div"
  ],
  "pattern": 11,
  "level": 3,
  "format": "number",
  "stem": "昇順に並んだ配列 Data（要素数15）から値を探す次のプログラム（atai = 60）を実行したとき、表示される値（(08) が実行された回数）を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 120,
  "hints": [
   "最初の aida は (0 + 14) ÷ 2。",
   "Data[aida] と atai を比べ、範囲の左半分・右半分のどちらを残すか決める。"
  ],
  "explain": "aida は 7 → 11 → 13 → 12 と変わる（Data[aida] は 34 → 58 → 67 → 61）。hidari > migi となって見つからずに終わる。回数は 4。毎回探す範囲がおよそ半分になるので、15個でも最大4回で済む。",
  "traps": {
   "5": {
    "note": "一致した回・範囲が空になった時点を数えすぎていないか。",
    "hypotheses": [
     "終了条件の誤認"
    ]
   },
   "3": {
    "note": "最後の比較も1回と数える。",
    "hypotheses": [
     "数え落とし"
    ]
   },
   "1": {
    "note": "線形探索の回数と混同していないか。",
    "hypotheses": [
     "探索方法の混同"
    ]
   }
  },
  "why": {
   "q": "Data[aida] < atai のとき hidari = aida + 1 とする根拠は？",
   "choices": [
    "aida の値は2回調べる必要があるから",
    "hidari は常に1ずつ増やすから",
    "migi を変えると範囲外になるから",
    "昇順なので、aida 以下の位置にはすべて atai より小さい値しかないから"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "1回目の aida は？",
    "choices": [
     "8",
     "7",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(0+14)÷2=7。"
   },
   {
    "q": "1回目の比較の後、残る範囲は？",
    "choices": [
     "変わらない",
     "右半分（hidari=8）",
     "左半分（migi=6）"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "Data[7]=34 と 60 を比べる。"
   },
   {
    "q": "2回目の aida は？",
    "choices": [
     "10",
     "11",
     "12"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "新しい hidari と migi で (hidari+migi)÷2。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 8, 12, 17, 21, 26, 30, 34, 39, 45, 52, 58, 61, 67, 73]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 60</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Data) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and owari == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = (hidari + migi) ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Data[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜owari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Data[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜hidari = aida + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0100",
  "k": [
   "c-algorithm-use",
   "k-linear-search",
   "a-condition-change"
  ],
  "pattern": 15,
  "level": 3,
  "format": "number",
  "stem": "次の二分探索のプログラムで、要素数15の昇順の配列 Data にある15個の値をそれぞれ atai として探すとき、(08) の実行回数の最大値を答えよ。なお、線形探索なら最大15回である。",
  "answer": 4,
  "unit": "",
  "time": 120,
  "hints": [
   "1回の比較で残る範囲は何個になる？",
   "15 → 7 → 3 → 1。"
  ],
  "explain": "15個の各値を実際に探すと、回数は1回が1個、2回が2個、3回が4個、4回が8個（アプリの処理系で15通り実行）。毎回範囲が半分（15→7→3→1）になるので最大4回。線形探索の最大15回と比べ大幅に少ない。",
  "traps": {
   "15": {
    "note": "線形探索の最大回数。二分探索では範囲が半分ずつになる。",
    "hypotheses": [
     "探索方法の混同"
    ]
   },
   "7": {
    "note": "1回分しか半分にしていない。",
    "hypotheses": [
     "途中で止めた"
    ]
   },
   "3": {
    "note": "最後の1個を調べる回を数えていない。",
    "hypotheses": [
     "数え落とし"
    ]
   }
  },
  "why": {
   "q": "二分探索の回数が少ない根拠は？",
   "choices": [
    "同じ値を2回調べないから",
    "1回の比較で探す範囲が約半分になるから",
    "配列の先頭から順に調べるから",
    "見つからない値は探さないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目で一致しなかったとき残る範囲の個数は？",
    "choices": [
     "8",
     "7",
     "14"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "真ん中を除いた片側。"
   },
   {
    "q": "2回目で一致しなかったとき残る個数は？",
    "choices": [
     "4",
     "3",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "7 の真ん中を除いた片側。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 8, 12, 17, 21, 26, 30, 34, 39, 45, 52, 58, 61, 67, 73]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = （探す値）</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Data) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and owari == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = (hidari + migi) ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Data[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜owari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Data[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜hidari = aida + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0101",
  "k": [
   "c-algorithm-use",
   "k-linear-search",
   "c-dncl-fill",
   "s-boundary-check"
  ],
  "pattern": 9,
  "level": 3,
  "format": "choice",
  "stem": "昇順の配列 Data から atai を探す二分探索のプログラムである。空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>aida</code>",
   "<code>aida - 1</code>",
   "<code>hidari + 1</code>",
   "<code>aida + 1</code>"
  ],
  "answer": 3,
  "time": 90,
  "hints": [
   "Data[aida] < atai のとき、aida の位置に答えがある可能性は？",
   "hidari=13, migi=14 で atai=73 のときを考える。"
  ],
  "explain": "Data[aida] < atai なら、aida とその左側には答えがないので、探す範囲の左端を aida+1 にする。aida のままだと範囲が縮まらない場合があり、繰り返しが終わらなくなる（アプリで実行して確認）。",
  "traps": {
   "①": {
    "note": "aida を範囲に残すと、hidari と migi が隣り合ったとき範囲が縮まず、繰り返しが終わらなくなる（例: atai=73）。",
    "hypotheses": [
     "範囲の縮め方の誤り"
    ]
   },
   "②": {
    "note": "範囲が左にずれ、右側にある値を見落とす。",
    "hypotheses": [
     "向きの誤り"
    ]
   },
   "③": {
    "note": "1つずつしか範囲が縮まらず、二分探索にならない（真ん中を基準にしていない）。",
    "hypotheses": [
     "二分探索の考え方の誤解"
    ]
   }
  },
  "why": {
   "q": "aida + 1 にする根拠は？",
   "choices": [
    "migi = aida − 1 と左右対称にする必要があるから",
    "aida の位置はすでに調べて違うと分かったので、範囲から外してよいから",
    "aida は偶数だから",
    "hidari は必ず奇数にするから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Data[aida] < atai のとき、答えがあり得る範囲は？",
    "choices": [
     "aida を含む左側",
     "aida より右",
     "aida より左"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "昇順に並んでいる。"
   },
   {
    "q": "hidari=13, migi=14 のとき aida は？",
    "choices": [
     "12",
     "13",
     "14"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(13+14)÷2=13。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [3, 8, 12, 17, 21, 26, 30, 34, 39, 45, 52, 58, 61, 67, 73]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = （探す値）</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Data) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and owari == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = (hidari + migi) ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜もし Data[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜owari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜そうでなくもし Data[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜hidari = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>表示する(owari, \" \", aida)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0102",
  "k": [
   "k-bubble-sort",
   "s-sort-trace",
   "k-pat-swap-temp",
   "c-dncl-trace"
  ],
  "pattern": 3,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムは、i の繰り返しを1回（i = 0）だけ行う。実行後の配列 A を選べ。",
  "choices": [
   "[1, 2, 5, 6, 8]",
   "[2, 1, 5, 6, 8]",
   "[2, 5, 8, 1, 6]",
   "[2, 5, 1, 6, 8]"
  ],
  "answer": 3,
  "time": 100,
  "hints": [
   "j=0 から隣どうしを比べ、左が大きければ交換。",
   "8 はどこまで移動する？"
  ],
  "explain": "j=0: 5>2 交換 [2,5,8,1,6]、j=1: 5>8 ×、j=2: 8>1 交換 [2,5,1,8,6]、j=3: 8>6 交換 [2,5,1,6,8]。1回目の通過で最大値 8 が右端に確定する。",
  "traps": {
   "①": {
    "note": "全部の並べかえが終わった状態。1回目の i で確定するのは最大の 8 だけ。",
    "hypotheses": [
     "1回の通過で整列が終わると考えた"
    ]
   },
   "②": {
    "note": "隣どうしを1回ずつ比べる。2 と 1 は隣り合っていない。",
    "hypotheses": [
     "比較の順の誤認"
    ]
   },
   "③": {
    "note": "j は最後まで動く。8 は右端まで運ばれる。",
    "hypotheses": [
     "途中で止めた"
    ]
   }
  },
  "why": {
   "q": "1回目の通過で 8 が右端に来る根拠は？",
   "choices": [
    "i=0 のとき最小値が先頭に来るから",
    "最大値は比べるたびに必ず右へ交換され、最後まで運ばれるから",
    "8 は最初から右端にあるから",
    "交換は1回しか起こらないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "j=0 の処理の後の A は？",
    "choices": [
     "[2, 5, 1, 8, 6]",
     "[2, 5, 8, 1, 6]",
     "[5, 2, 8, 1, 6]"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "A[0]=5 > A[1]=2 なので交換。"
   },
   {
    "q": "j が最後にとる値は？",
    "choices": [
     "2",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "n−2−i = 5−2−0。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [5, 2, 8, 1, 6]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kokan = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 0 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜j を 0 から n - 2 - i まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜もし A[j] &gt; A[j + 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜｜tmp = A[j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜｜A[j] = A[j + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜A[j + 1] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿⎿kokan = kokan + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(A, \" \", kokan)</span></pre>",
  "sim": "prog-sort"
 },
 {
  "id": "prog-0103",
  "k": [
   "k-bubble-sort",
   "s-sort-trace",
   "k-pat-counting",
   "c-dncl-trace"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "次のプログラムを実行したとき、最後に表示される交換回数 kokan の値を答えよ。",
  "answer": 5,
  "unit": "",
  "time": 150,
  "hints": [
   "1回の通過ごとに交換回数を数える。",
   "大小が逆になっている組の数と一致する。"
  ],
  "explain": "通過ごとの交換: i=0 で3回 [2,5,1,6,8]、i=1 で1回（5と1）[2,1,5,6,8]、i=2 で1回（2と1）[1,2,5,6,8]、i=3 で0回。合計5回。交換回数は「左にある大きい数」の組の数（転倒数）と等しい。",
  "traps": {
   "10": {
    "note": "比較回数と交換回数を混同していないか。",
    "hypotheses": [
     "比較と交換の混同"
    ]
   },
   "3": {
    "note": "1回目の通過だけで止めていないか。",
    "hypotheses": [
     "途中で止めた"
    ]
   },
   "4": {
    "note": "i=2 の通過の交換（2と1）を見落としていないか。",
    "hypotheses": [
     "数え落とし"
    ]
   }
  },
  "why": {
   "q": "交換回数が転倒数と一致する根拠は？",
   "choices": [
    "比較のたびに必ず交換するから",
    "隣どうしの1回の交換で、大小が逆の組がちょうど1つ解消されるから",
    "交換回数は要素数と同じになるから",
    "最大値は1回で右端に来るから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=0 の通過での交換回数は？",
    "choices": [
     "2",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "5↔2, 8↔1, 8↔6。"
   },
   {
    "q": "比較（(06) の判定）は全部で何回？",
    "choices": [
     "16",
     "10",
     "5"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "4+3+2+1。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [5, 2, 8, 1, 6]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kokan = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜j を 0 から n - 2 - i まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜もし A[j] &gt; A[j + 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜｜tmp = A[j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜｜A[j] = A[j + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜A[j + 1] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿⎿kokan = kokan + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(A, \" \", kokan)</span></pre>",
  "sim": "prog-sort"
 },
 {
  "id": "prog-0104",
  "k": [
   "k-bubble-sort",
   "s-sort-trace",
   "a-condition-change",
   "k-comparison-op"
  ],
  "pattern": 11,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムの (06) の条件を A[j] < A[j + 1] に変えて実行したときの表示を選べ。",
  "choices": [
   "エラーになる",
   "[9, 7, 4, 1] 3",
   "[1, 4, 7, 9] 3",
   "[9, 7, 4, 1] 6"
  ],
  "answer": 1,
  "time": 90,
  "hints": [
   "交換する条件が逆になると、どちらの値が右へ運ばれる？",
   "大小の組を数えて交換回数を確かめる。"
  ],
  "explain": "左が右より小さいときに交換するので、大きい値が左へ集まり降順になる。もとの並び [4, 9, 1, 7] で「左が小さい組」は (4,9), (4,7), (1,7) の3組なので交換回数も 3。",
  "traps": {
   "①": {
    "note": "比較の向きを変えても添字の範囲は同じ。",
    "hypotheses": [
     "条件と範囲の混同"
    ]
   },
   "③": {
    "note": "条件を変えると交換の基準が逆になる。",
    "hypotheses": [
     "条件変更の影響を見落とした"
    ]
   },
   "④": {
    "note": "この並びは元のプログラムと交換回数が同じになる（逆の組の数が 3）。",
    "hypotheses": [
     "交換回数の数え方"
    ]
   }
  },
  "why": {
   "q": "降順になる根拠は？",
   "choices": [
    "最後に配列を逆順に表示するから",
    "左の方が小さいときに交換するので、小さい値が右へ運ばれていくから",
    "j の繰り返しの向きが逆になるから",
    "< は降順を表す記号だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "j=0 で A[0]=4 < A[1]=9 は？",
    "choices": [
     "真（交換する）",
     "偽（交換しない）"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "条件を値で判定。"
   },
   {
    "q": "1回目の通過で右端に来る値は？",
    "choices": [
     "7",
     "1",
     "9"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "小さい値が右へ運ばれる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [4, 9, 1, 7]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kokan = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜j を 0 から n - 2 - i まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜もし A[j] &gt; A[j + 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜｜tmp = A[j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜｜A[j] = A[j + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜A[j + 1] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿⎿kokan = kokan + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(A, \" \", kokan)</span></pre>",
  "sim": "prog-sort"
 },
 {
  "id": "prog-0105",
  "k": [
   "k-alg-selection-sort",
   "s-sort-trace",
   "s-max-min",
   "c-dncl-trace"
  ],
  "pattern": 3,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ（i は 0 と 1 の2回だけ）。",
  "choices": [
   "[13, 29, 41, 8, 22]",
   "[8, 13, 22, 29, 41]",
   "[8, 29, 41, 13, 22]",
   "[8, 13, 41, 29, 22]"
  ],
  "answer": 3,
  "time": 100,
  "hints": [
   "i=0 のとき m は最終的にいくつ？",
   "i=1 で探す範囲は？"
  ],
  "explain": "i=0: 0〜4 の最小 8（添字3）と A[0]=29 を交換 → [8,13,41,29,22]。i=1: 1〜4 の最小 13（添字1）は A[1] 自身なので変化なし。",
  "traps": {
   "①": {
    "note": "交換するのは最小値と A[i]。隣どうしではない。",
    "hypotheses": [
     "バブルソートと混同"
    ]
   },
   "②": {
    "note": "2回の繰り返しで確定するのは先頭2つだけ。",
    "hypotheses": [
     "整列が終わると考えた"
    ]
   },
   "③": {
    "note": "i=1 でも最小値（13）を探して交換する。",
    "hypotheses": [
     "2回目の処理の見落とし"
    ]
   }
  },
  "why": {
   "q": "A[i] と A[m] を交換する根拠は？",
   "choices": [
    "最大値を末尾に送るため",
    "未整列の部分の最小値を、その部分の先頭（i の位置）に置くため",
    "隣どうしの順序を直すため",
    "m が常に i+1 だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=0 の後の m は？",
    "choices": [
     "4",
     "3",
     "1"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "最小値 8 の添字。"
   },
   {
    "q": "i=1 のとき交換で A は変わる？",
    "choices": [
     "変わらない",
     "変わる"
    ],
    "answer": 0,
    "cause": "trace",
    "fix": "m=1 で自分自身と交換。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [29, 13, 41, 8, 22]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜m = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜j を i + 1 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜もし A[j] &lt; A[m] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜⎿⎿m = j</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜tmp = A[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜A[i] = A[m]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿A[m] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(A)</span></pre>",
  "sim": "prog-sort"
 },
 {
  "id": "prog-0106",
  "k": [
   "k-alg-selection-sort",
   "s-max-min",
   "c-dncl-fill",
   "s-index-ref"
  ],
  "pattern": 9,
  "level": 3,
  "format": "choice",
  "stem": "配列 A を昇順に並べる選択ソートのプログラムである。空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>A[j] &lt; A[i]</code>",
   "<code>A[j] &lt; A[m]</code>",
   "<code>A[j] &lt; A[j - 1]</code>",
   "<code>A[j] &gt; A[m]</code>"
  ],
  "answer": 1,
  "time": 80,
  "hints": [
   "m は何を記録する変数？",
   "最小値探索では暫定の最小値と比べる。"
  ],
  "explain": "m は「i 以降で今までに見つけた最小値の添字」。A[j] がそれより小さければ m を j に更新する。結果 [8, 13, 22, 29, 41]。",
  "traps": {
   "①": {
    "note": "暫定の最小値 A[m] ではなく A[i] とだけ比べると、最後に見つけた「A[i] より小さい値」になり最小とは限らない（[22, 8, 29, 13, 41]）。",
    "hypotheses": [
     "暫定値との比較の誤り"
    ]
   },
   "③": {
    "note": "隣どうしの比較では最小値の位置は求まらない（[8, 22, 13, 29, 41]）。",
    "hypotheses": [
     "隣接比較との混同"
    ]
   },
   "④": {
    "note": "最大値を探して先頭に置くので降順に近づく（[41, 29, 22, 13, 8]）。",
    "hypotheses": [
     "大小の取り違え"
    ]
   }
  },
  "why": {
   "q": "A[m] と比べる根拠は？",
   "choices": [
    "A[i] は交換で変わるから",
    "A[m] が今までに見つけた最小値なので、それより小さいときだけ更新すれば最後に最小値の位置が残るから",
    "A[m] は常に先頭の値だから",
    "m は j より大きいから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "m の役割は？",
    "choices": [
     "暫定の最小値そのもの",
     "暫定の最小値の添字",
     "交換回数"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Data[m] が値、m が位置。"
   },
   {
    "q": "i=0 で最終的に m は？",
    "choices": [
     "0",
     "3",
     "1"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "最小値 8 は添字3。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [29, 13, 41, 8, 22]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜m = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜j を i + 1 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜⎿⎿m = j</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜tmp = A[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜A[i] = A[m]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿A[m] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(A)</span></pre>",
  "sim": "prog-sort"
 },
 {
  "id": "prog-0107",
  "k": [
   "c-dncl-trace",
   "k-alg-prime-flag",
   "s-nested-loop",
   "s-loop-count"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "2〜20 の素数の個数を数える次のプログラムを実行したとき、(05) の条件判定が行われる回数を答えよ。（表示は 8 である）",
  "answer": 171,
  "unit": "",
  "time": 120,
  "hints": [
   "n = 2, 3, 4 のとき、(05) は何回？",
   "n ごとの回数 n−2 を合計する。"
  ],
  "explain": "n ごとに d は 2〜n−1 の n−2 回動く（n=2 では0回）。0+1+2+…+18 = 171。素数かどうかに関係なく、内側は最後まで回る（途中で止める処理がない）。",
  "traps": {
   "190": {
    "note": "n−1 回と数えていないか（0+1+…+19 ではない）。",
    "hypotheses": [
     "内側の回数の1ずれ"
    ]
   },
   "8": {
    "note": "素数の個数ではなく判定の回数。",
    "hypotheses": [
     "問われているものの読み違い"
    ]
   },
   "342": {
    "note": "外側×内側の最大回数ではない。",
    "hypotheses": [
     "回数の掛け算の誤用"
    ]
   }
  },
  "why": {
   "q": "合計がこの値になる根拠は？",
   "choices": [
    "割り切れたら内側を抜けるから",
    "途中で抜ける処理がないので、各 n について d=2〜n−1 の n−2 回すべて判定するから",
    "素数のときだけ内側を回るから",
    "外側と内側の回数を掛ければよいから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "n = 2 のとき (05) は何回？",
    "choices": [
     "2",
     "0",
     "1"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "d を 2 から 1 まで → 1回も繰り返さない。"
   },
   {
    "q": "n = 10 のとき (05) は何回？",
    "choices": [
     "10",
     "8",
     "9"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "d=2〜9。"
   },
   {
    "q": "全体の回数の求め方は？",
    "choices": [
     "18+19",
     "0+1+…+18",
     "19×18"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "n ごとの回数を足す。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n を 2 から 20 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜sosu = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜d を 2 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜｜もし n % d == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜⎿⎿sosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜もし sosu == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>表示する(kosu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0108",
  "k": [
   "c-dncl-trace",
   "k-alg-divisors-sqrt",
   "c-algorithm-use",
   "s-loop-cond"
  ],
  "pattern": 15,
  "level": 3,
  "format": "number",
  "stem": "素数かどうかを調べる次のプログラム（n = 97）を実行すると 95 と表示される。(05) を「d * d <= n and sosu == 1 の間繰り返す:」に変えて実行したとき、表示される値を答えよ。",
  "answer": 8,
  "unit": "",
  "time": 90,
  "hints": [
   "d*d <= 97 となる最大の d は？",
   "d=2 から数える。"
  ],
  "explain": "97 は素数なので割り切れる d はなく、条件 d*d <= 97 が偽になるまで回る。d=2〜9（9×9=81 ≦ 97、10×10=100 > 97）の8回。n が約数 d×e（d ≦ e）をもつなら d ≦ √n なので、√n まで調べれば十分。",
  "traps": {
   "9": {
    "note": "d=10 では条件が偽になるので中に入らない。",
    "hypotheses": [
     "終了値の1ずれ"
    ]
   },
   "95": {
    "note": "条件を変えた後の回数を求める。",
    "hypotheses": [
     "問題文の読み落とし"
    ]
   },
   "7": {
    "note": "d=2 から数える。",
    "hypotheses": [
     "開始値の1ずれ"
    ]
   }
  },
  "why": {
   "q": "√n まで調べればよい根拠は？",
   "choices": [
    "d*d は d より大きいから",
    "n = d × e と分けたとき、小さい方の d は必ず √n 以下になるから",
    "素数はすべて √n より小さいから",
    "97 は奇数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "d*d <= 97 を満たす最大の d は？",
    "choices": [
     "8",
     "9",
     "10"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "9²=81, 10²=100。"
   },
   {
    "q": "d=2〜9 の個数は？",
    "choices": [
     "7",
     "8",
     "9"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "両端を含めて数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 97</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>d = 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>sosu = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>d &lt;= n - 1 and sosu == 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜もし n % d == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜⎿sosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿d = d + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0109",
  "k": [
   "k-exhaustive-search",
   "s-exhaustive",
   "s-nested-loop",
   "k-pat-counting"
  ],
  "pattern": 9,
  "level": 2,
  "format": "number",
  "stem": "5種類の商品から異なる2種類を選ぶ組合せのうち、合計金額が800円以下になるものの数を求める。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 7,
  "unit": "",
  "time": 100,
  "hints": [
   "調べる組は全部で何組？",
   "10組それぞれの合計を表にする。"
  ],
  "explain": "j を i+1 から始めるので、同じ組を2回数えたり同じ商品を2つ選んだりしない（全部で 5×4÷2 = 10 組を調べる）。800円以下は (300,450),(300,200),(300,350),(450,200),(450,350),(200,550),(200,350) の7組。",
  "traps": {
   "14": {
    "note": "j を 0 から回して同じ組を2回数えていないか。",
    "hypotheses": [
     "重複の数え方"
    ]
   },
   "6": {
    "note": "ちょうど800円（450+350）を数えていないか確認。",
    "hypotheses": [
     "以下と未満の混同"
    ]
   },
   "10": {
    "note": "条件に合う組だけを数える。",
    "hypotheses": [
     "全組と条件付きの混同"
    ]
   }
  },
  "why": {
   "q": "j を i + 1 から始める根拠は？",
   "choices": [
    "Nedan の最後の要素を使わないため",
    "(i, j) と (j, i) の重複や、同じ商品どうしの組を数えないため",
    "i より j が大きいと計算が速いから",
    "i=0 を数えないため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "調べる組の総数は？",
    "choices": [
     "25",
     "10",
     "20"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "4+3+2+1。"
   },
   {
    "q": "(450, 350) の合計は800円以下？",
    "choices": [
     "以下",
     "超える"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "ちょうど800は「以下」に含まれる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Nedan = [300, 450, 200, 550, 350]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>yosan = 800</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Nedan) - 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜j を i + 1 から 要素数(Nedan) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜もし Nedan[i] + Nedan[j] &lt;= yosan ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0110",
  "k": [
   "k-random",
   "s-random-map",
   "k-type-conversion"
  ],
  "pattern": 1,
  "level": 1,
  "format": "choice",
  "stem": "関数 乱数() は 0 以上 1 未満の数を等しい確率で返し、整数(x) は x の小数点以下を切り捨てる。式 整数(乱数() * 6) + 1 がとりうる値を選べ。",
  "choices": [
   "1, 2, 3, 4, 5, 6 のいずれか",
   "0, 1, 2, 3, 4, 5 のいずれか",
   "1 以上 7 未満の小数",
   "1, 2, 3, 4, 5, 6, 7 のいずれか"
  ],
  "answer": 0,
  "time": 40,
  "hints": [
   "乱数() の最小値と、最大値に近い値で計算してみる。",
   "整数( ) は切り捨て。"
  ],
  "explain": "乱数()*6 は 0 以上 6 未満。切り捨てると 0〜5、+1 で 1〜6（サイコロ）。乱数() が 0, 0.5, 0.999999 のときを実行すると 1, 4, 6。",
  "traps": {
   "②": {
    "note": "+1 で 1 ずれる。",
    "hypotheses": [
     "+1 の見落とし"
    ]
   },
   "③": {
    "note": "整数( ) で小数点以下を切り捨てる。",
    "hypotheses": [
     "整数( ) の見落とし"
    ]
   },
   "④": {
    "note": "乱数() は 1 未満なので 乱数()*6 は 6 未満、整数にすると最大5。",
    "hypotheses": [
     "上端を含むと考えた"
    ]
   }
  },
  "why": {
   "q": "7 にならない根拠は？",
   "choices": [
    "6 は特別に除かれるから",
    "乱数() は1未満なので 乱数()*6 は6未満になり、切り捨てると5以下だから",
    "整数( ) は四捨五入だから",
    "+1 は最後に引かれるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "乱数() = 0 のときの値は？",
    "choices": [
     "6",
     "1",
     "0"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "整数(0)+1。"
   },
   {
    "q": "乱数() = 0.999 のときの値は？",
    "choices": [
     "5",
     "6",
     "7"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "整数(5.994)+1。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>i を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>⎿表示する(整数(乱数() * 6) + 1)</span></pre>",
  "sim": "model-montecarlo"
 },
 {
  "id": "prog-0111",
  "k": [
   "k-random",
   "s-random-map"
  ],
  "pattern": 11,
  "level": 2,
  "format": "choice",
  "stem": "式 整数(乱数() * 5) + 3 がとりうる値の範囲を選べ（乱数() は 0 以上 1 未満）。",
  "choices": [
   "5 以上 8 以下の整数",
   "3 以上 7 以下の整数",
   "3 以上 8 以下の整数",
   "0 以上 5 以下の整数"
  ],
  "answer": 1,
  "time": 40,
  "hints": [
   "乱数() の最小 0、最大に近い 0.999… を代入。",
   "*5 で何通り？"
  ],
  "explain": "整数(乱数()*5) は 0〜4 の5通り、+3 で 3〜7。一般に 整数(乱数()*n)+a は a〜a+n−1 の n 通り。",
  "traps": {
   "①": {
    "note": "*5 は個数、+3 は最小値を決める。",
    "hypotheses": [
     "係数と定数の役割の混同"
    ]
   },
   "③": {
    "note": "乱数()*5 は5未満、切り捨てて最大4。",
    "hypotheses": [
     "上端を含むと考えた"
    ]
   },
   "④": {
    "note": "+3 で範囲全体がずれる。",
    "hypotheses": [
     "+3 の見落とし"
    ]
   }
  },
  "why": {
   "q": "*5 と +3 の役割として正しいのは？",
   "choices": [
    "*5 が最小値、+3 が個数を決める",
    "*5 が値の個数（5通り）、+3 が最小値を決める",
    "*5 が最大値、+3 が最小値を決める",
    "どちらも最大値を決める"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "整数(乱数()*5) の最大値は？",
    "choices": [
     "3",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "5未満を切り捨て。"
   },
   {
    "q": "全体の最小値は？",
    "choices": [
     "1",
     "3",
     "0"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "0+3。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>x = 整数(乱数() * 5) + 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(x)</span></pre>",
  "sim": "model-montecarlo"
 },
 {
  "id": "prog-0112",
  "k": [
   "s-random-map",
   "k-random",
   "k-sim-relative-frequency"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "1回ごとに確率 1/4 で「当たり」となるくじを10回引くシミュレーションを作りたい（乱数() は 0 以上 1 未満の数を等しい確率で返す）。空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>乱数() &lt; 0.75</code>",
   "<code>乱数() &lt; 0.25</code>",
   "<code>整数(乱数() * 4) == 4</code>",
   "<code>乱数() &gt; 0.25</code>"
  ],
  "answer": 1,
  "time": 70,
  "hints": [
   "確率は区間の幅で決まる。",
   "0.25 ちょうどは区間 [0, 0.25) に入る？"
  ],
  "explain": "乱数() は 0〜1 に一様に出るので、幅 0.25 の区間 [0, 0.25) に入る確率が 1/4。例えば乱数が 0.05, 0.24, 0.25, 0.31, 0.74, 0.76, 0.12, 0.99, 0.5, 0.2 と出たとき、当たりは 0.05, 0.24, 0.12, 0.2 の4回（0.25 ちょうどは当たりにしない）。",
  "traps": {
   "①": {
    "note": "当たりの確率が 3/4 になる。",
    "hypotheses": [
     "当たりとはずれの取り違え"
    ]
   },
   "③": {
    "note": "整数(乱数()*4) は 0〜3 なので 4 になることはなく、当たりは0回。== 0 なら確率 1/4 になる。",
    "hypotheses": [
     "整数(乱数()*n) の範囲の誤解"
    ]
   },
   "④": {
    "note": "0.25 より大きい区間は幅 0.75 で確率 3/4。",
    "hypotheses": [
     "区間の幅の取り違え"
    ]
   }
  },
  "why": {
   "q": "乱数() < 0.25 で確率 1/4 になる根拠は？",
   "choices": [
    "乱数() は 0.25 刻みの値しか返さないから",
    "乱数() は 0 以上 1 未満に一様に出るので、幅 0.25 の区間に入る確率が 0.25 だから",
    "0.25 は 1/4 を小数にしただけで確率とは関係ないから",
    "< を使うと確率が半分になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "乱数() > 0.25 となる確率は？",
    "choices": [
     "1/2",
     "3/4",
     "1/4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "区間の幅 0.75。"
   },
   {
    "q": "与えた乱数列での当たりの数は？",
    "choices": [
     "3",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "0.25 ちょうどは < 0.25 が偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>atari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 0 から 9 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿⎿atari = atari + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(atari)</span></pre>",
  "sim": "model-montecarlo"
 },
 {
  "id": "prog-0113",
  "k": [
   "k-pat-random-index",
   "k-dncl-array-base",
   "s-random-map",
   "s-boundary-check"
  ],
  "pattern": 8,
  "level": 2,
  "format": "choice",
  "stem": "おみくじの結果をランダムに表示したい。乱数() が 0.9 を返したとき (03) でエラーになった。直し方として正しいものを選べ。",
  "choices": [
   "(03) を 表示する(Kuji[k + 1]) にする",
   "(02) の「+ 1」を取り除く",
   "乱数() が 0.9 以上にならないようにする",
   "(02) の 要素数(Kuji) を 要素数(Kuji) + 1 にする"
  ],
  "answer": 1,
  "time": 60,
  "hints": [
   "乱数() = 0.9 のとき k はいくつ？",
   "Kuji の添字の範囲は？"
  ],
  "explain": "整数(乱数()*5) は 0〜4 で、ちょうど Kuji の添字の範囲。+1 すると 1〜5 になり、5 のとき Kuji[5] が範囲外、しかも Kuji[0]（大吉）が選ばれない。+1 を取れば 0.9 → 添字4（凶）、0 → 添字0（大吉）。",
  "traps": {
   "①": {
    "note": "k がすでに範囲外の値になっている。",
    "hypotheses": [
     "添字の1ずれの方向の誤り"
    ]
   },
   "③": {
    "note": "乱数の性質は変えられない。式の側を直す。",
    "hypotheses": [
     "症状だけに対処"
    ]
   },
   "④": {
    "note": "添字がさらに大きくなり、範囲外が増える。",
    "hypotheses": [
     "範囲の向きの誤り"
    ]
   }
  },
  "why": {
   "q": "+1 を取ればよい根拠は？",
   "choices": [
    "+1 は表示のときに自動で行われるから",
    "整数(乱数()*要素数) の範囲 0〜要素数−1 が、そのまま添字の範囲と一致するから",
    "乱数() は 1 以上の値を返すから",
    "Kuji の要素数が奇数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "乱数() = 0.9 のとき k は？",
    "choices": [
     "6",
     "5",
     "4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "整数(4.5)+1。"
   },
   {
    "q": "Kuji の最後の添字は？",
    "choices": [
     "3",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "要素数5 → 0〜4。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kuji = [\"大吉\", \"吉\", \"中吉\", \"小吉\", \"凶\"]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>k = 整数(乱数() * 要素数(Kuji)) + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>表示する(Kuji[k])</span></pre>"
 },
 {
  "id": "prog-0114",
  "k": [
   "k-random",
   "s-random-map",
   "s-index-as-value",
   "c-simulation"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムで、乱数() が順に 0.84, 0.12, 0.97, 0.50, 0.83, 0.34, 0.99, 0.66 を返したとき、表示される値を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 90,
  "hints": [
   "各乱数を6倍して切り捨て、1を足す。",
   "Kosu[5] は何の目の回数？"
  ],
  "explain": "目は 6, 1, 6, 4, 5, 3, 6, 4。整数(0.84×6)+1 = 整数(5.04)+1 = 6 のように計算する。6の目（Kosu[5]）は3回。",
  "traps": {
   "4": {
    "note": "0.83 は 4.98 なので目は5。",
    "hypotheses": [
     "切り捨ての誤り"
    ]
   },
   "1": {
    "note": "Kosu[5] は6の目。添字と目の対応を確認。",
    "hypotheses": [
     "添字と値の対応の1ずれ"
    ]
   },
   "2": {
    "note": "0.84 → 6 も数える。",
    "hypotheses": [
     "数え落とし"
    ]
   }
  },
  "why": {
   "q": "Kosu[5] が6の目の回数になる根拠は？",
   "choices": [
    "6 は Kosu の要素数だから",
    "目 me の回数を Kosu[me−1] に数えるので、6の目は添字5に入るから",
    "Kosu[5] は5番目の試行の結果だから",
    "乱数の5番目の値で決まるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "乱数 0.83 のときの目は？",
    "choices": [
     "4",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "整数(4.98)+1=5。"
   },
   {
    "q": "乱数 0.66 のときの目は？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "整数(3.96)+1=4。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kosu = [0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 8 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜me = 整数(乱数() * 6) + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿Kosu[me - 1] = Kosu[me - 1] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(Kosu[5])</span></pre>",
  "sim": "model-montecarlo"
 },
 {
  "id": "prog-0115",
  "k": [
   "k-monte-carlo",
   "c-simulation",
   "k-pat-counting",
   "k-sim-relative-frequency"
  ],
  "pattern": 12,
  "level": 3,
  "format": "number",
  "stem": "1辺1の正方形の中の点 (X[i], Y[i]) が、原点を中心とする半径1の円の内側（x²+y²<1）に入る割合から円周率を推定する。乱数の代わりに8個の点を与えた次のプログラムを実行したとき、表示される値を答えよ。",
  "answer": 2.5,
  "unit": "",
  "time": 120,
  "hints": [
   "点ごとに x²+y² を計算し、1 未満かを判定。",
   "円の内側の割合 × 4 が推定値。"
  ],
  "explain": "内側の点は 5 個（(0.8,0.7)：0.64+0.49=1.13、(0.6,0.9)：1.17、(0.7,0.8)：1.13 は外側）。4×5/8 = 2.5。点の数が少ないと推定値は 3.14… から大きくずれる。点を増やすほど相対度数が確率（π/4）に近づく。",
  "traps": {
   "3": {
    "note": "内側の点は5個。数え直そう（4×6/8=3）。",
    "hypotheses": [
     "判定の誤り"
    ]
   },
   "2": {
    "note": "4×4/8=2。内側の点を数え落としていないか。",
    "hypotheses": [
     "数え落とし"
    ]
   },
   "3.14": {
    "note": "理論値ではなく、このデータでの推定値を求める。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "4 × 内側の割合 で円周率が推定できる根拠は？",
   "choices": [
    "点が8個だから",
    "四分円の面積 π/4 と正方形の面積 1 の比が、点が内側に入る確率になるから",
    "円周が 2π だから",
    "x² + y² の平均が π になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(0.6, 0.9) は内側？",
    "choices": [
     "外側",
     "内側"
    ],
    "answer": 0,
    "cause": "calc",
    "fix": "0.36+0.81=1.17。"
   },
   {
    "q": "内側の点の個数は？",
    "choices": [
     "4",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "1点ずつ判定。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>X = [0.1, 0.8, 0.6, 0.9, 0.3, 0.7, 0.5, 0.2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Y = [0.2, 0.7, 0.9, 0.1, 0.5, 0.8, 0.5, 0.95]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>naka = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 7 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし X[i] * X[i] + Y[i] * Y[i] &lt; 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿naka = naka + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(4 * naka / 8)</span></pre>",
  "sim": "model-montecarlo"
 },
 {
  "id": "prog-0116",
  "k": [
   "k-sim-while-random",
   "k-random",
   "s-loop-cond",
   "c-simulation"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "水10Lのタンクから、1回ごとに乱数で3Lまたは2Lを使う。次のプログラムで乱数() が順に 0.7, 0.2, 0.4, 0.9, 0.1 を返したとき、表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 80,
  "hints": [
   "乱数ごとに使う量（3L か 2L）を決める。",
   "nokori が 0 以下になったら終わる。"
  ],
  "explain": "1回目 0.7→2L（残8）、2回目 0.2→3L（残5）、3回目 0.4→3L（残2）、4回目 0.9→2L（残0）。nokori > 0 が偽になり終了。4回。乱数 0.1 は使われない。",
  "traps": {
   "5": {
    "note": "残りが0になった時点で終わる（0 > 0 は偽）。",
    "hypotheses": [
     "終了条件の境界の誤り"
    ]
   },
   "3": {
    "note": "残り2Lではまだ終わらない。",
    "hypotheses": [
     "途中で止めた"
    ]
   }
  },
  "why": {
   "q": "5個目の乱数が使われない根拠は？",
   "choices": [
    "0.1 は 0.5 より小さいから",
    "4回目の後に nokori が 0 になり、条件 nokori > 0 が偽になって繰り返しを抜けるから",
    "乱数は4個までしか使えないから",
    "kaisu が4で止まる決まりだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の後の nokori は？",
    "choices": [
     "10",
     "8",
     "7"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "0.7 < 0.5 は偽 → 2L。"
   },
   {
    "q": "3回目の後の nokori は？",
    "choices": [
     "0",
     "2",
     "3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "8→5→2。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>nokori = 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>nokori &gt; 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし 乱数() &lt; 0.5 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜nokori = nokori - 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>⎿⎿nokori = nokori - 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>表示する(kaisu)</span></pre>",
  "sim": "model-montecarlo"
 },
 {
  "id": "prog-0117",
  "k": [
   "k-alg-greedy-change",
   "s-greedy",
   "s-div-mod",
   "k-dncl-int-div"
  ],
  "pattern": 9,
  "level": 1,
  "format": "number",
  "stem": "1873円を、できるだけ少ない枚数の硬貨（500, 100, 50, 10, 5, 1円）で支払う。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 12,
  "unit": "",
  "time": 70,
  "hints": [
   "500円玉は何枚使える？残りは？",
   "÷ が枚数、% が残りの金額。"
  ],
  "explain": "大きい硬貨から順に、÷ で使える枚数、% で残りの金額を求める（貪欲法）。500円×3、100円×3、50円×1、10円×2、1円×3 で合計 12 枚。",
  "traps": {
   "6": {
    "note": "50円以下の硬貨も数えよう。",
    "hypotheses": [
     "途中で止めた"
    ]
   },
   "13": {
    "note": "各硬貨の枚数を数え直そう。",
    "hypotheses": [
     "計算ミス"
    ]
   },
   "5": {
    "note": "硬貨の種類の数ではなく枚数。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "kingaku = kingaku % Kouka[i] とする根拠は？",
   "choices": [
    "kingaku を Kouka[i] 倍するため",
    "その硬貨で払えた分を除いた、まだ払っていない残りの金額にするため",
    "硬貨の枚数を数えるため",
    "最後に1円玉を使うため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "500円玉の枚数は？",
    "choices": [
     "373",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "500円玉を使った後の残りの金額は？",
    "choices": [
     "1373",
     "373",
     "3"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "% は余り。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kouka = [500, 100, 50, 10, 5, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kingaku = 1873</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>maisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kouka) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜maisu = maisu + kingaku ÷ Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿kingaku = kingaku % Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(maisu)</span></pre>"
 },
 {
  "id": "prog-0118",
  "k": [
   "k-alg-greedy-change",
   "s-greedy",
   "s-div-mod",
   "k-dncl-int-div"
  ],
  "pattern": 3,
  "level": 2,
  "format": "number",
  "stem": "694円を、できるだけ少ない枚数の硬貨（500, 100, 50, 10, 5, 1円）で支払う。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 11,
  "unit": "",
  "time": 70,
  "hints": [
   "500円玉は何枚使える？残りは？",
   "÷ が枚数、% が残りの金額。"
  ],
  "explain": "大きい硬貨から順に、÷ で使える枚数、% で残りの金額を求める（貪欲法）。500円×1、100円×1、50円×1、10円×4、1円×4 で合計 11 枚。",
  "traps": {
   "2": {
    "note": "50円以下の硬貨も数えよう。",
    "hypotheses": [
     "途中で止めた"
    ]
   },
   "12": {
    "note": "各硬貨の枚数を数え直そう。",
    "hypotheses": [
     "計算ミス"
    ]
   },
   "5": {
    "note": "硬貨の種類の数ではなく枚数。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "kingaku = kingaku % Kouka[i] とする根拠は？",
   "choices": [
    "最後に1円玉を使うため",
    "その硬貨で払えた分を除いた、まだ払っていない残りの金額にするため",
    "kingaku を Kouka[i] 倍するため",
    "硬貨の枚数を数えるため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "500円玉の枚数は？",
    "choices": [
     "194",
     "1",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "500円玉を使った後の残りの金額は？",
    "choices": [
     "194",
     "1"
    ],
    "answer": 0,
    "cause": "calc",
    "fix": "% は余り。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kouka = [500, 100, 50, 10, 5, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kingaku = 694</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>maisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kouka) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜maisu = maisu + kingaku ÷ Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿kingaku = kingaku % Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(maisu)</span></pre>"
 },
 {
  "id": "prog-0119",
  "k": [
   "k-alg-greedy-change",
   "s-greedy",
   "s-div-mod",
   "k-dncl-int-div"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "2999円を、できるだけ少ない枚数の硬貨（500, 100, 50, 10, 5, 1円）で支払う。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 19,
  "unit": "",
  "time": 70,
  "hints": [
   "500円玉は何枚使える？残りは？",
   "÷ が枚数、% が残りの金額。"
  ],
  "explain": "大きい硬貨から順に、÷ で使える枚数、% で残りの金額を求める（貪欲法）。500円×5、100円×4、50円×1、10円×4、5円×1、1円×4 で合計 19 枚。",
  "traps": {
   "9": {
    "note": "50円以下の硬貨も数えよう。",
    "hypotheses": [
     "途中で止めた"
    ]
   },
   "20": {
    "note": "各硬貨の枚数を数え直そう。",
    "hypotheses": [
     "計算ミス"
    ]
   },
   "6": {
    "note": "硬貨の種類の数ではなく枚数。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "kingaku = kingaku % Kouka[i] とする根拠は？",
   "choices": [
    "硬貨の枚数を数えるため",
    "kingaku を Kouka[i] 倍するため",
    "最後に1円玉を使うため",
    "その硬貨で払えた分を除いた、まだ払っていない残りの金額にするため"
   ],
   "answer": 3
  },
  "steps": [
   {
    "q": "500円玉の枚数は？",
    "choices": [
     "499",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "500円玉を使った後の残りの金額は？",
    "choices": [
     "2499",
     "499",
     "5"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "% は余り。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kouka = [500, 100, 50, 10, 5, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kingaku = 2999</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>maisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kouka) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜maisu = maisu + kingaku ÷ Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿kingaku = kingaku % Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(maisu)</span></pre>"
 },
 {
  "id": "prog-0120",
  "k": [
   "k-alg-greedy-change",
   "s-div-mod",
   "c-dncl-fill",
   "s-update-state"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "金額 kingaku を、できるだけ少ない枚数の硬貨で支払うときの枚数を求める。空欄［ア］に入る式を選べ（1873円なら12枚）。",
  "choices": [
   "<code>kingaku ÷ Kouka[i]</code>",
   "<code>kingaku % Kouka[i]</code>",
   "<code>Kouka[i] % kingaku</code>",
   "<code>kingaku - Kouka[i]</code>"
  ],
  "answer": 1,
  "time": 60,
  "hints": [
   "1873 を 500 で払った後の残りは？",
   "残り＝割り算の余り。"
  ],
  "explain": "その硬貨を kingaku ÷ Kouka[i] 枚使ったら、残りは kingaku % Kouka[i]（＝ kingaku − 枚数×硬貨の額）。1873 → 500×3, 100×3, 50×1, 10×2, 1×3 で12枚。",
  "traps": {
   "①": {
    "note": "残りの金額ではなく枚数を入れてしまう（表示 3）。",
    "hypotheses": [
     "÷ と % の取り違え"
    ]
   },
   "③": {
    "note": "割る数と割られる数が逆（表示 22）。",
    "hypotheses": [
     "% の順序の誤り"
    ]
   },
   "④": {
    "note": "1枚分しか引かない。何枚使っても1枚分だけ減る（表示 1613）。",
    "hypotheses": [
     "使った枚数分を引いていない"
    ]
   }
  },
  "why": {
   "q": "% で残りが求まる根拠は？",
   "choices": [
    "÷ と % は同じ値になるから",
    "kingaku = Kouka[i] × 枚数 + 余り なので、払えなかった分は余りになるから",
    "% は硬貨の額を引く演算だから",
    "余りは必ず1円玉で払うから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1873 % 500 は？",
    "choices": [
     "1373",
     "373",
     "3"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "1873 = 500×3 + 373。"
   },
   {
    "q": "その次に使う硬貨は？",
    "choices": [
     "500円",
     "100円",
     "50円"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "Kouka の順に使う。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kouka = [500, 100, 50, 10, 5, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kingaku = 1873</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>maisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kouka) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜maisu = maisu + kingaku ÷ Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿kingaku = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(maisu)</span></pre>"
 },
 {
  "id": "prog-0121",
  "k": [
   "s-greedy",
   "k-alg-greedy-change",
   "c-algorithm-use",
   "k-exhaustive-search"
  ],
  "pattern": 15,
  "level": 3,
  "format": "choice",
  "stem": "ある国の硬貨は 6, 4, 1 の3種類である。8 を支払うとき、次のプログラム（大きい硬貨から使う方法）は 3 と表示する。これについて正しい説明を選べ。",
  "choices": [
   "大きい硬貨から使う方法は、どんな硬貨の組合せでも必ず最少枚数になる",
   "4 を2枚使えば2枚で済むので、この方法は最少枚数を求めていない。全通りを調べる方法なら2枚が見つかる",
   "8 は 6 で割り切れないので、支払うことができない",
   "プログラムの ÷ と % が逆なので3枚になった"
  ],
  "answer": 1,
  "time": 90,
  "hints": [
   "6 を使わない組合せを考えてみよう。",
   "4 を何枚使える？"
  ],
  "explain": "大きい方から選ぶ（貪欲法）と 6+1+1 の3枚。しかし 4+4 なら2枚。日本の硬貨（500,100,50,10,5,1）では貪欲法で最少になるが、硬貨の種類によっては最少にならない。全通りを調べると最少は2枚。",
  "traps": {
   "①": {
    "note": "6+1+1 の3枚より 4+4 の2枚が少ない。",
    "hypotheses": [
     "貪欲法の過信"
    ]
   },
   "③": {
    "note": "1 の硬貨があるので必ず支払える。",
    "hypotheses": [
     "問題の読み違い"
    ]
   },
   "④": {
    "note": "÷（枚数）と % （残り）の使い方は正しい。手順そのものの性質。",
    "hypotheses": [
     "原因の取り違え"
    ]
   }
  },
  "why": {
   "q": "この方法が最少にならない根拠は？",
   "choices": [
    "硬貨の配列が大きい順でないから",
    "最初に大きい 6 を選ぶと、残り 2 を 1 で払うしかなく、4+4 の組合せを試さないから",
    "÷ で小数点以下が切り捨てられるから",
    "1 の硬貨が多すぎるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "このプログラムで使う硬貨の内訳は？",
    "choices": [
     "6 を1枚、4 を1枚",
     "6 を1枚、1 を2枚",
     "4 を2枚"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "6 で払った残り 2 は 4 では払えない。"
   },
   {
    "q": "8 を払う最少枚数は？",
    "choices": [
     "1",
     "2",
     "3"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "4+4。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kouka = [6, 4, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kingaku = 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>maisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜maisu = maisu + kingaku ÷ Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿kingaku = kingaku % Kouka[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(maisu)</span></pre>"
 },
 {
  "id": "prog-0122",
  "k": [
   "k-dhondt",
   "s-dhondt",
   "s-max-min",
   "c-procedure-to-program"
  ],
  "pattern": 3,
  "level": 2,
  "format": "choice",
  "stem": "3つの党（番号0〜2）の得票数が配列 Tokuhyo にある。議席 6 をドント方式（各党の得票数を「すでに得た議席数＋1」で割った値が最も大きい党に1議席ずつ与える）で配分する。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "[2, 3, 1]",
   "[3, 2, 1]",
   "[3, 3, 0]",
   "[4, 1, 1]"
  ],
  "answer": 1,
  "time": 120,
  "hints": [
   "1議席目はどの党？2議席目は？と順に決める。",
   "割る数は「その党がすでに得た議席数＋1」。"
  ],
  "explain": "得票数を 1, 2, 3, 4 で割った値は<br>党0: 1200, 600, 400, 300<br>党1: 900, 450, 300, 225<br>党2: 400, 200, 133.3, 100<br>大きい順に 6 個とると、各党の議席は [3, 2, 1]。プログラムは1議席ごとに Tokuhyo[i] / (Giseki[i] + 1) が最大の党を選んでいる。",
  "traps": {
   "①": {
    "note": "各回で、得票数 ÷（議席数＋1）の値を3党分並べて、最大の党を確認しよう。",
    "hypotheses": [
     "割る数を Giseki[i] にした（+1 を忘れた）"
    ]
   },
   "③": {
    "note": "各回で、得票数 ÷（議席数＋1）の値を3党分並べて、最大の党を確認しよう。",
    "hypotheses": [
     "途中の商の比較を誤った"
    ]
   },
   "④": {
    "note": "各回で、得票数 ÷（議席数＋1）の値を3党分並べて、最大の党を確認しよう。",
    "hypotheses": [
     "最大の商の判定を1回取り違えた"
    ]
   }
  },
  "why": {
   "q": "Giseki[i] + 1 で割る根拠は？",
   "choices": [
    "議席数が多い党を優先するため",
    "次に1議席与えたとき、その党の1議席あたりの得票がいくらになるかを比べるため",
    "Giseki[i] が0のとき割り算できないのを避けるためだけ",
    "得票数を議席数で平均するため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1議席目を得る党は？",
    "choices": [
     "党2",
     "党0",
     "党1"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "最初は全党 ÷1 で比べる。"
   },
   {
    "q": "党0が1議席を得た後、党0の比べる値は？",
    "choices": [
     "400",
     "600",
     "1200"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷(1+1)。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Tokuhyo = [1200, 900, 400]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Giseki = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>k を 1 から 6 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜saidai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜bango = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜i を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜atai = Tokuhyo[i] / (Giseki[i] + 1)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし atai &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜saidai = atai</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜⎿⎿bango = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿Giseki[bango] = Giseki[bango] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(Giseki)</span></pre>"
 },
 {
  "id": "prog-0123",
  "k": [
   "k-dhondt",
   "s-dhondt",
   "s-max-min",
   "c-procedure-to-program"
  ],
  "pattern": 14,
  "level": 3,
  "format": "choice",
  "stem": "3つの党（番号0〜2）の得票数が配列 Tokuhyo にある。議席 7 をドント方式（各党の得票数を「すでに得た議席数＋1」で割った値が最も大きい党に1議席ずつ与える）で配分する。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "[4, 2, 1]",
   "[3, 3, 1]",
   "[5, 1, 1]",
   "[4, 3, 0]"
  ],
  "answer": 0,
  "time": 120,
  "hints": [
   "1議席目はどの党？2議席目は？と順に決める。",
   "割る数は「その党がすでに得た議席数＋1」。"
  ],
  "explain": "得票数を 1, 2, 3, 4 で割った値は<br>党0: 5100, 2550, 1700, 1275<br>党1: 2900, 1450, 966.7, 725<br>党2: 1700, 850, 566.7, 425<br>大きい順に 7 個とると、各党の議席は [4, 2, 1]。プログラムは1議席ごとに Tokuhyo[i] / (Giseki[i] + 1) が最大の党を選んでいる。",
  "traps": {
   "②": {
    "note": "各回で、得票数 ÷（議席数＋1）の値を3党分並べて、最大の党を確認しよう。",
    "hypotheses": [
     "割る数を Giseki[i] にした（+1 を忘れた）"
    ]
   },
   "③": {
    "note": "各回で、得票数 ÷（議席数＋1）の値を3党分並べて、最大の党を確認しよう。",
    "hypotheses": [
     "最大の商の判定を1回取り違えた"
    ]
   },
   "④": {
    "note": "各回で、得票数 ÷（議席数＋1）の値を3党分並べて、最大の党を確認しよう。",
    "hypotheses": [
     "途中の商の比較を誤った"
    ]
   }
  },
  "why": {
   "q": "Giseki[i] + 1 で割る根拠は？",
   "choices": [
    "得票数を議席数で平均するため",
    "次に1議席与えたとき、その党の1議席あたりの得票がいくらになるかを比べるため",
    "議席数が多い党を優先するため",
    "Giseki[i] が0のとき割り算できないのを避けるためだけ"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1議席目を得る党は？",
    "choices": [
     "党2",
     "党0",
     "党1"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "最初は全党 ÷1 で比べる。"
   },
   {
    "q": "党0が1議席を得た後、党0の比べる値は？",
    "choices": [
     "1700",
     "2550",
     "5100"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷(1+1)。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Tokuhyo = [5100, 2900, 1700]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Giseki = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>k を 1 から 7 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜saidai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜bango = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜i を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜atai = Tokuhyo[i] / (Giseki[i] + 1)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし atai &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜saidai = atai</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜⎿⎿bango = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿Giseki[bango] = Giseki[bango] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(Giseki)</span></pre>"
 },
 {
  "id": "prog-0124",
  "k": [
   "k-route-problem",
   "s-index-as-value",
   "k-py-2d-array",
   "s-shortest-route"
  ],
  "pattern": 10,
  "level": 2,
  "format": "number",
  "stem": "地点0〜3の間の道のりを2次元配列 Kyori（Kyori[a, b] は地点 a から b への道のり）で表す。配列 Keiro の順に地点をたどるときの道のりの合計を求める。表示される値を答えよ。",
  "answer": 9,
  "unit": "",
  "time": 80,
  "hints": [
   "i=0 のとき Kyori[Keiro[0], Keiro[1]] は Kyori[0, 1]。",
   "区間ごとの道のりを足す。"
  ],
  "explain": "Keiro[i] と Keiro[i+1] が「今の地点」と「次の地点」。0→1 が 4、1→2 が 3、2→3 が 2 で 9。直接 0→3 は 7 なので、この経路より短い。",
  "traps": {
   "6": {
    "note": "Keiro の値（0+1+2+3）を足していないか。",
    "hypotheses": [
     "添字と値の混同"
    ]
   },
   "13": {
    "note": "2→3 は 2。Kyori[2, 3] を確認。",
    "hypotheses": [
     "表の読み違い"
    ]
   },
   "7": {
    "note": "直接 0→3 の道のり。経路の順にたどる。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "Kyori[Keiro[i], Keiro[i + 1]] を使う根拠は？",
   "choices": [
    "Keiro の値を足すため",
    "経路の i 番目の地点から i+1 番目の地点までの道のりを、地点番号を添字にして取り出すため",
    "Kyori[i, i+1] と同じ意味だから",
    "地点の番号が距離を表すから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=1 のとき足す値は？",
    "choices": [
     "6",
     "3",
     "9"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Kyori[1, 2]。"
   },
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "2",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "4地点の間は3区間。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kyori = [[0, 4, 9, 7], [4, 0, 3, 6], [9, 3, 0, 2], [7, 6, 2, 0]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Keiro = [0, 1, 2, 3]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Keiro) - 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿goukei = goukei + Kyori[Keiro[i], Keiro[i + 1]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(goukei)</span></pre>"
 },
 {
  "id": "prog-0125",
  "k": [
   "k-route-problem",
   "s-greedy",
   "c-algorithm-use",
   "k-exhaustive-search"
  ],
  "pattern": 15,
  "level": 3,
  "format": "choice",
  "stem": "地点0から出発し、地点1〜3をすべて1回ずつ訪れて地点0に戻る。次のプログラムは「まだ訪れていない地点のうち、今いる地点から最も近い地点へ進む」方法で道のりの合計を求め、22 と表示する。正しい説明を選べ。",
  "choices": [
   "最も近い地点へ進み続けるので、この方法の22が必ず最短である",
   "Mada[i] == 1 の条件を除けば最短が求まる",
   "地点の数が4つなら、どの順に回っても道のりは同じ",
   "全通りを調べると 0→1→2→3→0 などで20になり、この方法は最短を求めるとは限らない"
  ],
  "answer": 3,
  "time": 120,
  "hints": [
   "プログラムがたどる順番を書き出そう。",
   "0→1→2→3→0 の道のりは？"
  ],
  "explain": "このプログラムは 0→1（2）→3（3）→2（8）→0（9）で22。全6通りを調べると最短は20（0→1→2→3→0：2+6+8+4、またはその逆順）。近い所から選ぶ方法は速いが、最短になるとは限らない。",
  "traps": {
   "①": {
    "note": "最後に遠い 2→0（9）を通ることになる。全通りなら20。",
    "hypotheses": [
     "貪欲法の過信"
    ]
   },
   "②": {
    "note": "訪れた地点に戻ってしまう。",
    "hypotheses": [
     "条件の役割の誤解"
    ]
   },
   "③": {
    "note": "順番によって 20 や 22 と変わる。",
    "hypotheses": [
     "経路の違いの無視"
    ]
   }
  },
  "why": {
   "q": "この方法で最短にならない根拠は？",
   "choices": [
    "tsugi の初期値が −1 だから",
    "目先の最短の地点を選ぶと、最後に遠い区間（2→0）を通らざるを得なくなるから",
    "Kyori が対称でないから",
    "地点0に戻る区間を足していないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "地点0から最初に進む地点は？",
    "choices": [
     "地点2",
     "地点1",
     "地点3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "Kyori[0, 1]=2 が最小。"
   },
   {
    "q": "0→1→2→3→0 の合計は？",
    "choices": [
     "19",
     "20",
     "22"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "2+6+8+4。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kyori = [[0, 2, 9, 4], [2, 0, 6, 3], [9, 6, 0, 8], [4, 3, 8, 0]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Mada = [0, 1, 1, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>ima = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>k を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜tsugi = -1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜i を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Mada[i] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜もし tsugi == -1 or Kyori[ima, i] &lt; Kyori[ima, tsugi] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜⎿⎿⎿tsugi = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜goukei = goukei + Kyori[ima, tsugi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜Mada[tsugi] = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>⎿ima = tsugi</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>goukei = goukei + Kyori[ima, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>表示する(goukei)</span></pre>"
 },
 {
  "id": "prog-0126",
  "k": [
   "s-index-ref",
   "k-array-index",
   "s-trace-vars"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 19,
  "unit": "",
  "time": 80,
  "hints": [
   "i がとる値を書き出す。",
   "その添字の要素を足す。"
  ],
  "explain": "i は 0, 2, 4 と変わるので A[0]+A[2]+A[4] = 6+8+5 = 19（添字が偶数の要素の和）。",
  "traps": {
   "4": {
    "note": "i は 0 から始まる。",
    "hypotheses": [
     "開始値を1と考えた（1始まり）"
    ]
   },
   "14": {
    "note": "終了値 4 も含む。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   },
   "6": {
    "note": "足すのは添字 i ではなく要素 A[i]。",
    "hypotheses": [
     "添字と値の混同"
    ]
   }
  },
  "why": {
   "q": "足されるのが A[0], A[2], A[4] である根拠は？",
   "choices": [
    "A の値が偶数のものだけ足すから",
    "i が 0 から 2 ずつ増え、4 を超えるまで繰り返すから",
    "i は 1 から始まるから",
    "要素数が5だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i がとる値は？",
    "choices": [
     "2, 4",
     "0, 2, 4",
     "0, 2"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "終了値 4 も含む。"
   },
   {
    "q": "A[2] の値は？",
    "choices": [
     "1",
     "8",
     "3"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字0から数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [6, 3, 8, 1, 5]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>s = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 4 まで 2 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿s = s + A[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(s)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0127",
  "k": [
   "s-index-as-value",
   "k-array-index",
   "c-dncl-trace"
  ],
  "pattern": 13,
  "level": 3,
  "format": "number",
  "stem": "配列 Narabi は、生徒の番号を背の順に並べたものである。配列 Shincho[k] は番号 k の生徒の身長である。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 22,
  "unit": "",
  "time": 80,
  "hints": [
   "まず Narabi[4] と Narabi[0] を求める。",
   "その値を添字にして Shincho を読む。"
  ],
  "explain": "Narabi[4]=1、Narabi[0]=2 なので Shincho[1] − Shincho[2] = 171 − 149 = 22（最も高い人と低い人の差）。",
  "traps": {
   "2": {
    "note": "Narabi を通さずに読んでいる。",
    "hypotheses": [
     "値を添字に使うことを見落とした"
    ]
   },
   "-1": {
    "note": "答えるのは身長の差。",
    "hypotheses": [
     "番号の差と身長の差の混同"
    ]
   },
   "7": {
    "note": "最後の要素の添字は 要素数−1。",
    "hypotheses": [
     "添字を1始まりで考えた"
    ]
   }
  },
  "why": {
   "q": "Shincho[Narabi[4]] が最も背の高い人の身長になる根拠は？",
   "choices": [
    "Narabi[4] が身長を表すから",
    "Narabi の最後には背の順で最後の人の番号が入っており、その番号を Shincho の添字に使うから",
    "Shincho の添字4が最大だから",
    "配列は自動で並べ替えられるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Narabi[4] の値は？",
    "choices": [
     "3",
     "1",
     "4"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字4は最後の要素。"
   },
   {
    "q": "Shincho[1] の値は？",
    "choices": [
     "149",
     "171",
     "158"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字0から数える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Shincho = [158, 171, 149, 165, 160]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Narabi = [2, 0, 4, 3, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>sa = Shincho[Narabi[4]] - Shincho[Narabi[0]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>表示する(sa)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0128",
  "k": [
   "s-trace-vars",
   "k-array-index",
   "s-update-state"
  ],
  "pattern": 5,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "13",
   "8",
   "0",
   "5"
  ],
  "answer": 1,
  "time": 80,
  "hints": [
   "i=2 から順に A[i] を埋めていく。",
   "前に計算した値を使う。"
  ],
  "explain": "A[2]=1+1=2、A[3]=2+1=3、A[4]=3+2=5、A[5]=5+3=8。前の2つの和（フィボナッチ数列）。",
  "traps": {
   "①": {
    "note": "1つ先まで計算していないか。",
    "hypotheses": [
     "回数の1ずれ"
    ]
   },
   "③": {
    "note": "A[5] も計算される。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   },
   "④": {
    "note": "足すのは A[i−2]。",
    "hypotheses": [
     "前の2つの和を前の値+1と読み違えた"
    ]
   }
  },
  "why": {
   "q": "A[3] の計算に A[2]=2 を使える根拠は？",
   "choices": [
    "A は配列なので全要素が同時に計算されるから",
    "A[2] は i=2 の回ですでに書き換えられているから",
    "A[2] は最初から2だから",
    "A[3] の計算では A[2] を使わないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "A[2] に入る値は？",
    "choices": [
     "0",
     "2",
     "1"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "A[1]+A[0]。"
   },
   {
    "q": "A[4] に入る値は？",
    "choices": [
     "4",
     "5",
     "3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "A[3]+A[2]=3+2。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [1, 1, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 2 から 5 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>⎿A[i] = A[i - 1] + A[i - 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>表示する(A[5])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0129",
  "k": [
   "k-dncl-int-div",
   "s-div-mod",
   "s-trace-vars"
  ],
  "pattern": 13,
  "level": 2,
  "format": "choice",
  "stem": "10進数を2進数の各桁に分解する次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "\"1011\"",
   "\"1101\"",
   "\"0136\"",
   "\"1110\""
  ],
  "answer": 1,
  "time": 80,
  "hints": [
   "余りが出る順番と、つなぐ位置（前か後ろか）に注意。",
   "13 = 8 + 4 + 1。"
  ],
  "explain": "n % 2 で最下位の桁、n ÷ 2 で1桁右へずらす。13→余り1、6→0、3→1、1→1。余りを前につないでいくので \"1101\"（13 = 8+4+1）。",
  "traps": {
   "①": {
    "note": "余りを後ろにつなぐと桁が逆順になる。",
    "hypotheses": [
     "つなぐ順の逆転"
    ]
   },
   "③": {
    "note": "取り出すのは余り。",
    "hypotheses": [
     "÷ と % の混同"
    ]
   },
   "④": {
    "note": "最下位の桁は 13 % 2 = 1。",
    "hypotheses": [
     "桁の対応の誤り"
    ]
   }
  },
  "why": {
   "q": "余りを kekka の前につなぐ根拠は？",
   "choices": [
    "÷ が右から計算されるから",
    "最初に求まる余りが最下位（一番右）の桁なので、後から求まる上の桁を左に置く必要があるから",
    "文字列は前にしかつなげないから",
    "最初の余りが最上位の桁だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の n % 2 は？",
    "choices": [
     "6",
     "1",
     "0"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "13 = 2×6 + 1。"
   },
   {
    "q": "2回目の n は？",
    "choices": [
     "7",
     "6",
     "3"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "13 ÷ 2 = 6。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 13</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kekka = \"\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>n &gt; 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜kekka = \"\" + 文字(n % 2) + kekka</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿n = n ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kekka)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0130",
  "k": [
   "s-loop-cond",
   "k-while",
   "s-update-state"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "残高 100 から始め、毎月 kaku 円ずつ使う。残高が使う額より少なくなったら使うのをやめる。次のプログラムを実行したとき表示される値（使えた月数）を答えよ。",
  "answer": 6,
  "unit": "",
  "time": 80,
  "hints": [
   "残高の変化を書き出す。",
   "条件 zandaka >= kaku が偽になるのはいつ？"
  ],
  "explain": "100 → 85 → 70 → 55 → 40 → 25 → 10 で6回。残高 10 は 15 より少ないので終了（100 ÷ 15 = 6 と一致）。",
  "traps": {
   "7": {
    "note": "使う額より少なければ使えない。",
    "hypotheses": [
     "残高が0になるまで続くと考えた"
    ]
   }
  },
  "why": {
   "q": "6 回で終わる根拠は？",
   "choices": [
    "tsuki は6までしか増えないから",
    "6回使うと残高が10になり、10 >= 15 が偽になって繰り返しを抜けるから",
    "100 は 15 で割り切れないから",
    "残高が0になるまで続くから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "3回使った後の残高は？",
    "choices": [
     "70",
     "55",
     "45"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "100−15×3。"
   },
   {
    "q": "残高 10 のとき条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "10 >= 15 は偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>zandaka = 100</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaku = 15</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>tsuki = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>zandaka &gt;= kaku の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜zandaka = zandaka - kaku</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿tsuki = tsuki + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(tsuki)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0131",
  "k": [
   "s-nested-loop",
   "k-py-nested-for",
   "k-pat-accumulator"
  ],
  "pattern": 10,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ（Hyo[i, j] は i 行 j 列の要素）。",
  "answer": 34,
  "unit": "",
  "time": 80,
  "hints": [
   "i ごとに足す要素を書き出す。",
   "j の終了値が i で変わる。"
  ],
  "explain": "j は 0〜i なので、i=0: 1、i=1: 4+5、i=2: 7+8+9。合計 34（対角線を含む左下の三角形）。",
  "traps": {
   "45": {
    "note": "j の終了値は i。",
    "hypotheses": [
     "内側の範囲が i で変わることを見落とした"
    ]
   },
   "26": {
    "note": "Hyo[i, j] は i 行 j 列。",
    "hypotheses": [
     "行と列の取り違え"
    ]
   }
  },
  "why": {
   "q": "足される要素が左下の三角形になる根拠は？",
   "choices": [
    "i と j が同時に増えるから",
    "各行 i で、列 j を 0 から i までしか動かさないから",
    "Hyo が対称だから",
    "j は常に 0 から 2 まで動くから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=1 のとき足される要素は？",
    "choices": [
     "4, 5, 6",
     "4 と 5",
     "2 と 5"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "j=0, 1。"
   },
   {
    "q": "内側の繰り返しの合計回数は？",
    "choices": [
     "3",
     "6",
     "9"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "1+2+3。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Hyo = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>s = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜j を 0 から i まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿s = s + Hyo[i, j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(s)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0132",
  "k": [
   "s-max-min",
   "k-pat-max-min",
   "s-trace-vars"
  ],
  "pattern": 3,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したとき、(05) が実行される回数を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 80,
  "hints": [
   "saidai の値を書き出しながら、各要素と比べる。",
   "比べる相手はそのときの saidai。"
  ],
  "explain": "更新されるのは 9（>4）、11（>9）、15（>11）の3回。2 と 7 はそのときの saidai より小さい。表示は 15。",
  "traps": {
   "5": {
    "note": "条件が真のときだけ実行される。",
    "hypotheses": [
     "繰り返し回数と更新回数の混同"
    ]
   },
   "15": {
    "note": "答えるのは回数。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "7 のとき更新されない根拠は？",
   "choices": [
    "7 は Data[0] より大きいから",
    "そのときの saidai は 11 で、7 > 11 は偽だから",
    "7 は奇数だから",
    "7 は最後の要素ではないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=3 の判定の直前の saidai は？",
    "choices": [
     "11",
     "9",
     "4"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "4→9 と更新済み。"
   },
   {
    "q": "i=4（値7）で条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "7 > 11 は偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [4, 9, 2, 11, 7, 15]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>saidai = Data[0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 1 から 5 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Data[i] &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿saidai = Data[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(saidai)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0133",
  "k": [
   "s-accumulate",
   "k-pat-accumulator",
   "s-update-state"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "預金に毎年 rishi ％の利息が付く。利息は1円未満を切り捨てる。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 10927,
  "unit": "",
  "time": 80,
  "hints": [
   "毎年、その時点の zandaka で利息を計算する。",
   "* と ÷ は左から順に。"
  ],
  "explain": "1年目: 10000×3÷100=300 → 10300。2年目: 10300×3÷100=309 → 10609。3年目: 10609×3÷100=318（318.27 を切り捨て）→ 10927。利息に利息が付く（複利）。",
  "traps": {
   "10900": {
    "note": "利息は毎年の残高に対して付く。",
    "hypotheses": [
     "毎年元の額で計算した（単利）"
    ]
   },
   "10000": {
    "note": "* と ÷ は左から計算。",
    "hypotheses": [
     "計算の順序の誤り（3÷100=0）"
    ]
   },
   "10928": {
    "note": "1円未満は切り捨て。",
    "hypotheses": [
     "四捨五入と混同"
    ]
   }
  },
  "why": {
   "q": "2年目の利息が300より多い根拠は？",
   "choices": [
    "÷ が切り上げだから",
    "2年目は利息を含んだ 10300 円に対して利息を計算するから",
    "利率が毎年上がるから",
    "nen を掛けているから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1年目の後の zandaka は？",
    "choices": [
     "10030",
     "10300",
     "10003"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "10000×3÷100=300。"
   },
   {
    "q": "3年目の利息は？",
    "choices": [
     "319",
     "318",
     "300"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "10609×3=31827、÷100=318。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>zandaka = 10000</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>rishi = 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>nen を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿zandaka = zandaka + zandaka * rishi ÷ 100</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(zandaka)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0134",
  "k": [
   "s-branch-cond",
   "k-if",
   "s-trace-vars"
  ],
  "pattern": 3,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 2,
  "unit": "",
  "time": 80,
  "hints": [
   "1つ目の もし の結果の x で、2つ目の もし を判定する。",
   "2つの もし は別々の文。"
  ],
  "explain": "7 は奇数なので x = 7×3+1 = 22。次に 22 > 20 なので x = 2。2つ目の もし は1つ目と独立に必ず判定される。",
  "traps": {
   "22": {
    "note": "2つ目の もし も判定される。",
    "hypotheses": [
     "2つ目の もし を実行しないと考えた"
    ]
   },
   "8": {
    "note": "* が + より先。",
    "hypotheses": [
     "優先順位の誤り"
    ]
   },
   "3": {
    "note": "7 は奇数。% 2 == 0 は偽。",
    "hypotheses": [
     "偶奇の判定ミス"
    ]
   }
  },
  "why": {
   "q": "2つ目の条件を判定する根拠は？",
   "choices": [
    "そうでなければ の続きだから",
    "2つ目の もし は1つ目の分岐の外にある別の文で、必ず実行されるから",
    "1つ目が偽だったから",
    "x が奇数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1つ目の分岐の後の x は？",
    "choices": [
     "21",
     "22",
     "3"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "奇数なので そうでなければ の中。"
   },
   {
    "q": "2つ目の条件 x > 20 は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "22 > 20。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>x = 7</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし x % 2 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜x = x ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿x = x * 3 + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>もし x &gt; 20 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿x = x - 20</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(x)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0135",
  "k": [
   "k-pat-counting",
   "s-index-as-value",
   "c-array-aggregate"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "配列 Ji は「生徒が借りた本のジャンル番号（0〜2）」、配列 Name はジャンル名である。最も多く借りられたジャンル名を表示する。表示を選べ。",
  "choices": [
   "小説",
   "図鑑",
   "まんが"
  ],
  "answer": 2,
  "time": 80,
  "hints": [
   "ジャンル番号ごとに数える。",
   "m は値ではなく位置（ジャンル番号）。"
  ],
  "explain": "Kosu = [2, 4, 5]。最大は Kosu[2]=5 なので m=2、Name[2] = \"まんが\"。値（ジャンル番号）を添字にして数え、最大の位置 m を添字にして名前を取り出している。",
  "traps": {
   "①": {
    "note": "最も多いものを探す。",
    "hypotheses": [
     "最大と最小の取り違え"
    ]
   },
   "②": {
    "note": "1 は4冊、2 は5冊。数え直そう。",
    "hypotheses": [
     "数え落とし"
    ]
   }
  },
  "why": {
   "q": "Name[m] でジャンル名が取り出せる根拠は？",
   "choices": [
    "Name は冊数順に並んでいるから",
    "m は最も多いジャンルの番号で、Name の添字がジャンル番号に対応しているから",
    "m は最も多い冊数だから",
    "Kosu と Name は同じ配列だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Kosu[1] の値は？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "material",
    "fix": "Ji の中の1の個数。"
   },
   {
    "q": "最後の m は？",
    "choices": [
     "5",
     "2",
     "1"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "最大値の位置。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ji = [1, 0, 2, 1, 1, 2, 0, 1, 2, 2, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Name = [\"小説\", \"図鑑\", \"まんが\"]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>Kosu = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Ji) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿Kosu[Ji[i]] = Kosu[Ji[i]] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>m = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>k を 1 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし Kosu[k] &gt; Kosu[m] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿m = k</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>表示する(Name[m])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0136",
  "k": [
   "k-dncl-int-div",
   "s-div-mod",
   "k-arith-op"
  ],
  "pattern": 9,
  "level": 2,
  "format": "number",
  "stem": "生徒 ninzu 人を、1台に teiin 人まで乗れる車に乗せる。必要な台数を求める次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 5,
  "unit": "",
  "time": 80,
  "hints": [
   "38 ÷ 8 と 38 % 8 を計算。",
   "余りがあると何が必要？"
  ],
  "explain": "38 ÷ 8 = 4（商）、38 % 8 = 6 で余りの6人が乗る車がもう1台必要なので 5台。割り切れないときだけ +1 する（切り上げ）。",
  "traps": {
   "4": {
    "note": "余りがあるときに +1。",
    "hypotheses": [
     "条件の向きの誤り"
    ]
   },
   "10": {
    "note": "余りが何人でも1台。",
    "hypotheses": [
     "余りの人数を台数に足した"
    ]
   }
  },
  "why": {
   "q": "余りがあるとき +1 する根拠は？",
   "choices": [
    "定員を1人増やすため",
    "余った人数を乗せる車がもう1台必要だから",
    "÷ が切り捨てで1台減るのを常に補うため",
    "余りの人数分だけ台数を増やすため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "38 ÷ 8 は？",
    "choices": [
     "5",
     "4",
     "4.75"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "38 % 8 は？",
    "choices": [
     "2",
     "6",
     "4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "38 = 8×4 + 6。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>ninzu = 38</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>teiin = 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>daisu = ninzu ÷ teiin</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>もし ninzu % teiin != 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿daisu = daisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(daisu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0137",
  "k": [
   "k-pat-swap-temp",
   "k-array-index",
   "s-trace-vars"
  ],
  "pattern": 3,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "[3, 5, 5]",
   "[7, 3, 5]",
   "[3, 5, 7]",
   "[3, 7, 5]"
  ],
  "answer": 2,
  "time": 80,
  "hints": [
   "1つ目の比較の結果を A に反映してから2つ目を比べる。",
   "3 > 7 は真？偽？"
  ],
  "explain": "1つ目: 3 > 7 は偽で変化なし。2つ目: 7 > 5 は真で交換し [3, 5, 7]。隣どうしを順に比べて大きい方を右へ送る（バブルソートの1回目の通過）。",
  "traps": {
   "①": {
    "note": "t に避難させた値を入れる。",
    "hypotheses": [
     "一時変数を使わずに上書きした"
    ]
   },
   "②": {
    "note": "3 > 7 は偽。",
    "hypotheses": [
     "1つ目の条件の誤読"
    ]
   },
   "④": {
    "note": "左が大きいときに交換。",
    "hypotheses": [
     "不等号の向きの誤り"
    ]
   }
  },
  "why": {
   "q": "2つ目の比較に 7 と 5 を使う根拠は？",
   "choices": [
    "2つ目は元の配列で比べるから",
    "1つ目で交換が起きなかったので A[1] は 7 のままだから",
    "A[1] は必ず最大値になるから",
    "A[2] は先に書き換わるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1つ目の条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "3 > 7 は偽。"
   },
   {
    "q": "2つ目の後の A[2] は？",
    "choices": [
     "3",
     "7",
     "5"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "交換して7が右へ。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [3, 7, 5]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし A[0] &gt; A[1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜t = A[0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜A[0] = A[1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿A[1] = t</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>もし A[1] &gt; A[2] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜t = A[1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜A[1] = A[2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿A[2] = t</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>表示する(A)</span></pre>",
  "sim": "prog-sort"
 },
 {
  "id": "prog-0138",
  "k": [
   "s-loop-count",
   "k-dncl-loop",
   "c-dncl-trace"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "次のプログラムを実行したとき、(04) が実行される回数を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 80,
  "hints": [
   "3の倍数と4の倍数の個数を求める。",
   "両方に当てはまる数は1回だけ数える。"
  ],
  "explain": "3の倍数 6個（3〜18）、4の倍数 5個（4〜20）、両方（12の倍数）1個。6+5−1 = 10。or なので重なりを2回数えない。",
  "traps": {
   "1": {
    "note": "or はどちらか一方で真。",
    "hypotheses": [
     "or と and の混同"
    ]
   },
   "9": {
    "note": "20（4の倍数）も含む。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   },
   "11": {
    "note": "12 を2回数えていないか。",
    "hypotheses": [
     "重複の数え方"
    ]
   },
   "20": {
    "note": "(04) は条件が真のときだけ。",
    "hypotheses": [
     "判定回数との混同"
    ]
   }
  },
  "why": {
   "q": "12 が1回だけ数えられる根拠は？",
   "choices": [
    "or は両方真だと偽になるから",
    "12 のときも (03) の判定は1回で、or が真なら (04) を1回実行するだけだから",
    "12 は 3 の倍数として数え、4 の倍数としては数えないと決めてあるから",
    "i は12を飛ばすから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1〜20 の3の倍数の個数は？",
    "choices": [
     "5",
     "6",
     "7"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "20÷3=6。"
   },
   {
    "q": "両方の倍数は？",
    "choices": [
     "なし",
     "12 だけ",
     "12 と 24"
    ],
    "answer": 1,
    "cause": "overlook",
    "fix": "20以下の12の倍数。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 20 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜もし i % 3 == 0 or i % 4 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-loops"
 },
 {
  "id": "prog-0139",
  "k": [
   "k-plus-operator",
   "k-var-type",
   "k-loop"
  ],
  "pattern": 3,
  "level": 1,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "○●○",
   "●○●○",
   "○○●●",
   "○●○●"
  ],
  "answer": 3,
  "time": 80,
  "hints": [
   "i ごとにつなぐ文字を決める。",
   "+ は後ろにつなぐ。"
  ],
  "explain": "i=1:奇数→○、2→●、3→○、4→●。文字列の + は連結なので \"○●○●\"。",
  "traps": {
   "①": {
    "note": "4 も含む。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   },
   "②": {
    "note": "1 % 2 は 1。",
    "hypotheses": [
     "偶奇の判定の逆転"
    ]
   },
   "③": {
    "note": "s + 文字 は後ろにつなぐ。",
    "hypotheses": [
     "つなぐ位置の取り違え"
    ]
   }
  },
  "why": {
   "q": "○ が先頭に来る根拠は？",
   "choices": [
    "s の初期値が ○ だから",
    "i=1 は奇数で i % 2 == 1 が真になり、最初に ○ がつながれるから",
    "○ の方が文字コードが小さいから",
    "i は0から始まるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1 % 2 は？",
    "choices": [
     "2",
     "1",
     "0"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "1 = 2×0 + 1。"
   },
   {
    "q": "つなぐ回数は？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "i=1〜4。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>s = \"\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜もし i % 2 == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜｜s = s + \"○\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿s = s + \"●\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(s)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0140",
  "k": [
   "k-sim-deterministic-program",
   "s-update-state",
   "k-loop"
  ],
  "pattern": 12,
  "level": 2,
  "format": "number",
  "stem": "ある池の魚は毎年 1.2 倍に増え（小数点以下は切り捨て）、その後 10 匹を捕獲する。次のプログラムを実行したとき表示される値（魚が 200 匹以上になるまでの年数）を答えよ。",
  "answer": 5,
  "unit": "",
  "time": 80,
  "hints": [
   "1年ごとの sakana を表にする。",
   "判定は各年の初めに行う。"
  ],
  "explain": "sakana は 120 → 134 → 150 → 170 → 194 → 222。194 はまだ 200 未満なので5年目も実行し、222 になって終了。5年。",
  "traps": {
   "3": {
    "note": "毎年10匹減る。",
    "hypotheses": [
     "捕獲を見落とした"
    ]
   },
   "4": {
    "note": "194 はまだ 200 未満。",
    "hypotheses": [
     "終了判定の1ずれ"
    ]
   }
  },
  "why": {
   "q": "5 年になる根拠は？",
   "choices": [
    "捕獲数が10匹だから",
    "4年後は194でまだ条件 sakana < 200 が真なので、5年目の計算後の222で初めて偽になるから",
    "120 の 1.2 倍を5回すると200を超えるから",
    "nen は5までしか増えないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1年目の後の sakana は？",
    "choices": [
     "130",
     "134",
     "144"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "整数(144)−10。"
   },
   {
    "q": "4年目の後の sakana は？",
    "choices": [
     "170",
     "194",
     "222"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "170×1.2=204、−10。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>sakana = 120</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>nen = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>sakana &lt; 200 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜sakana = 整数(sakana * 1.2) - 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿nen = nen + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(nen)</span></pre>",
  "sim": "model-growth"
 },
 {
  "id": "prog-0141",
  "k": [
   "k-linear-search",
   "s-linear-search",
   "k-pat-counting"
  ],
  "pattern": 11,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "1",
   "8",
   "5",
   "4"
  ],
  "answer": 2,
  "time": 80,
  "hints": [
   "8 が見つかるたびに ichi はどうなる？",
   "繰り返しは途中で止まる？"
  ],
  "explain": "途中で止めずに最後まで調べ、見つかるたびに ichi を上書きするので、最後に見つけた位置 5 が残る。最初の位置（1）を求めたいなら、見つけた時点で繰り返しを終える必要がある。",
  "traps": {
   "①": {
    "note": "最初に見つけた後も上書きが続く。",
    "hypotheses": [
     "途中で止まると考えた"
    ]
   },
   "②": {
    "note": "記録するのは位置 i。",
    "hypotheses": [
     "添字と値の混同"
    ]
   },
   "④": {
    "note": "等しいときに記録。",
    "hypotheses": [
     "== と != の混同"
    ]
   }
  },
  "why": {
   "q": "5 が表示される根拠は？",
   "choices": [
    "ichi は最初に見つけた位置を保つから",
    "8 を見つけるたびに ichi を上書きし、最後に見つかったのが添字5だから",
    "8 は最大値だから",
    "要素数が6だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "ichi が更新される回数は？",
    "choices": [
     "6",
     "3",
     "1"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "8 は3個。"
   },
   {
    "q": "繰り返しは途中で止まる？",
    "choices": [
     "止まらない",
     "止まる"
    ],
    "answer": 0,
    "cause": "loop",
    "fix": "for は最後まで回る。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [5, 8, 3, 8, 1, 8]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ichi = -1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Data[i] == 8 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿ichi = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(ichi)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0142",
  "k": [
   "s-trace-vars",
   "k-while",
   "k-pat-while-if-nest"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 8,
  "unit": "",
  "time": 80,
  "hints": [
   "n の値を順に書き出す。",
   "1 になったら終わる。"
  ],
  "explain": "6→3→10→5→16→8→4→2→1。変化は8回。偶数なら半分、奇数なら3倍+1を、1になるまで繰り返す。",
  "traps": {
   "7": {
    "note": "1 になるまで続く。",
    "hypotheses": [
     "終了条件の誤認"
    ]
   },
   "9": {
    "note": "最初の6は数えない（変化の回数）。",
    "hypotheses": [
     "数え方の1ずれ"
    ]
   }
  },
  "why": {
   "q": "kaisu が変化の回数になる根拠は？",
   "choices": [
    "n が偶数のときだけ増やすから",
    "繰り返しの中で n を1回変えるごとに kaisu を1増やしているから",
    "kaisu は n の最大値を表すから",
    "kaisu は n の桁数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "6 の次の n は？",
    "choices": [
     "12",
     "3",
     "19"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "偶数 → ÷2。"
   },
   {
    "q": "5 の次の n は？",
    "choices": [
     "15",
     "16",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "3×5+1。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 6</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>n != 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし n % 2 == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜｜n = n ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜⎿n = 3 * n + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0143",
  "k": [
   "s-boundary-check",
   "k-comparison-op",
   "k-pat-range-judge"
  ],
  "pattern": 7,
  "level": 1,
  "format": "choice",
  "stem": "身長 shincho cm が 120 以上で、かつ 195 以下の人だけ乗れるアトラクションの判定である。次のプログラムに 195 を入力したときの表示を選べ。",
  "choices": [
   "乗れません",
   "何も表示されない",
   "乗れます 乗れません",
   "乗れます"
  ],
  "answer": 0,
  "time": 80,
  "hints": [
   "境界値 195 を条件に代入する。",
   "「以下」は等しい値を含む。"
  ],
  "explain": "195 >= 120 は真、195 < 195 は偽なので and 全体は偽 →「乗れません」。「195 以下」なら shincho <= 195 と書くべきで、このプログラムは境界の 195 cm の人を誤って断ってしまう。",
  "traps": {
   "②": {
    "note": "そうでなければ があるので必ずどちらかが表示される。",
    "hypotheses": [
     "分岐の誤解"
    ]
   },
   "③": {
    "note": "どちらか一方だけが実行される。",
    "hypotheses": [
     "分岐の誤解"
    ]
   },
   "④": {
    "note": "プログラムに書かれているのは < 。195 < 195 は偽。",
    "hypotheses": [
     "書かれている < を「以下」と読み替えた"
    ]
   }
  },
  "why": {
   "q": "「乗れません」になる根拠は？",
   "choices": [
    "and はどちらか一方が真なら真だから",
    "195 < 195 は偽で、and の一方が偽なので全体が偽になるから",
    "195 は120より大きいから",
    "入力が整数でないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "195 < 195 は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "等しいとき < は偽。"
   },
   {
    "q": "「195以下」を表す条件は？",
    "choices": [
     "shincho >= 195",
     "shincho <= 195",
     "shincho < 195"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "以下 = <=。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>shincho = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし shincho &gt;= 120 and shincho &lt; 195 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜表示する(\"乗れます\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿表示する(\"乗れません\")</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0144",
  "k": [
   "k-pat-swap-temp",
   "s-trace-vars",
   "k-loop"
  ],
  "pattern": 13,
  "level": 2,
  "format": "choice",
  "stem": "次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "32 32",
   "5 8",
   "16 32",
   "8 13"
  ],
  "answer": 3,
  "time": 80,
  "hints": [
   "1回ごとの (a, b) を表にする。",
   "a = b の前に和を c に保存している。"
  ],
  "explain": "(a, b) は (1,1) → (1,2) → (2,3) → (3,5) → (5,8) → (8,13)。c に和を入れてから a←b、b←c と1つずつずらす。",
  "traps": {
   "①": {
    "note": "a に古い b を入れてから b を更新。",
    "hypotheses": [
     "代入の順番の入れ替え"
    ]
   },
   "②": {
    "note": "i=1〜5 の5回。",
    "hypotheses": [
     "回数の1ずれ"
    ]
   },
   "③": {
    "note": "この時点の a はすでに書き換わっている。",
    "hypotheses": [
     "c を使わずに計算した"
    ]
   }
  },
  "why": {
   "q": "c を使う根拠は？",
   "choices": [
    "a と b を交換するため",
    "a を b で上書きする前の和を保存しておかないと、b に正しい和を入れられないから",
    "c は表示に使うから",
    "繰り返しの回数を数えるため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の後の (a, b) は？",
    "choices": [
     "(1, 1)",
     "(1, 2)",
     "(2, 1)"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "c=2, a←1, b←2。"
   },
   {
    "q": "3回目の後の b は？",
    "choices": [
     "8",
     "5",
     "3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "(2,3)→(3,5)。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>a = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>b = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 1 から 5 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜c = a + b</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜a = b</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿b = c</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(a, \" \", b)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0145",
  "k": [
   "s-function-io",
   "k-parameter-return",
   "k-pat-array-arg-function"
  ],
  "pattern": 7,
  "level": 2,
  "format": "number",
  "stem": "関数 heikin(X) は配列 X の要素の平均を返す。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 20,
  "unit": "",
  "time": 80,
  "hints": [
   "h = heikin(Ten) の値は？",
   "平均より大きい要素だけ差を足す。"
  ],
  "explain": "平均 h = 75。75 より大きいのは 80 と 90 で、平均との差 5 + 15 = 20。",
  "traps": {
   "-20": {
    "note": "平均より大きい要素。",
    "hypotheses": [
     "不等号の向きの誤り"
    ]
   },
   "170": {
    "note": "足すのは平均との差。",
    "hypotheses": [
     "差ではなく値を足した"
    ]
   }
  },
  "why": {
   "q": "h を繰り返しの前で1回だけ求める根拠は？",
   "choices": [
    "h は最後の要素で決まるから",
    "平均は配列全体で決まり、繰り返しの中で変わらないから",
    "関数は1回しか呼び出せないから",
    "繰り返しの中で関数は使えないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "heikin(Ten) の値は？",
    "choices": [
     "70",
     "75",
     "300"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "300÷4。"
   },
   {
    "q": "差を足す要素は？",
    "choices": [
     "すべて",
     "80 と 90",
     "60 と 70"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "Ten[i] > 75。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [60, 80, 70, 90]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>h = heikin(Ten)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>sa = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Ten) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし Ten[i] &gt; h ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿sa = sa + Ten[i] - h</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(sa)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0146",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-dncl-int-div"
  ],
  "pattern": 11,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。なお、(01) が n = 100 のときは 7 と表示される。",
  "answer": 10,
  "unit": "",
  "time": 80,
  "hints": [
   "n の値を書き出す。",
   "n が 0 になったら終わる。"
  ],
  "explain": "1000→500→250→125→62→31→15→7→3→1→0 の10回。2で割り続けて0になるまでの回数は、2進数の桁数と同じ（1000 は2進数で10桁、100 は7桁）。",
  "traps": {
   "9": {
    "note": "n=1 のときも実行される。",
    "hypotheses": [
     "等号の見落とし"
    ]
   },
   "70": {
    "note": "10倍しても回数は10倍にならない。",
    "hypotheses": [
     "比例すると考えた"
    ]
   },
   "8": {
    "note": "値を最後まで書き出そう。",
    "hypotheses": [
     "途中で止めた"
    ]
   }
  },
  "why": {
   "q": "回数が2進数の桁数と同じになる根拠は？",
   "choices": [
    "÷ は切り上げだから",
    "÷2 は2進数を1桁右にずらす操作で、全部の桁がなくなるまで繰り返すから",
    "1000 が偶数だから",
    "kaisu は n の約数の個数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "n=7 の次は？",
    "choices": [
     "4",
     "3",
     "3.5"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "n=1 のとき条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "1 >= 1。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>n = 1000</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>n &gt;= 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜n = n ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0147",
  "k": [
   "s-nested-loop",
   "k-pat-counting",
   "s-index-ref"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "配列 Data の中で、同じ値の組（i < j で Data[i] == Data[j]）の数を数える。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 80,
  "hints": [
   "値ごとに個数を数える。",
   "3個から2個選ぶ組は何通り？"
  ],
  "explain": "2 が3個（添字0,2,5）で組は3、5 が2個で組は1。合計4。j を i+1 から始めるので、同じ組を2回数えない。",
  "traps": {
   "11": {
    "note": "j は i+1 から。",
    "hypotheses": [
     "重複と自分自身との比較を数えた"
    ]
   }
  },
  "why": {
   "q": "j を i+1 から始める根拠は？",
   "choices": [
    "i と j を同時に増やすため",
    "(i, j) と (j, i) を同じ組として1回だけ数え、自分自身との比較を避けるため",
    "Data の最後を比べないため",
    "比較回数を2倍にするため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "値2の組の数は？",
    "choices": [
     "6",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(0,2),(0,5),(2,5)。"
   },
   {
    "q": "値5の組の数は？",
    "choices": [
     "0",
     "1",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(1,4)。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [2, 5, 2, 7, 5, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) - 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜j を i + 1 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜｜もし Data[i] == Data[j] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(kosu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0148",
  "k": [
   "k-py-2d-array",
   "s-nested-loop",
   "k-pat-counting"
  ],
  "pattern": 10,
  "level": 2,
  "format": "number",
  "stem": "映画館の座席の予約状況を2次元配列 Seki（Seki[r, c] が 1 なら予約済み、0 なら空席。r は列の番号、c は席の番号）で表す。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 7,
  "unit": "",
  "time": 80,
  "hints": [
   "行ごとに0の個数を数える。",
   "全部で何席調べる？"
  ],
  "explain": "空席（0）は0列目に2、1列目に1、2列目に4で合計7。二重ループで全12席を1回ずつ調べている。",
  "traps": {
   "5": {
    "note": "空席は0。",
    "hypotheses": [
     "予約済みと空席の取り違え"
    ]
   },
   "6": {
    "note": "席番号は0〜3。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   }
  },
  "why": {
   "q": "全席を調べられる根拠は？",
   "choices": [
    "Seki が正方形だから",
    "r が 0〜2、c が 0〜3 のすべての組合せで Seki[r, c] を読むから",
    "r と c が同時に増えるから",
    "c は r まで動くから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "内側の判定は全部で何回？",
    "choices": [
     "4",
     "12",
     "7"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "3×4。"
   },
   {
    "q": "1列目（r=1）の空席は？",
    "choices": [
     "2",
     "1",
     "3"
    ],
    "answer": 1,
    "cause": "material",
    "fix": "[1, 1, 0, 1]。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Seki = [[1, 0, 0, 1], [1, 1, 0, 1], [0, 0, 0, 0]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>aki = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>r を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜c を 0 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜｜もし Seki[r, c] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿⎿aki = aki + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(aki)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0149",
  "k": [
   "k-py-2d-array",
   "c-array-aggregate",
   "s-index-ref"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "Uri[t, s] は店舗 t の s 月の売上（万円）である。次のプログラムを実行したとき、表示される値を答えよ。",
  "answer": 44,
  "unit": "",
  "time": 80,
  "hints": [
   "Gokei の添字に使われているのは t と s のどちら？",
   "s=1 の列を縦に足す。"
  ],
  "explain": "Gokei[s] には s 月の全店舗の合計が入る。Gokei[1] = 15 + 18 + 11 = 44。",
  "traps": {
   "60": {
    "note": "添字が s なら月ごとの合計。",
    "hypotheses": [
     "店舗ごとの合計と取り違えた"
    ]
   }
  },
  "why": {
   "q": "Gokei[1] が「1月（列1）の合計」になる根拠は？",
   "choices": [
    "t が1のときだけ足すから",
    "Gokei の添字に月の番号 s を使い、すべての店舗 t について足しているから",
    "Gokei の添字が店舗の番号だから",
    "Uri[1, s] を足しているから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Gokei[s] に足される値の添字の組は？",
    "choices": [
     "Uri[1, t]",
     "Uri[t, s]（t は0〜2）",
     "Uri[s, t]"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Gokei の添字と同じ s の列。"
   },
   {
    "q": "Gokei[1] は？",
    "choices": [
     "56",
     "44",
     "60"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "15+18+11。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Uri = [[12, 15, 9], [20, 18, 22], [7, 11, 10]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Gokei = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>t を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜s を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿Gokei[s] = Gokei[s] + Uri[t, s]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(Gokei[1])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0150",
  "k": [
   "s-div-mod",
   "s-index-as-value",
   "k-dncl-int-div"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "Youbi[0]〜Youbi[6] には「日」「月」…「土」が入っている。今日は水曜日（添字3）である。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "日",
   "火",
   "金",
   "木"
  ],
  "answer": 2,
  "time": 80,
  "hints": [
   "103 を 7 で割った余りは？",
   "余りが曜日の添字になる。"
  ],
  "explain": "(3 + 100) % 7 = 103 % 7 = 5（103 = 7×14 + 5）なので Youbi[5] =「金」。% 7 で7日ごとに同じ曜日にもどる。",
  "traps": {
   "①": {
    "note": "余りを使う。",
    "hypotheses": [
     "% と ÷ の混同"
    ]
   },
   "②": {
    "note": "100日後は今日から数える。",
    "hypotheses": [
     "今日の曜日を足し忘れた"
    ]
   },
   "④": {
    "note": "100日後は +100。",
    "hypotheses": [
     "1日ずらして数えた"
    ]
   }
  },
  "why": {
   "q": "% 7 を使う根拠は？",
   "choices": [
    "100 が7の倍数だから",
    "曜日は7日ごとにくり返すので、7で割った余りだけで曜日が決まるから",
    "Youbi の最後の添字が7だから",
    "÷ では範囲外になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "103 % 7 は？",
    "choices": [
     "3",
     "5",
     "14"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "7×14=98、103−98=5。"
   },
   {
    "q": "Youbi[5] は？",
    "choices": [
     "土",
     "金",
     "木"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字0が日曜。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Youbi = [\"日\", \"月\", \"火\", \"水\", \"木\", \"金\", \"土\"]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kyou = 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>nissu = 100</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>表示する(Youbi[(kyou + nissu) % 7])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0151",
  "k": [
   "s-div-mod",
   "s-index-as-value",
   "k-loop"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "円形に並んだ5人（番号0〜4）が、番号 i の人から右隣の人 (i+1) % 5 へボールを渡す。ただし受け取る人は、受け取ったボールをさらに2人先へ飛ばして渡すルールに変わった。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 5,
  "unit": "",
  "time": 80,
  "hints": [
   "ima の値を順に書き出す。",
   "% 5 で 5 以上の値は先頭側に戻る。"
  ],
  "explain": "ima は 0 → 2 → 4 → 1 → 3 → 0 と変わり、5回で最初の人に戻る。(ima + 2) % 5 で 4 の次は 6 % 5 = 1 のように円形に回る。",
  "traps": {
   "4": {
    "note": "最後に0へ戻る1回も数える。",
    "hypotheses": [
     "数え落とし"
    ]
   },
   "10": {
    "note": "5人なので5回で一周。",
    "hypotheses": [
     "回数の見積もり誤り"
    ]
   }
  },
  "why": {
   "q": "4 の次が 1 になる根拠は？",
   "choices": [
    "2人先は常に番号が2大きいから",
    "(4 + 2) % 5 = 1 で、番号が5を超えた分は先頭から数え直すから",
    "4 は最後の人なので次は先頭の0になるから",
    "ima は5を超えると0に戻る決まりだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "ima=4 の次の ima は？",
    "choices": [
     "0",
     "1",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "6 % 5。"
   },
   {
    "q": "最初の kaisu == 0 の役割は？",
    "choices": [
     "ima を0にするため",
     "1回目は必ず繰り返しに入るため",
     "kaisu を数えるため"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "最初は ima=0 なので ima != 0 だけでは入れない。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>ima = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>ima != 0 or kaisu == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜ima = (ima + 2) % 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0152",
  "k": [
   "s-index-as-value",
   "s-div-mod",
   "c-array-aggregate"
  ],
  "pattern": 9,
  "level": 2,
  "format": "number",
  "stem": "テストの得点（0〜100点）を10点ごとの階級に分けて数える。Kosu[k] は「10k 点以上 10k+10 点未満」の人数（Kosu[10] は100点）。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 80,
  "hints": [
   "72 ÷ 10 は？",
   "70点台（70〜79点）は何人？"
  ],
  "explain": "Ten[i] ÷ 10 で十の位（階級の番号）を求め、その位置を1増やす。70点台は 72, 79, 70, 78 の4人。69 は ÷10 で6なので70点台に入らない。",
  "traps": {
   "0": {
    "note": "階級は十の位。",
    "hypotheses": [
     "÷ と % の混同"
    ]
   },
   "6": {
    "note": "Kosu[7] は70点台だけ。",
    "hypotheses": [
     "階級の範囲の読み違い"
    ]
   }
  },
  "why": {
   "q": "Ten[i] ÷ 10 を添字にする根拠は？",
   "choices": [
    "÷ は四捨五入なので70点前後をまとめられるから",
    "÷ 10 の商が十の位になり、10点ごとの階級の番号と一致するから",
    "Ten[i] を10個ずつ数えるため",
    "Kosu の要素数が10だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "72 ÷ 10 は？",
    "choices": [
     "2",
     "7",
     "7.2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "69 が入る階級の添字は？",
    "choices": [
     "9",
     "6",
     "7"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "69 ÷ 10 = 6。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [72, 85, 79, 64, 70, 91, 78, 100, 69]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kosu = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Ten) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜k = Ten[i] ÷ 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿Kosu[k] = Kosu[k] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(Kosu[7])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0153",
  "k": [
   "s-index-ref",
   "s-accumulate",
   "k-array-index"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "Ruiseki[i] に A[0] から A[i] までの合計（累積和）を入れる。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 16,
  "unit": "",
  "time": 80,
  "hints": [
   "Ruiseki を順に埋める。",
   "引き算で消えるのはどの要素？"
  ],
  "explain": "Ruiseki = [4, 11, 13, 22, 27, 30]。Ruiseki[4] − Ruiseki[1] = 27 − 11 = 16 は A[2]+A[3]+A[4] = 2+9+5（添字2〜4の和）。累積和の差で区間の和が求まる。",
  "traps": {
   "3": {
    "note": "前までの合計に足す。",
    "hypotheses": [
     "累積ではなく隣どうしの和にした"
    ]
   },
   "23": {
    "note": "引くのは Ruiseki[1]。",
    "hypotheses": [
     "区間の端の取り違え"
    ]
   }
  },
  "why": {
   "q": "差が A[2]〜A[4] の和になる根拠は？",
   "choices": [
    "4−1=3 個の要素の和だから",
    "Ruiseki[4] は A[0]〜A[4]、Ruiseki[1] は A[0]〜A[1] の和で、共通部分が引き算で消えるから",
    "Ruiseki は A を並べ替えたものだから",
    "Ruiseki[1] は A[1] と等しいから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Ruiseki[2] は？",
    "choices": [
     "2",
     "13",
     "9"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "11+2。"
   },
   {
    "q": "差に含まれる A の添字は？",
    "choices": [
     "1, 2, 3",
     "2, 3, 4",
     "1, 2, 3, 4"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Ruiseki[1] に含まれる A[0], A[1] が消える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [4, 7, 2, 9, 5, 3]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Ruiseki = [0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>Ruiseki[0] = A[0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 1 から 5 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿Ruiseki[i] = Ruiseki[i - 1] + A[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(Ruiseki[4] - Ruiseki[1])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0154",
  "k": [
   "s-nested-loop",
   "k-pat-counting",
   "s-index-ref"
  ],
  "pattern": 14,
  "level": 3,
  "format": "choice",
  "stem": "Juni[i] に「得点 Ten[i] の順位（自分より高い人の数＋1）」を入れる。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "[2, 4, 2, 5, 1]",
   "[3, 2, 4, 1, 5]",
   "[3, 2, 3, 1, 5]",
   "[5, 3, 5, 2, 6]"
  ],
  "answer": 2,
  "time": 80,
  "hints": [
   "Ten[i]=70 のとき、70 より高い人は？",
   "同じ得点の人は数えない（>）。"
  ],
  "explain": "各 i について、自分より高い得点の人数を数えて1を足す。92 は1位、85 は2位、70 の2人はどちらも高い人が2人なので3位、60 は5位。[3, 2, 3, 1, 5]（同点は同じ順位、次は4位をとばして5位）。",
  "traps": {
   "①": {
    "note": "順位は高い人の数で決まる。",
    "hypotheses": [
     "向きの逆転（低い人を数えた）"
    ]
   },
   "②": {
    "note": "同点は同じ順位になる（> で比べている）。",
    "hypotheses": [
     "同点の扱いの誤解"
    ]
   },
   "④": {
    "note": "自分自身も数えてしまう。",
    "hypotheses": [
     "> と >= の混同（自分自身・同点も数えた）"
    ]
   }
  },
  "why": {
   "q": "70 点の2人がどちらも3位になる根拠は？",
   "choices": [
    "70 は平均点だから",
    "> で比べるので同点の相手は数えず、どちらも「高い人2人＋1」になるから",
    "添字の小さい方が上位になるから",
    "Juni の初期値が0だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Ten[0]=70 より高い人数は？",
    "choices": [
     "1",
     "2",
     "3"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "85 と 92。"
   },
   {
    "q": "60 点の順位は？",
    "choices": [
     "6",
     "5",
     "4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "高い人4人＋1。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [70, 85, 70, 92, 60]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Juni = [0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜Juni[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜j を 0 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜｜もし Ten[j] &gt; Ten[i] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿⎿⎿Juni[i] = Juni[i] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(Juni)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0155",
  "k": [
   "s-update-state",
   "k-pat-for-if-nest",
   "s-branch-cond"
  ],
  "pattern": 7,
  "level": 2,
  "format": "choice",
  "stem": "全員が60点以上なら「全員合格」、1人でも60点未満がいれば「再試験あり」と表示したい。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "再試験あり",
   "全員合格 再試験あり",
   "全員合格",
   "何も表示されない"
  ],
  "answer": 0,
  "time": 80,
  "hints": [
   "zenin が 0 になる要素はある？",
   "一度 0 になった後、1 に戻る？"
  ],
  "explain": "zenin は「ここまで全員合格」を表すフラグ。58 のとき 0 になり、その後 1 に戻す処理はないので最後まで 0。「再試験あり」。",
  "traps": {
   "②": {
    "note": "もし〜そうでなければ はどちらか一方。",
    "hypotheses": [
     "分岐の誤解"
    ]
   },
   "③": {
    "note": "58 のとき zenin が 0 になり、その後 1 に戻らない。",
    "hypotheses": [
     "最後の要素だけで決まると考えた"
    ]
   },
   "④": {
    "note": "そうでなければ があるので必ずどちらかが表示される。",
    "hypotheses": [
     "分岐の誤解"
    ]
   }
  },
  "why": {
   "q": "最後の要素が合格でも結果が変わらない根拠は？",
   "choices": [
    "zenin は最後の要素で決まるから",
    "フラグ zenin は不合格を見つけたときに 0 にするだけで、1 に戻す処理がないから",
    "最後の要素は判定しないから",
    "90 は60以上だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "zenin が 0 になるときの i は？",
    "choices": [
     "0",
     "2",
     "4"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "Ten[2]=58。"
   },
   {
    "q": "最後の zenin は？",
    "choices": [
     "58",
     "0",
     "1"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "0 のまま。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [75, 62, 58, 90, 81]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>zenin = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Ten) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Ten[i] &lt; 60 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>もし zenin == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜表示する(\"全員合格\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿表示する(\"再試験あり\")</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0156",
  "k": [
   "k-pat-average",
   "s-accumulate",
   "k-pat-counting"
  ],
  "pattern": 8,
  "level": 2,
  "format": "number",
  "stem": "欠席（−1 で記録）を除いた平均点を求めたいが、次のプログラムは正しい値を表示しない。表示される値を答えよ。",
  "answer": 50,
  "unit": "",
  "time": 80,
  "hints": [
   "goukei は欠席を除いている？",
   "割る数は何人？"
  ],
  "explain": "合計は欠席を除いた 300 だが、割る数が全員の 6 なので 300/6 = 50。正しくは受験者数（ninzu を数える）4 で割って 75。ninzu = ninzu + 1 を (06) の後に入れ、要素数(Ten) を ninzu に変える。",
  "traps": {
   "75": {
    "note": "割る数が受験者数なら75になるが、プログラムは 要素数(Ten) で割っている。",
    "hypotheses": [
     "受験者数で割ると思い込み、プログラムを読まずに正しい平均を答えた"
    ]
   },
   "49.6666666667": {
    "note": "−1 は合計から除かれている。",
    "hypotheses": [
     "欠席を除く条件を見落とした"
    ]
   }
  },
  "why": {
   "q": "50 になる根拠は？",
   "choices": [
    "/ が商を求めるから",
    "合計は4人分なのに、欠席を含む6人で割っているから",
    "−1 が合計に足されているから",
    "ninzu が0だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "goukei は？",
    "choices": [
     "400",
     "300",
     "298"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "80+70+90+60。"
   },
   {
    "q": "正しく割る数は？",
    "choices": [
     "5",
     "4",
     "6"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "受験した人数。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Ten = [80, -1, 70, 90, -1, 60]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>ninzu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Ten) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし Ten[i] != -1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿goukei = goukei + Ten[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>heikin = goukei / 要素数(Ten)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(heikin)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0157",
  "k": [
   "s-nested-loop",
   "k-dncl-loop",
   "s-loop-count"
  ],
  "pattern": 6,
  "level": 3,
  "format": "number",
  "stem": "九九の表の一部を表示するつもりで、外側と内側の繰り返しで同じ変数 i を使ってしまった。次のプログラムを実行したとき、表示する が実行される回数を答えよ。",
  "answer": 2,
  "unit": "",
  "time": 80,
  "hints": [
   "内側の繰り返しが終わった直後の i は？",
   "外側に戻ったとき i はいくつになる？"
  ],
  "explain": "内側の繰り返しが終わると i は 3（2 を超えた値）になる。外側に戻って i を1増やすと 4 で、3 を超えるので外側は1回で終わる。表示は2回だけ。二重ループでは外側と内側に別の変数を使う。",
  "traps": {
   "6": {
    "note": "同じ i を使うと外側の i が書き換わる。",
    "hypotheses": [
     "別々の変数として扱われると考えた"
    ]
   },
   "3": {
    "note": "外側1回分の内側2回だけ。",
    "hypotheses": [
     "回数の誤認"
    ]
   }
  },
  "why": {
   "q": "2回になる根拠は？",
   "choices": [
    "外側の終了値が3だから",
    "内側の繰り返しが外側の変数 i を書き換えてしまい、外側が1回で終わるから",
    "表示する は2回までしか実行できないから",
    "i は自動で別の変数になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "内側が終わった直後の i は？",
    "choices": [
     "1",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "2 を超えた値で終わる（この処理系の決め事）。"
   },
   {
    "q": "外側の2回目は実行される？",
    "choices": [
     "されない",
     "される"
    ],
    "answer": 0,
    "cause": "loop",
    "fix": "i が 4 になり終了値 3 を超える。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜i を 1 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜｜表示する(i)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(\"回数\", kaisu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0158",
  "k": [
   "s-max-min",
   "s-index-ref",
   "k-pat-max-min"
  ],
  "pattern": 13,
  "level": 2,
  "format": "choice",
  "stem": "配列 Namae と Kiroku は同じ添字で対応している（Kiroku は走り幅跳びの記録 cm）。最高記録の人の名前を表示する。表示を選べ。",
  "choices": [
   "井上 455",
   "井上 438",
   "江藤 455",
   "青木 412"
  ],
  "answer": 0,
  "time": 80,
  "hints": [
   "最大値はどこにある？",
   "等しいときに更新する？"
  ],
  "explain": "最高記録 455 は添字1と3。> で比べるので等しい 455 では更新せず、m=1（井上）。名前と記録は同じ添字 m で取り出す。",
  "traps": {
   "②": {
    "note": "名前と記録は同じ添字 m。",
    "hypotheses": [
     "添字の対応の誤り"
    ]
   },
   "③": {
    "note": "等しいときは更新しない。",
    "hypotheses": [
     "> と >= の混同"
    ]
   },
   "④": {
    "note": "最高記録を探す。",
    "hypotheses": [
     "最大と最小の取り違え"
    ]
   }
  },
  "why": {
   "q": "Namae[m] で名前が取り出せる根拠は？",
   "choices": [
    "m は記録の値だから",
    "2つの配列は同じ添字で同じ人を表すので、記録の位置 m がそのまま名前の位置になるから",
    "Namae は記録順に並んでいるから",
    "Namae と Kiroku は同じ配列だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=3 のとき条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "455 > 455 は偽。"
   },
   {
    "q": "最後の m は？",
    "choices": [
     "455",
     "1",
     "3"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "最初に見つけた位置。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Namae = [\"青木\", \"井上\", \"上田\", \"江藤\"]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kiroku = [412, 455, 438, 455]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>m = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし Kiroku[i] &gt; Kiroku[m] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿m = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(Namae[m], \" \", Kiroku[m])</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0159",
  "k": [
   "s-div-mod",
   "k-dncl-int-div",
   "c-dncl-fill"
  ],
  "pattern": 9,
  "level": 2,
  "format": "choice",
  "stem": "開始時刻 ji 時 fun 分から kakaru 分後の時刻を求める。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "12時15分",
   "12時12分",
   "11時75分",
   "10時15分"
  ],
  "answer": 0,
  "time": 80,
  "hints": [
   "時刻を分だけで表すと？",
   "÷ 60 と % 60 は何を表す？"
  ],
  "explain": "いったん「0時からの分」に直す：9×60+45+150 = 735 分。735 ÷ 60 = 12 時、735 % 60 = 15 分。単位をそろえてから ÷ と % で戻す。",
  "traps": {
   "②": {
    "note": "分は余り。",
    "hypotheses": [
     "÷ と % の混同"
    ]
   },
   "③": {
    "note": "60分以上は時に繰り上がる。",
    "hypotheses": [
     "繰り上がりの見落とし"
    ]
   },
   "④": {
    "note": "150分は2時間30分。",
    "hypotheses": [
     "かかる時間の時間部分を落とした"
    ]
   }
  },
  "why": {
   "q": "いったん分に直す根拠は？",
   "choices": [
    "DNCL では時刻を扱えないから",
    "60分で1時間に繰り上がる計算を、÷ と % でまとめて処理できるから",
    "時と分は足せないから",
    "分の方が数が大きいから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "goukei は？",
    "choices": [
     "675",
     "735",
     "204"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "540+45+150。"
   },
   {
    "q": "735 % 60 は？",
    "choices": [
     "35",
     "15",
     "12"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "735 = 60×12 + 15。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>ji = 9</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>fun = 45</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kakaru = 150</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>goukei = ji * 60 + fun + kakaru</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(goukei ÷ 60, \"時\", goukei % 60, \"分\")</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0160",
  "k": [
   "k-arith-op",
   "k-dncl-int-div",
   "k-pat-discount-rate"
  ],
  "pattern": 9,
  "level": 2,
  "format": "number",
  "stem": "1個 120 円の品物が「3個買うと1個無料」のとき、kosu 個の代金を求める。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 960,
  "unit": "",
  "time": 80,
  "hints": [
   "無料になる個数は？",
   "÷ は商。"
  ],
  "explain": "11 ÷ 3 = 3 なので無料は3個。払うのは 11−3 = 8 個で 120×8 = 960 円。",
  "traps": {
   "1080": {
    "note": "無料は3個ごとの組の数。",
    "hypotheses": [
     "÷ と % の混同"
    ]
   },
   "1317": {
    "note": "個数を引いてから単価を掛ける。",
    "hypotheses": [
     "括弧の見落とし"
    ]
   }
  },
  "why": {
   "q": "無料の個数が kosu ÷ 3 になる根拠は？",
   "choices": [
    "kosu を3倍するから",
    "3個ごとに1個無料なので、3個の組がいくつできるか（商）が無料の個数だから",
    "余りの分が無料になるから",
    "11 は3の倍数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "11 ÷ 3 は？",
    "choices": [
     "2",
     "3",
     "3.67"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "払う個数は？",
    "choices": [
     "9",
     "8",
     "11"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "11−3。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>tanka = 120</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 11</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>muryo = kosu ÷ 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>daikin = tanka * (kosu - muryo)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(daikin)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0161",
  "k": [
   "s-loop-cond",
   "k-while",
   "s-accumulate"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "配列 Juryo の荷物を先頭から順にトラックに積む。積んだ合計が上限 jogen を超える荷物は積まずに終わる。次のプログラムを実行したとき表示される値（積めた個数）を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 80,
  "hints": [
   "合計の変化を書き出す。",
   "次の荷物を足すと上限を超えるとき終わる。"
  ],
  "explain": "30 → 75 → 95 と積め、次の 50 を足すと 145 > 120 なので終わる。積めた個数は i = 3。",
  "traps": {
   "4": {
    "note": "次の荷物を足した後で比べる。",
    "hypotheses": [
     "足す前の合計で判定した"
    ]
   }
  },
  "why": {
   "q": "i が積めた個数になる根拠は？",
   "choices": [
    "i は合計の10分の1だから",
    "荷物を1つ積むたびに i を1増やし、積めない荷物の添字で止まるから",
    "i は最後に積んだ荷物の重さだから",
    "要素数から1引いた値だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "3個積んだ後の goukei は？",
    "choices": [
     "145",
     "95",
     "75"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "30+45+20。"
   },
   {
    "q": "4個目を足すと？",
    "choices": [
     "135",
     "145",
     "95"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "95+50 > 120。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Juryo = [30, 45, 20, 50, 15]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>jogen = 120</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i &lt; 要素数(Juryo) and goukei + Juryo[i] &lt;= jogen の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜goukei = goukei + Juryo[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿i = i + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(i)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0162",
  "k": [
   "k-array-index",
   "k-array",
   "k-dncl-array-base"
  ],
  "pattern": 2,
  "level": 1,
  "format": "choice",
  "stem": "配列の中で、ある要素が何番目にあるかを示す番号（Data[2] の 2 の部分）を何というか。",
  "choices": [
   "変数名",
   "要素数",
   "添字",
   "戻り値"
  ],
  "answer": 2,
  "time": 20,
  "hints": [
   "[ ] の中に書くもの。",
   "インデックスともいう。"
  ],
  "explain": "Data[2] の Data が配列名、2 が添字（インデックス）。共通テストの表記では添字は0から始まるので Data[2] は先頭から3番目の要素。",
  "traps": {
   "①": {
    "note": "変数名は Data の部分。",
    "hypotheses": [
     "用語の混同"
    ]
   },
   "②": {
    "note": "要素数は配列全体の要素の個数。",
    "hypotheses": [
     "用語の混同"
    ]
   },
   "④": {
    "note": "戻り値は関数が返す値。",
    "hypotheses": [
     "用語の混同"
    ]
   }
  },
  "why": {
   "q": "Data[2] が3番目の要素である根拠は？",
   "choices": [
    "添字は1から始まるから",
    "添字が0から始まるので、0, 1, 2 の3つ目にあたるから",
    "2 は要素数を表すから",
    "Data が3文字だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Data[0] は何番目の要素？",
    "choices": [
     "2番目",
     "1番目",
     "0番目"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字0が先頭。"
   },
   {
    "q": "要素数5の配列の最後の添字は？",
    "choices": [
     "6",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "要素数−1。"
   }
  ]
 },
 {
  "id": "prog-0163",
  "k": [
   "k-control-structures",
   "k-loop",
   "k-branch",
   "k-sequential"
  ],
  "pattern": 3,
  "level": 1,
  "format": "choice",
  "stem": "次のプログラムに含まれている制御構造の組合せとして正しいものを選べ。",
  "choices": [
   "順次・分岐・反復のすべて",
   "順次と反復だけ",
   "反復だけ",
   "分岐と反復だけ"
  ],
  "answer": 0,
  "time": 30,
  "hints": [
   "「もし」「繰り返す」を探す。",
   "上から順に実行する部分は？"
  ],
  "explain": "(01)(02)(06) のように上から順に実行するのが順次、(03) の繰り返しが反復、(04) の もし が分岐。アルゴリズムはこの3つの組合せで書ける。",
  "traps": {
   "②": {
    "note": "(04) の もし は分岐。",
    "hypotheses": [
     "分岐の見落とし"
    ]
   },
   "③": {
    "note": "もし（分岐）と、上から順に実行する順次も含む。",
    "hypotheses": [
     "構造の理解不足"
    ]
   },
   "④": {
    "note": "上から1行ずつ実行される部分も順次。",
    "hypotheses": [
     "順次の見落とし"
    ]
   }
  },
  "why": {
   "q": "「分岐」を含むと言える根拠は？",
   "choices": [
    "(01) で値を代入するから",
    "(04) で条件によって実行する処理を選んでいるから",
    "(03) で同じ処理を繰り返すから",
    "表示する を使っているから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "反復にあたる行は？",
    "choices": [
     "(06)",
     "(03)",
     "(04)"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "繰り返す の行。"
   },
   {
    "q": "分岐にあたる行は？",
    "choices": [
     "(01)",
     "(04)",
     "(03)"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "もし の行。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Data = [3, 8, 5]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Data[i] &gt; 4 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kosu)</span></pre>"
 },
 {
  "id": "prog-0164",
  "k": [
   "s-trace-vars",
   "c-dncl-trace",
   "s-accumulate"
  ],
  "pattern": 10,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したとき、3番目に表示される値を答えよ。",
  "answer": 14,
  "unit": "",
  "time": 80,
  "hints": [
   "i=1, 2, 3 の順に s を計算。",
   "表示する は繰り返しの中で毎回実行。"
  ],
  "explain": "表示は 1, 5, 14, 30, 55（1², 1²+2², …）。3番目は i=3 の後の 1+4+9 = 14。",
  "traps": {
   "12": {
    "note": "i*i は2乗。",
    "hypotheses": [
     "i*i を i*2 と読み違えた"
    ]
   },
   "9": {
    "note": "s に足し続ける。",
    "hypotheses": [
     "累積を見落とした"
    ]
   },
   "30": {
    "note": "4番目の値。",
    "hypotheses": [
     "数え方の1ずれ"
    ]
   }
  },
  "why": {
   "q": "3番目の表示が i=3 の後の s である根拠は？",
   "choices": [
    "i が3の倍数のときだけ表示するから",
    "表示する が繰り返しの中にあり、各回の最後に1回ずつ実行されるから",
    "表示する は最後にまとめて実行されるから",
    "s は3回目に初期化されるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=2 の後の s は？",
    "choices": [
     "6",
     "5",
     "4"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "1+4。"
   },
   {
    "q": "3番目の表示は i がいくつのとき？",
    "choices": [
     "4",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "i=1 から1回ずつ表示。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>s = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 5 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜s = s + i * i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(s)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0165",
  "k": [
   "k-moving-average",
   "s-index-ref",
   "k-pat-average"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "3日間の移動平均（その日と前の2日の平均）を求める。次のプログラムを実行したとき、3番目に表示される値を答えよ。",
  "answer": 17,
  "unit": "",
  "time": 80,
  "hints": [
   "3番目の表示のときの i は？",
   "そのとき使う3つの要素は？"
  ],
  "explain": "表示は i=2, 3, 4, 5 の4回で 15, 15.666…, 17, 18.333…。3番目は i=4 で (Kion[2] + Kion[3] + Kion[4]) / 3 = (18+14+19)/3 = 17。i を 2 から始めるのは前の2日分が必要だから。",
  "traps": {
   "11": {
    "note": "3つを足して3で割る。",
    "hypotheses": [
     "3日分を2日分にした"
    ]
   },
   "15": {
    "note": "1番目の表示（i=2）。i は 2 から始まる。",
    "hypotheses": [
     "開始値の誤認"
    ]
   },
   "16": {
    "note": "i=3 のときの値と取り違えていないか（15.666…）。",
    "hypotheses": [
     "数え方の1ずれ"
    ]
   }
  },
  "why": {
   "q": "i を 2 から始める根拠は？",
   "choices": [
    "3日分の平均だから3から始める",
    "Kion[i−2] を読むので、i=0, 1 では存在しない添字になるから",
    "2日目から記録したから",
    "要素数が6だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "3番目の表示のときの i は？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "i は 2 から始まる。"
   },
   {
    "q": "そのとき使う要素は？",
    "choices": [
     "15, 18, 14",
     "18, 14, 19",
     "14, 19, 22"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字 2, 3, 4。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kion = [12, 15, 18, 14, 19, 22]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 2 から 要素数(Kion) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜heikin = (Kion[i - 2] + Kion[i - 1] + Kion[i]) / 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿表示する(heikin)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0166",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-pat-counting"
  ],
  "pattern": 11,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 80,
  "hints": [
   "kosu と goukei を表にする。",
   "goukei が 50 以上になった時点で終了。"
  ],
  "explain": "goukei は 1, 3, 6, 10, 15, 21, 28, 36, 45, 55 と増え、55 で 50 以上になる。そのときの kosu は 10。1+2+…+kosu が初めて50以上になる kosu を求めている。",
  "traps": {
   "11": {
    "note": "kosu を増やしてから足す。",
    "hypotheses": [
     "更新の順序の入れ替え"
    ]
   }
  },
  "why": {
   "q": "10 になる根拠は？",
   "choices": [
    "kosu は10までしか増えないから",
    "1+2+…+9=45 は50未満、1+2+…+10=55 で初めて50以上になるから",
    "50÷5=10 だから",
    "goukei が50ちょうどになるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "kosu=9 のときの goukei は？",
    "choices": [
     "55",
     "45",
     "36"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "1〜9の和。"
   },
   {
    "q": "goukei=45 のとき条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "45 < 50。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei &lt; 50 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿goukei = goukei + kosu</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kosu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0167",
  "k": [
   "k-alg-coprime-gcd",
   "k-while",
   "s-div-mod"
  ],
  "pattern": 12,
  "level": 3,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 12,
  "unit": "",
  "time": 80,
  "hints": [
   "(a, b) の組を順に書く。",
   "a % b が 0 になったら次で終わる。"
  ],
  "explain": "(a, b) は (84, 36) → (36, 12) → (12, 0)。b が 0 になったときの a = 12 が 84 と 36 の最大公約数（ユークリッドの互除法）。",
  "traps": {
   "0": {
    "note": "a に元の b を入れてから b を更新する。",
    "hypotheses": [
     "代入の順番の入れ替え"
    ]
   }
  },
  "why": {
   "q": "12 が最大公約数になる根拠は？",
   "choices": [
    "36 の約数の中で最大だから",
    "a と b の公約数は b と a % b の公約数と同じで、余りが0になったときの割る数が最大公約数だから",
    "84 と 36 の差だから",
    "繰り返しが2回だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "84 % 36 は？",
    "choices": [
     "48",
     "12",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "84 = 36×2 + 12。"
   },
   {
    "q": "2回目の後の (a, b) は？",
    "choices": [
     "(0, 12)",
     "(12, 0)",
     "(36, 12)"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "36 % 12 = 0。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>a = 84</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>b = 36</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>b != 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜r = a % b</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜a = b</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿b = r</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(a)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0168",
  "k": [
   "k-parameter-return",
   "s-function-io",
   "k-loop"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "関数 joui(x, y) は、x を y で割った余りが0なら1を、そうでなければ0を返す。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 12,
  "unit": "",
  "time": 80,
  "hints": [
   "joui は何を判定する関数？",
   "4の倍数と6の倍数の個数を足す。"
  ],
  "explain": "joui(n, 4) は4の倍数のとき1、joui(n, 6) は6の倍数のとき1。4の倍数は7個、6の倍数は5個で合計12。12と24（両方の倍数）は2回数えられる点に注意（and/or の条件で数えたときとの違い）。",
  "traps": {
   "7": {
    "note": "2つの戻り値を足している。",
    "hypotheses": [
     "6の倍数を数え忘れた"
    ]
   },
   "10": {
    "note": "両方の倍数（12, 24）も2回足される。",
    "hypotheses": [
     "or の条件と混同"
    ]
   }
  },
  "why": {
   "q": "12 が2回数えられる根拠は？",
   "choices": [
    "joui は2を返すことがあるから",
    "joui(12, 4) と joui(12, 6) がどちらも1を返し、両方を足しているから",
    "12 は 4×3 だから",
    "n は12を2回とるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "joui(12, 4) は？",
    "choices": [
     "3",
     "1",
     "0"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "12 % 4 = 0。"
   },
   {
    "q": "1〜30 の6の倍数の個数は？",
    "choices": [
     "4",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "30÷6。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n を 1 から 30 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>⎿kosu = kosu + joui(n, 4) + joui(n, 6)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>表示する(kosu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0169",
  "k": [
   "k-parameter-return",
   "s-function-io",
   "k-pat-max-min"
  ],
  "pattern": 13,
  "level": 3,
  "format": "number",
  "stem": "関数 kyori(a, b) は a と b の差の大きさ（a − b が負なら符号を変えた値）を返す。目標値 mokuhyo に最も近い要素の添字を求める。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 2,
  "unit": "",
  "time": 80,
  "hints": [
   "各要素と56の差の大きさを求める。",
   "同じ差のときは更新する？"
  ],
  "explain": "56 との差は 8, 5, 1, 17, 1。最小の1は添字2と4にあるが、< なので先に見つけた添字2。差の大きさで比べることで、大きい側・小さい側どちらの近さも同じように扱える。",
  "traps": {
   "4": {
    "note": "< なので同じ差では更新しない。",
    "hypotheses": [
     "同じ差のときの扱いの誤り"
    ]
   },
   "3": {
    "note": "差の大きさで比べる。",
    "hypotheses": [
     "差の符号を考えなかった"
    ]
   },
   "55": {
    "note": "答えるのは値ではなく添字。",
    "hypotheses": [
     "添字と値の混同"
    ]
   }
  },
  "why": {
   "q": "差の大きさ（絶対値）で比べる根拠は？",
   "choices": [
    "Data が昇順だから",
    "56 より小さい値と大きい値の近さを、同じ基準で比べるため",
    "差が負になると計算できないから",
    "最大値を求めるため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "kyori(55, 56) は？",
    "choices": [
     "111",
     "1",
     "-1"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "差の大きさ。"
   },
   {
    "q": "i=4 のとき条件は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "1 < 1 は偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [48, 61, 55, 39, 57]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>mokuhyo = 56</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>m = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 1 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし kyori(Data[i], mokuhyo) &lt; kyori(Data[m], mokuhyo) ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿m = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(m)</span></pre>",
  "sim": "prog-search"
 },
 {
  "id": "prog-0170",
  "k": [
   "s-sort-trace",
   "k-alg-selection-sort",
   "k-pat-counting"
  ],
  "pattern": 4,
  "level": 2,
  "format": "number",
  "stem": "選択ソートのプログラムで、交換の回数 kokan を数えた。次のプログラムを実行したとき表示される値を答えよ（m = i のときは交換しない）。",
  "answer": 4,
  "unit": "",
  "time": 80,
  "hints": [
   "i ごとに、i 以降の最小値の位置 m を求める。",
   "m = i なら交換しない。"
  ],
  "explain": "i=0: 最小1を先頭へ（交換）[1,3,8,5,9,2]、i=1: 2 と3を交換 [1,2,8,5,9,3]、i=2: 3 と8を交換 [1,2,3,5,9,8]、i=3: 5 はそのまま、i=4: 8 と9を交換。交換は4回。選択ソートの交換は最大でも n−1 回と少ない（比較は 15 回）。",
  "traps": {
   "5": {
    "note": "m = i のときは交換しない。",
    "hypotheses": [
     "m = i でも交換すると数えた"
    ]
   },
   "15": {
    "note": "比較の回数と混同していないか。",
    "hypotheses": [
     "比較と交換の混同"
    ]
   }
  },
  "why": {
   "q": "交換が n−1 回以下になる根拠は？",
   "choices": [
    "交換は隣どうしで行うから",
    "外側の繰り返し1回につき交換は高々1回だから",
    "比較の回数と同じだから",
    "最小値は1回で先頭に来るから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=0 で m は？",
    "choices": [
     "5",
     "3",
     "0"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "最小値1の位置。"
   },
   {
    "q": "i=3 で交換は起きる？",
    "choices": [
     "起きない",
     "起きる"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "A[3]=5 が残りの最小。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [5, 3, 8, 1, 9, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kokan = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から n - 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜m = i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜j を i + 1 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜もし A[j] &lt; A[m] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜⎿⎿m = j</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜もし m != i ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜t = A[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜A[i] = A[m]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜A[m] = t</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>⎿⎿kokan = kokan + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>表示する(kokan)</span></pre>",
  "sim": "prog-sort"
 },
 {
  "id": "prog-0171",
  "k": [
   "k-linear-search",
   "c-algorithm-use",
   "s-loop-count"
  ],
  "pattern": 15,
  "level": 2,
  "format": "number",
  "stem": "要素数1000の昇順の配列から値を探す。線形探索（先頭から順に1つずつ比べる）と二分探索（範囲を半分にしぼる）で、見つからない値を探すとき、比較の回数はそれぞれ最大何回か。下のプログラムは二分探索の最大回数を数えるものである。表示される値を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 80,
  "hints": [
   "1000 を何回半分にすると0になる？",
   "2¹⁰ = 1024。"
  ],
  "explain": "範囲の個数は 1000 → 500 → 250 → 125 → 62 → 31 → 15 → 7 → 3 → 1 → 0 と半分ずつになり、比較は10回。線形探索なら最大1000回。データが多いほど二分探索の有利さが大きくなる（ただし昇順に並んでいることが必要）。",
  "traps": {
   "9": {
    "note": "範囲が1個でも比較は必要。",
    "hypotheses": [
     "最後の1個の比較を数えなかった"
    ]
   },
   "1000": {
    "note": "それは線形探索の最大回数。",
    "hypotheses": [
     "探索方法の混同"
    ]
   },
   "500": {
    "note": "1回で半分になるだけではない。",
    "hypotheses": [
     "見積もりの誤り"
    ]
   }
  },
  "why": {
   "q": "二分探索の回数が少ない根拠は？",
   "choices": [
    "1000 が偶数だから",
    "1回の比較で残りの候補がほぼ半分になるから",
    "先頭から順に比べるから",
    "見つからない値は探さないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "haba=7 の次は？",
    "choices": [
     "4",
     "3",
     "3.5"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   },
   {
    "q": "線形探索の最大回数は？",
    "choices": [
     "500",
     "1000",
     "10"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "全部と比べる。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>haba = 1000</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>haba &gt; 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿haba = haba ÷ 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0172",
  "k": [
   "k-array-index",
   "s-boundary-check",
   "k-pat-swap-temp",
   "k-dncl-array-base"
  ],
  "pattern": 8,
  "level": 3,
  "format": "choice",
  "stem": "配列 A の要素を先頭から2つずつ組にして入れ替え、要素数が奇数なら最後の要素はそのままにしたい（[1, 2, 3, 4, 5] → [2, 1, 4, 3, 5]）。次のプログラムは (04) で範囲外のエラーになった。(02) の「要素数(A) − 1」を何に直せばよいか。",
  "choices": [
   "<code>要素数(A) + 1</code>",
   "<code>要素数(A) - 4</code>",
   "<code>要素数(A) - 2</code>",
   "<code>要素数(A)</code>"
  ],
  "answer": 2,
  "time": 90,
  "hints": [
   "元のプログラムで i が最後にとる値は？",
   "A[i+1] が存在するための i の条件は？"
  ],
  "explain": "i=4 のとき A[i+1] = A[5] を読んで範囲外になる。i+1 が最後の添字 要素数−1 以下であるためには i ≦ 要素数−2。直すと i は 0, 2 で [2, 1, 4, 3, 5]。",
  "traps": {
   "①": {
    "note": "終了値を大きくすると範囲外が増える。",
    "hypotheses": [
     "終了値の向きの誤り"
    ]
   },
   "②": {
    "note": "エラーは出ないが、2つ目の組（3と4）が入れ替わらない（[2, 1, 3, 4, 5]）。",
    "hypotheses": [
     "終了値を小さくしすぎた"
    ]
   },
   "④": {
    "note": "さらに大きくなり、やはり範囲外。",
    "hypotheses": [
     "終了値を大きくすれば直ると考えた"
    ]
   }
  },
  "why": {
   "q": "要素数(A) − 2 とする根拠は？",
   "choices": [
    "最後の要素は入れ替えないから −1 をもう1回引く",
    "組の右側 A[i+1] の添字が 要素数−1 を超えないためには、i が 要素数−2 以下でなければならないから",
    "2ずつ増やすので2を引くから",
    "要素数が奇数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "元のプログラムで i がとる値は？",
    "choices": [
     "0, 2, 4, 6",
     "0, 2, 4",
     "0, 2"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "終了値4を含む。"
   },
   {
    "q": "i=4 のとき A[i+1] は？",
    "choices": [
     "A[0]",
     "A[5]（範囲外）",
     "A[4]"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "添字は0〜4。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [1, 2, 3, 4, 5]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 0 から 要素数(A) - 1 まで 2 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜t = A[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜A[i] = A[i + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿A[i + 1] = t</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(A)</span></pre>"
 },
 {
  "id": "prog-0173",
  "k": [
   "k-dncl-int-div",
   "s-div-mod",
   "k-arith-op"
  ],
  "pattern": 2,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムで表示される値を答えよ。",
  "answer": 2,
  "unit": "",
  "time": 80,
  "hints": [
   "* ÷ % は同じ順位で左から。",
   "+ は最後。"
  ],
  "explain": "3*4=12、12÷5=2、2%2=0（* ÷ % は左から）。最後に 2+0 = 2。",
  "traps": {
   "0": {
    "note": "+ は最後。",
    "hypotheses": [
     "左から順に + も計算した"
    ]
   },
   "3": {
    "note": "12÷5 を 2.4 とせず、% の計算を確認。",
    "hypotheses": [
     "計算順の誤り"
    ]
   },
   "4": {
    "note": "% を忘れていないか。",
    "hypotheses": [
     "演算子の見落とし"
    ]
   }
  },
  "why": {
   "q": "+ が最後に計算される根拠は？",
   "choices": [
    "左から順に全部計算するから",
    "* ÷ % は + より優先順位が高いから",
    "+ は右端にないから",
    "% は + より後だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "3 * 4 ÷ 5 は？",
    "choices": [
     "0",
     "2",
     "2.4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "12÷5=2。"
   },
   {
    "q": "2 % 2 は？",
    "choices": [
     "2",
     "0",
     "1"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "余り0。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>x = 2 + 3 * 4 ÷ 5 % 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>表示する(x)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0174",
  "k": [
   "s-loop-cond",
   "k-while",
   "k-pat-counting"
  ],
  "pattern": 5,
  "level": 2,
  "format": "choice",
  "stem": "体育館の入場者数を数える。入場者は1分ごとに Nyujo[t] 人来る。定員 teiin に達したら（入場者数が定員以上になったら）その時点で入場を締め切る。次のプログラムを実行したときの表示を選べ（締め切った時刻 t と入場者数）。",
  "choices": [
   "8 68",
   "3 55",
   "4 85",
   "3 80"
  ],
  "answer": 2,
  "time": 80,
  "hints": [
   "ninzu の変化を書く。",
   "80 以上になったら終わる。"
  ],
  "explain": "12 → 30 → 55 → 85 で 80 以上になり終了。t は4（4分ぶん処理した）、ninzu は 85。この方法では最後の1分で定員を超えて入ることがある。",
  "traps": {
   "①": {
    "note": "t は1ずつ。",
    "hypotheses": [
     "更新の誤り"
    ]
   },
   "②": {
    "note": "判定は足した後の人数で行う。",
    "hypotheses": [
     "判定のタイミングの誤解"
    ]
   },
   "④": {
    "note": "ちょうど80で止まるわけではない。",
    "hypotheses": [
     "定員で打ち切られると考えた"
    ]
   }
  },
  "why": {
   "q": "85 人になる根拠は？",
   "choices": [
    "t が4だから",
    "判定は1分分を足した後に行うので、定員を超える人数を足してから止まるから",
    "定員が85だから",
    "Nyujo[3] が30だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "3分後の ninzu は？",
    "choices": [
     "85",
     "55",
     "30"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "12+18+25。"
   },
   {
    "q": "4分後の ninzu は？",
    "choices": [
     "77",
     "85",
     "80"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "55+30。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Nyujo = [12, 18, 25, 30, 22, 15, 9]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>teiin = 80</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>ninzu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>t = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>ninzu &lt; teiin and t &lt; 要素数(Nyujo) の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜ninzu = ninzu + Nyujo[t]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿t = t + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(t, \" \", ninzu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0175",
  "k": [
   "s-index-ref",
   "k-array-index",
   "s-trace-vars"
  ],
  "pattern": 10,
  "level": 2,
  "format": "choice",
  "stem": "配列 Saki を使って、配列 A の要素を「添字の大きい方から」新しい配列 Gyaku に入れる。次のプログラムを実行したとき表示される Gyaku を選べ。",
  "choices": [
   "[9, 7, 4, 2]",
   "[4, 9, 2, 7]",
   "[7, 2, 9, 4]"
  ],
  "answer": 1,
  "time": 80,
  "hints": [
   "i=0 のとき書き込む位置は？",
   "n−1−i を i=0〜3 で計算。"
  ],
  "explain": "A[0]=7 は Gyaku[3]、A[1]=2 は Gyaku[2]、…と逆の位置に入る。[4, 9, 2, 7]。元の配列はそのままで、新しい配列に逆順を作っている（交換は不要）。",
  "traps": {
   "①": {
    "note": "大きい順ではなく、位置を逆にする。",
    "hypotheses": [
     "逆順と降順の混同"
    ]
   },
   "③": {
    "note": "書き込む位置は n−1−i。",
    "hypotheses": [
     "逆順の位置の計算を省いた"
    ]
   }
  },
  "why": {
   "q": "一時変数を使わずに逆順にできる根拠は？",
   "choices": [
    "n−1−i は必ず i より大きいから",
    "書き込み先が別の配列 Gyaku なので、元の A の値が上書きされないから",
    "A の要素数が偶数だから",
    "Gyaku の初期値が0だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=0 のとき書き込む添字は？",
    "choices": [
     "0",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "n−1−0。"
   },
   {
    "q": "Gyaku[1] に入る値は？",
    "choices": [
     "4",
     "9",
     "2"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "i=2 の A[2]。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [7, 2, 9, 4]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>Gyaku = [0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿Gyaku[n - 1 - i] = A[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(Gyaku)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0176",
  "k": [
   "s-compound-cond",
   "k-py-logical-op",
   "k-pat-counting"
  ],
  "pattern": 3,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 1,
  "unit": "",
  "time": 80,
  "hints": [
   "( ) の中が真になる要素は？",
   "not で真偽が逆になる。"
  ],
  "explain": "not (2の倍数 または 3の倍数) ＝「2の倍数でも3の倍数でもない」。当てはまるのは 7 だけで 1。9 は3の倍数、45 も3の倍数。",
  "traps": {
   "7": {
    "note": "not は ( ) 全体にかかる。",
    "hypotheses": [
     "not のかかる範囲の誤り"
    ]
   },
   "6": {
    "note": "not で逆になる。",
    "hypotheses": [
     "not の見落とし"
    ]
   }
  },
  "why": {
   "q": "9 が数えられない根拠は？",
   "choices": [
    "not は先頭の条件だけに付くから",
    "9 は3の倍数で ( ) の中が真になり、not で偽になるから",
    "9 は奇数だから",
    "9 は Data の後ろの方にあるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "x=45 のとき ( ) の中は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "45 % 3 == 0。"
   },
   {
    "q": "x=7 のとき条件全体は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "( ) が偽 → not で真。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Data = [12, 7, 30, 45, 18, 9, 60]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Data) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜x = Data[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし not (x % 2 == 0 or x % 3 == 0) ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(kosu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0177",
  "k": [
   "k-dhondt",
   "s-dhondt",
   "s-max-min"
  ],
  "pattern": 12,
  "level": 3,
  "format": "choice",
  "stem": "2つの部活動（0と1）に、希望者数 Kibo に応じて体育館の使用枠5コマをドント方式で配分する（各回、Kibo[i] ÷（すでに得たコマ数＋1）が最大の部に1コマ。同じ値なら番号の小さい部）。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "[4, 1]",
   "[3, 2]",
   "[5, 0]"
  ],
  "answer": 1,
  "time": 80,
  "hints": [
   "各回、2つの値を計算して比べる。",
   "同じ値のときは「そうでなければ」で部0。"
  ],
  "explain": "比べる値は 部0: 36, 18, 12, 9, …、部1: 24, 12, 8, …。大きい順に 36(部0), 24(部1), 18(部0), 12(部0 と部1 が同値 → 部0), 12(部1)。[3, 2]。希望者の比 36:24 = 3:2 に一致する。",
  "traps": {
   "①": {
    "note": "毎回、割る数が変わることを確認しよう。",
    "hypotheses": [
     "割る数の更新の見落とし"
    ]
   },
   "③": {
    "note": "部1 も24で2回目に選ばれる。",
    "hypotheses": [
     "比較の誤り"
    ]
   }
  },
  "why": {
   "q": "4回目に部0 が選ばれる根拠は？",
   "choices": [
    "部1 はすでに2コマあるから",
    "36÷3=12 と 24÷2=12 が等しく、> が偽になるので そうでなければ の部0 になるから",
    "部0 の希望者が多いから",
    "> は等しいとき真になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "3回目に比べる値は？",
    "choices": [
     "部0: 36、部1: 12",
     "部0: 18、部1: 12",
     "部0: 12、部1: 24"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "その時点のコマ数＋1 で割る。"
   },
   {
    "q": "4回目の結果は？",
    "choices": [
     "部0",
     "部1"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "12 > 12 は偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kibo = [36, 24]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Koma = [0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>k を 1 から 5 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Kibo[1] / (Koma[1] + 1) &gt; Kibo[0] / (Koma[0] + 1) ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜｜Koma[1] = Koma[1] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿⎿Koma[0] = Koma[0] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>表示する(Koma)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0178",
  "k": [
   "k-route-problem",
   "s-shortest-route",
   "k-py-2d-array"
  ],
  "pattern": 15,
  "level": 3,
  "format": "number",
  "stem": "地点0から地点3へ行く。Kyori[a, b] は a から b への直接の道のり（道がなければ 99）。中継地点を1つ（1 または 2）通る経路と、直接行く経路の中で最短の道のりを求める。表示される値を答えよ。",
  "answer": 12,
  "unit": "",
  "time": 80,
  "hints": [
   "3つの経路の道のりを計算する。",
   "中継を2つ通る経路は調べている？"
  ],
  "explain": "直接 15、地点1経由 4+9=13、地点2経由 7+5=12。最短12。ただし中継を2つ通る 0→1→2→3 は 4+2+5=11 でさらに短い。このプログラムは中継1つまでしか調べないので、本当の最短とは限らない。",
  "traps": {
   "15": {
    "note": "短い方を残す。",
    "hypotheses": [
     "最大と最小の取り違え"
    ]
   },
   "11": {
    "note": "0→1→2→3（11）はこのプログラムでは調べない。",
    "hypotheses": [
     "プログラムの範囲を超えて考えた"
    ]
   },
   "13": {
    "note": "地点2経由（12）の方が短い。",
    "hypotheses": [
     "比較の途中で止めた"
    ]
   }
  },
  "why": {
   "q": "このプログラムの結果が本当の最短とは限らない根拠は？",
   "choices": [
    "saitan の初期値が直接の道のりだから",
    "中継地点を2つ以上通る経路を調べていないから",
    "Kyori が対称だから",
    "m は1と2しかないから最短になる"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "地点1経由の道のりは？",
    "choices": [
     "6",
     "13",
     "11"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "4+9。"
   },
   {
    "q": "0→1→2→3 の道のりは？",
    "choices": [
     "13",
     "11",
     "12"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "4+2+5。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kyori = [[0, 4, 7, 15], [4, 0, 2, 9], [7, 2, 0, 5], [15, 9, 5, 0]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>saitan = Kyori[0, 3]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>m を 1 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜d = Kyori[0, m] + Kyori[m, 3]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜もし d &lt; saitan ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>⎿⎿saitan = d</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>表示する(saitan)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0179",
  "k": [
   "k-scheduling",
   "s-max-min",
   "s-update-state"
  ],
  "pattern": 14,
  "level": 3,
  "format": "number",
  "stem": "印刷の仕事を、2台のプリンタ（0と1）のうち先に空く方に順に割り当てる。Owari[p] はプリンタ p が空く時刻、Jikan[i] は仕事 i にかかる時間。同じ時刻に空くならプリンタ0を使う。すべて時刻0から始める。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 13,
  "unit": "",
  "time": 80,
  "hints": [
   "Owari の変化を表にする。",
   "同時に空くときはプリンタ0。"
  ],
  "explain": "仕事0→プリンタ0（0〜5）、仕事1→プリンタ1（0〜3）、仕事2→プリンタ1（3〜7）、仕事3→プリンタ0（5〜7）、仕事4→プリンタ0（7〜13）（7 と 7 で同時 → 0）。全部終わるのは13。",
  "traps": {
   "20": {
    "note": "先に空く方を選ぶ。",
    "hypotheses": [
     "向きの取り違え（遅く空く方を選んだ）"
    ]
   },
   "10": {
    "note": "全仕事の合計の半分ではない。",
    "hypotheses": [
     "見積もりの誤り"
    ]
   }
  },
  "why": {
   "q": "仕事2 がプリンタ1 になる根拠は？",
   "choices": [
    "プリンタ1 の方が速いから",
    "その時点で Owari[1]=3 が Owari[0]=5 より小さく、先に空くから",
    "仕事2 は偶数番目だから",
    "Jikan[2] が4だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "仕事1 の後の Owari は？",
    "choices": [
     "[3, 5]",
     "[5, 3]",
     "[8, 0]"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "プリンタ1 に割り当て。"
   },
   {
    "q": "仕事4 を割り当てる直前の Owari は？",
    "choices": [
     "[7, 9]",
     "[7, 7]",
     "[5, 7]"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "仕事3 はプリンタ0（5+2）。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Jikan = [5, 3, 4, 2, 6]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Owari = [0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Jikan) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし Owari[1] &lt; Owari[0] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜｜p = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜⎿p = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>⎿Owari[p] = Owari[p] + Jikan[i]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>表示する(最大値(Owari[0], Owari[1]))</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0180",
  "k": [
   "s-index-ref",
   "k-array-index",
   "k-pat-counting"
  ],
  "pattern": 14,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 80,
  "hints": [
   "比べるのは A[i] と A[i−1]。",
   "隣り合う組を左から順に。"
  ],
  "explain": "隣どうしが等しい組を数える。(6,6)、(2,2)、(2,2) の3組。最後の 6 は隣の 8 と違うので数えない（離れた6どうしは比べない）。",
  "traps": {
   "4": {
    "note": "等しい組を数える。",
    "hypotheses": [
     "== と != の混同"
    ]
   },
   "5": {
    "note": "同じ値の個数ではなく、隣り合う等しい組の数。",
    "hypotheses": [
     "数える対象の誤解"
    ]
   }
  },
  "why": {
   "q": "A[1] と A[7] の 6 が組にならない根拠は？",
   "choices": [
    "i は7まで動かないから",
    "比べるのは隣どうし（A[i] と A[i−1]）だけだから",
    "6 が3個あるから",
    "== は等しいとき偽だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "比べる組の数は？",
    "choices": [
     "6",
     "7",
     "8"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "i=1〜7。"
   },
   {
    "q": "i=5 のとき条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "A[5]=2, A[4]=2。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [3, 6, 6, 2, 2, 2, 8, 6]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kosu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 1 から 要素数(A) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜もし A[i] == A[i - 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿kosu = kosu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kosu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0181",
  "k": [
   "k-loop",
   "k-dncl-loop",
   "s-trace-vars"
  ],
  "pattern": 3,
  "level": 1,
  "format": "number",
  "stem": "次のプログラムを実行したとき、最後に表示される値を答えよ。",
  "answer": 64,
  "unit": "",
  "time": 80,
  "hints": [
   "繰り返しは何回？",
   "1回ごとに x は2倍。"
  ],
  "explain": "x は 2, 4, 8, 16, 32, 64 と6回2倍される。2⁶ = 64。",
  "traps": {
   "32": {
    "note": "6も含む。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   },
   "13": {
    "note": "* は掛け算。",
    "hypotheses": [
     "2倍と+2の混同"
    ]
   },
   "12": {
    "note": "2×6 ではなく、2を6回掛ける。",
    "hypotheses": [
     "累乗と掛け算の混同"
    ]
   }
  },
  "why": {
   "q": "64 になる根拠は？",
   "choices": [
    "6回目に x=6 になるから",
    "1 を2倍する処理を6回繰り返すので 2⁶ になるから",
    "2 × 6 だから",
    "i の合計だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "繰り返しの回数は？",
    "choices": [
     "7",
     "6",
     "5"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "1〜6。"
   },
   {
    "q": "3回目の後の x は？",
    "choices": [
     "4",
     "8",
     "6"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "2→4→8。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>x = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 6 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>⎿x = x * 2</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>表示する(x)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0182",
  "k": [
   "k-if",
   "s-branch-cond",
   "k-pat-range-judge"
  ],
  "pattern": 9,
  "level": 1,
  "format": "choice",
  "stem": "BMI の値 b で判定する。次のプログラムに 25 を入力したときの表示を選べ。",
  "choices": [
   "普通体重 肥満",
   "低体重",
   "普通体重",
   "肥満"
  ],
  "answer": 3,
  "time": 80,
  "hints": [
   "境界値25を各条件に入れる。",
   "< は等しいとき偽。"
  ],
  "explain": "25 < 18.5 は偽、25 < 25 も偽なので そうでなければ で「肥満」。境界の 25 は「25未満」に入らない。",
  "traps": {
   "①": {
    "note": "表示されるのはどちらか1つ。",
    "hypotheses": [
     "分岐の誤解"
    ]
   },
   "②": {
    "note": "25 < 18.5 は偽。",
    "hypotheses": [
     "条件の判定ミス"
    ]
   },
   "③": {
    "note": "書かれているのは < 。",
    "hypotheses": [
     "未満と以下の混同"
    ]
   }
  },
  "why": {
   "q": "25 が「普通体重」にならない根拠は？",
   "choices": [
    "そうでなければ は必ず実行されるから",
    "25 < 25 は偽で、2つ目の条件を満たさないから",
    "25 は18.5 より大きいから",
    "入力が整数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "25 < 25 は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "等しいとき < は偽。"
   },
   {
    "q": "最後に実行されるのは？",
    "choices": [
     "もし の中",
     "そうでなければ の中",
     "そうでなくもし の中"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "どれも偽。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>b = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>もし b &lt; 18.5 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜表示する(\"低体重\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>そうでなくもし b &lt; 25 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜表示する(\"普通体重\")</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿表示する(\"肥満\")</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0183",
  "k": [
   "k-pat-accumulator",
   "s-accumulate",
   "k-loop"
  ],
  "pattern": 13,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 25,
  "unit": "",
  "time": 80,
  "hints": [
   "i がとる値を書き出す。",
   "その和を計算する。"
  ],
  "explain": "i は 1, 3, 5, 7, 9 の奇数。和は 25（＝5²、奇数を n 個足すと n²）。",
  "traps": {
   "16": {
    "note": "9 も含む。",
    "hypotheses": [
     "終了値を含まないと考えた"
    ]
   },
   "45": {
    "note": "2ずつ増える。",
    "hypotheses": [
     "増分の読み落とし"
    ]
   },
   "20": {
    "note": "2から始まる偶数の和ではない。",
    "hypotheses": [
     "開始値の誤認"
    ]
   }
  },
  "why": {
   "q": "足されるのが奇数だけである根拠は？",
   "choices": [
    "s が奇数だから",
    "1 から始めて2ずつ増やすので、i は奇数だけをとるから",
    "9 が奇数だから",
    "% 2 で判定しているから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i がとる値の個数は？",
    "choices": [
     "9",
     "5",
     "4"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "1,3,5,7,9。"
   },
   {
    "q": "1+3+5 は？",
    "choices": [
     "15",
     "9",
     "8"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "順に足す。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>s = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>i を 1 から 9 まで 2 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>⎿s = s + i</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>表示する(s)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0184",
  "k": [
   "s-index-as-value",
   "k-array-index",
   "s-trace-vars"
  ],
  "pattern": 14,
  "level": 3,
  "format": "choice",
  "stem": "暗号化のため、文字の番号（0〜4）を配列 Hyo で置きかえる。Bun は文字の番号の並びである。次のプログラムを実行したときの表示を選べ。",
  "choices": [
   "[1, 3, 0, 2]",
   "[0, 1, 3, 4]",
   "[3, 0, 4, 1]"
  ],
  "answer": 1,
  "time": 80,
  "hints": [
   "Bun[i] の値を Hyo の添字にする。",
   "1つずつ置きかえる。"
  ],
  "explain": "Bun[0]=1 → Hyo[1]=0、Bun[1]=3 → Hyo[3]=1、Bun[2]=0 → Hyo[0]=3、Bun[3]=2 → Hyo[2]=4。[0, 1, 3, 4]。番号を添字にして置きかえ表を引いている。",
  "traps": {
   "①": {
    "note": "(04) で Bun[i] は書きかえられる。元の並びのままではない。",
    "hypotheses": [
     "代入の見落とし"
    ]
   },
   "③": {
    "note": "添字は Bun[i]。",
    "hypotheses": [
     "値ではなく位置で置きかえた"
    ]
   }
  },
  "why": {
   "q": "Hyo[Bun[i]] で置きかえられる根拠は？",
   "choices": [
    "Bun[i] を Hyo の中で探すから",
    "元の番号 Bun[i] を添字にして、置きかえ表 Hyo の対応する番号を取り出すから",
    "Hyo と Bun の同じ位置の値を足すから",
    "i を添字にして Hyo を読むから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Bun[0] の新しい値は？",
    "choices": [
     "1",
     "0",
     "3"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Hyo[1]。"
   },
   {
    "q": "Bun[2] の新しい値は？",
    "choices": [
     "0",
     "3",
     "4"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Hyo[0]。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Hyo = [3, 0, 4, 1, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Bun = [1, 3, 0, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>i を 0 から 要素数(Bun) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿Bun[i] = Hyo[Bun[i]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(Bun)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0185",
  "k": [
   "k-while",
   "s-loop-cond",
   "s-div-mod"
  ],
  "pattern": 12,
  "level": 2,
  "format": "number",
  "stem": "次のプログラムに 3 と 6 をそれぞれ入力して実行した。6 を入力したときに表示される値を答えよ（3 を入力すると 4 と表示される）。",
  "answer": 3,
  "unit": "",
  "time": 80,
  "hints": [
   "x の変化を書く。",
   "x % 5 == 0 になったら終わる。"
  ],
  "explain": "6 → 9 → 12 → 15 で 5 の倍数になる。3回。3 なら 3→6→9→12→15 で4回。3ずつ足して初めて5の倍数になるまでの回数。",
  "traps": {
   "0": {
    "note": "5の倍数でない間続ける。",
    "hypotheses": [
     "条件の向きの誤り"
    ]
   },
   "4": {
    "note": "3 を入力したときの値。",
    "hypotheses": [
     "問いの読み違い"
    ]
   },
   "9": {
    "note": "x の値ではなく回数。",
    "hypotheses": [
     "変数の取り違え"
    ]
   }
  },
  "why": {
   "q": "6 のとき 3 回で終わる根拠は？",
   "choices": [
    "5 回までしか繰り返さないから",
    "15 になったとき 15 % 5 != 0 が偽になるから",
    "6 は 3 の倍数だから",
    "x が10を超えたから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "9 % 5 は？",
    "choices": [
     "0",
     "4",
     "1"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "9 = 5×1 + 4。"
   },
   {
    "q": "15 % 5 != 0 は？",
    "choices": [
     "偽",
     "真"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "余り0。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>x = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>x % 5 != 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜x = x + 3</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(kaisu)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0186",
  "k": [
   "k-parameter-return",
   "s-function-io",
   "k-pat-for-if-nest"
  ],
  "pattern": 7,
  "level": 2,
  "format": "number",
  "stem": "関数 sosu(n) は、n が素数なら1、そうでなければ0を返す。次のプログラムを実行したとき表示される値を答えよ。",
  "answer": 60,
  "unit": "",
  "time": 80,
  "hints": [
   "10〜20 の素数を書き出す。",
   "sosu(n) == 1 のときだけ足す。"
  ],
  "explain": "10〜20 の素数は 11, 13, 17, 19。和は 60。関数の中身を知らなくても、「何を返すか」が分かれば使える。",
  "traps": {
   "4": {
    "note": "足すのは n。",
    "hypotheses": [
     "和と個数の混同"
    ]
   },
   "77": {
    "note": "15 や 17 の判定を確認しよう（15 は素数でない）。",
    "hypotheses": [
     "素数の判定ミス"
    ]
   }
  },
  "why": {
   "q": "関数の中身が書かれていなくても答えが求まる根拠は？",
   "choices": [
    "素数は覚えるものだから",
    "関数の入力と戻り値の関係（素数なら1）が説明されているから",
    "関数は必ず1を返すから",
    "n が20以下だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "sosu(15) は？",
    "choices": [
     "15",
     "0",
     "1"
    ],
    "answer": 1,
    "cause": "know",
    "fix": "15 = 3×5。"
   },
   {
    "q": "10〜20 の素数の個数は？",
    "choices": [
     "3",
     "4",
     "5"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "11, 13, 17, 19。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n を 10 から 20 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>｜もし sosu(n) == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>⎿⎿goukei = goukei + n</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>表示する(goukei)</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0187",
  "k": [
   "s-nested-loop",
   "k-py-2d-array",
   "s-index-ref"
  ],
  "pattern": 10,
  "level": 3,
  "format": "choice",
  "stem": "3×3 のマス目 M（M[r, c] は r 行 c 列）を時計回りに90度回転した N を作る。次のプログラムを実行したとき表示される N[0] を選べ。",
  "choices": [
   "[7, 4, 1]",
   "[1, 4, 7]",
   "[3, 6, 9]",
   "[1, 2, 3]"
  ],
  "answer": 0,
  "time": 80,
  "hints": [
   "M[2, 0]=7 はどこに入る？",
   "N[0, 0], N[0, 1], N[0, 2] に入る M の要素は？"
  ],
  "explain": "M[r, c] は N[c, 2−r] に入る。N の0行目には c=0 の値が r=2,1,0 の順に入るので [7, 4, 1]。左の列が下から上へ並び、上の行になる（時計回りの回転）。",
  "traps": {
   "②": {
    "note": "列の位置は 2−r。",
    "hypotheses": [
     "回転と転置の混同"
    ]
   },
   "③": {
    "note": "反時計回りになる。",
    "hypotheses": [
     "回転の向きの取り違え"
    ]
   },
   "④": {
    "note": "N[0] は M[0] とは違う。",
    "hypotheses": [
     "変換の見落とし"
    ]
   }
  },
  "why": {
   "q": "N[0] が [7, 4, 1] になる根拠は？",
   "choices": [
    "N[0] は M[0] と同じだから",
    "N[0, 2−r] には M[r, 0] が入るので、r=2,1,0 の値 7,4,1 が順に並ぶから",
    "M の最後の行を逆順にしたものだから",
    "回転すると値が小さい順に並ぶから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "M[2, 0]=7 が入る位置は？",
    "choices": [
     "N[0, 2]",
     "N[0, 0]",
     "N[2, 0]"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "c=0, 2−r=0。"
   },
   {
    "q": "M[0, 0]=1 が入る位置は？",
    "choices": [
     "N[2, 2]",
     "N[0, 2]",
     "N[0, 0]"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "c=0, 2−0=2。"
   }
  ],
  "material": "<pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>M = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>N = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>r を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜c を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿N[c, 2 - r] = M[r, c]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>表示する(N[0])</span></pre>",
  "sim": "prog-trace"
 },
 {
  "id": "prog-0188",
  "k": [
   "s-fill-expression",
   "c-dncl-fill",
   "a-long-program",
   "k-pat-tiered-fee"
  ],
  "pattern": 16,
  "level": 1,
  "format": "choice",
  "stem": "空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>Henkyaku[i] - Kigen[i] + 1</code>",
   "<code>Henkyaku[i] - Kigen[i] - 1</code>",
   "<code>Kigen[i] - Henkyaku[i]</code>",
   "<code>Henkyaku[i] - Kigen[i]</code>"
  ],
  "answer": 3,
  "time": 120,
  "hints": [
   "期限の日ちょうどに返したとき okure はいくつであるべき？",
   "本0（期限5日、返却7日）で確かめる。"
  ],
  "explain": "遅れた日数は「返した日 − 期限の日」。期限の日に返せば 0、翌日なら 1 になる。正しく埋めると表示は 440。",
  "traps": {
   "①": {
    "note": "期限の日に返したら遅れは0日。+1 は不要。",
    "hypotheses": [
     "植木算の1ずれ"
    ]
   },
   "②": {
    "note": "期限の翌日に返したら1日遅れ。−1 は不要。",
    "hypotheses": [
     "植木算の1ずれ"
    ]
   },
   "③": {
    "note": "引く順が逆。遅れた日数は「返した日 − 期限」。",
    "hypotheses": [
     "差の向きの誤り"
    ]
   }
  },
  "why": {
   "q": "Henkyaku[i] − Kigen[i] とする根拠は？",
   "choices": [
    "Kigen の方が必ず大きいから",
    "期限の日に返すと0、1日遅れると1になり、遅れた日数と一致するから",
    "日の番号は大きい方から引く決まりだから",
    "延滞料は負にならないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "本0 は何日遅れ？",
    "choices": [
     "1",
     "2",
     "3"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "7−5。"
   },
   {
    "q": "本1（期限8、返却8）の okure は？",
    "choices": [
     "-1",
     "0",
     "1"
    ],
    "answer": 1,
    "cause": "overlook",
    "fix": "期限の日に返したら遅れなし。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書委員の川村さんは、返却が遅れた本の延滞料を計算するプログラムを作った。本 i の返却期限の日を Kigen[i]、実際に返した日を Henkyaku[i]（どちらも4月1日を1とした日の番号）とする。期限を過ぎた日数1日につき10円、ただし1冊あたりの延滞料は300円を上限とする。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kigen = [5, 8, 8, 12, 15]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Henkyaku = [7, 8, 20, 11, 52]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kigen) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜okure = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし okure &gt; 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = okure * 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜⎿ryokin = 300</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿goukei = goukei + ryokin</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(goukei)</span></pre>",
  "group": "prog-G01",
  "mock": true
 },
 {
  "id": "prog-0189",
  "k": [
   "s-fill-expression",
   "c-dncl-fill",
   "a-long-program",
   "k-pat-tiered-fee",
   "s-boundary-check"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［イ］に入る条件を選べ。",
  "choices": [
   "<code>ryokin &lt; 300</code>",
   "<code>okure &gt; 300</code>",
   "<code>ryokin == 300</code>",
   "<code>ryokin &gt; 300</code>"
  ],
  "answer": 3,
  "time": 120,
  "hints": [
   "上限の300円を超えた料金をどうしたい？",
   "本4（37日遅れ）で確かめる。"
  ],
  "explain": "1冊の料金が300円を超えたら300円にそろえる。本4は37日遅れで370円 → 300円。正しく埋めると表示は 440。",
  "traps": {
   "①": {
    "note": "300円未満の料金がすべて300円になってしまう。",
    "hypotheses": [
     "不等号の向きの誤り"
    ]
   },
   "②": {
    "note": "比べるのは日数ではなく料金（300日を超えることはない）。",
    "hypotheses": [
     "比べる変数の取り違え"
    ]
   },
   "③": {
    "note": "370円のときに上限が効かない。",
    "hypotheses": [
     "上限の意味の誤解"
    ]
   }
  },
  "why": {
   "q": "ryokin > 300 とする根拠は？",
   "choices": [
    "okure は300を超えないから",
    "300円を超えたときだけ300円に置きかえれば、それ以下の料金はそのまま残るから",
    "300円以下の料金を0にするため",
    "== では計算が遅いから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "本4 の ryokin（上限前）は？",
    "choices": [
     "300",
     "370",
     "37"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "37日×10円。"
   },
   {
    "q": "本2 の ryokin は？",
    "choices": [
     "12",
     "120",
     "300"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "12日×10円。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書委員の川村さんは、返却が遅れた本の延滞料を計算するプログラムを作った。本 i の返却期限の日を Kigen[i]、実際に返した日を Henkyaku[i]（どちらも4月1日を1とした日の番号）とする。期限を過ぎた日数1日につき10円、ただし1冊あたりの延滞料は300円を上限とする。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kigen = [5, 8, 8, 12, 15]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Henkyaku = [7, 8, 20, 11, 52]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kigen) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜okure = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし okure &gt; 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = okure * 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜⎿ryokin = 300</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿goukei = goukei + ryokin</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(goukei)</span></pre>",
  "group": "prog-G01",
  "mock": true
 },
 {
  "id": "prog-0190",
  "k": [
   "c-dncl-trace",
   "a-long-program",
   "s-accumulate",
   "k-pat-tiered-fee"
  ],
  "pattern": 16,
  "level": 2,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、プログラムを実行して表示される値を答えよ。",
  "answer": 440,
  "unit": "",
  "time": 150,
  "hints": [
   "本ごとに okure と ryokin を表にする。",
   "okure が0以下の本は足さない。"
  ],
  "explain": "本0: 2日→20円、本1: 0日→なし、本2: 12日→120円、本3: 返却が期限より前（−1）→なし、本4: 37日→370円→上限300円。合計 20+120+300 = 440。",
  "traps": {
   "510": {
    "note": "本4 に上限300円を適用したか確認。",
    "hypotheses": [
     "上限の適用忘れ"
    ]
   },
   "450": {
    "note": "本3 は期限前に返している（料金なし）。",
    "hypotheses": [
     "負の日数の扱い"
    ]
   },
   "470": {
    "note": "遅れた日数を1日多く数えていないか。",
    "hypotheses": [
     "植木算の1ずれ"
    ]
   }
  },
  "why": {
   "q": "本3 が料金に含まれない根拠は？",
   "choices": [
    "本3 は期限が12日だから",
    "okure = −1 で okure > 0 が偽になり、料金を計算しないから",
    "本3 は上限を超えたから",
    "goukei が初期化されたから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "本4 の料金は？",
    "choices": [
     "0",
     "300",
     "370"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "上限300円。"
   },
   {
    "q": "本3 の okure は？",
    "choices": [
     "0",
     "-1",
     "1"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "11−12。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書委員の川村さんは、返却が遅れた本の延滞料を計算するプログラムを作った。本 i の返却期限の日を Kigen[i]、実際に返した日を Henkyaku[i]（どちらも4月1日を1とした日の番号）とする。期限を過ぎた日数1日につき10円、ただし1冊あたりの延滞料は300円を上限とする。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kigen = [5, 8, 8, 12, 15]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Henkyaku = [7, 8, 20, 11, 52]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kigen) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜okure = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし okure &gt; 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = okure * 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜⎿ryokin = 300</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿goukei = goukei + ryokin</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(goukei)</span></pre>",
  "group": "prog-G01",
  "mock": true
 },
 {
  "id": "prog-0191",
  "k": [
   "a-condition-change",
   "s-boundary-check",
   "c-dncl-trace"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "期限の後に2日間の猶予を設け、猶予を過ぎた日数1日につき10円とすることにした。(05) を okure = Henkyaku[i] − Kigen[i] − 2 に変えたとき、表示される値を答えよ。",
  "answer": 400,
  "unit": "",
  "time": 150,
  "hints": [
   "各本の okure を2減らす。",
   "上限も忘れずに。"
  ],
  "explain": "okure は 本0: 0、本1: −2、本2: 10、本3: −3、本4: 35。料金は 本2 が100円、本4 が350円→300円。合計 400。",
  "traps": {
   "420": {
    "note": "本0 は猶予内で無料になる。",
    "hypotheses": [
     "条件変更の反映漏れ"
    ]
   },
   "450": {
    "note": "本4 の上限を確認。",
    "hypotheses": [
     "上限の適用忘れ"
    ]
   },
   "380": {
    "note": "猶予の2日を引きすぎていないか。",
    "hypotheses": [
     "計算ミス"
    ]
   }
  },
  "why": {
   "q": "本0 が無料になる根拠は？",
   "choices": [
    "上限を超えたから",
    "2日遅れは猶予の範囲内で okure = 0 となり、okure > 0 が偽になるから",
    "本0 は期限前に返したから",
    "Kigen が5だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "本2 の新しい okure は？",
    "choices": [
     "14",
     "10",
     "12"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "12−2。"
   },
   {
    "q": "本4 の料金は？",
    "choices": [
     "370",
     "300",
     "350"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "350 > 300 なので上限。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書委員の川村さんは、返却が遅れた本の延滞料を計算するプログラムを作った。本 i の返却期限の日を Kigen[i]、実際に返した日を Henkyaku[i]（どちらも4月1日を1とした日の番号）とする。期限を過ぎた日数1日につき10円、ただし1冊あたりの延滞料は300円を上限とする。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kigen = [5, 8, 8, 12, 15]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Henkyaku = [7, 8, 20, 11, 52]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kigen) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜okure = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし okure &gt; 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = okure * 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜⎿ryokin = 300</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿goukei = goukei + ryokin</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(goukei)</span></pre>",
  "group": "prog-G01",
  "mock": true
 },
 {
  "id": "prog-0192",
  "k": [
   "a-condition-change",
   "s-boundary-check",
   "k-pat-tiered-fee"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "元のプログラムで、本4 の返却日を1日早めて Henkyaku[4] = 51 としたときの表示を選べ。",
  "choices": [
   "360",
   "450",
   "440",
   "430"
  ],
  "answer": 2,
  "time": 120,
  "hints": [
   "本4 の料金（上限前）は？",
   "上限は効く？"
  ],
  "explain": "本4 は36日遅れで360円だが、上限300円にそろえられるので料金は変わらない。表示は 440 のまま。上限がかかっている間は返却日を少し変えても料金は変わらない。",
  "traps": {
   "①": {
    "note": "合計ではなく本4 の料金を答えていないか。",
    "hypotheses": [
     "問いの読み違い"
    ]
   },
   "②": {
    "note": "早めても料金は増えない。",
    "hypotheses": [
     "向きの誤り"
    ]
   },
   "④": {
    "note": "本4 は36日遅れでも360円で上限を超える。",
    "hypotheses": [
     "上限の効果の見落とし"
    ]
   }
  },
  "why": {
   "q": "表示が変わらない根拠は？",
   "choices": [
    "延滞料は日数に比例しないから",
    "360円も300円を超えるので、上限により300円のままだから",
    "本4 は計算されないから",
    "Henkyaku は変更できないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "本4 の okure は？",
    "choices": [
     "35",
     "36",
     "37"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "51−15。"
   },
   {
    "q": "本4 の料金は？",
    "choices": [
     "350",
     "300",
     "360"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "上限。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書委員の川村さんは、返却が遅れた本の延滞料を計算するプログラムを作った。本 i の返却期限の日を Kigen[i]、実際に返した日を Henkyaku[i]（どちらも4月1日を1とした日の番号）とする。期限を過ぎた日数1日につき10円、ただし1冊あたりの延滞料は300円を上限とする。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kigen = [5, 8, 8, 12, 15]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Henkyaku = [7, 8, 20, 11, 52]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>goukei = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>i を 0 から 要素数(Kigen) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜okure = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし okure &gt; 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = okure * 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜⎿ryokin = 300</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿⎿goukei = goukei + ryokin</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(goukei)</span></pre>",
  "group": "prog-G01",
  "mock": true
 },
 {
  "id": "prog-0193",
  "k": [
   "s-index-as-value",
   "c-array-aggregate",
   "a-long-program",
   "c-dncl-fill"
  ],
  "pattern": 16,
  "level": 1,
  "format": "choice",
  "stem": "空欄［ア］（2か所とも同じ）に入る式を選べ。",
  "choices": [
   "<code>Uri[i]</code>",
   "<code>Uri[i] - 1</code>",
   "<code>Kakaku[i]</code>",
   "<code>i</code>"
  ],
  "answer": 0,
  "time": 120,
  "hints": [
   "Kosu[k] は何を数える？",
   "i 番目に売れた商品の番号は？"
  ],
  "explain": "i 番目に売れた商品の番号は Uri[i]。その番号の場所 Kosu[Uri[i]] を1増やすと、Kosu[k] が商品 k の個数になる。他の選択肢は範囲外のエラーになる（アプリで確認）。",
  "traps": {
   "②": {
    "note": "商品0 のとき Kosu[−1] で範囲外。商品番号は0から。",
    "hypotheses": [
     "0始まりの見落とし"
    ]
   },
   "③": {
    "note": "値段を添字にしてしまう（範囲外）。",
    "hypotheses": [
     "配列の取り違え"
    ]
   },
   "④": {
    "note": "i は何番目に売れたか。i=4 で Kosu[4]（範囲外）になる。",
    "hypotheses": [
     "添字と値の混同"
    ]
   }
  },
  "why": {
   "q": "Uri[i] を添字にする根拠は？",
   "choices": [
    "Uri と Kosu の要素数が同じだから",
    "売れた商品の番号ごとに数えたいので、番号そのものを Kosu の位置にするから",
    "売れた順番を記録するため",
    "i は商品番号だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=0 のとき増える Kosu は？",
    "choices": [
     "Kosu[2]",
     "Kosu[1]",
     "Kosu[0]"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Uri[0]=1。"
   },
   {
    "q": "最後の Kosu[1] は？",
    "choices": [
     "12",
     "5",
     "4"
    ],
    "answer": 1,
    "cause": "material",
    "fix": "Uri の中の1の個数。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】文化祭の模擬店では商品0〜3を売っている。Kakaku[k] は商品 k の値段（円）、配列 Uri には売れた商品の番号が売れた順に入っている。売上金額の合計と、売上金額が最も多い商品の番号を表示したい。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kakaku = [300, 250, 400, 150]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Uri = [1, 0, 2, 1, 2, 1, 2, 0, 1, 3, 2, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>Kosu = [0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>uriage = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i を 0 から 要素数(Uri) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜Kosu[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] = Kosu[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿uriage = uriage + <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>ichiban = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>j を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Kosu[j] * Kakaku[j] &gt; Kosu[ichiban] * Kakaku[ichiban] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿⎿ichiban = j</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(uriage, \" \", ichiban)</span></pre>",
  "group": "prog-G02",
  "mock": true
 },
 {
  "id": "prog-0194",
  "k": [
   "s-index-as-value",
   "c-array-aggregate",
   "a-long-program",
   "c-dncl-fill",
   "s-accumulate"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［イ］に入る式を選べ。",
  "choices": [
   "<code>Uri[i]</code>",
   "<code>Kakaku[i]</code>",
   "<code>Kakaku[Uri[i]]</code>",
   "<code>Kakaku[Kosu[Uri[i]]]</code>"
  ],
  "answer": 2,
  "time": 120,
  "hints": [
   "i 番目に売れた商品の値段は？",
   "値を添字に使う形を2段に。"
  ],
  "explain": "売れた商品の番号 Uri[i] を Kakaku の添字にすると、その商品の値段が取り出せる。それを uriage に足していく。",
  "traps": {
   "①": {
    "note": "商品番号を足してしまう。",
    "hypotheses": [
     "値段と番号の混同"
    ]
   },
   "②": {
    "note": "i は売れた順番。i=4 以降は範囲外。",
    "hypotheses": [
     "添字と値の混同"
    ]
   },
   "④": {
    "note": "個数を添字にしており意味がない（範囲外にもなる）。",
    "hypotheses": [
     "添字の取り違え"
    ]
   }
  },
  "why": {
   "q": "Kakaku[Uri[i]] でその商品の値段になる根拠は？",
   "choices": [
    "Uri[i] は値段だから",
    "Uri[i] が商品番号で、Kakaku の添字が商品番号に対応しているから",
    "Kakaku と Uri が同じ順に並んでいるから",
    "Kakaku[i] と同じ意味だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=2 で足される値段は？",
    "choices": [
     "2",
     "400",
     "250"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Uri[2]=2、Kakaku[2]=400。"
   },
   {
    "q": "Kakaku[i] で i=4 のとき？",
    "choices": [
     "0 が足される",
     "範囲外になる",
     "150 が足される"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Kakaku の添字は0〜3。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】文化祭の模擬店では商品0〜3を売っている。Kakaku[k] は商品 k の値段（円）、配列 Uri には売れた商品の番号が売れた順に入っている。売上金額の合計と、売上金額が最も多い商品の番号を表示したい。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kakaku = [300, 250, 400, 150]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Uri = [1, 0, 2, 1, 2, 1, 2, 0, 1, 3, 2, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>Kosu = [0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>uriage = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i を 0 から 要素数(Uri) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜Kosu[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] = Kosu[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿uriage = uriage + <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>ichiban = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>j を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Kosu[j] * Kakaku[j] &gt; Kosu[ichiban] * Kakaku[ichiban] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿⎿ichiban = j</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(uriage, \" \", ichiban)</span></pre>",
  "group": "prog-G02",
  "mock": true
 },
 {
  "id": "prog-0195",
  "k": [
   "s-index-as-value",
   "c-array-aggregate",
   "a-long-program",
   "c-dncl-trace",
   "s-accumulate"
  ],
  "pattern": 16,
  "level": 2,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、表示される uriage の値を答えよ。",
  "answer": 3600,
  "unit": "",
  "time": 150,
  "hints": [
   "商品ごとの個数を数える。",
   "個数×値段を合計する。"
  ],
  "explain": "Kosu = [2, 5, 4, 1]。売上は 300×2 + 250×5 + 400×4 + 150×1 = 600 + 1250 + 1600 + 150 = 3600。",
  "traps": {
   "3100": {
    "note": "個数を数え直そう（商品2 は4個、商品3 は1個）。",
    "hypotheses": [
     "数え落とし"
    ]
   },
   "12": {
    "note": "売れた個数ではなく金額。",
    "hypotheses": [
     "問いの読み違い"
    ]
   },
   "1100": {
    "note": "値段の和ではない。",
    "hypotheses": [
     "集計の誤解"
    ]
   }
  },
  "why": {
   "q": "合計が個数×値段の和と一致する根拠は？",
   "choices": [
    "最も売れた商品だけ足すから",
    "1個売れるたびにその商品の値段を足しているので、商品ごとにまとめると個数×値段になるから",
    "Kosu の合計に平均の値段を掛けたものだから",
    "Uri の値を足しているから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "商品2 の個数は？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "material",
    "fix": "Uri の中の2。"
   },
   {
    "q": "商品2 の売上は？",
    "choices": [
     "400",
     "1600",
     "1200"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "4×400。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】文化祭の模擬店では商品0〜3を売っている。Kakaku[k] は商品 k の値段（円）、配列 Uri には売れた商品の番号が売れた順に入っている。売上金額の合計と、売上金額が最も多い商品の番号を表示したい。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kakaku = [300, 250, 400, 150]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Uri = [1, 0, 2, 1, 2, 1, 2, 0, 1, 3, 2, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>Kosu = [0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>uriage = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i を 0 から 要素数(Uri) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜Kosu[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] = Kosu[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿uriage = uriage + <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>ichiban = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>j を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Kosu[j] * Kakaku[j] &gt; Kosu[ichiban] * Kakaku[ichiban] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿⎿ichiban = j</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(uriage, \" \", ichiban)</span></pre>",
  "group": "prog-G02",
  "mock": true
 },
 {
  "id": "prog-0196",
  "k": [
   "s-index-as-value",
   "c-array-aggregate",
   "a-long-program",
   "s-max-min"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄が正しく埋められているとき、表示される ichiban の値を選べ。",
  "choices": [
   "1",
   "2",
   "0",
   "3"
  ],
  "answer": 1,
  "time": 120,
  "hints": [
   "商品ごとの売上金額を求める。",
   "比べているのは Kosu[j] だけ？"
  ],
  "explain": "売上金額は 商品0: 600、商品1: 1250、商品2: 1600、商品3: 150。最も多いのは商品2。(10) は個数ではなく 個数×値段 で比べている。",
  "traps": {
   "①": {
    "note": "最も多く売れた（5個）のは商品1 だが、売上金額は 1250円で商品2 の1600円より少ない。",
    "hypotheses": [
     "個数と金額の混同"
    ]
   },
   "③": {
    "note": "初期値のまま更新されない、と考えていないか。",
    "hypotheses": [
     "更新の見落とし"
    ]
   },
   "④": {
    "note": "最後に調べる商品とは限らない。",
    "hypotheses": [
     "最後の値と最大の混同"
    ]
   }
  },
  "why": {
   "q": "ichiban が 2 になる根拠は？",
   "choices": [
    "商品2 が最後に売れたから",
    "(10) で 個数×値段 を比べており、商品2 の1600円が最大だから",
    "商品2 の値段が最も高いから",
    "Kosu[2] が最大だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "j=1 のとき条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "1250 > 600。"
   },
   {
    "q": "j=2 のとき条件は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "1600 > 1250。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】文化祭の模擬店では商品0〜3を売っている。Kakaku[k] は商品 k の値段（円）、配列 Uri には売れた商品の番号が売れた順に入っている。売上金額の合計と、売上金額が最も多い商品の番号を表示したい。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kakaku = [300, 250, 400, 150]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Uri = [1, 0, 2, 1, 2, 1, 2, 0, 1, 3, 2, 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>Kosu = [0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>uriage = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i を 0 から 要素数(Uri) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜Kosu[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] = Kosu[<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span>] + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>⎿uriage = uriage + <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>ichiban = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>j を 1 から 3 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Kosu[j] * Kakaku[j] &gt; Kosu[ichiban] * Kakaku[ichiban] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿⎿ichiban = j</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(uriage, \" \", ichiban)</span></pre>",
  "group": "prog-G02",
  "mock": true
 },
 {
  "id": "prog-0197",
  "k": [
   "s-update-state",
   "s-max-min",
   "a-long-program",
   "c-dncl-fill",
   "s-boundary-check"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［ア］に入る式を選べ（kaishi には連続期間の始まりの日の添字を入れる）。",
  "choices": [
   "<code>i - ren + 1</code>",
   "<code>i - ren</code>",
   "<code>ren</code>",
   "<code>i</code>"
  ],
  "answer": 0,
  "time": 150,
  "hints": [
   "i=1、ren=2 のとき始まりの添字は？",
   "具体例を式に代入して確かめる。"
  ],
  "explain": "今日（添字 i）までに ren 日続いているので、始まりの添字は i − ren + 1。例：i=1, ren=2 なら 0。正しく埋めると「8日目から4日間」。",
  "traps": {
   "②": {
    "note": "1日ずれる（例: i=1, ren=2 なら始まりは添字0）。",
    "hypotheses": [
     "植木算の1ずれ"
    ]
   },
   "③": {
    "note": "日数であって日の番号ではない。",
    "hypotheses": [
     "変数の意味の混同"
    ]
   },
   "④": {
    "note": "今日の添字。続いている期間の始まりではない。",
    "hypotheses": [
     "始点と終点の混同"
    ]
   }
  },
  "why": {
   "q": "+1 が必要な根拠は？",
   "choices": [
    "kaishi + 1 で表示するから",
    "ren 日の期間は今日を含むので、今日から ren−1 日さかのぼった日が始まりだから",
    "添字が1から始まるから",
    "ren の初期値が0だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1日目・2日目が続くとき、i=1 での ren は？",
    "choices": [
     "3",
     "2",
     "1"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "2日続いている。"
   },
   {
    "q": "その期間の始まりの添字は？",
    "choices": [
     "-1",
     "0",
     "1"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "1日目は添字0。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】ある町の12日間の最高気温（℃）が配列 Kion に入っている（Kion[0] が1日目）。最高気温が30℃以上の日（真夏日）が最も長く続いた期間の、始まりの日と日数を表示したい。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kion = [31, 33, 29, 32, 34, 35, 29, 36, 37, 38, 33, 28]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ren = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>saidai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kaishi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i を 0 から 要素数(Kion) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし Kion[i] &gt;= 30 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ren = ren + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし ren &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜saidai = ren</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜⎿kaishi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>⎿⎿ren = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>表示する(kaishi + 1, \"日目から\", saidai, \"日間\")</span></pre>",
  "group": "prog-G03",
  "mock": true
 },
 {
  "id": "prog-0198",
  "k": [
   "s-update-state",
   "s-max-min",
   "a-long-program",
   "c-dncl-fill"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［イ］に入るものを選べ。",
  "choices": [
   "<code>1</code>",
   "<code>ren - 1</code>",
   "<code>saidai</code>",
   "<code>0</code>"
  ],
  "answer": 3,
  "time": 120,
  "hints": [
   "30℃未満の日の後、次の真夏日の ren はいくつであるべき？",
   "ren は「今日まで何日続いているか」。"
  ],
  "explain": "真夏日でない日は連続が途切れるので ren を 0 に戻す。次の真夏日で ren = 1 になる。",
  "traps": {
   "①": {
    "note": "30℃未満の日は連続に含めない。1 にすると次の真夏日から2日と数えてしまう。",
    "hypotheses": [
     "数え直しの起点の誤り"
    ]
   },
   "②": {
    "note": "途切れたら0から数え直す。",
    "hypotheses": [
     "リセットの誤解"
    ]
   },
   "③": {
    "note": "最大値を引き継ぐと連続の長さがおかしくなる。",
    "hypotheses": [
     "変数の役割の混同"
    ]
   }
  },
  "why": {
   "q": "0 に戻す根拠は？",
   "choices": [
    "saidai と区別するため",
    "真夏日でない日は連続日数が0日で、次の真夏日に +1 されて1日目になるから",
    "ren を負にしないため",
    "0 は配列の先頭だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "3日目（29℃）の後の ren は？",
    "choices": [
     "1",
     "0",
     "2"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "途切れたので0。"
   },
   {
    "q": "4日目（32℃）の後の ren は？",
    "choices": [
     "2",
     "1",
     "3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "0+1。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】ある町の12日間の最高気温（℃）が配列 Kion に入っている（Kion[0] が1日目）。最高気温が30℃以上の日（真夏日）が最も長く続いた期間の、始まりの日と日数を表示したい。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kion = [31, 33, 29, 32, 34, 35, 29, 36, 37, 38, 33, 28]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ren = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>saidai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kaishi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i を 0 から 要素数(Kion) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし Kion[i] &gt;= 30 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ren = ren + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし ren &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜saidai = ren</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜⎿kaishi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>⎿⎿ren = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>表示する(kaishi + 1, \"日目から\", saidai, \"日間\")</span></pre>",
  "group": "prog-G03",
  "mock": true
 },
 {
  "id": "prog-0199",
  "k": [
   "s-update-state",
   "s-max-min",
   "a-long-program",
   "c-dncl-trace"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄が正しく埋められているとき、表示される内容を選べ。",
  "choices": [
   "8日目から5日間",
   "8日目から4日間",
   "7日目から4日間",
   "4日目から3日間"
  ],
  "answer": 1,
  "time": 150,
  "hints": [
   "30℃以上の日に○を付ける。",
   "○が続く区間の長さを比べる。"
  ],
  "explain": "真夏日の連続は 1〜2日目（2日）、4〜6日目（3日）、8〜11日目（4日）。最長は8日目からの4日間。kaishi は添字7なので +1 して「8日目」。",
  "traps": {
   "①": {
    "note": "12日目は28℃で途切れる。8〜11日目の4日間。",
    "hypotheses": [
     "数えすぎ"
    ]
   },
   "③": {
    "note": "表示は kaishi + 1（添字を日目に直す）。",
    "hypotheses": [
     "添字と日目の1ずれ"
    ]
   },
   "④": {
    "note": "8日目からの4日間の方が長い。",
    "hypotheses": [
     "最後まで追っていない"
    ]
   }
  },
  "why": {
   "q": "「8日目」と表示される根拠は？",
   "choices": [
    "ren が8になるから",
    "最長の期間の始まりの添字は7で、表示で +1 して日目に直しているから",
    "Kion[8] が最大だから",
    "8日目が最も暑いから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最長の連続は何日間？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "material",
    "fix": "8〜11日目。"
   },
   {
    "q": "その始まりの添字は？",
    "choices": [
     "10",
     "7",
     "8"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "8日目＝添字7。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】ある町の12日間の最高気温（℃）が配列 Kion に入っている（Kion[0] が1日目）。最高気温が30℃以上の日（真夏日）が最も長く続いた期間の、始まりの日と日数を表示したい。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kion = [31, 33, 29, 32, 34, 35, 29, 36, 37, 38, 33, 28]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ren = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>saidai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kaishi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i を 0 から 要素数(Kion) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし Kion[i] &gt;= 30 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ren = ren + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし ren &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜saidai = ren</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜⎿kaishi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>⎿⎿ren = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>表示する(kaishi + 1, \"日目から\", saidai, \"日間\")</span></pre>",
  "group": "prog-G03",
  "mock": true
 },
 {
  "id": "prog-0200",
  "k": [
   "a-condition-change",
   "s-boundary-check",
   "s-update-state"
  ],
  "pattern": 16,
  "level": 3,
  "format": "choice",
  "stem": "猛暑日（最高気温35℃以上）の最長の連続を調べるため、(06) の 30 を 35 に変えた。表示される内容を選べ。",
  "choices": [
   "5日目から3日間",
   "8日目から4日間",
   "8日目から3日間",
   "6日目から1日間"
  ],
  "answer": 2,
  "time": 150,
  "hints": [
   "35℃以上の日に○を付け直す。",
   "35 は含む？"
  ],
  "explain": "35℃以上は 6日目（35）、8日目（36）、9日目（37）、10日目（38）。最長は8〜10日目の3日間。35℃ちょうどは >= なので含む。",
  "traps": {
   "①": {
    "note": "5日目は34℃で35℃未満。",
    "hypotheses": [
     "境界の誤り"
    ]
   },
   "②": {
    "note": "35℃以上の日は 6, 8, 9, 10日目。11日目は33℃。",
    "hypotheses": [
     "条件変更の反映漏れ"
    ]
   },
   "④": {
    "note": "8〜10日目の3日間の方が長い。",
    "hypotheses": [
     "最後まで追っていない"
    ]
   }
  },
  "why": {
   "q": "6日目が猛暑日に含まれる根拠は？",
   "choices": [
    "35 は 30 より大きいから",
    "条件が >= なので 35℃ ちょうども真になるから",
    "6日目は真夏日だから",
    "6日目の前後も暑いから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "35℃以上の日は何日ある？",
    "choices": [
     "5",
     "4",
     "3"
    ],
    "answer": 1,
    "cause": "material",
    "fix": "6, 8, 9, 10日目。"
   },
   {
    "q": "最長の連続は？",
    "choices": [
     "6日目の1日間",
     "8〜10日目の3日間",
     "8〜11日目の4日間"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "11日目は33℃。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】ある町の12日間の最高気温（℃）が配列 Kion に入っている（Kion[0] が1日目）。最高気温が30℃以上の日（真夏日）が最も長く続いた期間の、始まりの日と日数を表示したい。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Kion = [31, 33, 29, 32, 34, 35, 29, 36, 37, 38, 33, 28]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>ren = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>saidai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kaishi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>i を 0 から 要素数(Kion) - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし Kion[i] &gt;= 30 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ren = ren + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし ren &gt; saidai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜saidai = ren</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜⎿kaishi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>⎿⎿ren = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>表示する(kaishi + 1, \"日目から\", saidai, \"日間\")</span></pre>",
  "group": "prog-G03",
  "mock": true
 },
 {
  "id": "prog-0201",
  "k": [
   "c-algorithm-use",
   "k-linear-search",
   "a-long-program",
   "k-dncl-int-div",
   "c-dncl-fill"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>(migi - hidari) ÷ 2</code>",
   "<code>(hidari + migi) / 2</code>",
   "<code>(hidari + migi) ÷ 2</code>",
   "<code>hidari + migi ÷ 2</code>"
  ],
  "answer": 2,
  "time": 120,
  "hints": [
   "hidari=8, migi=11 のとき真ん中は？",
   "添字は整数でなければならない。"
  ],
  "explain": "探す範囲 hidari〜migi の真ん中の添字は (hidari + migi) ÷ 2。÷ で整数にするので添字に使える。いくつかの atai（102, 158, 194, 230, 150, 300）で、正しい式だけが期待どおりの結果になることを実行して確かめた。",
  "traps": {
   "①": {
    "note": "範囲の幅の半分で、範囲の真ん中の位置ではない。",
    "hypotheses": [
     "位置と幅の混同"
    ]
   },
   "②": {
    "note": "/ は小数になり、添字に使えない（エラー）。",
    "hypotheses": [
     "÷ と / の混同"
    ]
   },
   "④": {
    "note": "÷ が先に計算され、範囲の外を指すことがある。",
    "hypotheses": [
     "優先順位の誤り"
    ]
   }
  },
  "why": {
   "q": "÷ を使う根拠は？",
   "choices": [
    "真ん中より右を選ぶため",
    "添字は整数でなければならず、÷ は商（整数）を返すから",
    "÷ は / より速いから",
    "Bango が昇順だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "最初の aida は？",
    "choices": [
     "5.5",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(0+11)÷2=5。"
   },
   {
    "q": "hidari=8, migi=11 のとき aida は？",
    "choices": [
     "10",
     "9",
     "1"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(8+11)÷2=9。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書室の本の番号が昇順に配列 Bango に入っている（要素数12）。入力した番号 atai の本が何番目（添字）にあるかを、探す範囲を半分ずつにしぼる方法で調べる。見つからなければ −1 を表示する。kaisu は (08) の実行回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Bango = [102, 115, 123, 140, 158, 161, 177, 189, 194, 205, 216, 230]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Bango) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>mitsuketa = -1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and mitsuketa == -1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Bango[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜mitsuketa = aida</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Bango[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(mitsuketa, \" \", kaisu)</span></pre>",
  "group": "prog-G04",
  "mock": true
 },
 {
  "id": "prog-0202",
  "k": [
   "c-algorithm-use",
   "k-linear-search",
   "a-long-program",
   "c-dncl-fill",
   "s-boundary-check"
  ],
  "pattern": 16,
  "level": 3,
  "format": "choice",
  "stem": "空欄［イ］に入る文を選べ。",
  "choices": [
   "<code>hidari = hidari + 1</code>",
   "<code>hidari = aida</code>",
   "<code>migi = aida + 1</code>",
   "<code>hidari = aida + 1</code>"
  ],
  "answer": 3,
  "time": 150,
  "hints": [
   "Bango[aida] < atai のとき、atai がありうるのは aida のどちら側？",
   "aida 自身はもう調べた。"
  ],
  "explain": "Bango[aida] < atai なら、aida とその左には atai はない（昇順）。範囲の左端を aida+1 にする。",
  "traps": {
   "①": {
    "note": "1つずつしか縮まらず、真ん中を基準にした探索にならない。",
    "hypotheses": [
     "二分探索の考え方の誤解"
    ]
   },
   "②": {
    "note": "aida を範囲に残すと範囲が縮まず、終わらないことがある。",
    "hypotheses": [
     "範囲の縮め方の誤り"
    ]
   },
   "③": {
    "note": "左側を捨てるべきなのに右端を動かしている。",
    "hypotheses": [
     "左右の取り違え"
    ]
   }
  },
  "why": {
   "q": "aida + 1 とする根拠は？",
   "choices": [
    "migi と同じ値にするため",
    "aida の要素は atai でないと分かったので、その右隣から探せばよいから",
    "aida は必ず偶数だから",
    "hidari は1ずつ増やす決まりだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Bango[aida] < atai のとき残す範囲は？",
    "choices": [
     "aida を含む左",
     "aida より右",
     "aida より左"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "昇順。"
   },
   {
    "q": "hidari=10, migi=11, atai=230 のとき aida は？",
    "choices": [
     "21",
     "10",
     "11"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(10+11)÷2。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書室の本の番号が昇順に配列 Bango に入っている（要素数12）。入力した番号 atai の本が何番目（添字）にあるかを、探す範囲を半分ずつにしぼる方法で調べる。見つからなければ −1 を表示する。kaisu は (08) の実行回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Bango = [102, 115, 123, 140, 158, 161, 177, 189, 194, 205, 216, 230]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Bango) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>mitsuketa = -1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and mitsuketa == -1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Bango[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜mitsuketa = aida</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Bango[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(mitsuketa, \" \", kaisu)</span></pre>",
  "group": "prog-G04",
  "mock": true
 },
 {
  "id": "prog-0203",
  "k": [
   "c-algorithm-use",
   "k-linear-search",
   "a-long-program",
   "c-dncl-trace"
  ],
  "pattern": 16,
  "level": 2,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、194 を入力した。表示される kaisu の値を答えよ。",
  "answer": 2,
  "unit": "",
  "time": 150,
  "hints": [
   "最初の aida と Bango[aida] は？",
   "範囲を更新して次の aida を求める。"
  ],
  "explain": "aida は 5（161 < 194 → hidari=6）→ 8（Bango[8]=194 で一致）。2回。表示は「8 2」。",
  "traps": {
   "9": {
    "note": "線形探索の回数（添字8 → 9回）と混同していないか。",
    "hypotheses": [
     "探索方法の混同"
    ]
   },
   "3": {
    "note": "一致した時点で mitsuketa が変わり、繰り返しを抜ける。",
    "hypotheses": [
     "終了条件の見落とし"
    ]
   },
   "8": {
    "note": "kaisu ではなく添字を答えていないか。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "2回で見つかる根拠は？",
   "choices": [
    "昇順の配列は必ず2回で見つかるから",
    "1回目で範囲が添字6〜11にしぼられ、その真ん中が194の位置8だったから",
    "194 は配列の真ん中にあるから",
    "194 は偶数だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の aida は？",
    "choices": [
     "8",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(0+11)÷2。"
   },
   {
    "q": "1回目の後の hidari は？",
    "choices": [
     "0",
     "6",
     "5"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "161 < 194 なので aida+1。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書室の本の番号が昇順に配列 Bango に入っている（要素数12）。入力した番号 atai の本が何番目（添字）にあるかを、探す範囲を半分ずつにしぼる方法で調べる。見つからなければ −1 を表示する。kaisu は (08) の実行回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Bango = [102, 115, 123, 140, 158, 161, 177, 189, 194, 205, 216, 230]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Bango) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>mitsuketa = -1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and mitsuketa == -1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Bango[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜mitsuketa = aida</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Bango[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(mitsuketa, \" \", kaisu)</span></pre>",
  "group": "prog-G04",
  "mock": true
 },
 {
  "id": "prog-0204",
  "k": [
   "c-algorithm-use",
   "k-linear-search",
   "a-long-program",
   "c-dncl-trace",
   "s-loop-cond"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、150 を入力した。表示される kaisu の値を答えよ。",
  "answer": 4,
  "unit": "",
  "time": 150,
  "hints": [
   "hidari, migi, aida を表にする。",
   "hidari > migi になったら終わる。"
  ],
  "explain": "aida は 5（161 > 150 → migi=4）→ 2（123 < 150 → hidari=3）→ 3（140 < 150 → hidari=4）→ 4（158 > 150 → migi=3）。hidari=4 > migi=3 で終了。4回。表示は「-1 4」。",
  "traps": {
   "12": {
    "note": "線形探索で最後まで調べた場合の回数。",
    "hypotheses": [
     "探索方法の混同"
    ]
   },
   "3": {
    "note": "最後の比較（158）も数える。",
    "hypotheses": [
     "数え落とし"
    ]
   },
   "5": {
    "note": "hidari > migi になったら比較しない。",
    "hypotheses": [
     "終了条件の誤り"
    ]
   }
  },
  "why": {
   "q": "見つからずに終わる根拠は？",
   "choices": [
    "kaisu が4になると止まるから",
    "範囲を縮め続けて hidari が migi を超え、条件 hidari <= migi が偽になったから",
    "150 は Bango の最小値より小さいから",
    "mitsuketa が0になったから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "2回目の aida は？",
    "choices": [
     "1",
     "2",
     "3"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(0+4)÷2。"
   },
   {
    "q": "4回目の後の (hidari, migi) は？",
    "choices": [
     "(4, 4)",
     "(4, 3)",
     "(3, 4)"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "158 > 150 → migi=3。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書室の本の番号が昇順に配列 Bango に入っている（要素数12）。入力した番号 atai の本が何番目（添字）にあるかを、探す範囲を半分ずつにしぼる方法で調べる。見つからなければ −1 を表示する。kaisu は (08) の実行回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Bango = [102, 115, 123, 140, 158, 161, 177, 189, 194, 205, 216, 230]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Bango) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>mitsuketa = -1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and mitsuketa == -1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Bango[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜mitsuketa = aida</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Bango[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(mitsuketa, \" \", kaisu)</span></pre>",
  "group": "prog-G04",
  "mock": true
 },
 {
  "id": "prog-0205",
  "k": [
   "c-algorithm-use",
   "a-condition-change",
   "k-linear-search"
  ],
  "pattern": 16,
  "level": 3,
  "format": "choice",
  "stem": "Bango が昇順でなく [158, 102, 194, 140, 230, 161, 123, 115, 216, 177, 189, 205] のとき、140 を入力した。表示を選べ（140 は添字3にある）。",
  "choices": [
   "-1 3",
   "エラーになる",
   "3 1",
   "3 4"
  ],
  "answer": 0,
  "time": 150,
  "hints": [
   "1回目の aida とその値は？",
   "大小の比較で捨てた側に 140 がないか？"
  ],
  "explain": "1回目 aida=5（161 > 140 → migi=4）、2回目 aida=2（194 > 140 → migi=1）、3回目 aida=0（158 > 140 → migi=−1）で終了。140 は添字3にあるのに見つからない。この方法は昇順に並んでいることを前提にしている。",
  "traps": {
   "②": {
    "note": "範囲外にはならない。見つからないだけ。",
    "hypotheses": [
     "エラーと不一致の混同"
    ]
   },
   "③": {
    "note": "1回目は真ん中の添字5を調べる。並びがばらばらだと、範囲を半分にする判断が正しくない。",
    "hypotheses": [
     "並べ替えられていない配列の扱い"
    ]
   },
   "④": {
    "note": "見つからないと mitsuketa は −1 のまま。",
    "hypotheses": [
     "結果の誤認"
    ]
   }
  },
  "why": {
   "q": "見つからない根拠は？",
   "choices": [
    "要素数が12だから",
    "大小の比較で「atai はこちら側にはない」と判断して捨てた範囲に、140 が入っていたから",
    "140 が偶数だから",
    "÷ の切り捨てで添字がずれるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目に捨てられる範囲は？",
    "choices": [
     "何も捨てない",
     "添字5より右",
     "添字5より左"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "161 > 140 なので migi=4。"
   },
   {
    "q": "2回目の aida は？",
    "choices": [
     "4",
     "2",
     "3"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(0+4)÷2。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】図書室の本の番号が昇順に配列 Bango に入っている（要素数12）。入力した番号 atai の本が何番目（添字）にあるかを、探す範囲を半分ずつにしぼる方法で調べる。見つからなければ −1 を表示する。kaisu は (08) の実行回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Bango = [102, 115, 123, 140, 158, 161, 177, 189, 194, 205, 216, 230]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>atai = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hidari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>migi = 要素数(Bango) - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>kaisu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>mitsuketa = -1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>hidari &lt;= migi and mitsuketa == -1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜aida = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜kaisu = kaisu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜もし Bango[aida] == atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜mitsuketa = aida</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜そうでなくもし Bango[aida] &lt; atai ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜<span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿⎿migi = aida - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(mitsuketa, \" \", kaisu)</span></pre>",
  "group": "prog-G04",
  "mock": true
 },
 {
  "id": "prog-0206",
  "k": [
   "s-trace-vars",
   "s-index-as-value",
   "a-long-program",
   "s-sim-table",
   "c-dncl-fill",
   "s-fill-expression"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>40 - ichi</code>",
   "<code>20</code>",
   "<code>ichi - 40</code>",
   "<code>ichi - 20</code>"
  ],
  "answer": 0,
  "time": 120,
  "hints": [
   "ichi = 24 のとき、どのマスに行くべき？",
   "20 − (超えた分)。"
  ],
  "explain": "20 を超えた分は ichi − 20。20 からその分戻るので 20 − (ichi − 20) = 40 − ichi。例：24 なら 16。",
  "traps": {
   "②": {
    "note": "超えたらゴールになってしまう。",
    "hypotheses": [
     "ルールの読み違い"
    ]
   },
   "③": {
    "note": "負の位置になる（範囲外）。",
    "hypotheses": [
     "式の向きの誤り"
    ]
   },
   "④": {
    "note": "超えた分の数だけのマスに戻ってしまう（例: 24 → マス4）。",
    "hypotheses": [
     "戻る位置の計算の誤り"
    ]
   }
  },
  "why": {
   "q": "40 − ichi になる根拠は？",
   "choices": [
    "ichi を負にしないため",
    "超えた分 ichi−20 だけ20から戻るので、20 − (ichi − 20) = 40 − ichi だから",
    "40 はマスの数の2倍だから",
    "ゴールの2倍で折り返す決まりだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "ichi=24 で超えた分は？",
    "choices": [
     "16",
     "4",
     "24"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "24−20。"
   },
   {
    "q": "戻った後のマスは？",
    "choices": [
     "20",
     "16",
     "4"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "20−4。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】マス0〜20のすごろくを作る。コマはマス0から出発し、サイコロの目（配列 Me の値を順に使う）だけ進む。止まったマスに書かれた数 Masu[k] だけさらに進む（負なら戻る）。ちょうどマス20に止まるとゴール。20を超えた場合は、超えた分だけ20から戻る。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Masu = [0, 0, 3, 0, -2, 0, 0, 4, 0, -5, 0, 0, 2, 0, 0, -3, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Me = [4, 3, 6, 5, 2, 6, 4, 3, 1, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>ichi != 20 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜ichi = ichi + Me[kai]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜kai = kai + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし ichi &gt; 20 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜⎿ichi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿ichi = ichi + Masu[ichi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(kai, \" \", ichi)</span></pre>",
  "group": "prog-G05",
  "mock": true
 },
 {
  "id": "prog-0207",
  "k": [
   "s-trace-vars",
   "s-index-as-value",
   "a-long-program",
   "s-sim-table",
   "c-dncl-trace",
   "k-while"
  ],
  "pattern": 16,
  "level": 2,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、表示される kai の値（ゴールまでにサイコロを振った回数）を答えよ。",
  "answer": 7,
  "unit": "",
  "time": 150,
  "hints": [
   "振るたびに「目で進む → 超えたら戻る → マスの数だけ移動」を行う。",
   "位置を表にする。"
  ],
  "explain": "コマの位置は 4→Masu[4]=−2 で2、5、11、16、18、24→16（戻る）、20。7回。",
  "traps": {
   "6": {
    "note": "6回目は24で20を超え、16に戻る。",
    "hypotheses": [
     "折り返しの見落とし"
    ]
   },
   "8": {
    "note": "7回目に16+4=20でゴール。",
    "hypotheses": [
     "数えすぎ"
    ]
   },
   "5": {
    "note": "途中の位置を確認しよう。",
    "hypotheses": [
     "トレースの誤り"
    ]
   }
  },
  "why": {
   "q": "6回目でゴールしない根拠は？",
   "choices": [
    "Masu[16] が負だから",
    "6回目は18+6=24で20を超え、16に戻るから",
    "Me[5] は使えないから",
    "6回目は振らないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の後の ichi は？",
    "choices": [
     "6",
     "2",
     "4"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "4 に進み、Masu[4]=−2 で2。"
   },
   {
    "q": "5回目の後の ichi は？",
    "choices": [
     "20",
     "18",
     "16"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "16+2=18、Masu[18]=0。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】マス0〜20のすごろくを作る。コマはマス0から出発し、サイコロの目（配列 Me の値を順に使う）だけ進む。止まったマスに書かれた数 Masu[k] だけさらに進む（負なら戻る）。ちょうどマス20に止まるとゴール。20を超えた場合は、超えた分だけ20から戻る。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Masu = [0, 0, 3, 0, -2, 0, 0, 4, 0, -5, 0, 0, 2, 0, 0, -3, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Me = [4, 3, 6, 5, 2, 6, 4, 3, 1, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>ichi != 20 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜ichi = ichi + Me[kai]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜kai = kai + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし ichi &gt; 20 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜⎿ichi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿ichi = ichi + Masu[ichi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(kai, \" \", ichi)</span></pre>",
  "group": "prog-G05",
  "mock": true
 },
 {
  "id": "prog-0208",
  "k": [
   "s-trace-vars",
   "s-index-as-value",
   "a-long-program",
   "s-sim-table",
   "c-dncl-trace"
  ],
  "pattern": 16,
  "level": 1,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、表示される2つの値のうち後ろの値を答えよ。",
  "answer": 20,
  "unit": "",
  "time": 90,
  "hints": [
   "繰り返しが終わるのはどんなとき？",
   "そのときの ichi は？"
  ],
  "explain": "繰り返しは ichi が20のときに終わるので、後ろの値（ichi）は必ず20。条件繰り返しを抜けたときの変数の値は、条件が偽になる値である。",
  "traps": {
   "16": {
    "note": "6回目の後の位置。表示は繰り返しの後。",
    "hypotheses": [
     "表示のタイミングの誤認"
    ]
   },
   "24": {
    "note": "超えた後は戻る。",
    "hypotheses": [
     "折り返しの見落とし"
    ]
   }
  },
  "why": {
   "q": "必ず20になる根拠は？",
   "choices": [
    "Me の合計が20だから",
    "繰り返しの条件 ichi != 20 が偽になったときにだけ抜けるから",
    "Masu[20] が0だから",
    "最後のサイコロの目で決まるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "繰り返しを抜ける条件は？",
    "choices": [
     "kai が7になったとき",
     "ichi が20になったとき",
     "ichi が20を超えたとき"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "条件 ichi != 20 が偽になるとき。"
   },
   {
    "q": "表示する は繰り返しの中？外？",
    "choices": [
     "外",
     "中"
    ],
    "answer": 0,
    "cause": "misread",
    "fix": "表示は最後に1回。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】マス0〜20のすごろくを作る。コマはマス0から出発し、サイコロの目（配列 Me の値を順に使う）だけ進む。止まったマスに書かれた数 Masu[k] だけさらに進む（負なら戻る）。ちょうどマス20に止まるとゴール。20を超えた場合は、超えた分だけ20から戻る。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Masu = [0, 0, 3, 0, -2, 0, 0, 4, 0, -5, 0, 0, 2, 0, 0, -3, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Me = [4, 3, 6, 5, 2, 6, 4, 3, 1, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>ichi != 20 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜ichi = ichi + Me[kai]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜kai = kai + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし ichi &gt; 20 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜⎿ichi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿ichi = ichi + Masu[ichi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(kai, \" \", ichi)</span></pre>",
  "group": "prog-G05",
  "mock": true
 },
 {
  "id": "prog-0209",
  "k": [
   "a-condition-change",
   "s-trace-vars",
   "s-sim-table"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "ルールを「20を超えたらゴールとする」に変えるため、空欄［ア］を 20 にした。表示される kai の値を答えよ。",
  "answer": 6,
  "unit": "",
  "time": 150,
  "hints": [
   "6回目の動きだけが変わる。",
   "20 になったら終わる。"
  ],
  "explain": "位置は 2、5、11、16、18 と進み、6回目に 24 → 20（ゴール扱い）で終了。6回。Masu[20] は 0 なので20のまま。",
  "traps": {
   "7": {
    "note": "変更前の回数。",
    "hypotheses": [
     "条件変更の反映漏れ"
    ]
   },
   "5": {
    "note": "5回目は18でまだゴールではない。",
    "hypotheses": [
     "途中で止めた"
    ]
   }
  },
  "why": {
   "q": "6回で終わる根拠は？",
   "choices": [
    "Me の要素数が6だから",
    "6回目に24となり、ルール変更で20になって条件 ichi != 20 が偽になるから",
    "サイコロの目が6だから",
    "Masu[24] が0だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "6回目に進んだ直後の ichi は？",
    "choices": [
     "18",
     "24",
     "20"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "18+6。"
   },
   {
    "q": "変更後、その後の ichi は？",
    "choices": [
     "24",
     "20",
     "16"
    ],
    "answer": 1,
    "cause": "branch",
    "fix": "ア＝20。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】マス0〜20のすごろくを作る。コマはマス0から出発し、サイコロの目（配列 Me の値を順に使う）だけ進む。止まったマスに書かれた数 Masu[k] だけさらに進む（負なら戻る）。ちょうどマス20に止まるとゴール。20を超えた場合は、超えた分だけ20から戻る。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Masu = [0, 0, 3, 0, -2, 0, 0, 4, 0, -5, 0, 0, 2, 0, 0, -3, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Me = [4, 3, 6, 5, 2, 6, 4, 3, 1, 2]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kai = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>ichi != 20 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜ichi = ichi + Me[kai]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜kai = kai + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし ichi &gt; 20 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜⎿ichi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>⎿ichi = ichi + Masu[ichi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>表示する(kai, \" \", ichi)</span></pre>",
  "group": "prog-G05",
  "mock": true
 },
 {
  "id": "prog-0210",
  "k": [
   "s-sim-table",
   "k-array-index",
   "a-long-program",
   "c-simulation",
   "s-boundary-check",
   "s-compound-cond",
   "c-dncl-fill"
  ],
  "pattern": 16,
  "level": 3,
  "format": "choice",
  "stem": "空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>i &lt; 1</code>",
   "<code>i &lt; n</code>",
   "<code>i &gt; 0</code>",
   "<code>i &lt; n - 1</code>"
  ],
  "answer": 3,
  "time": 150,
  "hints": [
   "右隣の添字 i+1 が存在する条件は？",
   "(10) の i > 0 は何のため？"
  ],
  "explain": "右隣 Joutai[i+1] を読むには i+1 が最後の添字 n−1 以下、つまり i < n−1 が必要。and は左が偽なら右を調べないので、範囲外を読まずに済む。(10) の i > 0 は左端の確認で、これと対になる。",
  "traps": {
   "①": {
    "note": "番号1 が右隣（番号2）からうわさを受け取れず、全員が知る日が来ない（繰り返しが終わらない）。",
    "hypotheses": [
     "条件の意味の誤解"
    ]
   },
   "②": {
    "note": "i = 9 のとき Joutai[10]（範囲外）を読んでしまう。",
    "hypotheses": [
     "境界の1ずれ"
    ]
   },
   "③": {
    "note": "右隣の存在を確かめる条件になっていない（i=9 で範囲外）。",
    "hypotheses": [
     "左右の端の取り違え"
    ]
   }
  },
  "why": {
   "q": "［ア］を and の左に置く根拠は？",
   "choices": [
    "右隣の方が重要だから",
    "左側が偽なら右側（Joutai[i+1]）を調べないので、範囲外を読まずに済むから",
    "and は右から評価されるから",
    "i は必ず n より小さいから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "右端の人の番号は？",
    "choices": [
     "8",
     "9",
     "10"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "n−1。"
   },
   {
    "q": "i=9 で右隣を調べてよい？",
    "choices": [
     "調べてはいけない",
     "調べてよい"
    ],
    "answer": 0,
    "cause": "index",
    "fix": "Joutai[10] はない。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】一列に並んだ10人（番号0〜9）の間で、うわさが広がる様子をシミュレーションする。Joutai[i] が 1 なら番号 i の人はうわさを知っている。1日たつと、知っている人の両隣の人もうわさを知る。全員が知るまでの日数を求める。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Joutai = [0, 0, 1, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(Joutai)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>nichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>zenin == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜Tsugi = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Joutai[i] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜そうでなくもし i &gt; 0 and Joutai[i - 1] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜｜Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜そうでなくもし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> and Joutai[i + 1] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜⎿⎿Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜Joutai = Tsugi</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>｜nichi = nichi + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>｜zenin = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(17)</span>｜i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(18)</span>｜｜もし Joutai[i] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(19)</span>⎿⎿⎿zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(20)</span>表示する(nichi)</span></pre>",
  "group": "prog-G06",
  "mock": true
 },
 {
  "id": "prog-0211",
  "k": [
   "s-sim-table",
   "k-array-index",
   "a-long-program",
   "c-simulation",
   "c-dncl-trace",
   "k-while"
  ],
  "pattern": 16,
  "level": 2,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、表示される値を答えよ。",
  "answer": 7,
  "unit": "",
  "time": 150,
  "hints": [
   "うわさの届く範囲は1日に左右1人ずつ広がる。",
   "いちばん遠い人までの距離は？"
  ],
  "explain": "番号2から左へは2日（1, 0）、右へは7日（3〜9）で届く。全員が知るのは7日後。1日に左右へ1人ずつしか広がらない。",
  "traps": {
   "4": {
    "note": "左右同時に広がっても、遠い右側は7人分ある。",
    "hypotheses": [
     "対称だと考えた"
    ]
   },
   "8": {
    "note": "nichi は1日ごとに1増える。7日目の終わりで全員。",
    "hypotheses": [
     "数えすぎ"
    ]
   },
   "9": {
    "note": "端からではなく番号2から広がる。",
    "hypotheses": [
     "出発点の読み違い"
    ]
   }
  },
  "why": {
   "q": "7日になる根拠は？",
   "choices": [
    "左右に広がるので 10÷2 日だから",
    "番号2からいちばん遠い番号9まで7人分離れていて、1日に1人分ずつしか広がらないから",
    "10人の人数から3を引くから",
    "nichi の初期値が0だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1日後に知っている人の番号は？",
    "choices": [
     "0, 1, 2, 3, 4",
     "1, 2, 3",
     "2, 3"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "両隣に1人ずつ。"
   },
   {
    "q": "番号9に届くのは何日後？",
    "choices": [
     "6",
     "7",
     "8"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "9−2。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】一列に並んだ10人（番号0〜9）の間で、うわさが広がる様子をシミュレーションする。Joutai[i] が 1 なら番号 i の人はうわさを知っている。1日たつと、知っている人の両隣の人もうわさを知る。全員が知るまでの日数を求める。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Joutai = [0, 0, 1, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(Joutai)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>nichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>zenin == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜Tsugi = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Joutai[i] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜そうでなくもし i &gt; 0 and Joutai[i - 1] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜｜Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜そうでなくもし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> and Joutai[i + 1] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜⎿⎿Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜Joutai = Tsugi</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>｜nichi = nichi + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>｜zenin = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(17)</span>｜i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(18)</span>｜｜もし Joutai[i] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(19)</span>⎿⎿⎿zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(20)</span>表示する(nichi)</span></pre>",
  "group": "prog-G06",
  "mock": true
 },
 {
  "id": "prog-0212",
  "k": [
   "s-sim-table",
   "k-array-index",
   "a-long-program",
   "c-simulation",
   "c-dncl-trace",
   "s-index-ref"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄が正しく埋められているとき、(15) を1回目に実行した直後の Joutai の内容を選べ。",
  "choices": [
   "[1, 1, 1, 1, 0, 0, 0, 0, 0, 0]",
   "[0, 1, 1, 1, 1, 0, 0, 0, 0, 0]",
   "[0, 1, 1, 1, 0, 0, 0, 0, 0, 0]",
   "[0, 0, 1, 1, 0, 0, 0, 0, 0, 0]"
  ],
  "answer": 2,
  "time": 120,
  "hints": [
   "番号2の両隣は？",
   "Tsugi に入れた値は、その日のうちに次の判定に使われる？"
  ],
  "explain": "1日目は、番号2が知っているので番号1と3が新たに知る。[0, 1, 1, 1, 0, 0, 0, 0, 0, 0]。",
  "traps": {
   "①": {
    "note": "1日で広がるのは両隣1人ずつ。",
    "hypotheses": [
     "広がり方の誤解"
    ]
   },
   "②": {
    "note": "Tsugi に書いてから入れ替えるので、1日に1人分しか広がらない。",
    "hypotheses": [
     "同じ日のうちに連鎖すると考えた"
    ]
   },
   "④": {
    "note": "左隣（番号1）にも広がる。",
    "hypotheses": [
     "片側だけ広がると考えた"
    ]
   }
  },
  "why": {
   "q": "1日で両隣1人ずつしか広がらない根拠は？",
   "choices": [
    "Joutai[i] == 1 の判定が最初にあるから",
    "判定には前の日の Joutai を使い、新しい状態は Tsugi に書くので、その日に知った人の情報は翌日まで使われないから",
    "i を1ずつ増やすから",
    "Tsugi の初期値が0だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "i=3 のとき Tsugi[3] は？",
    "choices": [
     "1",
     "0"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "Joutai[2]==1。"
   },
   {
    "q": "i=4 のとき Tsugi[4] は？",
    "choices": [
     "0",
     "1"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "Joutai[3] は前の日はまだ0。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】一列に並んだ10人（番号0〜9）の間で、うわさが広がる様子をシミュレーションする。Joutai[i] が 1 なら番号 i の人はうわさを知っている。1日たつと、知っている人の両隣の人もうわさを知る。全員が知るまでの日数を求める。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Joutai = [0, 0, 1, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(Joutai)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>nichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>zenin == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜Tsugi = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Joutai[i] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜そうでなくもし i &gt; 0 and Joutai[i - 1] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜｜Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜そうでなくもし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> and Joutai[i + 1] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜⎿⎿Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜Joutai = Tsugi</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>｜nichi = nichi + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>｜zenin = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(17)</span>｜i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(18)</span>｜｜もし Joutai[i] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(19)</span>⎿⎿⎿zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(20)</span>表示する(nichi)</span></pre>",
  "group": "prog-G06",
  "mock": true
 },
 {
  "id": "prog-0213",
  "k": [
   "a-condition-change",
   "s-sim-table",
   "c-dncl-trace"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "最初にうわさを知っている人を番号2と番号8の2人に変えた（(01) を Joutai = [0, 0, 1, 0, 0, 0, 0, 0, 1, 0] にした）。表示される値を答えよ。",
  "answer": 3,
  "unit": "",
  "time": 150,
  "hints": [
   "遠いところはどこ？",
   "間の5人は両側から広がる。"
  ],
  "explain": "番号2の左へ2日、番号8の右へ1日。間の3〜7（5人）は両側から広がって3日で埋まる（5の真ん中は3日目）。全員が知るのは3日後。",
  "traps": {
   "4": {
    "note": "7日の半分を切り上げただけでは不正確。一番遠い人までの距離を考える。",
    "hypotheses": [
     "見積もりの誤り"
    ]
   },
   "7": {
    "note": "条件変更の反映漏れ。",
    "hypotheses": [
     "条件変更の見落とし"
    ]
   },
   "2": {
    "note": "番号5まで3日かかる。",
    "hypotheses": [
     "数え落とし"
    ]
   }
  },
  "why": {
   "q": "3日になる根拠は？",
   "choices": [
    "8−2−3=3 だから",
    "番号2と8の間の番号5まで、どちらからも3人分離れていて、それが最も遠いから",
    "2人で広げるので7日の半分だから",
    "右端まで1日で届くから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "番号5に届くのは何日後？",
    "choices": [
     "4",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "8−5=3、5−2=3。"
   },
   {
    "q": "番号0に届くのは？",
    "choices": [
     "3",
     "2",
     "1"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "2−0。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】一列に並んだ10人（番号0〜9）の間で、うわさが広がる様子をシミュレーションする。Joutai[i] が 1 なら番号 i の人はうわさを知っている。1日たつと、知っている人の両隣の人もうわさを知る。全員が知るまでの日数を求める。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Joutai = [0, 0, 1, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(Joutai)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>nichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>zenin == 0 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜Tsugi = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Joutai[i] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜そうでなくもし i &gt; 0 and Joutai[i - 1] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜｜Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜そうでなくもし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> and Joutai[i + 1] == 1 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜⎿⎿Tsugi[i] = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜Joutai = Tsugi</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>｜nichi = nichi + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>｜zenin = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(17)</span>｜i を 0 から n - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(18)</span>｜｜もし Joutai[i] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(19)</span>⎿⎿⎿zenin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(20)</span>表示する(nichi)</span></pre>",
  "group": "prog-G06",
  "mock": true
 },
 {
  "id": "prog-0214",
  "k": [
   "k-bubble-sort",
   "s-sort-trace",
   "a-long-program",
   "s-update-state",
   "c-dncl-fill"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［ア］に入るものを選べ。",
  "choices": [
   "<code>1</code>",
   "<code>0</code>",
   "<code>hikaku</code>",
   "<code>j</code>"
  ],
  "answer": 0,
  "time": 120,
  "hints": [
   "kokan_ari が 1 のとき何が起こる？",
   "交換が起きたら次の通過は必要？"
  ],
  "explain": "kokan_ari は「この通過で交換があったか」を表すフラグ。通過の初めに 0 にし、交換したら 1 にする。1 のときだけ次の通過を行う。",
  "traps": {
   "②": {
    "note": "交換が起きても 0 のままで、1回の通過で終わってしまう。",
    "hypotheses": [
     "フラグの値の取り違え"
    ]
   },
   "③": {
    "note": "比較回数は1より大きくなり、条件 kokan_ari == 1 が偽になる。",
    "hypotheses": [
     "フラグの意味の誤解"
    ]
   },
   "④": {
    "note": "j=0 で交換したとき 0 になり、終わってしまうことがある。",
    "hypotheses": [
     "フラグに別の値を入れた"
    ]
   }
  },
  "why": {
   "q": "交換したら 1 にする根拠は？",
   "choices": [
    "owari を減らすため",
    "交換が起きた通過の後はまだ並んでいない可能性があるので、もう一度通過させる必要があるから",
    "交換回数を数えるため",
    "比較回数を減らすため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "通過の最初に kokan_ari を 0 にする理由は？",
    "choices": [
     "A を初期化するため",
     "その通過で交換が起きたかを新たに調べるため",
     "繰り返しを終わらせるため"
    ],
    "answer": 1,
    "cause": "process",
    "fix": "フラグは毎回リセット。"
   },
   {
    "q": "交換が1回も起きない通過の後は？",
    "choices": [
     "エラーになる",
     "繰り返しを抜ける",
     "もう1回通過する"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "kokan_ari == 1 が偽。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】隣どうしを比べて交換する整列で、1回の通過で一度も交換が起きなければ、すでに並んでいるので終了するように改良した。hikaku は比較の回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [3, 1, 4, 2, 5, 6, 7]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hikaku = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kokan_ari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = n - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kokan_ari == 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜kokan_ari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜j を 0 から owari - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜hikaku = hikaku + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜もし A[j] &gt; A[j + 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜｜tmp = A[j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜｜A[j] = A[j + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜｜A[j + 1] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜⎿⎿kokan_ari = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿owari = owari - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(A, \" \", hikaku)</span></pre>",
  "group": "prog-G07",
  "mock": true
 },
 {
  "id": "prog-0215",
  "k": [
   "k-bubble-sort",
   "s-sort-trace",
   "a-long-program",
   "s-update-state",
   "c-dncl-trace",
   "k-pat-counting"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、表示される hikaku の値を答えよ。",
  "answer": 15,
  "unit": "",
  "time": 180,
  "hints": [
   "通過ごとの配列と比較回数を書く。",
   "交換がなかった通過も比較はしている。"
  ],
  "explain": "1回目の通過（6回比較）: [1, 3, 2, 4, 5, 6, 7]。2回目（5回）: [1, 2, 3, 4, 5, 6, 7]。3回目（4回）: 交換なし → 終了。6+5+4 = 15。",
  "traps": {
   "11": {
    "note": "交換がなかった3回目の通過（4回）も比較している。",
    "hypotheses": [
     "最後の通過の見落とし"
    ]
   },
   "21": {
    "note": "改良前（全部通過）の回数。",
    "hypotheses": [
     "改良の効果の見落とし"
    ]
   },
   "18": {
    "note": "比較回数は通過ごとに1ずつ減る。",
    "hypotheses": [
     "範囲の縮小の見落とし"
    ]
   }
  },
  "why": {
   "q": "3回目の通過も数える根拠は？",
   "choices": [
    "3回目にも交換があるから",
    "交換がないことは、その通過で全部比べてみて初めて分かるから",
    "owari が3だから",
    "最初に必ず3回通過する決まりだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の通過後の A は？",
    "choices": [
     "[1, 3, 4, 2, 5, 6, 7]",
     "[1, 3, 2, 4, 5, 6, 7]",
     "[1, 2, 3, 4, 5, 6, 7]"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "3と1、4と2を交換。"
   },
   {
    "q": "2回目の通過の比較回数は？",
    "choices": [
     "4",
     "5",
     "6"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "owari=5 → j=0〜4。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】隣どうしを比べて交換する整列で、1回の通過で一度も交換が起きなければ、すでに並んでいるので終了するように改良した。hikaku は比較の回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [3, 1, 4, 2, 5, 6, 7]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hikaku = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kokan_ari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = n - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kokan_ari == 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜kokan_ari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜j を 0 から owari - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜hikaku = hikaku + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜もし A[j] &gt; A[j + 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜｜tmp = A[j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜｜A[j] = A[j + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜｜A[j + 1] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜⎿⎿kokan_ari = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿owari = owari - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(A, \" \", hikaku)</span></pre>",
  "group": "prog-G07",
  "mock": true
 },
 {
  "id": "prog-0216",
  "k": [
   "c-algorithm-use",
   "k-bubble-sort",
   "s-loop-count"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "改良前のプログラム（交換の有無にかかわらず n−1 回通過し、通過ごとに比較の範囲を1つずつ減らす）では、比較の回数は 6+5+4+3+2+1 = 21 回である。この A の並びでは、改良によって比較の回数は何回減るか。",
  "answer": 6,
  "unit": "",
  "time": 120,
  "hints": [
   "改良後の比較回数は？",
   "21 から引く。"
  ],
  "explain": "改良後は15回なので、21 − 15 = 6 回減る。最初からほぼ並んでいるデータほど、早く終わって効果が大きい。",
  "traps": {
   "10": {
    "note": "3回目の通過（4回）は行われる。",
    "hypotheses": [
     "最後の通過の見落とし"
    ]
   },
   "15": {
    "note": "減った回数を答える。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "比較が減る根拠は？",
   "choices": [
    "比較の範囲が毎回半分になるから",
    "3回目の通過で交換がないので、残りの通過（3回+2回+1回の比較）を省けるから",
    "交換の回数が減るから",
    "owari が増えるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "改良後の比較回数は？",
    "choices": [
     "21",
     "15",
     "11"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "前の問い。"
   },
   {
    "q": "省かれる通過での比較回数は？",
    "choices": [
     "2+1",
     "3+2+1",
     "4+3+2+1"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "4回目以降。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】隣どうしを比べて交換する整列で、1回の通過で一度も交換が起きなければ、すでに並んでいるので終了するように改良した。hikaku は比較の回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [3, 1, 4, 2, 5, 6, 7]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hikaku = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kokan_ari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = n - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kokan_ari == 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜kokan_ari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜j を 0 から owari - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜hikaku = hikaku + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜もし A[j] &gt; A[j + 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜｜tmp = A[j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜｜A[j] = A[j + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜｜A[j + 1] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜⎿⎿kokan_ari = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿owari = owari - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(A, \" \", hikaku)</span></pre>",
  "group": "prog-G07",
  "mock": true
 },
 {
  "id": "prog-0217",
  "k": [
   "a-condition-change",
   "k-bubble-sort",
   "s-loop-cond"
  ],
  "pattern": 16,
  "level": 2,
  "format": "number",
  "stem": "A がすでに昇順の [1, 2, 3, 4, 5, 6, 7] のとき、表示される hikaku の値を答えよ。",
  "answer": 6,
  "unit": "",
  "time": 90,
  "hints": [
   "1回目の通過で交換は起きる？",
   "交換がなければすぐ終わる。"
  ],
  "explain": "1回目の通過で6回比べて交換がないので、kokan_ari = 0 のまま終了。6回。",
  "traps": {
   "0": {
    "note": "並んでいるかどうかは比べないと分からない。",
    "hypotheses": [
     "比較の必要性の誤解"
    ]
   },
   "21": {
    "note": "改良により早く終わる。",
    "hypotheses": [
     "改良の効果の見落とし"
    ]
   },
   "7": {
    "note": "比較は隣どうしの6組。",
    "hypotheses": [
     "回数の1ずれ"
    ]
   }
  },
  "why": {
   "q": "6回で終わる根拠は？",
   "choices": [
    "owari が6から減らないから",
    "1回目の通過で全部比べて交換がなかったので、kokan_ari が0のまま繰り返しを抜けるから",
    "要素数が7だから",
    "並んでいる配列は比較しないから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "1回目の通過の比較回数は？",
    "choices": [
     "21",
     "6",
     "7"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "j=0〜5。"
   },
   {
    "q": "1回目の通過後の kokan_ari は？",
    "choices": [
     "0",
     "1"
    ],
    "answer": 0,
    "cause": "trace",
    "fix": "交換なし。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】隣どうしを比べて交換する整列で、1回の通過で一度も交換が起きなければ、すでに並んでいるので終了するように改良した。hikaku は比較の回数である。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>A = [3, 1, 4, 2, 5, 6, 7]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>n = 要素数(A)</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>hikaku = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>kokan_ari = 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>owari = n - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>kokan_ari == 1 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜kokan_ari = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜j を 0 から owari - 1 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜hikaku = hikaku + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜もし A[j] &gt; A[j + 1] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜｜｜tmp = A[j]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜｜｜A[j] = A[j + 1]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>｜｜｜A[j + 1] = tmp</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>｜⎿⎿kokan_ari = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(15)</span>⎿owari = owari - 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(16)</span>表示する(A, \" \", hikaku)</span></pre>",
  "group": "prog-G07",
  "mock": true
 },
 {
  "id": "prog-0218",
  "k": [
   "s-div-mod",
   "s-index-as-value",
   "a-long-program",
   "s-loop-cond",
   "c-dncl-fill"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>(tsugi + 1) % 6</code>",
   "<code>(tsugi + 1) % 5</code>",
   "<code>tsugi % 6 + 1</code>",
   "<code>tsugi + 1</code>"
  ],
  "answer": 0,
  "time": 120,
  "hints": [
   "tsugi = 5 のとき次は？",
   "6 で割った余りは 0〜5。"
  ],
  "explain": "次の番号は tsugi+1 だが、5 の次は 0 に戻したい。6 で割った余りをとると 0〜5 を循環する。",
  "traps": {
   "②": {
    "note": "% 5 では番号5（F）に回らない。",
    "hypotheses": [
     "人数と最後の添字の混同"
    ]
   },
   "③": {
    "note": "5 の次が 6 となり範囲外になる。",
    "hypotheses": [
     "% の位置の誤り"
    ]
   },
   "④": {
    "note": "6 の次が Namae[6] となり範囲外になる。",
    "hypotheses": [
     "循環の見落とし"
    ]
   }
  },
  "why": {
   "q": "% 6 を使う根拠は？",
   "choices": [
    "1日に6人調べるから",
    "6人の番号0〜5を循環させるには、6で割った余りをとればよいから",
    "最後の添字が6だから",
    "% は1を足す演算だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "(5 + 1) % 6 は？",
    "choices": [
     "1",
     "0",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "6 % 6 = 0。"
   },
   {
    "q": "(5 + 1) % 5 は？",
    "choices": [
     "6",
     "1",
     "0"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "6 % 5 = 1。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】6人（Namae[0]〜Namae[5]）で掃除当番を回す。毎日2人ずつ、番号順に当番を決め、最後の人の次は最初の人に戻る。長期欠席の人（Kesseki[i] が 1）はとばす。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Namae = [\"A\", \"B\", \"C\", \"D\", \"E\", \"F\"]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kesseki = [0, 0, 1, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>tsugi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>nichi を 1 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜ninzu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜kekka = \"\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜ninzu &lt; 2 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Kesseki[tsugi] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜kekka = kekka + Namae[tsugi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜⎿ninzu = ninzu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜⎿tsugi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>⎿表示する(nichi, \"日目:\", kekka)</span></pre>",
  "group": "prog-G08",
  "mock": true
 },
 {
  "id": "prog-0219",
  "k": [
   "s-div-mod",
   "s-index-as-value",
   "a-long-program",
   "s-loop-cond",
   "c-dncl-trace"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄が正しく埋められているとき、3行目に表示される内容を選べ。",
  "choices": [
   "3日目:FB",
   "3日目:AB",
   "3日目:EF",
   "3日目:FA"
  ],
  "answer": 3,
  "time": 150,
  "hints": [
   "日ごとに当番を書き出す。",
   "C はとばす。"
  ],
  "explain": "1日目 A, B、2日目 C をとばして D, E、3日目 F, A、4日目 B, D（C をとばす）。",
  "traps": {
   "①": {
    "note": "F の次は A（C だけとばす）。",
    "hypotheses": [
     "とばす人の誤り"
    ]
   },
   "②": {
    "note": "2日目は DE で終わり、次は F から。",
    "hypotheses": [
     "循環の位置の誤り"
    ]
   },
   "③": {
    "note": "2日目に D と E が当番。",
    "hypotheses": [
     "とばし方の誤り"
    ]
   }
  },
  "why": {
   "q": "3日目が F と A になる根拠は？",
   "choices": [
    "C が欠席で2人分ずれるから",
    "2日目が E で終わり、F の次は番号が0に戻って A になるから",
    "F と A は仲が良いから",
    "3日目は逆順だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "2日目の当番は？",
    "choices": [
     "B と D",
     "D と E",
     "C と D"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "C は欠席。"
   },
   {
    "q": "F の次の番号は？",
    "choices": [
     "1",
     "0",
     "6"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "(5+1)%6。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】6人（Namae[0]〜Namae[5]）で掃除当番を回す。毎日2人ずつ、番号順に当番を決め、最後の人の次は最初の人に戻る。長期欠席の人（Kesseki[i] が 1）はとばす。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Namae = [\"A\", \"B\", \"C\", \"D\", \"E\", \"F\"]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kesseki = [0, 0, 1, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>tsugi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>nichi を 1 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜ninzu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜kekka = \"\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜ninzu &lt; 2 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Kesseki[tsugi] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜kekka = kekka + Namae[tsugi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜⎿ninzu = ninzu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜⎿tsugi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>⎿表示する(nichi, \"日目:\", kekka)</span></pre>",
  "group": "prog-G08",
  "mock": true
 },
 {
  "id": "prog-0220",
  "k": [
   "s-div-mod",
   "s-index-as-value",
   "a-long-program",
   "s-loop-cond",
   "c-dncl-trace",
   "s-loop-count"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、(08) の判定が実行される回数を答えよ。",
  "answer": 10,
  "unit": "",
  "time": 150,
  "hints": [
   "日ごとに、何人を調べたら2人決まるか。",
   "C を調べるときも判定は1回。"
  ],
  "explain": "当番2人を決めるまでに調べる人数は、1日目 A,B（2回）、2日目 C,D,E（3回）、3日目 F,A（2回）、4日目 B,C,D（3回）。合計10回。",
  "traps": {
   "8": {
    "note": "C を調べた回（判定）も数える。",
    "hypotheses": [
     "数え落とし"
    ]
   },
   "12": {
    "note": "判定は2人決まった時点で止まる。",
    "hypotheses": [
     "繰り返しの終了の誤認"
    ]
   },
   "4": {
    "note": "日数ではなく判定の回数。",
    "hypotheses": [
     "問いの読み違い"
    ]
   }
  },
  "why": {
   "q": "C を調べた回も数える根拠は？",
   "choices": [
    "C は2回調べるから",
    "欠席かどうかは (08) で判定して初めて分かり、判定自体は実行されるから",
    "C は当番になるから",
    "欠席者は判定しない決まりだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "2日目の判定回数は？",
    "choices": [
     "4",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "C, D, E。"
   },
   {
    "q": "4日目の判定回数は？",
    "choices": [
     "4",
     "3",
     "2"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "B, C, D。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】6人（Namae[0]〜Namae[5]）で掃除当番を回す。毎日2人ずつ、番号順に当番を決め、最後の人の次は最初の人に戻る。長期欠席の人（Kesseki[i] が 1）はとばす。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Namae = [\"A\", \"B\", \"C\", \"D\", \"E\", \"F\"]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kesseki = [0, 0, 1, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>tsugi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>nichi を 1 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜ninzu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜kekka = \"\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜ninzu &lt; 2 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Kesseki[tsugi] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜kekka = kekka + Namae[tsugi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜⎿ninzu = ninzu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜⎿tsugi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>⎿表示する(nichi, \"日目:\", kekka)</span></pre>",
  "group": "prog-G08",
  "mock": true
 },
 {
  "id": "prog-0221",
  "k": [
   "a-condition-change",
   "s-trace-vars",
   "s-div-mod"
  ],
  "pattern": 16,
  "level": 3,
  "format": "choice",
  "stem": "E も長期欠席になったので Kesseki = [0, 0, 1, 0, 1, 0] とした。4行目に表示される内容を選べ。",
  "choices": [
   "4日目:BD",
   "4日目:FA",
   "4日目:AB",
   "4日目:DF"
  ],
  "answer": 3,
  "time": 150,
  "hints": [
   "出席しているのは A, B, D, F の4人。",
   "4人を2人ずつ順に。"
  ],
  "explain": "当番は A,B → D,F → A,B → D,F の順になる（C と E をとばす）。4日目は D と F。",
  "traps": {
   "①": {
    "note": "E も欠席になったので、条件変更を反映しよう。",
    "hypotheses": [
     "条件変更の反映漏れ"
    ]
   },
   "②": {
    "note": "E もとばすので、2日目に F が当番になっている。",
    "hypotheses": [
     "トレースの誤り"
    ]
   },
   "③": {
    "note": "前の日の続きから選ぶ。",
    "hypotheses": [
     "循環の誤解"
    ]
   }
  },
  "why": {
   "q": "4日目が D と F になる根拠は？",
   "choices": [
    "4日目は逆順になるから",
    "出席者 A, B, D, F を2人ずつ順に回すので、4日目は2巡目の後半になるから",
    "E の代わりに F が入る決まりだから",
    "% 6 で計算すると4になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "2日目の当番は？",
    "choices": [
     "C と D",
     "D と F",
     "D と E"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "C, E をとばす。"
   },
   {
    "q": "3日目の当番は？",
    "choices": [
     "B と D",
     "A と B",
     "F と A"
    ],
    "answer": 1,
    "cause": "trace",
    "fix": "F の次は A。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】6人（Namae[0]〜Namae[5]）で掃除当番を回す。毎日2人ずつ、番号順に当番を決め、最後の人の次は最初の人に戻る。長期欠席の人（Kesseki[i] が 1）はとばす。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Namae = [\"A\", \"B\", \"C\", \"D\", \"E\", \"F\"]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kesseki = [0, 0, 1, 0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>tsugi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>nichi を 1 から 4 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>｜ninzu = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜kekka = \"\"</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜ninzu &lt; 2 の間繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜｜もし Kesseki[tsugi] == 0 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>｜｜｜kekka = kekka + Namae[tsugi]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>｜｜⎿ninzu = ninzu + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>｜⎿tsugi = <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>⎿表示する(nichi, \"日目:\", kekka)</span></pre>",
  "group": "prog-G08",
  "mock": true
 },
 {
  "id": "prog-0222",
  "k": [
   "k-pat-tiered-fee",
   "s-loop-count",
   "a-long-program",
   "s-boundary-check",
   "c-dncl-fill",
   "k-dncl-loop"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［イ］に入る式を選べ。",
  "choices": [
   "<code>kaishi + jikan</code>",
   "<code>kaishi + jikan + 1</code>",
   "<code>kaishi + jikan - 1</code>",
   "<code>jikan - 1</code>"
  ],
  "answer": 2,
  "time": 120,
  "hints": [
   "jikan = 1 のとき、t は何回動けばよい？",
   "「から〜まで」は終了値を含む。"
  ],
  "explain": "t は利用する1分ごとの時刻。kaishi から始めて jikan 回くり返すには、終了値は kaishi + jikan − 1（終了値を含むので −1）。",
  "traps": {
   "①": {
    "note": "1分多く数えてしまう（jikan+1 回）。",
    "hypotheses": [
     "植木算の1ずれ"
    ]
   },
   "②": {
    "note": "2分多く数えてしまう。",
    "hypotheses": [
     "植木算の1ずれ"
    ]
   },
   "④": {
    "note": "開始時刻を足し忘れている。",
    "hypotheses": [
     "開始値と終了値の関係の誤り"
    ]
   }
  },
  "why": {
   "q": "−1 が必要な根拠は？",
   "choices": [
    "18時ちょうどを含めないため",
    "kaishi から kaishi+jikan−1 まででちょうど jikan 個の値になるから",
    "ryokin を1分減らすため",
    "÷ の切り捨てを補うため"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "kaishi=600, jikan=3 のとき t のとる値は？",
    "choices": [
     "601〜603",
     "600, 601, 602",
     "600〜603"
    ],
    "answer": 1,
    "cause": "loop",
    "fix": "3個。"
   },
   {
    "q": "「から〜まで」は終了値を含む？",
    "choices": [
     "含む",
     "含まない"
    ],
    "answer": 0,
    "cause": "know",
    "fix": "DNCL の決まり。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】カラオケ店の料金は、18時より前は1分5円、18時以降は1分8円である。会員は合計から1割引（1円未満切り捨て）。開始時刻 kaishi（0時からの分）、利用時間 jikan（分）、会員なら kaiin = 1、そうでなければ 0 を入力する。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaishi = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>jikan = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kaiin = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>ryokin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>t を kaishi から <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし t &lt; 18 * 60 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = ryokin + 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿ryokin = ryokin + 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿ryokin = ryokin - ryokin ÷ 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(ryokin)</span></pre>",
  "group": "prog-G09",
  "mock": true
 },
 {
  "id": "prog-0223",
  "k": [
   "k-pat-tiered-fee",
   "s-loop-count",
   "a-long-program",
   "s-boundary-check",
   "c-dncl-trace"
  ],
  "pattern": 16,
  "level": 2,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、1050, 90, 0 を順に入力した（17時30分から90分、会員でない）。表示される値を答えよ。",
  "answer": 630,
  "unit": "",
  "time": 150,
  "hints": [
   "18時は0時から何分？",
   "18時より前と後に分けて数える。"
  ],
  "explain": "t = 1050〜1139。18時 = 1080 より前は 1050〜1079 の30分で 150円、1080〜1139 の60分で 480円。合計 630円。",
  "traps": {
   "720": {
    "note": "18時以降も1分8円で計算した？全体8円ではない。",
    "hypotheses": [
     "時間帯の分け忘れ"
    ]
   },
   "625": {
    "note": "18時より前は30分（1050〜1079）。",
    "hypotheses": [
     "植木算の1ずれ"
    ]
   },
   "567": {
    "note": "会員ではない（kaiin=0）。",
    "hypotheses": [
     "条件の読み違い"
    ]
   }
  },
  "why": {
   "q": "18時より前が30分になる根拠は？",
   "choices": [
    "17時30分からなので31分",
    "t が 1050〜1079 の30個の値のとき t < 1080 が真だから",
    "90分の3分の1だから",
    "1080−1050+1=31 だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "18 * 60 は？",
    "choices": [
     "1060",
     "1080",
     "1800"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "18時＝1080分。"
   },
   {
    "q": "18時以降の分数は？",
    "choices": [
     "61",
     "60",
     "59"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "1080〜1139。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】カラオケ店の料金は、18時より前は1分5円、18時以降は1分8円である。会員は合計から1割引（1円未満切り捨て）。開始時刻 kaishi（0時からの分）、利用時間 jikan（分）、会員なら kaiin = 1、そうでなければ 0 を入力する。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaishi = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>jikan = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kaiin = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>ryokin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>t を kaishi から <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし t &lt; 18 * 60 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = ryokin + 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿ryokin = ryokin + 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿ryokin = ryokin - ryokin ÷ 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(ryokin)</span></pre>",
  "group": "prog-G09",
  "mock": true
 },
 {
  "id": "prog-0224",
  "k": [
   "s-branch-cond",
   "k-assign-vs-equal",
   "c-dncl-fill"
  ],
  "pattern": 16,
  "level": 1,
  "format": "choice",
  "stem": "空欄［ア］に入る条件を選べ。",
  "choices": [
   "<code>kaiin == 1</code>",
   "<code>kaiin = 1</code>",
   "<code>ryokin ÷ 10 == 1</code>",
   "<code>kaiin != 0 and ryokin &gt; 1000</code>"
  ],
  "answer": 0,
  "time": 90,
  "hints": [
   "会員を表す値は？",
   "比較の演算子は？"
  ],
  "explain": "会員なら kaiin = 1 なので、条件は kaiin == 1。等しいかを調べるのは == 。",
  "traps": {
   "②": {
    "note": "= は代入で条件にならない（エラー）。",
    "hypotheses": [
     "= と == の混同"
    ]
   },
   "③": {
    "note": "会員かどうかと無関係。",
    "hypotheses": [
     "条件の意味の誤解"
    ]
   },
   "④": {
    "note": "1000円以下の会員が割引されない。",
    "hypotheses": [
     "条件の付け足し"
    ]
   }
  },
  "why": {
   "q": "kaiin == 1 とする根拠は？",
   "choices": [
    "割引は1割だから",
    "入力の決まりで会員は kaiin = 1 なので、それと等しいかを == で調べるから",
    "kaiin = 1 で会員にするため",
    "会員は1人だけだから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "会員のとき kaiin は？",
    "choices": [
     "10",
     "1",
     "0"
    ],
    "answer": 1,
    "cause": "misread",
    "fix": "問題文の決まり。"
   },
   {
    "q": "等しいかを調べる演算子は？",
    "choices": [
     "!=",
     "==",
     "="
    ],
    "answer": 1,
    "cause": "mix",
    "fix": "= は代入。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】カラオケ店の料金は、18時より前は1分5円、18時以降は1分8円である。会員は合計から1割引（1円未満切り捨て）。開始時刻 kaishi（0時からの分）、利用時間 jikan（分）、会員なら kaiin = 1、そうでなければ 0 を入力する。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaishi = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>jikan = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kaiin = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>ryokin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>t を kaishi から <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし t &lt; 18 * 60 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = ryokin + 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿ryokin = ryokin + 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿ryokin = ryokin - ryokin ÷ 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(ryokin)</span></pre>",
  "group": "prog-G09",
  "mock": true
 },
 {
  "id": "prog-0225",
  "k": [
   "a-condition-change",
   "s-boundary-check",
   "k-dncl-int-div"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、(06) を t <= 18 * 60 に変えて、1050, 90, 1 を順に入力した。表示される値を答えよ。",
  "answer": 565,
  "unit": "",
  "time": 150,
  "hints": [
   "18時ちょうどの1分はどちらの料金になる？",
   "割引は ÷ で切り捨て。"
  ],
  "explain": "t <= 1080 なので 1080（18時0分）の1分も5円になる。5円が31分で155円、8円が59分で472円、合計627円。会員割引 627 − 627÷10 = 627 − 62 = 565円。",
  "traps": {
   "567": {
    "note": "条件の変更（<=）を反映していない。",
    "hypotheses": [
     "条件変更の見落とし"
    ]
   },
   "564": {
    "note": "割引額は切り捨て（62円）。",
    "hypotheses": [
     "四捨五入と混同"
    ]
   },
   "627": {
    "note": "会員割引を忘れていないか。",
    "hypotheses": [
     "割引の見落とし"
    ]
   }
  },
  "why": {
   "q": "1080 の1分が5円になる根拠は？",
   "choices": [
    "割引されるから",
    "条件が <= に変わり、t = 1080 のとき真になるから",
    "18時からの料金は5円だから",
    "t が1081から始まるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "5円の分数は？",
    "choices": [
     "32",
     "31",
     "30"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "1050〜1080。"
   },
   {
    "q": "627 ÷ 10 は？",
    "choices": [
     "63",
     "62",
     "62.7"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "÷ は商。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】カラオケ店の料金は、18時より前は1分5円、18時以降は1分8円である。会員は合計から1割引（1円未満切り捨て）。開始時刻 kaishi（0時からの分）、利用時間 jikan（分）、会員なら kaiin = 1、そうでなければ 0 を入力する。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>kaishi = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>jikan = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>kaiin = 【外部からの入力】</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>ryokin = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>t を kaishi から <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">イ</span> まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>｜もし t &lt; 18 * 60 ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>｜｜ryokin = ryokin + 5</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜そうでなければ:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿ryokin = ryokin + 8</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>もし <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span> ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>⎿ryokin = ryokin - ryokin ÷ 10</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>表示する(ryokin)</span></pre>",
  "group": "prog-G09",
  "mock": true
 },
 {
  "id": "prog-0226",
  "k": [
   "k-py-2d-array",
   "c-array-aggregate",
   "a-long-program",
   "s-max-min",
   "c-dncl-fill"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄［ア］に入る式を選べ。",
  "choices": [
   "<code>Hyo[c, c]</code>",
   "<code>Hyo[k, k]</code>",
   "<code>Hyo[k, c]</code>",
   "<code>Hyo[c, k]</code>"
  ],
  "answer": 2,
  "time": 120,
  "hints": [
   "Hyo[k, c] の k と c はそれぞれ何？",
   "Kei の添字と同じ c を候補の位置に。"
  ],
  "explain": "Kei[c] は候補 c の全会場の合計。会場 k を動かしながら Hyo[k, c] を足す。Kei = [301, 324, 275]。",
  "traps": {
   "①": {
    "note": "会場 k を使っていない。",
    "hypotheses": [
     "添字の取り違え"
    ]
   },
   "②": {
    "note": "候補 c と無関係な要素を足している。",
    "hypotheses": [
     "添字の取り違え"
    ]
   },
   "④": {
    "note": "会場と候補の添字が逆。会場ごとの合計になる。",
    "hypotheses": [
     "行と列の取り違え"
    ]
   }
  },
  "why": {
   "q": "Hyo[k, c] とする根拠は？",
   "choices": [
    "Kei の添字が k だから",
    "前の添字が会場、後ろの添字が候補なので、候補 c の票は Hyo[k, c] だから",
    "k と c はどちらが前でもよいから",
    "Hyo は正方形だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "候補1 の会場2 での票数は？",
    "choices": [
     "140",
     "99",
     "75"
    ],
    "answer": 1,
    "cause": "index",
    "fix": "Hyo[2, 1]。"
   },
   {
    "q": "Kei[1] は？",
    "choices": [
     "301",
     "324",
     "285"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "95+130+99。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】生徒会長選挙で、3つの会場（0〜2）の候補者（0〜2）ごとの票数を2次元配列 Hyo に記録した。Hyo[k, c] は会場 k での候補 c の票数である。全会場の合計が最も多い候補 ichi と、ichi が会場別でも最多票（同数を含む）だった会場の数を表示する。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Hyo = [[120, 95, 60], [80, 130, 75], [101, 99, 140]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kei = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜c を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿Kei[c] = Kei[c] + <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>c を 1 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし Kei[c] &gt; Kei[ichi] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿ichi = c</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>kachi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜もし Hyo[k, ichi] &gt;= Hyo[k, 0] and Hyo[k, ichi] &gt;= Hyo[k, 1] and Hyo[k, ichi] &gt;= Hyo[k, 2] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>⎿⎿kachi = kachi + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>表示する(ichi, \" \", kachi)</span></pre>",
  "group": "prog-G10",
  "mock": true
 },
 {
  "id": "prog-0227",
  "k": [
   "k-py-2d-array",
   "c-array-aggregate",
   "a-long-program",
   "s-max-min",
   "c-dncl-trace"
  ],
  "pattern": 16,
  "level": 2,
  "format": "choice",
  "stem": "空欄が正しく埋められているとき、表示される ichi の値を選べ。",
  "choices": [
   "3",
   "0",
   "2",
   "1"
  ],
  "answer": 3,
  "time": 120,
  "hints": [
   "候補ごとの合計を求める。",
   "最大の合計の候補は？"
  ],
  "explain": "Kei = [301, 324, 275]。最大は候補1。",
  "traps": {
   "①": {
    "note": "候補は0〜2。",
    "hypotheses": [
     "番号の範囲の誤り"
    ]
   },
   "②": {
    "note": "Kei[0]=301 より Kei[1]=324 の方が多い。",
    "hypotheses": [
     "合計の計算ミス"
    ]
   },
   "③": {
    "note": "会場2 で140票と多いが、合計は275。",
    "hypotheses": [
     "1会場だけで判断"
    ]
   }
  },
  "why": {
   "q": "ichi = 1 となる根拠は？",
   "choices": [
    "c が1から始まるから",
    "候補1 の合計324が、候補0 の301、候補2 の275 より大きいから",
    "候補1 が会場1 で最多だから",
    "Hyo[1] の合計が最大だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Kei[0] は？",
    "choices": [
     "315",
     "301",
     "275"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "120+80+101。"
   },
   {
    "q": "Kei[2] は？",
    "choices": [
     "140",
     "275",
     "301"
    ],
    "answer": 1,
    "cause": "calc",
    "fix": "60+75+140。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】生徒会長選挙で、3つの会場（0〜2）の候補者（0〜2）ごとの票数を2次元配列 Hyo に記録した。Hyo[k, c] は会場 k での候補 c の票数である。全会場の合計が最も多い候補 ichi と、ichi が会場別でも最多票（同数を含む）だった会場の数を表示する。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Hyo = [[120, 95, 60], [80, 130, 75], [101, 99, 140]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kei = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜c を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿Kei[c] = Kei[c] + <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>c を 1 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし Kei[c] &gt; Kei[ichi] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿ichi = c</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>kachi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜もし Hyo[k, ichi] &gt;= Hyo[k, 0] and Hyo[k, ichi] &gt;= Hyo[k, 1] and Hyo[k, ichi] &gt;= Hyo[k, 2] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>⎿⎿kachi = kachi + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>表示する(ichi, \" \", kachi)</span></pre>",
  "group": "prog-G10",
  "mock": true
 },
 {
  "id": "prog-0228",
  "k": [
   "k-py-2d-array",
   "c-array-aggregate",
   "a-long-program",
   "s-max-min",
   "c-dncl-trace",
   "s-compound-cond"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "空欄が正しく埋められているとき、表示される kachi の値を答えよ。",
  "answer": 1,
  "unit": "",
  "time": 150,
  "hints": [
   "会場ごとに最多票の候補を調べる。",
   "その会場で ichi の票は3人全員以上？"
  ],
  "explain": "候補1 が会場別で最多なのは会場1（130票）だけ。会場0 は候補0（120）、会場2 は候補2（140）が最多。合計1位でも会場別では1会場しか勝っていない。",
  "traps": {
   "3": {
    "note": "合計1位でも、会場ごとに比べると負けている会場がある。",
    "hypotheses": [
     "合計と個別の混同"
    ]
   },
   "2": {
    "note": "会場2 で候補1 は99票、候補2 は140票。",
    "hypotheses": [
     "比較の誤り"
    ]
   },
   "0": {
    "note": "会場1 では130票で最多。",
    "hypotheses": [
     "見落とし"
    ]
   }
  },
  "why": {
   "q": "自分自身との比較（Hyo[k, ichi] >= Hyo[k, ichi]）を含めてよい根拠は？",
   "choices": [
    "and は自分自身を無視するから",
    "自分とは等しいので >= は必ず真になり、結果に影響しないから",
    "自分との比較で票数が2倍になるから",
    ">= は等しいとき偽になるから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "会場0 で候補1 は最多？",
    "choices": [
     "最多ではない",
     "最多"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "95 < 120。"
   },
   {
    "q": "会場2 で候補1 は最多？",
    "choices": [
     "最多ではない",
     "最多"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "99 < 140。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】生徒会長選挙で、3つの会場（0〜2）の候補者（0〜2）ごとの票数を2次元配列 Hyo に記録した。Hyo[k, c] は会場 k での候補 c の票数である。全会場の合計が最も多い候補 ichi と、ichi が会場別でも最多票（同数を含む）だった会場の数を表示する。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Hyo = [[120, 95, 60], [80, 130, 75], [101, 99, 140]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kei = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜c を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿Kei[c] = Kei[c] + <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>c を 1 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし Kei[c] &gt; Kei[ichi] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿ichi = c</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>kachi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜もし Hyo[k, ichi] &gt;= Hyo[k, 0] and Hyo[k, ichi] &gt;= Hyo[k, 1] and Hyo[k, ichi] &gt;= Hyo[k, 2] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>⎿⎿kachi = kachi + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>表示する(ichi, \" \", kachi)</span></pre>",
  "group": "prog-G10",
  "mock": true
 },
 {
  "id": "prog-0229",
  "k": [
   "a-condition-change",
   "s-compound-cond",
   "k-py-2d-array"
  ],
  "pattern": 16,
  "level": 3,
  "format": "number",
  "stem": "会場0 の票を Hyo[0] = [120, 120, 60] に変えたとき、表示される kachi の値を答えよ（合計は候補1 が349票で最多のまま）。",
  "answer": 2,
  "unit": "",
  "time": 120,
  "hints": [
   "会場0 での候補1 の票は？",
   "同数は最多に含める？"
  ],
  "explain": "会場0 で候補1 は120票で候補0 と同数。>= なので同数も最多として数える。会場0 と会場1 で2。",
  "traps": {
   "1": {
    "note": "同数（120 と 120）も >= で真になる。",
    "hypotheses": [
     "等号の見落とし"
    ]
   },
   "3": {
    "note": "会場2 は候補2 が最多。",
    "hypotheses": [
     "比較の誤り"
    ]
   }
  },
  "why": {
   "q": "会場0 を数える根拠は？",
   "choices": [
    "会場0 の票が増えたから",
    "条件が >= なので、同数の120票でも条件全体が真になるから",
    "候補1 が合計1位だから",
    "and のどれか1つが真なら真だから"
   ],
   "answer": 1
  },
  "steps": [
   {
    "q": "Hyo[0, 1] >= Hyo[0, 0] は？",
    "choices": [
     "真",
     "偽"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "120 >= 120。"
   },
   {
    "q": "会場2 は？",
    "choices": [
     "数えない",
     "数える"
    ],
    "answer": 0,
    "cause": "branch",
    "fix": "99 < 140。"
   }
  ],
  "material": "<div class=\"muted\" style=\"margin-bottom:6px\">【大問】生徒会長選挙で、3つの会場（0〜2）の候補者（0〜2）ごとの票数を2次元配列 Hyo に記録した。Hyo[k, c] は会場 k での候補 c の票数である。全会場の合計が最も多い候補 ichi と、ichi が会場別でも最多票（同数を含む）だった会場の数を表示する。</div><pre class=\"code\"><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(01)</span>Hyo = [[120, 95, 60], [80, 130, 75], [101, 99, 140]]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(02)</span>Kei = [0, 0, 0]</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(03)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(04)</span>｜c を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(05)</span>⎿⎿Kei[c] = Kei[c] + <span class=\"blank\" style=\"display:inline-block;border:1.5px solid currentColor;border-radius:3px;padding:0 .45em;margin:0 .15em\">ア</span></span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(06)</span>ichi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(07)</span>c を 1 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(08)</span>｜もし Kei[c] &gt; Kei[ichi] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(09)</span>⎿⎿ichi = c</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(10)</span>kachi = 0</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(11)</span>k を 0 から 2 まで 1 ずつ増やしながら繰り返す:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(12)</span>｜もし Hyo[k, ichi] &gt;= Hyo[k, 0] and Hyo[k, ichi] &gt;= Hyo[k, 1] and Hyo[k, ichi] &gt;= Hyo[k, 2] ならば:</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(13)</span>⎿⎿kachi = kachi + 1</span><span class=\"ln\"><span class=\"n\" style=\"width:3.4em\">(14)</span>表示する(ichi, \" \", kachi)</span></pre>",
  "group": "prog-G10",
  "mock": true
 }
];
