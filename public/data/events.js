window.EVENTS=[
 {
  "id": "tea",
  "title": "縁側のお茶",
  "text": "縁側に湯呑みが並び、急須からほうじ茶の香りが立っている。ちょうど当番の仕事が一区切りついたところらしい。庭を眺めていた刀剣男士が、まだ温かい湯呑みを示した。",
  "speaker": "daily",
  "choices": [
   {
    "text": "一緒に休憩する",
    "health": 3,
    "affection": 4,
    "relationKind": "a"
   },
   {
    "text": "皆を誘う",
    "unity": 9,
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "仕事を分担して休む",
    "health": 2,
    "trust": 4,
    "relationKind": "t"
   }
  ]
 },
 {
  "id": "garden",
  "title": "庭の手入れ",
  "text": "庭の小径に細い草が伸び、季節の花がそろそろ見頃を迎えている。箒と籠を持ってきた刀剣男士が、花壇の空いた一角に目を留めた。今日はどんな庭に整えようか。",
  "speaker": "season",
  "choices": [
   {
    "text": "皆で手入れする",
    "unity": 4,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "担当の刀に任せる",
    "resources": 40,
    "trust": 4,
    "relationKind": "t"
   },
   {
    "text": "花を増やす",
    "resources": -40,
    "unity": 6,
    "affection": 3,
    "relationKind": "a"
   }
  ]
 },
 {
  "id": "meal",
  "title": "本丸の食卓",
  "text": "広間に膳を運ぶ音が響く。台所からは出汁の香りが漂い、当番が最後の一皿を運んできた。今日の料理について、もう話し始めている仲間もいる。",
  "speaker": "daily",
  "choices": [
   {
    "text": "皆と食事をする",
    "unity": 6,
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "献立を相談する",
    "unity": 3,
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "当番に感謝する",
    "affection": 4,
    "relationKind": "a"
   }
  ]
 },
 {
  "id": "health",
  "title": "休養の提案",
  "text": "朝の予定を確かめているうちに、審神者は疲れが続いていることに気づいた。本丸の仲間たちは、今日の予定を減らし、休養に時間を充てる方法を相談することにした。",
  "speaker": "care",
  "choices": [
   {
    "text": "業務を委任して休む",
    "health": 18,
    "spirit": 35,
    "trust": 5,
    "relationKind": "t"
   },
   {
    "text": "政府の支援を受ける",
    "health": 13,
    "experience": 1,
    "spirit": 35,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "仕事量を調整する",
    "health": 10,
    "spirit": 35,
    "trust": 3,
    "relationKind": "t"
   }
  ]
 },
 {
  "id": "crisis",
  "title": "本丸の異常警報",
  "text": "時の政府から、架空の時空異常に伴う結界の不安定化が知らされた。結界を整えるための紋様が示される。審神者は支援を受けながら、修復の準備に取り掛かることにした。",
  "speaker": "care",
  "game": "pattern",
  "choices": []
 },
 {
  "id": "illness",
  "title": "療養の時期",
  "text": "体調の変化について相談したところ、時の政府から療養と生活支援の案内が届いた。審神者は案内を読み、今後の仕事と休養の両方について考えた。",
  "speaker": "care",
  "choices": [
   {
    "text": "療養と業務の委任を選ぶ",
    "health": 19,
    "spirit": 35,
    "trust": 5,
    "relationKind": "t"
   },
   {
    "text": "医療支援を受けながら暮らす",
    "health": 11,
    "spirit": 35,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "本丸の今後を相談する",
    "health": 6,
    "unity": 6,
    "spirit": 35,
    "trust": 3,
    "relationKind": "t"
   }
  ]
 },
 {
  "id": "surprise_petals",
  "title": "思いがけない花吹雪",
  "text": "鶴丸の紙吹雪が長谷部の書類に舞い落ちた。",
  "cast": [
   "tsurumaru_kuninaga",
   "heshikiri_hasebe"
  ],
  "choices": [
   {
    "text": "鶴丸に片付けを頼む",
    "trust": 2,
    "stability": 2
   },
   {
    "text": "長谷部を労う",
    "otherAffection": 4,
    "otherTrust": 3,
    "unity": 1
   },
   {
    "text": "一緒に笑って片付ける",
    "otherAffection": 2,
    "unity": 7,
    "affection": 2
   }
  ]
 },
 {
  "id": "bell_wind",
  "title": "風鈴の音",
  "text": "縁側の風鈴が、ひと息つく間もなく鳴っている。短冊まで踊るように揺れ、通りかかった刀剣男士が見上げた。",
  "choices": [
   {
    "text": "風の弱い軒下へ移そう",
    "stability": 3,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "今日は外して、風の音を聞こう",
    "health": 1,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "音が心地よく聞こえる場所を一緒に探そう",
    "unity": 2,
    "affection": 3,
    "relationKind": "a"
   }
  ]
 },
 {
  "id": "extra_rice",
  "title": "炊きすぎたご飯",
  "text": "炊事当番が炊飯器の蓋を開けた。人数を数え違え、夕餉に必要な量より多く炊いてしまったらしい。余ったご飯をどうしようかと相談している。",
  "choices": [
   {
    "text": "おにぎりにして希望する仲間に分けよう",
    "unity": 7,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "小分けにして早めに冷凍しよう",
    "resources": 25,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "小分けと片づけを手伝おう",
    "trust": 3,
    "relationKind": "t"
   }
  ]
 },
 {
  "id": "mixed_slippers",
  "title": "似た履物",
  "text": "玄関に、同じ色の履物が二組残っている。先に戻った者がよく似た一組を取り違えたらしく、片方の持ち主が首を傾げていた。",
  "choices": [
   {
    "text": "持ち主に声を掛けて確かめよう",
    "unity": 3,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "持ち主を確かめて、置き場所に目印を付けよう",
    "stability": 3,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "確認してから一緒に並べ直そう",
    "trust": 3,
    "relationKind": "t"
   }
  ]
 },
 {
  "id": "gift_wrapping",
  "title": "包み紙の工夫",
  "text": "祝いの品を包もうとしたところ、机の上にある紙は箱より一回り小さかった。余り紙の束を前に、当番はどの色を組み合わせようかと首を傾げている。",
  "choices": [
   {
    "text": "手元の紙で工夫しよう",
    "experience": 2,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "新しい紙を用意する",
    "resources": -15,
    "unity": 3,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "皆に余りがないか聞こう",
    "unity": 3,
    "trust": 3,
    "relationKind": "t"
   }
  ]
 },
 {
  "id": "lost_bookmark",
  "title": "栞の代わり",
  "text": "縁側で本を開いた刀剣男士が、頁を行ったり来たりしている。先ほどまで挟まっていたはずの栞が見つからないらしい。",
  "choices": [
   {
    "text": "覚えている場面を聞いて、一緒に頁を探す",
    "affection": 4,
    "relationKind": "a"
   },
   {
    "text": "余り紙で新しい栞を作る",
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "「もう一度読むのもいいね」と話す",
    "unity": 2,
    "affection": 3,
    "relationKind": "a"
   }
  ]
 },
 {
  "id": "sleepy_cat",
  "title": "昼寝の先客",
  "text": "庭石の陰に丸くなった猫が眠っている。近くを通った刀剣男士が足を止め、審神者にもそちらを示した。",
  "choices": [
   {
    "text": "少し離れた場所から寝顔を眺める",
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "離れた場所に水を置いておく",
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "邪魔をせず別の道を通ろうと伝える",
    "affection": 3,
    "relationKind": "a"
   }
  ]
 },
 {
  "id": "too_many_flowers",
  "title": "花瓶が足りない",
  "text": "花壇を手入れした仲間が、飾ってもよい花を籠いっぱいに持ち帰った。花瓶に生けてみると、まだ籠の底には色とりどりの花が残っている。刀剣男士が戸棚を開け、ほかに使えそうな器を眺めた。",
  "choices": [
   {
    "text": "空き瓶を使おう",
    "resources": 10,
    "experience": 1,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "皆の部屋に分けよう",
    "unity": 5,
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "押し花にして残そう",
    "affection": 3,
    "relationKind": "a"
   }
  ]
 },
 {
  "id": "quiet_birthday",
  "title": "小さな祝い",
  "text": "祝いの支度が整った広間に、紙で作った飾りが一つ残っていた。色も形も他の飾りと少し違う。片付けを始めかけた刀剣男士が、これをどうしようかと手に取った。",
  "choices": [
   {
    "text": "玄関にも飾ろう",
    "unity": 3,
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "次の祝いに取っておこう",
    "stability": 2,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "皆で記念に眺めよう",
    "unity": 3,
    "affection": 3,
    "relationKind": "a"
   }
  ]
 },
 {
  "id": "sunny_blankets",
  "title": "日向の取り合い",
  "text": "晴れ間が広がった朝、物干し場には布団が次々に運ばれてきた。日当たりのよい場所はもういっぱいで、縁側にも畳んだ布団が控えている。通りがかった刀剣男士が空を見上げた。",
  "choices": [
   {
    "text": "順番を決めよう",
    "stability": 2,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "別の場所も探そう",
    "unity": 3,
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "今日は半分だけ干そう",
    "health": 1,
    "trust": 3,
    "relationKind": "t"
   }
  ]
 },
 {
  "id": "tea_temperature",
  "title": "冷めたお茶",
  "text": "縁側で昨日見た景色の話をしているうちに、湯呑みの湯気がいつの間にか消えていた。刀剣男士が一口飲んで、すっかり冷めたことに気づく。急須のそばにはまだ茶葉が残っていた。",
  "choices": [
   {
    "text": "淹れ直して話を続ける",
    "affection": 4,
    "relationKind": "a"
   },
   {
    "text": "冷たいまま飲もう",
    "health": 1,
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "次は温かいうちに飲もう",
    "affection": 3,
    "relationKind": "a"
   }
  ]
 },
 {
  "id": "group_date",
  "title": "伊達の縁・庭のひととき",
  "text": "庭に面した縁側で、鶴丸が大倶利伽羅の隣に腰を下ろした。",
  "cast": [
   "tsurumaru_kuninaga",
   "ookurikara"
  ],
  "groupScene": {
   "id": "group_date",
   "group": "ゆかり：伊達",
   "cast": [
    "tsurumaru_kuninaga",
    "ookurikara"
   ],
   "title": "伊達の縁・庭のひととき",
   "text": "庭に面した縁側で、鶴丸が大倶利伽羅の隣に腰を下ろした。",
   "open": [
    "おや、今日はここにいたのか。懐かしい顔と茶を飲むのもいいもんだ。",
    "……茶ならそこにある。"
   ],
   "choices": [
    "「お茶請けに、お煎餅はどう？」",
    "「昔もこうして二人でお茶を飲んだの？」",
    "二人を残し、静かに縁側を離れる"
   ],
   "replies": [
    [
     "おっ、ありがたい。伽羅坊、半分ずつにするか？",
     "……二枚あるぞ。"
    ],
    [
     "いや、こいつがこうして俺の分まで茶を用意してくれるようになったのは、ここに来てからだな。",
     "……ついでだ。"
    ],
    [
     "おや、行っちまった。もう一つ湯呑みを持ってくりゃよかったな。",
     "……次はそうしろ。"
    ]
   ],
   "outcomes": [
    "鶴丸が重なった煎餅を一枚ずつに分けた。縁側に、ぱり、と二度、いい音が響いた。",
    "大倶利伽羅は庭に目をやったまま、空になった鶴丸の湯呑みに茶を注いだ。",
    "角を曲がる審神者の背に、鶴丸の楽しそうな笑い声が届いた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 3
    },
    {
     "trust": 2,
     "otherTrust": 1
    },
    {
     "trust": 1,
     "otherTrust": 3
    }
   ]
  },
  "minPair": 45,
  "cooldown": 24,
  "choices": [
   {
    "text": "「お茶請けに、お煎餅はどう？」",
    "affection": 2,
    "otherAffection": 1,
    "unity": 3
   },
   {
    "text": "「昔もこうして二人でお茶を飲んだの？」",
    "trust": 2,
    "otherTrust": 1
   },
   {
    "text": "二人を残し、静かに縁側を離れる",
    "trust": 1,
    "otherTrust": 3
   }
  ]
 },
 {
  "id": "group_oda",
  "title": "記憶の余白",
  "text": "実休と長谷部が書庫で古い絵巻を広げていた。余白に、小さな草花の絵がいくつも描かれている。",
  "cast": [
   "jikkyuu_mitsutada",
   "heshikiri_hasebe"
  ],
  "groupScene": {
   "id": "group_oda",
   "group": "ゆかり：織田",
   "cast": [
    "jikkyuu_mitsutada",
    "heshikiri_hasebe"
   ],
   "title": "記憶の余白",
   "text": "実休と長谷部が書庫で古い絵巻を広げていた。余白に、小さな草花の絵がいくつも描かれている。",
   "open": [
    "おや、この花。本文より丁寧に描いてあるね。",
    "……書き手は余程、花が気になったとみえる。",
    "長谷部は何が気になった？",
    "紙の端に残った折り目だ。何度も読み返されたのだろう。",
    "そうか。見る場所が違うと、同じ一冊でも面白いね。",
    "主も何か気づかれましたか。"
   ],
   "choices": [
    "本丸の庭にも似た花があると話す。",
    "折り目がついた理由を想像してみる。",
    "絵巻の余白に描かれた別の草を探す。"
   ],
   "replies": [
    [
     "そうか。あとで見に行こうかな。",
     "場所を覚えておきましょう。"
    ],
    [
     "何度もそこを開いたのかもしれないね。",
     "読み返したくなる箇所だったのでしょう。"
    ],
    [
     "おや、こちらにもある。",
     "主、次の頁にも小さな絵がございます。"
    ]
   ],
   "outcomes": [
    "実休は花の特徴を手帳に写し、長谷部は絵巻の頁を指で示した。昔の一冊が今の庭につながった。",
    "三人で本文を読み返すと、花が登場する一節が見つかった。",
    "小さな絵を探して頁をめくるうちに、書き手の趣味が少し見えてきた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherTrust": 2,
     "unity": 3
    },
    {
     "trust": 3,
     "otherTrust": 3
    },
    {
     "trust": 2,
     "otherTrust": 3,
     "stability": 2
    }
   ]
  },
  "minPair": 45,
  "cooldown": 24,
  "choices": [
   {
    "text": "本丸の庭にも似た花があると話す。",
    "affection": 2,
    "otherTrust": 2,
    "unity": 3
   },
   {
    "text": "折り目がついた理由を想像してみる。",
    "trust": 3,
    "otherTrust": 3
   },
   {
    "text": "絵巻の余白に描かれた別の草を探す。",
    "trust": 2,
    "otherTrust": 3,
    "stability": 2
   }
  ]
 },
 {
  "id": "group_tosa",
  "title": "海の色",
  "text": "陸奥守が土佐の海を描いた絵葉書を広げた。絵の海は一面の青だが、肥前はその色を見て首をかしげた。",
  "cast": [
   "mutsunokami_yoshiyuki",
   "hizen_tadahiro"
  ],
  "groupScene": {
   "id": "group_tosa",
   "group": "ゆかり：土佐",
   "cast": [
    "mutsunokami_yoshiyuki",
    "hizen_tadahiro"
   ],
   "title": "海の色",
   "text": "陸奥守が土佐の海を描いた絵葉書を広げた。絵の海は一面の青だが、肥前はその色を見て首をかしげた。",
   "open": [
    "ほら、えい景色じゃろ。",
    "青ばっかりだな。",
    "海いうても、日によって色が変わるがじゃ。",
    "……そんなもん、空見りゃ分かるだろ。",
    "ほいたら今日の海は何色かのう。",
    "知らねえよ。主に聞け。"
   ],
   "choices": [
    "今日の空の色を見て海の色を予想する。",
    "二振りが覚えている海の景色を尋ねる。",
    "絵葉書を窓辺で見比べようと誘う。"
   ],
   "replies": [
    [
     "おお、そりゃ明るい海になりそうじゃ！",
     "……まあ、悪くねえ色だな。"
    ],
    [
     "わしは遠くまで見渡せる海が好きじゃなあ。",
     "……静かなとこなら、眺めててもいい。"
    ],
    [
     "おっ、光に当てると色も違うのう。",
     "こっちの方がましだな。"
    ]
   ],
   "outcomes": [
    "陸奥守は絵葉書の裏に今日の色を書いた。肥前も空を一度見上げた。",
    "同じ土地でも、記憶に残る海は少し違っていた。",
    "三人は窓辺で青の濃淡を見比べた。陸奥守は新しい絵葉書も欲しくなったようだった。"
   ],
   "effects": [
    {
     "affection": 3,
     "otherTrust": 1
    },
    {
     "unity": 4,
     "otherAffection": 1
    },
    {
     "trust": 1,
     "otherTrust": 3
    }
   ]
  },
  "minPair": 45,
  "cooldown": 24,
  "choices": [
   {
    "text": "今日の空の色を見て海の色を予想する。",
    "affection": 3,
    "otherTrust": 1
   },
   {
    "text": "二振りが覚えている海の景色を尋ねる。",
    "unity": 4,
    "otherAffection": 1
   },
   {
    "text": "絵葉書を窓辺で見比べようと誘う。",
    "trust": 1,
    "otherTrust": 3
   }
  ]
 },
 {
  "id": "quiet_time",
  "title": "静かな時間",
  "text": "庭の端で大倶利伽羅が木陰に座っている。広間では茶菓子が用意されているが、急ぎの用事ではない。審神者が声を掛けると、刀は顔を上げた。",
  "cast": [
   "ookurikara"
  ],
  "choices": [
   {
    "text": "「分かった。またあとでね」と伝える",
    "affection": 3,
    "relationKind": "a"
   },
   {
    "text": "「広間にお菓子があるよ」と用件だけ伝える",
    "trust": 3,
    "relationKind": "t"
   },
   {
    "text": "今すぐ一緒に広間へ来てほしいと頼む",
    "affection": -2,
    "trust": -2
   }
  ]
 },
 {
  "id": "seasonalCold",
  "title": "風邪のお見舞い",
  "text": "風邪で体調を崩した審神者は、今日は予定を減らして部屋で過ごしている。戸口の向こうで、様子を見に来た仲間が控えめに声を掛けた。",
  "speaker": "care",
  "cooldown": 12,
  "choices": [
   {
    "text": "お礼を伝えて休む",
    "health": 8,
    "spirit": 25,
    "affection": 3
   },
   {
    "text": "残りの業務を任せる",
    "health": 5,
    "spirit": 15,
    "trust": 3
   },
   {
    "text": "政府の支援を頼んで休む",
    "health": 8,
    "spirit": 20
   }
  ]
 },
 {
  "id": "managementWarning",
  "title": "本丸運営の改善勧告",
  "text": "時の政府から、本丸の運営状況を見直すよう通知が届いた。休養の不足や業務の偏りについて、支援の利用を含めて検討する必要がある。審神者は通知を読み、今後の方針を考えた。",
  "speaker": "care",
  "choices": [
   {
    "text": "政府の支援を受けて改善する",
    "health": 5,
    "spirit": 25,
    "unity": 12,
    "stability": 15,
    "resources": 150
   },
   {
    "text": "休養と業務の見直しを行う",
    "health": 5,
    "spirit": 25,
    "unity": 8,
    "stability": 10
   },
   {
    "text": "現在の運営方針を維持する"
   }
  ]
 },
 {
  "id": "v101_pair_1",
  "title": "茶席の間合い",
  "text": "則宗が縁側で茶を淹れている。姫鶴は日向の端に座り、少しずつ差してくる影を眺めていた。",
  "cast": [
   "ichimonji_norimune",
   "himetsuru_ichimonji"
  ],
  "groupScene": {
   "id": "v101_pair_1",
   "group": "ゆかりの交流",
   "cast": [
    "ichimonji_norimune",
    "himetsuru_ichimonji"
   ],
   "title": "茶席の間合い",
   "text": "則宗が縁側で茶を淹れている。姫鶴は日向の端に座り、少しずつ差してくる影を眺めていた。",
   "open": [
    "おや、そこじゃ茶が遠いぞ。",
    "ん。ここ、ちょうどあったかい。",
    "ならば急須をそっちへ持ってゆこうか。",
    "でも、そっから動く気ないでしょ。",
    "うはは、よく分かっておるな。",
    "ん。おれもない。"
   ],
   "choices": [
    "二振りの間に腰を下ろす",
    "姫鶴の手元まで湯呑みを運ぶ",
    "「二人とも日向に弱いね」と笑う"
   ],
   "replies": [
    [
     "おお、真ん中が空いていたな。",
     "そこなら日も当たるよ。"
    ],
    [
     "すまんねえ。僕のはここでいいぞ。",
     "ありがと。……あ、影が来た。"
    ],
    [
     "なに、いい場所を知っているだけさ。",
     "ん。ずっとそこにいるもん。"
    ]
   ],
   "outcomes": [
    "三人の間に茶が行き渡ると、則宗と姫鶴はまた日向の具合を眺め始めた。",
    "姫鶴は湯呑みを手にしたまま、ほんの少し日向へ移動した。",
    "則宗が愉快そうに茶をすすった。姫鶴も異論はなさそうだった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 3
    },
    {
     "trust": 2,
     "otherTrust": 1,
     "pair": 3
    },
    {
     "trust": 1,
     "otherTrust": 3
    }
   ]
  },
  "minPair": 40,
  "cooldown": 24,
  "choices": [
   {
    "text": "二振りの間に腰を下ろす",
    "affection": 2,
    "otherAffection": 1,
    "unity": 3
   },
   {
    "text": "姫鶴の手元まで湯呑みを運ぶ",
    "trust": 2,
    "otherTrust": 1,
    "pair": 3
   },
   {
    "text": "「二人とも日向に弱いね」と笑う",
    "trust": 1,
    "otherTrust": 3
   }
  ]
 },
 {
  "id": "v101_pair_2",
  "title": "縁側の猫",
  "text": "庭の猫が縁側の下で丸くなっていた。姫鶴が覗き込むと、通りがかった南泉も足を止めた。",
  "cast": [
   "himetsuru_ichimonji",
   "nansen_ichimonji"
  ],
  "groupScene": {
   "id": "v101_pair_2",
   "group": "ゆかりの交流",
   "cast": [
    "himetsuru_ichimonji",
    "nansen_ichimonji"
   ],
   "title": "縁側の猫",
   "text": "庭の猫が縁側の下で丸くなっていた。姫鶴が覗き込むと、通りがかった南泉も足を止めた。",
   "open": [
    "ん、南君。いつものとこ、先に取られてるよ。",
    "誰のいつものとこだ。オレは昼寝しに来たんじゃ……にゃっ。",
    "しー。起きちゃう。",
    "そっちが先に声かけたんだろうが……。",
    "あ、いま耳だけ動いた。",
    "……寝たふりまで上手いのかよ、にゃ。"
   ],
   "choices": [
    "声を立てずに猫を眺める",
    "縁側に自分の座布団を敷く",
    "猫の寝顔を指して「よく眠っているね」と囁く"
   ],
   "replies": [
    [
     "ん。しっぽまで丸くなった。",
     "あったけえんだろうな。……見るだけだぞ、にゃ。"
    ],
    [
     "そっち、まだ日なた。南君の分、空けとこっか。",
     "ちっと座るだけだからな。……にゃあ。"
    ],
    [
     "ね。夢、見てるかも。",
     "……ひげ、ぴくぴくさせやがって。何食ってんだ、にゃ。"
    ]
   ],
   "outcomes": [
    "三人が静かにしていると、猫は前足を伸ばして眠り直した。",
    "南泉は猫から少し離れたところに腰を下ろした。姫鶴もつられて目を閉じた。",
    "猫は寝返りを打った。南泉は反射的に視線を追い、姫鶴は何も言わずに笑った。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 3
    },
    {
     "trust": 2,
     "otherTrust": 1,
     "pair": 3
    },
    {
     "trust": 1,
     "otherTrust": 3
    }
   ]
  },
  "minPair": 40,
  "cooldown": 24,
  "choices": [
   {
    "text": "声を立てずに猫を眺める",
    "affection": 2,
    "otherAffection": 1,
    "unity": 3
   },
   {
    "text": "縁側に自分の座布団を敷く",
    "trust": 2,
    "otherTrust": 1,
    "pair": 3
   },
   {
    "text": "猫の寝顔を指して「よく眠っているね」と囁く",
    "trust": 1,
    "otherTrust": 3
   }
  ]
 },
 {
  "id": "v101_pair_5",
  "title": "違う目録",
  "text": "書庫で国広と長義が古い絵入りの目録を開いている。同じ山の絵なのに、二冊で色も描かれた木の数も違っていた。",
  "cast": [
   "yamanbagiri_kunihiro",
   "yamanbagiri_chougi"
  ],
  "groupScene": {
   "id": "v101_pair_5",
   "group": "ゆかりの交流",
   "cast": [
    "yamanbagiri_kunihiro",
    "yamanbagiri_chougi"
   ],
   "title": "違う目録",
   "text": "書庫で国広と長義が古い絵入りの目録を開いている。同じ山の絵なのに、二冊で色も描かれた木の数も違っていた。",
   "open": [
    "……こちらの絵は、ずいぶん簡素だな。",
    "それでも山は山だ。細かさだけで比べるものでもないだろう。",
    "ああ。俺はこっちの方が見やすいと思う。",
    "へえ、理由は？",
    "山道が分かる。木の数は分からなくても。",
    "なるほど。見る目的が違うというわけか。"
   ],
   "choices": [
    "二冊を並べ、自分の好きな絵を指す",
    "二振りに絵の違いをもう少し聞く",
    "「どちらの山も見に行きたくなる」と伝える"
   ],
   "replies": [
    [
     "……そこが気に入ったのか。",
     "面白いね。俺なら手前の描き込みに目が行くな。"
    ],
    [
     "……空の色も違う。",
     "そうだね。時間帯まで違うのかもしれないな。"
    ],
    [
     "……実物なら、どちらの絵とも違うだろうな。",
     "ふふ、それは確かめてみたいものだね。"
    ]
   ],
   "outcomes": [
    "三人は同じ景色の異なる描き方を見比べた。",
    "頁を戻すと別の山にも違いがあった。しばらく話は尽きなかった。",
    "二冊は閉じられたが、山の景色の話はもう少し続いた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 3
    },
    {
     "trust": 2,
     "otherTrust": 1,
     "pair": 3
    },
    {
     "trust": 1,
     "otherTrust": 3
    }
   ]
  },
  "minPair": 40,
  "cooldown": 24,
  "choices": [
   {
    "text": "二冊を並べ、自分の好きな絵を指す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 3
   },
   {
    "text": "二振りに絵の違いをもう少し聞く",
    "trust": 2,
    "otherTrust": 1,
    "pair": 3
   },
   {
    "text": "「どちらの山も見に行きたくなる」と伝える",
    "trust": 1,
    "otherTrust": 3
   }
  ]
 },
 {
  "id": "v101_pair_6",
  "title": "当番の筆跡",
  "text": "加州と大和守が昔の当番帳をめくっている。端に、妙に丸い顔の落書きが残っていた。",
  "cast": [
   "kashuu_kiyomitsu",
   "yamatonokami_yasusada"
  ],
  "groupScene": {
   "id": "v101_pair_6",
   "group": "ゆかりの交流",
   "cast": [
    "kashuu_kiyomitsu",
    "yamatonokami_yasusada"
   ],
   "title": "当番の筆跡",
   "text": "加州と大和守が昔の当番帳をめくっている。端に、妙に丸い顔の落書きが残っていた。",
   "open": [
    "ねえ安定、これ俺の似顔絵？",
    "え、清光に見える？",
    "だって、ここに赤い紐があるじゃん。",
    "それ、鼻じゃない？",
    "ちょっと！　どんな顔してたと思ってんの！",
    "ふふ、今と同じ顔。"
   ],
   "choices": [
    "似顔絵の横にある日付を指す",
    "別の紙に二振りの似顔絵を描く",
    "「どちらにも似ていないね」と笑う"
   ],
   "replies": [
    [
     "えっ、こんな前のだったの？",
     "その頃の清光、今よりずっと忙しそうだったね。"
    ],
    [
     "待って、俺の方もうちょっと格好よくしてよ。",
     "僕はこのままでいいや。清光、そっくりだよ。"
    ],
    [
     "でしょ！　俺じゃないよね。",
     "あーあ。せっかく面白かったのに。"
    ]
   ],
   "outcomes": [
    "二振りは日付を見ながら、その頃の本丸の話を始めた。",
    "加州は絵の横に小さな花を描き足した。大和守は得意そうに笑っていた。",
    "大和守は次の頁を開いた。今度は加州が先に落書きを探し始めた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 3
    },
    {
     "trust": 2,
     "otherTrust": 1,
     "pair": 3
    },
    {
     "trust": 1,
     "otherTrust": 3
    }
   ]
  },
  "minPair": 40,
  "cooldown": 24,
  "choices": [
   {
    "text": "似顔絵の横にある日付を指す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 3
   },
   {
    "text": "別の紙に二振りの似顔絵を描く",
    "trust": 2,
    "otherTrust": 1,
    "pair": 3
   },
   {
    "text": "「どちらにも似ていないね」と笑う",
    "trust": 1,
    "otherTrust": 3
   }
  ]
 },
 {
  "id": "v101_pair_9",
  "title": "庭からのおすそ分け",
  "text": "実休が庭で花を眺めているところへ、後家が収穫した野菜を抱えてきた。籠の隅に、小さな白い花が紛れている。",
  "cast": [
   "jikkyuu_mitsutada",
   "goke_kanemitsu"
  ],
  "groupScene": {
   "id": "v101_pair_9",
   "group": "ゆかりの交流",
   "cast": [
    "jikkyuu_mitsutada",
    "goke_kanemitsu"
   ],
   "title": "庭からのおすそ分け",
   "text": "実休が庭で花を眺めているところへ、後家が収穫した野菜を抱えてきた。籠の隅に、小さな白い花が紛れている。",
   "open": [
    "おや、その籠にも花があるね。",
    "あれ？　運んでる間に入っちゃったかな。",
    "ふふ、野菜のお供に来たのかもしれないね。",
    "じゃあこれも長船の仲間ってことで！",
    "それは随分と小さな仲間だなあ。",
    "ね、広間に連れてってもいいかな。"
   ],
   "choices": [
    "白い花を小さな器に生ける",
    "庭に同じ花がないか見に行く",
    "「野菜の見送り役かも」と話す"
   ],
   "replies": [
    [
     "いいね。これならよく見える。",
     "ちっちゃいけど、ちゃんと目立つね！"
    ],
    [
     "僕も探してみようかな。葉の形も覚えておこう。",
     "見つけたら教えてね！　ボク、向こうを見てくる！"
    ],
    [
     "ふふ、そんな役目もいいね。",
     "じゃあ台所までちゃんと連れてこう！"
    ]
   ],
   "outcomes": [
    "花は広間の窓際に飾られた。後家は野菜を運ぶ途中で何度も振り返った。",
    "庭の隅で同じ花を見つけ、三人は籠に入った道筋を想像した。",
    "後家は花を落とさないように籠を持ち直した。実休は楽しそうに見送った。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 3
    },
    {
     "trust": 2,
     "otherTrust": 1,
     "pair": 3
    },
    {
     "trust": 1,
     "otherTrust": 3
    }
   ]
  },
  "minPair": 40,
  "cooldown": 24,
  "choices": [
   {
    "text": "白い花を小さな器に生ける",
    "affection": 2,
    "otherAffection": 1,
    "unity": 3
   },
   {
    "text": "庭に同じ花がないか見に行く",
    "trust": 2,
    "otherTrust": 1,
    "pair": 3
   },
   {
    "text": "「野菜の見送り役かも」と話す",
    "trust": 1,
    "otherTrust": 3
   }
  ]
 },
 {
  "id": "v101_pair_10",
  "title": "余った食材",
  "text": "台所には立派な南瓜が二つ置かれている。燭台切が献立を考える横で、後家は南瓜を両手に持っていた。",
  "cast": [
   "shokudaikiri_mitsutada",
   "goke_kanemitsu"
  ],
  "groupScene": {
   "id": "v101_pair_10",
   "group": "ゆかりの交流",
   "cast": [
    "shokudaikiri_mitsutada",
    "goke_kanemitsu"
   ],
   "title": "余った食材",
   "text": "台所には立派な南瓜が二つ置かれている。燭台切が献立を考える横で、後家は南瓜を両手に持っていた。",
   "open": [
    "さて、これだけあると何を作ろうかな。",
    "ねえ見て！　こっち、なんか帽子みたいじゃない？",
    "ふふ、確かに。もう一つはまん丸だね。",
    "じゃあ、まん丸の方が今日のおやつで、帽子の方は夕餉！",
    "見た目で決めるのかい？",
    "っふふ、だって帽子をおやつにするの変でしょ。"
   ],
   "choices": [
    "二振りに好きな南瓜料理を尋ねる",
    "帽子に見える南瓜を指して感想を言う",
    "「できあがりが楽しみ」と伝える"
   ],
   "replies": [
    [
     "煮物もいいけど、焼いて甘みを出すのもいいよ。",
     "ボクはみんなで分けられるやつがいいな！"
    ],
    [
     "そう言われると、ずいぶん立派な帽子だね。",
     "でしょ！　誰のが似合うかなあ。"
    ],
    [
     "任せて。どちらもおいしく仕上げるよ。",
     "うん！　帽子だったって分かるかな？"
    ]
   ],
   "outcomes": [
    "二振りは南瓜を眺めながら、甘い料理と夕餉の料理を考えた。",
    "後家は南瓜の形から似合いそうな人物を思い浮かべ、燭台切も笑った。",
    "夕餉には南瓜の煮物が並んだ。帽子の面影はなかったが、後家は満足そうだった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 3
    },
    {
     "trust": 2,
     "otherTrust": 1,
     "pair": 3
    },
    {
     "trust": 1,
     "otherTrust": 3
    }
   ]
  },
  "minPair": 40,
  "cooldown": 24,
  "choices": [
   {
    "text": "二振りに好きな南瓜料理を尋ねる",
    "affection": 2,
    "otherAffection": 1,
    "unity": 3
   },
   {
    "text": "帽子に見える南瓜を指して感想を言う",
    "trust": 2,
    "otherTrust": 1,
    "pair": 3
   },
   {
    "text": "「できあがりが楽しみ」と伝える",
    "trust": 1,
    "otherTrust": 3
   }
  ]
 },
 {
  "id": "v1112_pair_1",
  "title": "ひもの行方",
  "text": "縁側で姫鶴が菓子の箱を開けている。箱から外した長い紐を、南泉の目が追っていた。",
  "cast": [
   "nansen_ichimonji",
   "himetsuru_ichimonji"
  ],
  "groupScene": {
   "id": "v1112_pair_1",
   "group": "二振りの会話：笑い",
   "cast": [
    "nansen_ichimonji",
    "himetsuru_ichimonji"
   ],
   "title": "ひもの行方",
   "text": "縁側で姫鶴が菓子の箱を開けている。箱から外した長い紐を、南泉の目が追っていた。",
   "open": [
    "……おい。そいつ、いつまで揺らしてんだよ。",
    "ん？　南君、紐のこと？",
    "おう。指に巻くなよ、そっち行っちまう……にゃっ！",
    "あ、捕まった。",
    "……手が勝手に出たんだよ、にゃあ。",
    "ん。じゃ、お菓子の方はおれがもらうね。"
   ],
   "choices": [
    "紐を自分の膝に置いて「これならどう？」と尋ねる",
    "箱の菓子を勧めて話題を変える",
    "「紐の方が人気だね」と冗談を言う"
   ],
   "replies": [
    [
     "……動かさねぇなら、まあいい。",
     "ん。主、預かっといて。"
    ],
    [
     "菓子？　……そっちは貰っとく。",
     "あ、おれも。紐よりこっちだなぁ。"
    ],
    [
     "人気とか言うんじゃねぇ……にゃ！",
     "そっかぁ。じゃ、紐にも座布団いる？"
    ]
   ],
   "outcomes": [
    "審神者の膝で紐は動かなくなった。南泉はようやく箱の中を覗いた。",
    "南泉が菓子を選んでいる間に姫鶴は紐をしまった。三人で菓子を味わった。",
    "姫鶴が小さな紙を座布団に見立てると、南泉は呆れた顔でそっぽを向いた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "紐を自分の膝に置いて「これならどう？」と尋ねる",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "箱の菓子を勧めて話題を変える",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「紐の方が人気だね」と冗談を言う",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_2",
  "title": "隠居の席",
  "text": "広間に座布団が三枚並んでいる。南泉が端に座ると、則宗はわざわざその隣を選んだ。",
  "cast": [
   "ichimonji_norimune",
   "nansen_ichimonji"
  ],
  "groupScene": {
   "id": "v1112_pair_2",
   "group": "二振りの会話：笑い",
   "cast": [
    "ichimonji_norimune",
    "nansen_ichimonji"
   ],
   "title": "隠居の席",
   "text": "広間に座布団が三枚並んでいる。南泉が端に座ると、則宗はわざわざその隣を選んだ。",
   "open": [
    "隣、いいかい？",
    "御前、真ん中が空いてんだろ。",
    "そっちは上座だからなあ。隠居にはこっちが落ち着くよ。",
    "じゃあオレが座ったらいいのかよ。",
    "おお、立派なご隠居の誕生だな。",
    "違ぇよ！　そういう話じゃねぇ……にゃ。"
   ],
   "choices": [
    "真ん中に座って「今日は私が隠居」と冗談を言う",
    "三枚の座布団を輪になるように並べる",
    "則宗に昔の茶席の話を聞く"
   ],
   "replies": [
    [
     "うはは、では僕はお客ということで。",
     "主まで何言ってんだよ。"
    ],
    [
     "おや、これなら上も下もないねえ。",
     "……初めからこうしときゃよかっただろ。"
    ],
    [
     "昔はなあ、座る場所だけでもずいぶん気を遣ったもんだ。",
     "御前が？　……ちょっと想像つかねぇな。"
    ]
   ],
   "outcomes": [
    "則宗は客らしく一礼した。南泉は呆れながらも審神者の分の茶を寄せた。",
    "三人は向かい合って座った。則宗は楽しげに茶をすすり、南泉も座り直した。",
    "則宗が昔の窮屈な座り方を真似すると、南泉はとうとう吹き出した。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "真ん中に座って「今日は私が隠居」と冗談を言う",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "三枚の座布団を輪になるように並べる",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "則宗に昔の茶席の話を聞く",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_3",
  "title": "雪の国の支度",
  "text": "台所に、後家が雪国の昔話をしながら干し菜を広げている。姫鶴はその脇にある菓子の包みに目を留めた。",
  "cast": [
   "goke_kanemitsu",
   "himetsuru_ichimonji"
  ],
  "groupScene": {
   "id": "v1112_pair_3",
   "group": "二振りの会話：来歴",
   "cast": [
    "goke_kanemitsu",
    "himetsuru_ichimonji"
   ],
   "title": "雪の国の支度",
   "text": "台所に、後家が雪国の昔話をしながら干し菜を広げている。姫鶴はその脇にある菓子の包みに目を留めた。",
   "open": [
    "雪の深いところじゃさ、冬の前に色々蓄えておくんだ。",
    "ん。ごっちん、その菓子も？",
    "こっちは今日のおやつ！　雪が降るまで待たなくていいよ。",
    "よかった。長いこと待つのかと思った。",
    "ふふ、今から食べたら冬には残らないけどね。",
    "冬の分は冬に考えよ。"
   ],
   "choices": [
    "昔の冬にどんな楽しみがあったか尋ねる",
    "菓子を分けてお茶に誘う",
    "「雪が降ったら雪見のおやつにしよう」と提案する"
   ],
   "replies": [
    [
     "外に出られない日も、誰かと話してたら退屈しないよね。",
     "あったかい部屋で寝るのも、いいよ。"
    ],
    [
     "わーい。主の分もちゃんと取っとこうね。",
     "ん、茶は濃いめで。"
    ],
    [
     "いいね！　雪の日の楽しみが一つ増えた。",
     "その日は窓のそば、取っとこ。"
    ]
   ],
   "outcomes": [
    "後家が雪の音の話を始めると、姫鶴も昔の景色をぽつぽつ語った。",
    "三人で菓子を分けた。干し菜の話はいつの間にか昔の冬のおやつの話になっていた。",
    "窓の外を見ながら、三人は次の雪の日を楽しみにした。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "昔の冬にどんな楽しみがあったか尋ねる",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "菓子を分けてお茶に誘う",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「雪が降ったら雪見のおやつにしよう」と提案する",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_4",
  "title": "長船の台所",
  "text": "新米を炊いた香りが台所に満ちる。後家は大きな飯茶碗を、燭台切は小さな茶碗を手にしている。",
  "cast": [
   "goke_kanemitsu",
   "shokudaikiri_mitsutada"
  ],
  "groupScene": {
   "id": "v1112_pair_4",
   "group": "二振りの会話：来歴",
   "cast": [
    "goke_kanemitsu",
    "shokudaikiri_mitsutada"
   ],
   "title": "長船の台所",
   "text": "新米を炊いた香りが台所に満ちる。後家は大きな飯茶碗を、燭台切は小さな茶碗を手にしている。",
   "open": [
    "ねえ、これに盛ったらみんな喜ぶかな？",
    "それ、丼じゃないかい？",
    "おかわりの手間が省けるでしょ！",
    "ふふ、最初の一杯は香りも楽しんでほしいな。",
    "じゃあ、おかわり用にしておこうっと。",
    "うん。それなら僕も安心だ。"
   ],
   "choices": [
    "炊きたての香りについて感想を伝える",
    "小さな茶碗で一杯ずつ味わいたいと話す",
    "「おかわり用の丼が一番人気かも」と冗談を言う"
   ],
   "replies": [
    [
     "でしょ！　この匂い、ずっと嗅いでたいくらいだよ。",
     "今のうちに味見してみるかい？"
    ],
    [
     "いいね。何回おかわりしてもいいからね！",
     "そうしよう。まずは一杯、ふんわり盛るよ。"
    ],
    [
     "やっぱり？　もう一つ用意しちゃおうかな。",
     "待った。それは食べる人に聞いてからにしようね。"
    ]
   ],
   "outcomes": [
    "燭台切は少しだけ飯をよそった。後家は三人分の箸を並べ、炊きたてを味わった。",
    "小さな茶碗に湯気が立つ。後家はおかわりのことを考えながら嬉しそうに箸を取った。",
    "後家が戸棚を覗こうとするのを燭台切が止めた。夕餉には例の丼も並ぶことになった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "炊きたての香りについて感想を伝える",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "小さな茶碗で一杯ずつ味わいたいと話す",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「おかわり用の丼が一番人気かも」と冗談を言う",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_9",
  "title": "色選び",
  "text": "万屋で安定が赤い小物を二つ手に取る。清光は片方を窓の光に透かした。",
  "cast": [
   "yamatonokami_yasusada",
   "kashuu_kiyomitsu"
  ],
  "groupScene": {
   "id": "v1112_pair_9",
   "group": "二振りの会話：笑い",
   "cast": [
    "yamatonokami_yasusada",
    "kashuu_kiyomitsu"
   ],
   "title": "色選び",
   "text": "万屋で安定が赤い小物を二つ手に取る。清光は片方を窓の光に透かした。",
   "open": [
    "清光、これとこれ、同じ色じゃない？",
    "えっ、ちゃんと見てよ。こっちはちょっと暗いでしょ。",
    "うーん……じゃあ、目を閉じて当ててみる？",
    "色が見えなくなるじゃん！",
    "あ、そっか。",
    "もう。主、安定に分かる言い方ない？"
   ],
   "choices": [
    "自分には苺と木苺の色に見えると話す",
    "二振りそれぞれの好みの色を尋ねる",
    "安定にどちらが清光の好みか予想してもらう"
   ],
   "replies": [
    [
     "あ、食べ物なら分かりやすいかも。",
     "いいじゃん、それ！　じゃあ俺は木苺かな。"
    ],
    [
     "僕は、こっちの明るい方かな。",
     "俺は深い方。ほら、ちゃんと違うじゃん。"
    ],
    [
     "えーと、清光がずっと持ってる方。",
     "……それ、色で選んでないでしょ。"
    ]
   ],
   "outcomes": [
    "安定は改めて小物を見比べた。清光は二つの小物を果物に見立て、安定にもう一度色の違いを説明した。",
    "二振りはそれぞれ別の色を手に取り、並べてみて納得したようだった。",
    "清光は持っていた小物を見て、安定と審神者の前で思わず吹き出した。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "自分には苺と木苺の色に見えると話す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "二振りそれぞれの好みの色を尋ねる",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "安定にどちらが清光の好みか予想してもらう",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_12",
  "title": "お気に入りの場所",
  "text": "昼下がり、長義と国広が庭の縁側で顔を合わせた。長義は日当たりのよい場所を選び、国広は木陰に腰を下ろす。",
  "cast": [
   "yamanbagiri_chougi",
   "yamanbagiri_kunihiro"
  ],
  "groupScene": {
   "id": "v1112_pair_12",
   "group": "二振りの会話：来歴",
   "cast": [
    "yamanbagiri_chougi",
    "yamanbagiri_kunihiro"
   ],
   "title": "お気に入りの場所",
   "text": "昼下がり、長義と国広が庭の縁側で顔を合わせた。長義は日当たりのよい場所を選び、国広は木陰に腰を下ろす。",
   "open": [
    "君はいつもそちらに座るね。",
    "……落ち着くからな。",
    "俺は日当たりのいい方が好みでね。",
    "そうか。",
    "主はどこが気に入っている？",
    "……聞いてみたいな。"
   ],
   "choices": [
    "二振りの好きな場所を尋ねる",
    "どちらの場所にも座ってみる",
    "庭を一緒に散歩しようと誘う"
   ],
   "replies": [
    [
     "見晴らしがいい場所は悪くない。",
     "……静かな場所がいい。"
    ],
    [
     "ふふ、座ってみれば違いが分かるよ。",
     "……こっちも悪くないだろう。"
    ],
    [
     "いいね。少し歩こうか。",
     "……付き合う。"
    ]
   ],
   "outcomes": [
    "二振りの好きな景色を聞き、それぞれの過ごし方を知った。",
    "日なたと木陰の心地よさを比べた。",
    "三人は庭を一周し、季節の花を眺めた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "二振りの好きな場所を尋ねる",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "どちらの場所にも座ってみる",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "庭を一緒に散歩しようと誘う",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_13",
  "title": "報告書の余白",
  "text": "長谷部が報告書を仕上げたところへ、長義が通りかかった。余白には小さな丸が一つ描かれている。",
  "cast": [
   "yamanbagiri_chougi",
   "heshikiri_hasebe"
  ],
  "groupScene": {
   "id": "v1112_pair_13",
   "group": "二振りの会話：本丸",
   "cast": [
    "yamanbagiri_chougi",
    "heshikiri_hasebe"
   ],
   "title": "報告書の余白",
   "text": "長谷部が報告書を仕上げたところへ、長義が通りかかった。余白には小さな丸が一つ描かれている。",
   "open": [
    "おや、その丸は何かな。",
    "……墨が落ちただけだ。",
    "そうか。ずいぶんきれいな円だと思ったんだが。",
    "書き直すか。",
    "内容は読めるよ。むしろ何かの目印に見えるね。",
    "主、この程度なら差し替えずともよろしいでしょうか。"
   ],
   "choices": [
    "「月みたいだね」と丸を指して感想を伝える",
    "「最後まで読んだ印にしよう」と提案する",
    "報告書を受け取り、二振りをお茶に誘う"
   ],
   "replies": [
    [
     "なるほど、余白に月とは風情がある。",
     "月、でございますか。……そう見えなくもありませんね。"
    ],
    [
     "ふふ、印が先にできたわけだね。",
     "承知しました。では主にお渡ししてから確認を。"
    ],
    [
     "いいね。俺もちょうど一息つきたいところだった。",
     "では、茶をお持ちします。"
    ]
   ],
   "outcomes": [
    "長義が丸を満月に見立てて話すと、長谷部もようやく筆を置いた。",
    "読み終えた審神者が丸の横に小さな印を付けた。長谷部はそれを見て頷いた。",
    "報告書は机に置かれ、三人は茶の席へ移った。長義は最後まで丸のことを少し面白がっていた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「月みたいだね」と丸を指して感想を伝える",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「最後まで読んだ印にしよう」と提案する",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "報告書を受け取り、二振りをお茶に誘う",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_14",
  "title": "三条の月",
  "text": "今剣が縁側で月を見上げ、三日月が隣に座った。",
  "cast": [
   "mikazuki_munechika",
   "imanotsurugi"
  ],
  "groupScene": {
   "id": "v1112_pair_14",
   "group": "二振りの会話：来歴",
   "cast": [
    "mikazuki_munechika",
    "imanotsurugi"
   ],
   "title": "三条の月",
   "text": "今剣が縁側で月を見上げ、三日月が隣に座った。",
   "open": [
    "おお、今夜はよく見えるな。",
    "みかづき、むかしもこんなつきだったんですか？",
    "さてなあ。月は同じでも、見る者は変わるものだ。",
    "じゃあ、いまのつきもおぼえておきますね！"
   ],
   "choices": [
    "月を一緒に眺める",
    "日誌に今夜の月を記す"
   ],
   "replies": [
    [
     "うむ、よい夜だ。",
     "あるじさまも、こっちです！"
    ],
    [
     "ほう、明日読むのも楽しみだな。",
     "ぼくもえをかいていいですか？"
    ]
   ],
   "outcomes": [
    "月の下でしばらく話をした。",
    "日誌に月の絵が添えられた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "月を一緒に眺める",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "日誌に今夜の月を記す",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_15",
  "title": "湯が冷めるまで",
  "text": "茶室で鶯丸が茶を淹れた。三日月は湯呑みの湯気を眺めながら、まだ手をつけない。",
  "cast": [
   "mikazuki_munechika",
   "uguisumaru"
  ],
  "groupScene": {
   "id": "v1112_pair_15",
   "group": "二振りの会話：日常",
   "cast": [
    "mikazuki_munechika",
    "uguisumaru"
   ],
   "title": "湯が冷めるまで",
   "text": "茶室で鶯丸が茶を淹れた。三日月は湯呑みの湯気を眺めながら、まだ手をつけない。",
   "open": [
    "うむ、湯気の形が面白くてな。",
    "三日月、見ているうちに茶が冷めるぞ。",
    "はは、では見納めとしよう。",
    "……おや、今度は俺の茶を見ているのか。",
    "そちらの湯気もなかなかだ。",
    "主の分も淹れようか。"
   ],
   "choices": [
    "「雲みたいだね」と湯気を眺める",
    "自分も茶を一杯いただく",
    "二振りに茶の好みを尋ねる"
   ],
   "replies": [
    [
     "おお、小さな雲ができたな。",
     "その雲も、もう消えそうだぞ。"
    ],
    [
     "うむ、主もゆるりと飲むといい。",
     "ほら、今度は湯気を見る前に一口どうだ。"
    ],
    [
     "香りのよいものが好きだなあ。",
     "俺は急がず飲める茶ならいいさ。"
    ]
   ],
   "outcomes": [
    "三人で湯気を見送った後、三日月はようやく一口飲んだ。鶯丸の茶はすでに半分ほど減っていた。",
    "審神者の茶が空く頃、三日月も湯呑みを置いた。鶯丸は新しい茶を淹れ始めた。",
    "茶葉の香りや渋みについて話していると、鶯丸がもう一種類の茶葉を持ってきた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「雲みたいだね」と湯気を眺める",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "自分も茶を一杯いただく",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "二振りに茶の好みを尋ねる",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_16",
  "title": "静かな驚き",
  "text": "庭で鶴丸が小箱を開け、大倶利伽羅は落ち葉を掃いている。",
  "cast": [
   "tsurumaru_kuninaga",
   "ookurikara"
  ],
  "groupScene": {
   "id": "v1112_pair_16",
   "group": "二振りの会話：笑い",
   "cast": [
    "tsurumaru_kuninaga",
    "ookurikara"
   ],
   "title": "静かな驚き",
   "text": "庭で鶴丸が小箱を開け、大倶利伽羅は落ち葉を掃いている。",
   "open": [
    "どうだ、音のしない仕掛けを考えてみたぜ。",
    "……何も起きていない。",
    "そこが驚きなんだがなあ。",
    "ならそのままでいろ。"
   ],
   "choices": [
    "仕掛けを見せてもらう",
    "静かな庭を守る"
   ],
   "replies": [
    [
     "おっ、なら中を見てくれ。",
     "……掃除の邪魔はするな。"
    ],
    [
     "はは、今日は引き上げるか。",
     "……そうしろ。"
    ]
   ],
   "outcomes": [
    "鶴丸が箱を風の通る方へ向けると、中の折り紙がかすかに揺れた。大倶利伽羅は掃除を続けた。",
    "庭はまたいつもの静けさに戻った。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "仕掛けを見せてもらう",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "静かな庭を守る",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_17",
  "title": "一枝の花",
  "text": "実休が庭から一枝の花を持ってきた。歌仙は細口の花器に生けたが、花は審神者の方とは反対を向いている。",
  "cast": [
   "jikkyuu_mitsutada",
   "kasen_kanesada"
  ],
  "groupScene": {
   "id": "v1112_pair_17",
   "group": "二振りの会話：日常",
   "cast": [
    "jikkyuu_mitsutada",
    "kasen_kanesada"
   ],
   "title": "一枝の花",
   "text": "実休が庭から一枝の花を持ってきた。歌仙は細口の花器に生けたが、花は審神者の方とは反対を向いている。",
   "open": [
    "この花、あっちを向くのが好きみたいだね。",
    "ふむ。こちらから見ても、横顔に趣がある。",
    "じゃあ、花の方に僕らが回り込めばいいのかな。",
    "花器を回せば済む話ではあるけれどね。",
    "ふふ、でも違う場所から見るのも面白そうだ。",
    "主はどちらから眺めたい？"
   ],
   "choices": [
    "花の正面が見える場所へ移動する",
    "「横顔もきれいだね」と感想を伝える",
    "花の香りを確かめて二振りに感想を聞く"
   ],
   "replies": [
    [
     "おや、光の当たり方まで変わったね。",
     "なるほど。そこからなら葉の重なりもよく見える。"
    ],
    [
     "そうだね。正面だけが全部じゃないものね。",
     "うん、その見方は僕も好きだよ。"
    ],
    [
     "ほんのり甘いね。何の花だったかな。",
     "香りまで含めて味わうとは、いい楽しみ方だ。"
    ]
   ],
   "outcomes": [
    "三人は花の正面から眺めた。歌仙は普段とは違う角度の生け花をじっくり楽しんだ。",
    "実休は花を無理に動かさず、歌仙も花器をそのままにした。",
    "花の香りを言葉にして比べた。似ていると思った香りが三人とも少しずつ違っていた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "花の正面が見える場所へ移動する",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「横顔もきれいだね」と感想を伝える",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "花の香りを確かめて二振りに感想を聞く",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_18",
  "title": "地図の外側",
  "text": "陸奥守が世界地図を逆さにして広げている。通りかかった肥前が、上下の逆になった地名を覗き込んだ。",
  "cast": [
   "mutsunokami_yoshiyuki",
   "hizen_tadahiro"
  ],
  "groupScene": {
   "id": "v1112_pair_18",
   "group": "二振りの会話：元主",
   "cast": [
    "mutsunokami_yoshiyuki",
    "hizen_tadahiro"
   ],
   "title": "地図の外側",
   "text": "陸奥守が世界地図を逆さにして広げている。通りかかった肥前が、上下の逆になった地名を覗き込んだ。",
   "open": [
    "見てみい、肥前。こうしたら土佐もずいぶん違うところにあるように見えるぜよ。",
    "……見え方が変わっただけだろ。",
    "けんど、こっちを上にしたらいかん決まりもないろう？",
    "字ぃ読む方の身にもなれよ。",
    "ははっ、ほいたら字も逆さから読む練習じゃ！",
    "……おまえ一人でやってろ。"
   ],
   "choices": [
    "地図を回して自分の知っている土地を指す",
    "「海から陸を見る地図も面白そう」と話す",
    "「逆さ文字を一つ読めたら勝ち」と遊びを提案する"
   ],
   "replies": [
    [
     "おお、そこから見たら土佐はどっちになるがや？",
     "……貸せ。こうだろ。"
    ],
    [
     "えいのう！　船で着く方から見てみるか。",
     "そっちの方がまだ分かりやすいな。"
    ],
    [
     "よし、わしが一番に読むぜよ！",
     "……読めたぞ。"
    ]
   ],
   "outcomes": [
    "肥前が指で道筋を示す。陸奥守は地図をもう半回転させ、三人で見慣れた土地を新しい向きから眺めた。",
    "陸奥守が港を指すと、肥前は海から見える山の話をした。しばらく地図の端まで話が続いた。",
    "肥前が短い地名を先に読んだ。陸奥守は地図の向きではなく自分の首を傾けて対抗した。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "地図を回して自分の知っている土地を指す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「海から陸を見る地図も面白そう」と話す",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「逆さ文字を一つ読めたら勝ち」と遊びを提案する",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_20",
  "title": "銘のない小皿",
  "text": "万屋の露店に、同じような白い小皿が三枚並ぶ。蜂須賀は縁を眺め、長義は裏返して陶工の印を探していた。",
  "cast": [
   "hachisuka_kotetsu",
   "yamanbagiri_chougi"
  ],
  "groupScene": {
   "id": "v1112_pair_20",
   "group": "二振りの会話：来歴",
   "cast": [
    "hachisuka_kotetsu",
    "yamanbagiri_chougi"
   ],
   "title": "銘のない小皿",
   "text": "万屋の露店に、同じような白い小皿が三枚並ぶ。蜂須賀は縁を眺め、長義は裏返して陶工の印を探していた。",
   "open": [
    "よく似ているけれど、釉薬の表情が違うね。",
    "こちらは印がないな。無銘というわけか。",
    "作者が分からなくても、仕事のよさは分かるよ。",
    "そうだね。では、どれが一番よく出来ていると思う？",
    "ふふ、そう簡単には決まらないな。",
    "主の目にはどう映るかな。"
   ],
   "choices": [
    "小さな青い斑点のある皿を選び、理由を話す",
    "「何を載せたら似合う？」と尋ねる",
    "値札を伏せて、好きな一枚を選ぶ遊びを提案する"
   ],
   "replies": [
    [
     "その斑点を見たんだね。いいところに気がついた。",
     "偶然の模様も、選ぶ理由にはなるか。"
    ],
    [
     "淡い色の菓子ならこの白が生きるだろうね。",
     "俺なら、色の濃い果実を載せてみたいな。"
    ],
    [
     "いいね。値段より先に自分の目で確かめたい。",
     "では、俺も先入観なしで選ぼうか。"
    ]
   ],
   "outcomes": [
    "二振りは審神者の見立てを聞いてから、改めて皿を光にかざした。",
    "同じ皿でも思い描く景色は違っていた。三人で盛り付けを想像した。",
    "三人の手が別々の皿に伸びた。露店の店主は面白そうに値札を戻した。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "小さな青い斑点のある皿を選び、理由を話す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「何を載せたら似合う？」と尋ねる",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "値札を伏せて、好きな一枚を選ぶ遊びを提案する",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_22",
  "title": "古い絵巻",
  "text": "宗三が絵巻を閉じ、実休が表紙の紋に目を留めた。",
  "cast": [
   "souza_samonji",
   "jikkyuu_mitsutada"
  ],
  "groupScene": {
   "id": "v1112_pair_22",
   "group": "二振りの会話：元主",
   "cast": [
    "souza_samonji",
    "jikkyuu_mitsutada"
   ],
   "title": "古い絵巻",
   "text": "宗三が絵巻を閉じ、実休が表紙の紋に目を留めた。",
   "open": [
    "昔の名前を見ると、色々と思い出すものですね。",
    "うん。思い出せないこともあるけどね。",
    "……無理に思い出す必要もないでしょう。",
    "そうだね。今のことを話そうか。"
   ],
   "choices": [
    "今の本丸の話をする",
    "静かに見守る"
   ],
   "replies": [
    [
     "ええ。随分と違う暮らしですから。",
     "ふふ、庭の話でもしようか。"
    ],
    [
     "お気遣いは無用ですよ。",
     "ありがとう。少しここにいるよ。"
    ]
   ],
   "outcomes": [
    "宗三は絵巻を棚へ戻した。実休が庭の花の話を始め、審神者も最近の庭の様子を伝えた。",
    "絵巻を閉じた二振りのそばで、午後の光がゆっくり移っていった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "今の本丸の話をする",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "静かに見守る",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_23",
  "title": "茶菓子の大きさ",
  "text": "鶯丸が菓子を三皿に分け、審神者にも一皿渡した。大包平は自分の皿と鶯丸の皿を交互に眺める。",
  "cast": [
   "ookanehira",
   "uguisumaru"
  ],
  "groupScene": {
   "id": "v1112_pair_23",
   "group": "二振りの会話：笑い",
   "cast": [
    "ookanehira",
    "uguisumaru"
   ],
   "title": "茶菓子の大きさ",
   "text": "鶯丸が菓子を三皿に分け、審神者にも一皿渡した。大包平は自分の皿と鶯丸の皿を交互に眺める。",
   "open": [
    "鶯丸、なぜそっちの方が幅がある！",
    "そうか。こちらは薄いぞ。",
    "む……なら俺の方が厚いというわけか。",
    "気になるなら並べてみるか。",
    "いや、そこまでせんでも分かる！　主はどちらが大きいと思う？",
    "味なら、食べればすぐ分かるんだがな。"
   ],
   "choices": [
    "厚みと幅を見比べて「どちらも立派」と伝える",
    "「味の違いで勝負したら？」と提案する",
    "自分の菓子を見せて「これも仲間に入れて」と話す"
   ],
   "replies": [
    [
     "そうだろう！　厚みなら負けん。",
     "はは。菓子まで競争に付き合わされるとはな。"
    ],
    [
     "よし！　……同じ菓子じゃないか！",
     "ああ、同じ包みから出したからな。"
    ],
    [
     "おお、それはまた見事に丸いな。",
     "三つ並べると、なかなかいい眺めだ。"
    ]
   ],
   "outcomes": [
    "大包平は満足して菓子を食べた。鶯丸は笑いながら茶をすすった。",
    "大包平は一口食べてから、鶯丸の皿も同じ味だと認めた。",
    "三皿の菓子は形が違っていたが、食べ終わる頃にはどの皿も同じように空だった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "厚みと幅を見比べて「どちらも立派」と伝える",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「味の違いで勝負したら？」と提案する",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "自分の菓子を見せて「これも仲間に入れて」と話す",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1112_pair_25",
  "title": "器の欠け",
  "text": "歌仙が棚から古い茶器を取り出した。縁の一箇所が欠けているため茶には使わず、鑑賞するために卓上に置いた。",
  "cast": [
   "kasen_kanesada",
   "ichimonji_norimune"
  ],
  "groupScene": {
   "id": "v1112_pair_25",
   "group": "二振りの会話：日常",
   "cast": [
    "kasen_kanesada",
    "ichimonji_norimune"
   ],
   "title": "器の欠け",
   "text": "歌仙が棚から古い茶器を取り出した。縁の一箇所が欠けているため茶には使わず、鑑賞するために卓上に置いた。",
   "open": [
    "よく使われていたのだろうね。底にも小さな跡がある。",
    "ほう。随分と働いた器らしい。",
    "こうして見ると、同じ形の器があっても別のものだね。",
    "うはは。使った者の癖まで残っているかもしれんぞ。",
    "さて、どんな人が使っていたのやら。",
    "主も想像してみるかい？"
   ],
   "choices": [
    "どんな茶の席で使われていたか想像して話す",
    "「ずいぶん愛用されたんだね」と感想を伝える",
    "別の古い器を持ってきて模様を見比べる"
   ],
   "replies": [
    [
     "賑やかな席だったのかもしれないね。",
     "いいなあ。そこには笑い声もあったろう。"
    ],
    [
     "長く手元に置きたくなる姿をしているものね。",
     "そうさな。こうして今も眺めてもらっている。"
    ],
    [
     "おや、そちらの模様も面白いね。",
     "二つ並べると、また違う顔をするもんだ。"
    ]
   ],
   "outcomes": [
    "三人で昔の茶席を想像した。則宗が話を膨らませるたび、歌仙も楽しそうに言葉を添えた。",
    "歌仙は器の底をそっと眺めた。誰が使っていたのか分からなくても、愛着の跡は感じられた。",
    "二つの器を並べ、描かれた模様や形を見比べた。茶器は鑑賞用として棚に戻した。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "どんな茶の席で使われていたか想像して話す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「ずいぶん愛用されたんだね」と感想を伝える",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "別の古い器を持ってきて模様を見比べる",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_1",
  "title": "羊羹の名前",
  "text": "鶯丸が新しい羊羹を切った。断面に白い豆が三つ並んでいるのを見て、大包平が急に身を乗り出した。",
  "cast": [
   "ookanehira",
   "uguisumaru"
  ],
  "groupScene": {
   "id": "v1113_pair_1",
   "group": "二振りの会話：日常",
   "cast": [
    "ookanehira",
    "uguisumaru"
   ],
   "title": "羊羹の名前",
   "text": "鶯丸が新しい羊羹を切った。断面に白い豆が三つ並んでいるのを見て、大包平が急に身を乗り出した。",
   "open": [
    "見ろ鶯丸、この並び！　まるで三つ星ではないか。",
    "ほう。では星の羊羹だな。",
    "いや、俺が見つけたのだ。大包平羊羹と名付けよう！",
    "そうか。では次の切れは何という名だ？",
    "む……それはまだ決めておらん。",
    "主も一つ、名付けてみるか？"
   ],
   "choices": [
    "「三つ星羊羹」と名付ける",
    "次の切れに何の模様が出るか予想する",
    "「名前をつけたら食べにくくなりそう」と冗談を言う"
   ],
   "replies": [
    [
     "なかなか立派ではないか！",
     "どこかの銘菓にありそうだな。"
    ],
    [
     "次こそさらに見事なものが出るぞ！",
     "おや、今度は一つ星か。"
    ],
    [
     "むう……それとこれとは別だ！",
     "はは。名前ごと味わえばいいさ。"
    ]
   ],
   "outcomes": [
    "大包平が堂々と菓子を差し出した。鶯丸は銘菓の店主に見えると笑った。",
    "大包平は一つ星を「ひときわ輝く星」と説明した。鶯丸は感心した顔で茶をすすった。",
    "大包平は少し考えた後、羊羹を一口食べた。名付け親の責任だそうだ。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「三つ星羊羹」と名付ける",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "次の切れに何の模様が出るか予想する",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「名前をつけたら食べにくくなりそう」と冗談を言う",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_2",
  "title": "湯気の向こう",
  "text": "台所で燭台切が蒸した饅頭を割った。白い湯気がふわりと立ち、肥前が一歩引いた。",
  "cast": [
   "shokudaikiri_mitsutada",
   "hizen_tadahiro"
  ],
  "groupScene": {
   "id": "v1113_pair_2",
   "group": "二振りの会話：日常",
   "cast": [
    "shokudaikiri_mitsutada",
    "hizen_tadahiro"
   ],
   "title": "湯気の向こう",
   "text": "台所で燭台切が蒸した饅頭を割った。白い湯気がふわりと立ち、肥前が一歩引いた。",
   "open": [
    "熱いから、もう少し待ってね。",
    "……見りゃ分かる。",
    "あれ、肥前くん、さっきからずっと見てるね。",
    "冷めるかどうか見てんだよ。",
    "じゃあ、僕も見張っていようかな。",
    "……二人で見たって早く冷めねえぞ。"
   ],
   "choices": [
    "自分の饅頭を半分に割って冷ます",
    "温かい茶を用意して待つ",
    "「湯気の見張り番は交代制？」と冗談を言う"
   ],
   "replies": [
    [
     "あ、それなら熱が逃げやすいね。",
     "……おれもそうすっか。"
    ],
    [
     "いいね、甘い饅頭に合いそうだ。",
     "……茶まで熱くすんなよ。"
    ],
    [
     "ふふ、それなら僕が後半を担当しようか。",
     "アホか。……もう食えるだろ。"
    ]
   ],
   "outcomes": [
    "三人の皿から湯気が上がった。肥前は最後まで慎重に温度を確かめていた。",
    "燭台切は少し冷ました茶を運んだ。饅頭が食べ頃になる頃には、ちょうど茶も飲み頃だった。",
    "肥前が饅頭を一口かじった。見張り番は、味見役にあっさり変更された。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "自分の饅頭を半分に割って冷ます",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "温かい茶を用意して待つ",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「湯気の見張り番は交代制？」と冗談を言う",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_3",
  "title": "ゆっくりな時計",
  "text": "三日月が古い置き時計を眺めている。則宗は隣で、時を刻む音に合わせて扇を軽く開閉していた。",
  "cast": [
   "mikazuki_munechika",
   "ichimonji_norimune"
  ],
  "groupScene": {
   "id": "v1113_pair_3",
   "group": "二振りの会話：日常",
   "cast": [
    "mikazuki_munechika",
    "ichimonji_norimune"
   ],
   "title": "ゆっくりな時計",
   "text": "三日月が古い置き時計を眺めている。則宗は隣で、時を刻む音に合わせて扇を軽く開閉していた。",
   "open": [
    "ふむ、ずいぶん律儀に働くものだな。",
    "うはは、僕らよりまめに時を数えておる。",
    "おや、さっきより針が進んだか？",
    "そりゃあ進むとも。じっと見ていてもな。",
    "ははは、では見ておらぬ間に進んでもらおう。",
    "主、茶が来るまで時計に任せておくかい？"
   ],
   "choices": [
    "時計の音に合わせて指で拍子を取る",
    "昔は時刻をどう知ったか二振りに尋ねる",
    "時計から目を離し、窓の空を眺める"
   ],
   "replies": [
    [
     "おお、こうして聞けば曲にもなるな。",
     "それなら僕の扇も伴奏だ。"
    ],
    [
     "鐘の響きが聞こえるところもあったな。",
     "日が長いか短いかでも、暮らしは変わったものさ。"
    ],
    [
     "うむ。こちらの方がゆったり動いておる。",
     "雲まで時を数えてはいまいなあ。"
    ]
   ],
   "outcomes": [
    "三人の拍子は少しずつずれた。時計だけが最後まで同じ間隔で鳴り続けた。",
    "二振りの語る昔の時刻を想像すると、時計の小さな針が少し違って見えた。",
    "次に時計を見たときには、ずいぶん針が進んでいた。則宗がそろそろ茶だと腰を上げた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "時計の音に合わせて指で拍子を取る",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "昔は時刻をどう知ったか二振りに尋ねる",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "時計から目を離し、窓の空を眺める",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_4",
  "title": "掛け軸の旅人",
  "text": "広間の掛け軸には山と川が描かれている。鶴丸は紙で作った小さな人形を、軸に触れないよう手前で動かしていた。",
  "cast": [
   "tsurumaru_kuninaga",
   "kasen_kanesada"
  ],
  "groupScene": {
   "id": "v1113_pair_4",
   "group": "二振りの会話：日常",
   "cast": [
    "tsurumaru_kuninaga",
    "kasen_kanesada"
   ],
   "title": "掛け軸の旅人",
   "text": "広間の掛け軸には山と川が描かれている。鶴丸は紙で作った小さな人形を、軸に触れないよう手前で動かしていた。",
   "open": [
    "どうだ、ここから山へ入ってみるか。",
    "絵の余白にまで旅人を置くつもりかい？",
    "いやいや、こいつはここにいるだけだ。",
    "……その先は川だよ。",
    "おっと、橋がないぞ。困ったな！",
    "主なら、この旅人にどんな道を選ばせる？"
   ],
   "choices": [
    "橋の代わりに紙の舟を折って見せる",
    "山の向こうには何があるか想像して話す",
    "「旅人もお茶にしよう」と菓子を用意する"
   ],
   "replies": [
    [
     "おお、これで川を下れるな！",
     "なるほど。絵の外から舟が来るとはね。"
    ],
    [
     "そりゃあ、まだ誰も見たことがない景色だろうな。",
     "余白だからこそ思い描ける、というわけか。"
    ],
    [
     "ははっ、旅の途中で宿を見つけたか！",
     "それならこちらが茶屋だね。"
    ]
   ],
   "outcomes": [
    "紙の人形は舟に乗った。歌仙は架空の旅に似合う一句を考え始めた。",
    "三人で山の向こうの景色を語り合った。鶴丸は人形を絵の端まで歩かせた。",
    "人形は盆の隅で一休み。鶴丸と歌仙も茶をいただいた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "橋の代わりに紙の舟を折って見せる",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "山の向こうには何があるか想像して話す",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「旅人もお茶にしよう」と菓子を用意する",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_6",
  "title": "同じ包み紙",
  "text": "加州と安定が別々に万屋へ行き、ほとんど同じ模様の袋を持って帰ってきた。広間で二振りが互いの袋を見た。",
  "cast": [
   "kashuu_kiyomitsu",
   "yamatonokami_yasusada"
  ],
  "groupScene": {
   "id": "v1113_pair_6",
   "group": "二振りの会話：日常",
   "cast": [
    "kashuu_kiyomitsu",
    "yamatonokami_yasusada"
   ],
   "title": "同じ包み紙",
   "text": "加州と安定が別々に万屋へ行き、ほとんど同じ模様の袋を持って帰ってきた。広間で二振りが互いの袋を見た。",
   "open": [
    "ちょっと安定、それ俺と同じ店じゃない？",
    "うん。清光も寄ったんだ。",
    "えー、全然会わなかったのに。",
    "僕は入口でしばらく迷ってたけどね。",
    "じゃあ、すれ違ってたかも。",
    "主、どっちの袋に何が入ってると思う？"
   ],
   "choices": [
    "袋の重さを比べさせてもらう",
    "「お互いに相手の袋の中身を当ててみよう」と提案する",
    "次は三人で万屋を回ろうと誘う"
   ],
   "replies": [
    [
     "こっちは軽いでしょ。中身は小物だもん。",
     "僕のはお茶。そっちより少し重いね。"
    ],
    [
     "安定はお茶か菓子じゃない？",
     "清光はきっと鏡のそばに置く物だ。"
    ],
    [
     "いいね、今度はちゃんと一緒に見て回ろ。",
     "じゃあ、寄りたい店が違ったら途中で合流ね。"
    ]
   ],
   "outcomes": [
    "二つの袋を持ち比べると、同じ紙でも感触が違った。加州は包みを開けて見せた。",
    "予想は両方とも当たっていた。二振りは得意げな顔を見合わせ、同時に笑った。",
    "加州が店の順番を考え始めた。安定は次に見たい品を審神者に聞いた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "袋の重さを比べさせてもらう",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「お互いに相手の袋の中身を当ててみよう」と提案する",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "次は三人で万屋を回ろうと誘う",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_7",
  "title": "夜の音",
  "text": "夜、廊下の向こうからかすかな音が聞こえた。肥前が立ち止まり、陸奥守は面白そうに耳を澄ませている。",
  "cast": [
   "hizen_tadahiro",
   "mutsunokami_yoshiyuki"
  ],
  "groupScene": {
   "id": "v1113_pair_7",
   "group": "二振りの会話：日常",
   "cast": [
    "hizen_tadahiro",
    "mutsunokami_yoshiyuki"
   ],
   "title": "夜の音",
   "text": "夜、廊下の向こうからかすかな音が聞こえた。肥前が立ち止まり、陸奥守は面白そうに耳を澄ませている。",
   "open": [
    "……今の、何の音だ。",
    "風かのう。お、また鳴ったぜよ。",
    "風にしちゃ間が空きすぎだろ。",
    "ほいたら、何の音か当ててみるか？",
    "……んな暇なこと。",
    "はは、主も聞いちょったか？"
   ],
   "choices": [
    "音が聞こえた方へ目を向けて二振りに知らせる",
    "「虫の演奏かな」と冗談を言う",
    "静かに耳を澄ませ、次の音を待つ"
   ],
   "replies": [
    [
     "……ああ、軒下か。",
     "おお、風鈴がまだ掛かっちゅう！"
    ],
    [
     "……どんな虫だよ。",
     "がはは、えらく気まぐれな演奏じゃのう！"
    ],
    [
     "……今のだ。",
     "お、聞こえた聞こえた。"
    ]
   ],
   "outcomes": [
    "軒先の風鈴が鳴っていた。肥前は納得すると、今度は音を聞き流して歩き始めた。",
    "しばらく待つと風鈴がまた一度鳴った。陸奥守はそれを最後の一音だと喜んだ。",
    "風が吹くと音がした。陸奥守が風鈴を見つけ、肥前はようやく肩の力を抜いた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "音が聞こえた方へ目を向けて二振りに知らせる",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「虫の演奏かな」と冗談を言う",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "静かに耳を澄ませ、次の音を待つ",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_8",
  "title": "絡まった紐",
  "text": "加州の紐が絡まり、蜂須賀が布を支えている。",
  "cast": [
   "kashuu_kiyomitsu",
   "hachisuka_kotetsu"
  ],
  "groupScene": {
   "id": "v1113_pair_8",
   "group": "二振りの会話：日常",
   "cast": [
    "kashuu_kiyomitsu",
    "hachisuka_kotetsu"
   ],
   "title": "絡まった紐",
   "text": "加州の紐が絡まり、蜂須賀が布を支えている。",
   "open": [
    "待って、これ引っ張るともっと絡む。",
    "無理に引いてはいけないよ。"
   ],
   "choices": [
    "紐をほどくのを手伝う",
    "新しい紐を持ってくる"
   ],
   "replies": [
    [
     "助かった、見た目も大事だし。",
     "丁寧にできたね。"
    ],
    [
     "予備があったんだ。",
     "元の紐も直しておこう。"
    ]
   ],
   "outcomes": [
    "蜂須賀が布を支え、加州と審神者が紐を少しずつ緩めた。結び目はようやくほどけた。",
    "加州は予備の紐で着替えを整えた。蜂須賀は絡んだ紐を後で直せるよう取っておいた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "紐をほどくのを手伝う",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "新しい紐を持ってくる",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_9",
  "title": "猫の足音",
  "text": "猫が縁側の板をゆっくり渡っていった。南泉はその場で固まり、姫鶴は猫が通った後を眺めている。",
  "cast": [
   "nansen_ichimonji",
   "himetsuru_ichimonji"
  ],
  "groupScene": {
   "id": "v1113_pair_9",
   "group": "二振りの会話：日常",
   "cast": [
    "nansen_ichimonji",
    "himetsuru_ichimonji"
   ],
   "title": "猫の足音",
   "text": "猫が縁側の板をゆっくり渡っていった。南泉はその場で固まり、姫鶴は猫が通った後を眺めている。",
   "open": [
    "……あの猫、よくこの板の上を音も立てずに歩けるな。",
    "南君も、さっき音しなかったよ。",
    "はあ？　オレは普通に……にゃ？",
    "ん。もういっかい、そこ歩いてみて。",
    "……って、なんでオレが試してんだよ！",
    "ふふ。主、いまの聞こえた？"
   ],
   "choices": [
    "「廊下が静かなだけかも」と答える",
    "猫がどちらへ行ったか指で知らせる",
    "自分もそっと歩いて音の違いを確かめる"
   ],
   "replies": [
    [
     "だろ！？　そういうことだ。",
     "じゃ、おれも歩いてみよ。"
    ],
    [
     "……別に追うつもりはねえからな。",
     "ん、向こうの木陰だねぇ。"
    ],
    [
     "……おい、変な遊びにすんなよ。",
     "あ、そこは板が鳴るんだ。"
    ]
   ],
   "outcomes": [
    "姫鶴が歩くと板が小さく鳴った。南泉は聞こえなかったことにしようと視線をそらした。",
    "猫は木陰で丸くなった。南泉は離れた場所から一度だけそちらを見た。",
    "三人は廊下の鳴る場所を見つけた。最後に南泉が踏むと、思いのほか大きな音がした。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「廊下が静かなだけかも」と答える",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "猫がどちらへ行ったか指で知らせる",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "自分もそっと歩いて音の違いを確かめる",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_11",
  "title": "昼餉の配膳",
  "text": "厨で昼餉の支度が進んでいる。長谷部が膳を数え、巴形が汁椀を並べた。",
  "cast": [
   "heshikiri_hasebe",
   "tomoegata_naginata"
  ],
  "groupScene": {
   "id": "v1113_pair_11",
   "group": "二振りの会話：日常",
   "cast": [
    "heshikiri_hasebe",
    "tomoegata_naginata"
   ],
   "title": "昼餉の配膳",
   "text": "厨で昼餉の支度が進んでいる。長谷部が膳を数え、巴形が汁椀を並べた。",
   "open": [
    "主、あと二人分の膳を用意いたします。",
    "汁椀は揃った。次は何を運べばよい？",
    "では箸を頼む。",
    "承知した。"
   ],
   "choices": [
    "箸を並べるのを手伝う",
    "広間へ膳を運ぶ役を引き受ける"
   ],
   "replies": [
    [
     "ありがとうございます。こちらは俺が。",
     "では一緒に数えよう。"
    ],
    [
     "主、無理のない量をお持ちください。",
     "残りは俺が運ぼう。"
    ]
   ],
   "outcomes": [
    "三人で箸と器の数を確かめ、昼餉の支度を終えた。",
    "温かいうちに膳が広間へ運ばれ、仲間たちが集まった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "箸を並べるのを手伝う",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "広間へ膳を運ぶ役を引き受ける",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_12",
  "title": "似顔絵当て",
  "text": "広間で長義が仲間の似顔絵を描いている。名前は書かず、国広に誰の顔か当ててもらう遊びらしい。",
  "cast": [
   "yamanbagiri_chougi",
   "yamanbagiri_kunihiro"
  ],
  "groupScene": {
   "id": "v1113_pair_12",
   "group": "二振りの会話：日常",
   "cast": [
    "yamanbagiri_chougi",
    "yamanbagiri_kunihiro"
   ],
   "title": "似顔絵当て",
   "text": "広間で長義が仲間の似顔絵を描いている。名前は書かず、国広に誰の顔か当ててもらう遊びらしい。",
   "open": [
    "さて、誰だと思う？",
    "……髪の形は鶴丸に似ている。",
    "正解。案外よく見ているじゃないか。",
    "……特徴が分かりやすかっただけだ。",
    "次は君が描いてみたらどうかな。",
    "……主もやるなら。"
   ],
   "choices": [
    "国広に次の似顔絵を描いてもらう",
    "長義の絵をもう一枚当ててみる",
    "審神者も二振りの似顔絵を描く"
   ],
   "replies": [
    [
     "では、今度は俺が当てる番だね。",
     "……うまく描けなくても知らないぞ。"
    ],
    [
     "ふふ、次は少し難しくしようか。",
     "……俺も考える。"
    ],
    [
     "おや、君の目に俺はどう映っているのかな？",
     "……布まで描いたのか。"
    ]
   ],
   "outcomes": [
    "国広が描いた顔を長義が当て、三人で答えを確かめた。",
    "長義の絵を見て、国広と審神者は描かれた仲間の名を当てた。",
    "長義は自分の似顔絵を見て頷き、国広は布の描き方に目を留めた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "国広に次の似顔絵を描いてもらう",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "長義の絵をもう一枚当ててみる",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "審神者も二振りの似顔絵を描く",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_13",
  "title": "雪だるまの記憶",
  "text": "後家が小さな白い紙を丸く切っている。姫鶴がそれを並べると、雪だるまのような形になった。",
  "cast": [
   "goke_kanemitsu",
   "himetsuru_ichimonji"
  ],
  "groupScene": {
   "id": "v1113_pair_13",
   "group": "二振りの会話：日常",
   "cast": [
    "goke_kanemitsu",
    "himetsuru_ichimonji"
   ],
   "title": "雪だるまの記憶",
   "text": "後家が小さな白い紙を丸く切っている。姫鶴がそれを並べると、雪だるまのような形になった。",
   "open": [
    "雪が積もったら、みんなでこんなの作りたいね！",
    "ん。ごっちん、こっちの丸は頭？",
    "そう！　でも雪の日は手が冷たくなるんだよね。",
    "なら、見てる係でいいや。",
    "えー、顔くらいは一緒に作ろうよ！",
    "んー。主はどんな顔にする？"
   ],
   "choices": [
    "笑っている顔を紙に描く",
    "小さな雪だるまをたくさん並べる案を出す",
    "雪の日の思い出を二振りに聞く"
   ],
   "replies": [
    [
     "わあ、楽しそう！　見たらみんなも笑うね。",
     "ん。これなら寒くなさそう。"
    ],
    [
     "いいね！　みんなの分を作れそう！",
     "じゃ、一番ちっちゃいのおれの席の前ね。"
    ],
    [
     "雪が降ると、夜でも外が明るかったんだよ。",
     "……音が少ないの、好きだなぁ。"
    ]
   ],
   "outcomes": [
    "姫鶴が小さな眉を描き加えた。後家はその顔を気に入り、紙の雪だるまを窓辺に飾った。",
    "後家は小さな丸を何枚も切った。姫鶴はその中から形の面白い一枚を選んだ。",
    "紙の雪だるまを眺めながら、二振りは雪の深い土地の静けさを語った。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "笑っている顔を紙に描く",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "小さな雪だるまをたくさん並べる案を出す",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "雪の日の思い出を二振りに聞く",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_15",
  "title": "皿の上の景色",
  "text": "燭台切が果物を切って皿に並べた。大倶利伽羅は黙って一切れ取り、皿に空いた場所を見た。",
  "cast": [
   "ookurikara",
   "shokudaikiri_mitsutada"
  ],
  "groupScene": {
   "id": "v1113_pair_15",
   "group": "二振りの会話：日常",
   "cast": [
    "ookurikara",
    "shokudaikiri_mitsutada"
   ],
   "title": "皿の上の景色",
   "text": "燭台切が果物を切って皿に並べた。大倶利伽羅は黙って一切れ取り、皿に空いた場所を見た。",
   "open": [
    "……一切れ、もらったぞ。",
    "あっ、伽羅ちゃん。せっかく花の形にしたのに。",
    "……食うためのもんだろ。",
    "そうだけどね。ほら、こっちから取ると形が残るよ。",
    "……どっちから食っても減る。",
    "ふふ。まあ、美味しく食べてもらえたらいいか。"
   ],
   "choices": [
    "残っている花の形を写真に撮る",
    "「一切れ取ったら別の花に見える」と感想を伝える",
    "二振りと一緒に味わい、好きな果物を尋ねる"
   ],
   "replies": [
    [
     "……撮ったか。なら、もういいな。",
     "ふふ、これで盛り付けも残せたね。"
    ],
    [
     "……何に見えるんだ。",
     "なるほど。咲き方が変わったと思えばいいね。"
    ],
    [
     "……今のは悪くない。",
     "僕は香りのいいものが好きだね。"
    ]
   ],
   "outcomes": [
    "撮影が終わると大倶利伽羅は迷わず果物を取った。燭台切も笑って手を伸ばした。",
    "審神者が新しい花の形を示すと、燭台切は楽しげに果物を並べ直した。大倶利伽羅は次の一切れを取った。",
    "皿はほどなく空になった。燭台切は次はどんな果物を用意しようかと考えた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "残っている花の形を写真に撮る",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「一切れ取ったら別の花に見える」と感想を伝える",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "二振りと一緒に味わい、好きな果物を尋ねる",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_16",
  "title": "海の色",
  "text": "陸奥守が地図の南の海を指し、笹貫が海の色を語る。",
  "cast": [
   "sasanuki",
   "mutsunokami_yoshiyuki"
  ],
  "groupScene": {
   "id": "v1113_pair_16",
   "group": "二振りの会話：日常",
   "cast": [
    "sasanuki",
    "mutsunokami_yoshiyuki"
   ],
   "title": "海の色",
   "text": "陸奥守が地図の南の海を指し、笹貫が海の色を語る。",
   "open": [
    "同じ海でも、風の具合で色が変わるんだよねぇ。",
    "海を見ると話が尽きんのう。"
   ],
   "choices": [
    "地図に地名を書き足す",
    "景色の話を聞く"
   ],
   "replies": [
    [
     "じゃあ、こっちの地名も書いといてくれる？",
     "おお、ええ記録になる。"
    ],
    [
     "ゆっくり聞いてよ。",
     "昔の海の話もしてみるかのう。"
    ]
   ],
   "outcomes": [
    "笹貫が地名を示し、陸奥守が読み方を確かめた。審神者は地図の余白に書き加えた。",
    "二振りの話は、覚えている海辺の景色へと広がった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "地図に地名を書き足す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "景色の話を聞く",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_17",
  "title": "古い器",
  "text": "宗三が器の模様を尋ね、歌仙が明るい場所へ移した。",
  "cast": [
   "souza_samonji",
   "kasen_kanesada"
  ],
  "groupScene": {
   "id": "v1113_pair_17",
   "group": "二振りの会話：日常",
   "cast": [
    "souza_samonji",
    "kasen_kanesada"
   ],
   "title": "古い器",
   "text": "宗三が器の模様を尋ね、歌仙が明るい場所へ移した。",
   "open": [
    "見方によって随分違って見えますね。",
    "作り手の意図も考えたいものだね。"
   ],
   "choices": [
    "模様を日誌に描く",
    "器の由来を調べる"
   ],
   "replies": [
    [
     "記録に残るなら良いでしょう。",
     "丁寧に描こう。"
    ],
    [
     "資料があるといいですね。",
     "書庫を見てみようか。"
    ]
   ],
   "outcomes": [
    "光の下で模様を見比べ、日誌にその形を描いた。歌仙は細い線まで確かめた。",
    "宗三と歌仙は書庫で器の由来が分かる資料を探し始めた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "模様を日誌に描く",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "器の由来を調べる",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_18",
  "title": "月の形",
  "text": "今剣が雲に隠れかけた月を見て、月そのものが欠けたのかと三日月に尋ねた。",
  "cast": [
   "imanotsurugi",
   "mikazuki_munechika"
  ],
  "groupScene": {
   "id": "v1113_pair_18",
   "group": "二振りの会話：日常",
   "cast": [
    "imanotsurugi",
    "mikazuki_munechika"
   ],
   "title": "月の形",
   "text": "今剣が雲に隠れかけた月を見て、月そのものが欠けたのかと三日月に尋ねた。",
   "open": [
    "あれ？　さっきよりおつきさまがちいさくなりましたよ！",
    "ふむ、雲が離れたら元の形が見えるかもしれんな。"
   ],
   "choices": [
    "暦を持ってくる",
    "一緒に空を眺める"
   ],
   "replies": [
    [
     "あっ、こよみのえは、さっきのつきとおなじです！",
     "今夜の月はこの形か。雲が一部を隠したようだな。"
    ],
    [
     "もうすぐみえそうです！",
     "急がず待とう。"
    ]
   ],
   "outcomes": [
    "暦の月と見えた月を比べると、今剣は雲に隠れた部分を指でなぞった。",
    "雲が流れると月は先ほどの形に戻って見えた。今剣は得意げにその輪郭を指さした。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "暦を持ってくる",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "一緒に空を眺める",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_19",
  "title": "葉っぱの茶席",
  "text": "実休が庭の鉢のそばで、葉の影を眺めている。鶯丸は盆に茶を載せて運び、一杯を審神者に差し出した。",
  "cast": [
   "jikkyuu_mitsutada",
   "uguisumaru"
  ],
  "groupScene": {
   "id": "v1113_pair_19",
   "group": "二振りの会話：日常",
   "cast": [
    "jikkyuu_mitsutada",
    "uguisumaru"
   ],
   "title": "葉っぱの茶席",
   "text": "実休が庭の鉢のそばで、葉の影を眺めている。鶯丸は盆に茶を載せて運び、一杯を審神者に差し出した。",
   "open": [
    "見てごらん。葉が重なると、別の形に見えるんだね。",
    "ほう、何に見える？",
    "鳥かな。……さっきは魚に見えたんだけど。",
    "なら、茶を飲むうちに何か増えるかもしれん。",
    "ふふ、目を離せなくなるね。",
    "主は何に見える？"
   ],
   "choices": [
    "葉の重なりを指し、自分には舟に見えると話す",
    "茶を一口飲んでからもう一度眺める",
    "「絵に描いたら何に見えるかな」と提案する"
   ],
   "replies": [
    [
     "ああ、あちらが帆かな。",
     "なるほど。風が来れば出航だな。"
    ],
    [
     "あれ、さっきと形が違うね。",
     "茶を飲むだけでも景色は変わるものだ。"
    ],
    [
     "面白そうだ。簡単に描いてみようか。",
     "では、出来上がるまで待っていよう。"
    ]
   ],
   "outcomes": [
    "風に揺れた葉を見送り、三人は舟の行方を想像した。",
    "実休は目を細めた。さっき魚に見えた葉は、今度は鳥の羽のようだった。",
    "実休が葉の輪郭を描くと、鶯丸はそれを茶碗にも見えると言った。三人で絵を見比べた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "葉の重なりを指し、自分には舟に見えると話す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "茶を一口飲んでからもう一度眺める",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「絵に描いたら何に見えるかな」と提案する",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1113_pair_20",
  "title": "答えだけのなぞなぞ",
  "text": "則宗が広間で昔の言葉遊びを思い出そうとしている。南泉は茶を飲みながら聞いていた。",
  "cast": [
   "ichimonji_norimune",
   "nansen_ichimonji"
  ],
  "groupScene": {
   "id": "v1113_pair_20",
   "group": "二振りの会話：日常",
   "cast": [
    "ichimonji_norimune",
    "nansen_ichimonji"
   ],
   "title": "答えだけのなぞなぞ",
   "text": "則宗が広間で昔の言葉遊びを思い出そうとしている。南泉は茶を飲みながら聞いていた。",
   "open": [
    "さて、昔聞いたなぞなぞがあったんだがなあ。",
    "……答えも忘れたんじゃねえだろうな。",
    "いやいや、答えは覚えておる。問題が思い出せんのだ。",
    "それじゃ、なぞなぞにならねえだろ！",
    "うはは。では答えから問題を作ってみようか。",
    "……御前、主まで巻き込む気かよ。"
   ],
   "choices": [
    "答えを聞いて自分も問題を考える",
    "自分の知っているなぞなぞを一つ出す",
    "「思い出すまでお茶にしよう」と誘う"
   ],
   "replies": [
    [
     "答えは傘。さあ、どんな問題にしようかな。",
     "雨の日以外のことも考えりゃいいんじゃねえの。"
    ],
    [
     "おや、これは僕も考えんとな。",
     "……分かった。いや、違うか。"
    ],
    [
     "それは名案だ。茶を飲めば浮かぶやもしれん。",
     "……そうしてくれ。"
    ]
   ],
   "outcomes": [
    "三人は傘を答えにする問題を一つずつ作った。則宗は忘れた問題より面白いかもしれないと喜んだ。",
    "南泉が先に答えを言った。則宗はもう少し考えさせてくれと笑った。",
    "茶を飲み終えた頃、則宗が問題を思い出した。広げると屋根、閉じると棒になるもの、と聞いて南泉は傘だと答えた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "答えを聞いて自分も問題を考える",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "自分の知っているなぞなぞを一つ出す",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "「思い出すまでお茶にしよう」と誘う",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1141_pair_1",
  "title": "予想外の休憩",
  "text": "長谷部が予定表に休憩時間を書き込んでいる。鶴丸はその横で、小さな紙を折っていた。",
  "cast": [
   "tsurumaru_kuninaga",
   "heshikiri_hasebe"
  ],
  "groupScene": {
   "id": "v1141_pair_1",
   "group": "二振りの会話：笑い",
   "cast": [
    "tsurumaru_kuninaga",
    "heshikiri_hasebe"
   ],
   "title": "予想外の休憩",
   "text": "長谷部が予定表に休憩時間を書き込んでいる。鶴丸はその横で、小さな紙を折っていた。",
   "open": [
    "休憩まであと少しだな。",
    "ああ。だから今は邪魔をするな。",
    "じゃ、休憩が来たらこれを開いてくれ。",
    "……何だ、その紙は。",
    "開いてからのお楽しみだ。",
    "主、これは今開けるべきでしょうか。"
   ],
   "choices": [
    "紙を開かず、休憩まで待つことを提案する。",
    "自分も別の紙を折って渡す。",
    "『休憩は今からにしよう』と二振りを誘う。"
   ],
   "replies": [
    [
     "うんうん、待つ時間も仕掛けのうちさ。",
     "承知しました。では時刻どおりに。"
    ],
    [
     "おっと、俺まで仕掛けられるのか！",
     "……何が入っているか、気になりますね。"
    ],
    [
     "おっ、予定の方が驚いたな！",
     "主のご判断なら、今からでも。"
    ]
   ],
   "outcomes": [
    "休憩時に紙を開くと、中には茶の絵と三つの湯呑みが描かれていた。",
    "互いの紙を開く時間まで予定表に書き込まれ、鶴丸が愉快そうに笑った。",
    "三人は茶を用意した。紙の仕掛けは、湯が沸く間の楽しみになった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "紙を開かず、休憩まで待つことを提案する。",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "自分も別の紙を折って渡す。",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "『休憩は今からにしよう』と二振りを誘う。",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1153_pair_3",
  "title": "紙袋の番人",
  "text": "空の紙袋が縁側で風に揺れていた。南泉が目を離さずにいると、長義が通りかかった。",
  "cast": [
   "nansen_ichimonji",
   "yamanbagiri_chougi"
  ],
  "groupScene": {
   "id": "v1153_pair_3",
   "group": "二振りの会話：笑い",
   "cast": [
    "nansen_ichimonji",
    "yamanbagiri_chougi"
   ],
   "title": "紙袋の番人",
   "text": "空の紙袋が縁側で風に揺れていた。南泉が目を離さずにいると、長義が通りかかった。",
   "open": [
    "……何見てんだよ。",
    "君が随分熱心に袋を眺めているからね。",
    "風で動くんだよ！",
    "それは見れば分かるよ。次にどっちへ動くか予想してみる？",
    "……右だ。",
    "さて。主はどう思うかな。"
   ],
   "choices": [
    "左へ揺れると予想する。",
    "袋の横に小さな紙片を置いて風を比べる。",
    "『もう袋が勝ちでいいのでは』と冗談を言う。"
   ],
   "replies": [
    [
     "へっ、オレは右だ。どっちに動くか見てろよ。",
     "では結果を見ようか。"
    ],
    [
     "おい、そっちまで動くじゃねえか。",
     "形も重さも違うから、風の受け方が違うんだろうね。"
    ],
    [
     "袋に負けてたまるか……にゃ。",
     "ふふ。勝負だったとは知らなかったな。"
    ]
   ],
   "outcomes": [
    "袋は右に動いたあと、反対側にころりと倒れた。南泉は判定に不満そうだった。",
    "紙片だけ先に滑り、三人は風の行方を目で追った。",
    "南泉は袋を畳んだ。長義は最後まで勝敗の基準を尋ねていた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "左へ揺れると予想する。",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "袋の横に小さな紙片を置いて風を比べる。",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "『もう袋が勝ちでいいのでは』と冗談を言う。",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1153_pair_4",
  "title": "お品書きの謎",
  "text": "台所のお品書きには料理名の代わりに、丸と三角と波線が描かれていた。燭台切は首をかしげ、鶴丸は得意げに献立を描いた紙を掲げた。",
  "cast": [
   "tsurumaru_kuninaga",
   "shokudaikiri_mitsutada"
  ],
  "groupScene": {
   "id": "v1153_pair_4",
   "group": "二振りの会話：笑い",
   "cast": [
    "tsurumaru_kuninaga",
    "shokudaikiri_mitsutada"
   ],
   "title": "お品書きの謎",
   "text": "台所のお品書きには料理名の代わりに、丸と三角と波線が描かれていた。燭台切は首をかしげ、鶴丸は得意げに献立を描いた紙を掲げた。",
   "open": [
    "さあ、この絵から今日の献立を当ててみな。",
    "鶴さん、丸だけじゃ何通りもあるよ。",
    "だから面白いんだろう？",
    "じゃあ、波線は湯気かな。",
    "おっ、近い！",
    "主も一つ、当ててみるかい？"
   ],
   "choices": [
    "丸はおにぎり、三角は切った野菜と予想する。",
    "逆に自分の好きな料理を絵で出題する。",
    "『正解は食卓まで秘密にしよう』と提案する。"
   ],
   "replies": [
    [
     "惜しい！　丸は団子だ。",
     "三角は合っているね。煮物の人参だよ。"
    ],
    [
     "おお、今度は俺が当てる番か。",
     "僕も考えてみようかな。"
    ],
    [
     "よし、その方が驚けるな。",
     "うん。食べるときのお楽しみだね。"
    ]
   ],
   "outcomes": [
    "予想に合わせて献立の紙に小さなヒントが増えた。夕餉には答え合わせが待っていた。",
    "二振りの答えは全く違ったが、どちらも美味しそうだった。",
    "お品書きは夕餉まで絵のまま残った。皆が食卓で答えを確認した。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "丸はおにぎり、三角は切った野菜と予想する。",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "逆に自分の好きな料理を絵で出題する。",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "『正解は食卓まで秘密にしよう』と提案する。",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1153_pair_5",
  "title": "赤い絵具",
  "text": "加州が小皿に赤い絵具を二色出し、大和守に見せている。大和守は二色をじっと見比べた。",
  "cast": [
   "kashuu_kiyomitsu",
   "yamatonokami_yasusada"
  ],
  "groupScene": {
   "id": "v1153_pair_5",
   "group": "二振りの会話：笑い",
   "cast": [
    "kashuu_kiyomitsu",
    "yamatonokami_yasusada"
   ],
   "title": "赤い絵具",
   "text": "加州が小皿に赤い絵具を二色出し、大和守に見せている。大和守は二色をじっと見比べた。",
   "open": [
    "ねえ安定、どっちが夕焼けっぽい？",
    "え、どっちも赤いけど。",
    "違うって。こっちは明るくて、そっちは少し深いの。",
    "夕焼けって、時間でも変わるでしょ。",
    "……それ、いいじゃん。",
    "主はどんな夕焼けが好き？"
   ],
   "choices": [
    "二色を紙の上で並べてみる。",
    "夕焼けを三人で見に行こうと誘う。",
    "赤に少し黄色を混ぜてみる。"
   ],
   "replies": [
    [
     "あ、並べた方が違い分かるね。",
     "ほら、こっちが日が沈む前っぽい。"
    ],
    [
     "いいね。本物を見たら早いかも。",
     "じゃあ、夕方まで絵はお預けだね。"
    ],
    [
     "お、これも可愛い色じゃん。",
     "あ、さっきより夕焼けに見える。"
    ]
   ],
   "outcomes": [
    "二色を並べると、夕空が時間とともに変わる様子に見えた。",
    "三人は夕方の庭から空を眺め、絵具の色と見比べた。",
    "小皿に三つ目の色が加わった。加州は紙の端に色見本を残した。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "二色を紙の上で並べてみる。",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "夕焼けを三人で見に行こうと誘う。",
    "trust": 2,
    "otherTrust": 2
   },
   {
    "text": "赤に少し黄色を混ぜてみる。",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1153_pair_6",
  "title": "おやつの地図",
  "text": "陸奥守が紙に本丸の見取り図を描いている。肥前が覗き込んだ。",
  "cast": [
   "hizen_tadahiro",
   "mutsunokami_yoshiyuki"
  ],
  "groupScene": {
   "id": "v1153_pair_6",
   "group": "二振りの会話：笑い",
   "cast": [
    "hizen_tadahiro",
    "mutsunokami_yoshiyuki"
   ],
   "title": "おやつの地図",
   "text": "陸奥守が紙に本丸の見取り図を描いている。肥前が覗き込んだ。",
   "open": [
    "……で、何の地図だよ。",
    "台所から茶を飲む場所まで、おやつを運ぶ近道じゃ！",
    "普通に台所で食えばいいだろ。",
    "そりゃあ早いのう。……地図がいらんなるぜよ！"
   ],
   "choices": [
    "地図の近道を指す",
    "台所で食べようと提案する"
   ],
   "replies": [
    [
     "……それなら遠回りせずに済むな。",
     "おお、そこは盲点じゃった！"
    ],
    [
     "ほら、行こうぜ。",
     "はは、結局それが一番早いのう！"
    ]
   ],
   "outcomes": [
    "陸奥守は地図に新しい道を書き足した。",
    "地図を置き、三人で台所へ向かった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "地図の近道を指す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "台所で食べようと提案する",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1157_pair_1",
  "title": "味見の回数",
  "text": "燭台切が煮物の味見をしている。肥前の前には、小さな味見用の皿が二枚並んでいた。",
  "cast": [
   "shokudaikiri_mitsutada",
   "hizen_tadahiro"
  ],
  "groupScene": {
   "id": "v1157_pair_1",
   "group": "二振りの会話：笑い",
   "cast": [
    "shokudaikiri_mitsutada",
    "hizen_tadahiro"
   ],
   "title": "味見の回数",
   "text": "燭台切が煮物の味見をしている。肥前の前には、小さな味見用の皿が二枚並んでいた。",
   "open": [
    "どうかな、肥前くん。さっきより味が染みたと思うんだけど。",
    "……うまい。さっきもうまかったぞ。",
    "ふふ、じゃあこれで完成かな。",
    "おい、完成したやつの味見はねえのかよ。"
   ],
   "choices": [
    "「続きは夕餉でね」と伝える",
    "「二枚とも空だね」と皿を指す"
   ],
   "replies": [
    [
     "了解。夕餉までのお楽しみだね。",
     "……早めに頼む。"
    ],
    [
     "きれいに食べてくれたね。",
     "残したらもったいねえだろ。"
    ]
   ],
   "outcomes": [
    "肥前は空の皿を洗い場に置いた。夕餉の時刻には、早々に台所へ顔を出した。",
    "燭台切は笑いながら味見皿を下げた。肥前は鍋から目を離した。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "「続きは夕餉でね」と伝える",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「二枚とも空だね」と皿を指す",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1157_pair_2",
  "title": "返事のある場所",
  "text": "鶴丸が廊下で小さな声を出しては、壁の方へ耳を向けている。通りかかった大倶利伽羅が足を止めた。",
  "cast": [
   "tsurumaru_kuninaga",
   "ookurikara"
  ],
  "groupScene": {
   "id": "v1157_pair_2",
   "group": "二振りの会話：笑い",
   "cast": [
    "tsurumaru_kuninaga",
    "ookurikara"
   ],
   "title": "返事のある場所",
   "text": "鶴丸が廊下で小さな声を出しては、壁の方へ耳を向けている。通りかかった大倶利伽羅が足を止めた。",
   "open": [
    "おーい。……ここ、声がよく返ってくるんだ。",
    "……だから何だ。",
    "お、今度は壁じゃないところから返事が来たぞ。",
    "……行くぞ。"
   ],
   "choices": [
    "「今のはいい返事だったね」と冗談を言う",
    "鶴丸に庭で試してみようと声を掛ける"
   ],
   "replies": [
    [
     "はは、貴重な返事だったな！",
     "……好きに言ってろ。"
    ],
    [
     "いいねえ、広いところで試すか。",
     "俺は付き合わないからな。"
    ]
   ],
   "outcomes": [
    "鶴丸は満足そうに廊下を離れた。大倶利伽羅は振り返らずに歩いていった。",
    "審神者と鶴丸は庭へ出た。大倶利伽羅は廊下の先へ向かった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "「今のはいい返事だったね」と冗談を言う",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "鶴丸に庭で試してみようと声を掛ける",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1157_pair_3",
  "title": "寝起きの判定",
  "text": "朝、加州が鏡をのぞいて髪を整えている。大和守はその横でまだ眠そうに目をこすった。",
  "cast": [
   "kashuu_kiyomitsu",
   "yamatonokami_yasusada"
  ],
  "groupScene": {
   "id": "v1157_pair_3",
   "group": "二振りの会話：笑い",
   "cast": [
    "kashuu_kiyomitsu",
    "yamatonokami_yasusada"
   ],
   "title": "寝起きの判定",
   "text": "朝、加州が鏡をのぞいて髪を整えている。大和守はその横でまだ眠そうに目をこすった。",
   "open": [
    "安定、後ろ、跳ねてるよ。",
    "清光も跳ねてる。",
    "えっ、どこ！？",
    "……冗談。すごい勢いで振り向いたね。"
   ],
   "choices": [
    "加州に手鏡を渡す",
    "安定の髪を指して「こっちは本当だよ」と伝える"
   ],
   "replies": [
    [
     "ありがと。……もう、安定ったら。",
     "ふふ、ごめんごめん。"
    ],
    [
     "ほらー、やっぱり。",
     "えっ。……鏡、貸して。"
    ]
   ],
   "outcomes": [
    "加州は後ろ髪まで確認してから鏡を置いた。大和守は笑いをこらえている。",
    "大和守は慌てて髪を直した。加州は今度こそ得意げにうなずいた。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "加州に手鏡を渡す",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "安定の髪を指して「こっちは本当だよ」と伝える",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1157_pair_4",
  "title": "休憩の見本",
  "text": "長谷部が座布団を二枚持ってきた。休憩を勧められた巴形は、座布団の前に立ったままだ。",
  "cast": [
   "heshikiri_hasebe",
   "tomoegata_naginata"
  ],
  "groupScene": {
   "id": "v1157_pair_4",
   "group": "二振りの会話：笑い",
   "cast": [
    "heshikiri_hasebe",
    "tomoegata_naginata"
   ],
   "title": "休憩の見本",
   "text": "長谷部が座布団を二枚持ってきた。休憩を勧められた巴形は、座布団の前に立ったままだ。",
   "open": [
    "主から休むようにとの仰せだ。座ったらどうだ。",
    "承知した。長谷部は休まないのか。",
    "俺は主のご用を待つ。",
    "では、俺も待とう。"
   ],
   "choices": [
    "「二振りとも座ってね」と声を掛ける",
    "二振りの分のお茶を置く"
   ],
   "replies": [
    [
     "……かしこまりました。",
     "承知した。これでよいな。"
    ],
    [
     "主にお茶まで淹れていただくとは。",
     "いただこう。長谷部もどうだ。"
    ]
   ],
   "outcomes": [
    "二振りは並んで座った。背筋だけは休憩前と変わらなかった。",
    "二人は茶を受け取った。湯呑みが空になるまでは、静かな休憩になった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "「二振りとも座ってね」と声を掛ける",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "二振りの分のお茶を置く",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "v1157_pair_6",
  "title": "日向の境界線",
  "text": "南泉が縁側の日なたに座っている。姫鶴が隣に腰を下ろすと、日陰が南泉の足元まで伸びた。",
  "cast": [
   "nansen_ichimonji",
   "himetsuru_ichimonji"
  ],
  "groupScene": {
   "id": "v1157_pair_6",
   "group": "二振りの会話：笑い",
   "cast": [
    "nansen_ichimonji",
    "himetsuru_ichimonji"
   ],
   "title": "日向の境界線",
   "text": "南泉が縁側の日なたに座っている。姫鶴が隣に腰を下ろすと、日陰が南泉の足元まで伸びた。",
   "open": [
    "……おい、そこだと影がかかるだろ。",
    "ん。南君、足んとこだけ日なただったの？",
    "べ、別にそういうんじゃねぇ……にゃ。",
    "じゃ、半分ずつでいいね。"
   ],
   "choices": [
    "別の座布団を日なたへ置く",
    "「そろそろ日が動くよ」と教える"
   ],
   "replies": [
    [
     "……そっちならいいな。",
     "ん。ありがと。"
    ],
    [
     "……あ、ほんとだ。",
     "ちょっと待てばいいんじゃん。"
    ]
   ],
   "outcomes": [
    "南泉は日なたに敷かれた座布団へ移った。姫鶴はその隣で目を閉じた。",
    "二振りはしばらく日差しを待った。先に眠そうになったのは姫鶴だった。"
   ],
   "effects": [
    {
     "affection": 2,
     "otherAffection": 1,
     "unity": 2
    },
    {
     "trust": 2,
     "otherTrust": 2
    }
   ]
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "別の座布団を日なたへ置く",
    "affection": 2,
    "otherAffection": 1,
    "unity": 2
   },
   {
    "text": "「そろそろ日が動くよ」と教える",
    "trust": 2,
    "otherTrust": 2
   }
  ]
 },
 {
  "id": "solo_light_16",
  "title": "香りの正体",
  "text": "実休が庭で二種類の香草の鉢を眺めている。葉に触れると、それぞれ違う香りがした。",
  "cast": [
   "jikkyuu_mitsutada"
  ],
  "groupScene": {
   "id": "solo_light_16",
   "group": "一振りの会話：笑い",
   "cast": [
    "jikkyuu_mitsutada"
   ],
   "title": "香りの正体",
   "text": "実休が庭で二種類の香草の鉢を眺めている。葉に触れると、それぞれ違う香りがした。",
   "open": [
    "いい香りだろう？　こっちは薄荷、もう一つは何だったかな。"
   ],
   "choices": [
    "葉の形を一緒に見比べる",
    "「香りで当ててみようか」と誘う"
   ],
   "replies": [
    [
     "なるほど。葉の形も随分違うんだね。"
    ],
    [
     "ふふ、いいね。僕が植えたのに、僕も参加していいのかな。"
    ]
   ],
   "outcomes": [
    "二人で葉の形と香りを比べ、次の庭当番にも知らせることにした。",
    "香りを比べながら、庭の別の鉢も眺めて回った。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "葉の形を一緒に見比べる",
    "affection": 2
   },
   {
    "text": "「香りで当ててみようか」と誘う",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_17",
  "title": "湯気の行方",
  "text": "台所から湯気が立っている。肥前が炊飯器の前に立ち、表示をじっと見ていた。",
  "cast": [
   "hizen_tadahiro"
  ],
  "groupScene": {
   "id": "solo_light_17",
   "group": "一振りの会話：笑い",
   "cast": [
    "hizen_tadahiro"
   ],
   "title": "湯気の行方",
   "text": "台所から湯気が立っている。肥前が炊飯器の前に立ち、表示をじっと見ていた。",
   "open": [
    "あと一分だとよ。……さっきから一分のままなんだが。壊れてねえだろうな。"
   ],
   "choices": [
    "「蒸らしているのかも」と答える",
    "食器を二人分並べる"
   ],
   "replies": [
    [
     "蒸らすのも飯のうちか。……なら、文句言うわけにもいかねえな。"
    ],
    [
     "お、もう食えるか？　……いや、分かってる。蓋は開けねえよ。"
    ]
   ],
   "outcomes": [
    "炊き上がりの音が鳴ると、肥前は何事もなかった顔で茶碗を取りに行った。",
    "食器を並べ終えたところで音が鳴った。肥前は審神者の茶碗を先に手に取った。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「蒸らしているのかも」と答える",
    "affection": 2
   },
   {
    "text": "食器を二人分並べる",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_18",
  "title": "風待ちの洗濯物",
  "text": "縁側で笹貫が洗濯物を干していた。風が吹くたび、端の手拭いが帆のように膨らむ。",
  "cast": [
   "sasanuki"
  ],
  "groupScene": {
   "id": "solo_light_18",
   "group": "一振りの会話：笑い",
   "cast": [
    "sasanuki"
   ],
   "title": "風待ちの洗濯物",
   "text": "縁側で笹貫が洗濯物を干していた。風が吹くたび、端の手拭いが帆のように膨らむ。",
   "open": [
    "お、いい風だねぇ。これじゃ、手拭いの方が先に出航しそうだ。"
   ],
   "choices": [
    "洗濯ばさみをもう一つ渡す",
    "「船長、出航はまだですよ」と冗談を言う"
   ],
   "replies": [
    [
     "ありがと。帰ってこない船は困るからね。"
    ],
    [
     "了解。荷物も積んでないし、今日は港でおとなしくしとこっか。"
    ]
   ],
   "outcomes": [
    "笹貫は手拭いの端を留めた。風が吹いても、今度はその場でひらひらと揺れるだけだった。",
    "笹貫は手拭いをしっかり留め直した。縁側を「港」と呼びながら、残りの洗濯物も干していった。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "洗濯ばさみをもう一つ渡す",
    "affection": 2
   },
   {
    "text": "「船長、出航はまだですよ」と冗談を言う",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_19",
  "title": "正直な箱",
  "text": "鶴丸が小さな箱を差し出した。開ける前から、箱の表には大きく「何も入っていない」と書いてある。",
  "cast": [
   "tsurumaru_kuninaga"
  ],
  "groupScene": {
   "id": "solo_light_19",
   "group": "一振りの会話：笑い",
   "cast": [
    "tsurumaru_kuninaga"
   ],
   "title": "正直な箱",
   "text": "鶴丸が小さな箱を差し出した。開ける前から、箱の表には大きく「何も入っていない」と書いてある。",
   "open": [
    "さて、きみはこれを信じるかい？　俺は正直に書いたつもりなんだがな。"
   ],
   "choices": [
    "箱を開けてみる",
    "「箱そのものが贈り物？」と聞く"
   ],
   "replies": [
    [
     "お、正解。……って顔をするなよ。何もないと書いて、本当に何もないのも意外だろ？"
    ],
    [
     "おっと、先を読まれたな。小物入れにでも使ってくれ。"
    ]
   ],
   "outcomes": [
    "箱には何も入っていなかった。鶴丸は拍子抜けした審神者の顔を見て、楽しそうに箱を譲った。",
    "鶴丸は空の箱を机に置いた。審神者が文房具を入れると、今度こそ中身ができた。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "箱を開けてみる",
    "affection": 2
   },
   {
    "text": "「箱そのものが贈り物？」と聞く",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_20",
  "title": "無言の場所取り",
  "text": "庭の端に座っていた大倶利伽羅の膝に、風で葉が一枚落ちた。間もなく二枚目も同じ場所に落ちてきた。",
  "cast": [
   "ookurikara"
  ],
  "groupScene": {
   "id": "solo_light_20",
   "group": "一振りの会話：笑い",
   "cast": [
    "ookurikara"
   ],
   "title": "無言の場所取り",
   "text": "庭の端に座っていた大倶利伽羅の膝に、風で葉が一枚落ちた。間もなく二枚目も同じ場所に落ちてきた。",
   "open": [
    "……俺の所ばかり落ちてくるな。"
   ],
   "choices": [
    "葉を拾って庭に戻す",
    "「そこ、葉っぱに人気だね」と話す"
   ],
   "replies": [
    [
     "放っておけばいいものを。……まあ、助かった。"
    ],
    [
     "知るか。席を譲る気はないぞ。"
    ]
   ],
   "outcomes": [
    "大倶利伽羅は膝の上を払い、また庭を眺め始めた。",
    "大倶利伽羅は場所を変えなかった。三枚目の葉が落ちてくると、さすがに小さくため息をついた。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "葉を拾って庭に戻す",
    "affection": 2
   },
   {
    "text": "「そこ、葉っぱに人気だね」と話す",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_21",
  "title": "休憩の務め",
  "text": "机の上に仕事の書類が積まれている。巴形は審神者の席のそばに控え、休憩を勧めるために湯呑みを置いた。",
  "cast": [
   "tomoegata_naginata"
  ],
  "groupScene": {
   "id": "solo_light_21",
   "group": "一振りの会話：笑い",
   "cast": [
    "tomoegata_naginata"
   ],
   "title": "休憩の務め",
   "text": "机の上に仕事の書類が積まれている。巴形は審神者の席のそばに控え、休憩を勧めるために湯呑みを置いた。",
   "open": [
    "主、休息も務めの一つだ。……では、休息の予定も帳面に記すべきか。"
   ],
   "choices": [
    "「巴形も一緒に休もう」と誘う",
    "予定表の空白を指す"
   ],
   "replies": [
    [
     "俺もか。承知した。ならば二人分の茶が必要だな。"
    ],
    [
     "なるほど。ここは何もしないために空けてあるのか。よく分かった。"
    ]
   ],
   "outcomes": [
    "巴形は自分の湯呑みも用意した。二人で茶を飲む間、仕事の帳面は閉じられたままだった。",
    "巴形は空白を埋めず、そっと帳面を閉じた。休憩が終わるまで、審神者のそばで静かに待った。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「巴形も一緒に休もう」と誘う",
    "affection": 2
   },
   {
    "text": "予定表の空白を指す",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_22",
  "title": "休暇の予定表",
  "text": "長谷部が新しい予定表を持ってきた。見出しは「休息日」。その下には、時間ごとに細かな予定が並んでいる。",
  "cast": [
   "heshikiri_hasebe"
  ],
  "groupScene": {
   "id": "solo_light_22",
   "group": "一振りの会話：笑い",
   "cast": [
    "heshikiri_hasebe"
   ],
   "title": "休暇の予定表",
   "text": "長谷部が新しい予定表を持ってきた。見出しは「休息日」。その下には、時間ごとに細かな予定が並んでいる。",
   "open": [
    "主のお休みが滞りなく進むよう、準備いたしました。……何か、ご不都合がございましたか。"
   ],
   "choices": [
    "「予定を一つ減らして、昼寝の時間にしよう」と提案する",
    "「何もしない時間も欲しいな」と伝える"
   ],
   "replies": [
    [
     "かしこまりました。昼寝のお時間を……失礼、これ以上書き足すところでした。"
    ],
    [
     "なるほど。何も……。承知しました。では、この欄は空白のままに。"
    ]
   ],
   "outcomes": [
    "長谷部は予定表の一行を消した。今度は本当に、昼寝をするかどうかも審神者に任せた。",
    "予定表に大きな空白ができた。長谷部は書き込みたい気持ちを抑えたらしく、筆を置いて一礼した。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「予定を一つ減らして、昼寝の時間にしよう」と提案する",
    "affection": 2
   },
   {
    "text": "「何もしない時間も欲しいな」と伝える",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_23",
  "title": "一番の干し物",
  "text": "大包平が縁側に手拭いを干している。日当たりのよい場所を選んだ結果、物干しの中央だけに三枚が集中していた。",
  "cast": [
   "ookanehira"
  ],
  "groupScene": {
   "id": "solo_light_23",
   "group": "一振りの会話：笑い",
   "cast": [
    "ookanehira"
   ],
   "title": "一番の干し物",
   "text": "大包平が縁側に手拭いを干している。日当たりのよい場所を選んだ結果、物干しの中央だけに三枚が集中していた。",
   "open": [
    "ここが一番よく乾く！　……何だ、その顔は。"
   ],
   "choices": [
    "「重なっているところは乾きにくいよ」と伝える",
    "物干しの空いている端を示す"
   ],
   "replies": [
    [
     "む……そうか、場所だけ良くても駄目か。よし、間隔を取るぞ。"
    ],
    [
     "端でも風が通るのか？　よし、どちらが先に乾くか見てみるとしよう！"
    ]
   ],
   "outcomes": [
    "大包平は三枚を等間隔に干し直した。今度はどの手拭いも堂々と風に揺れていた。",
    "夕方、大包平は三枚の手拭いを持ってきた。中央と端の乾き具合を比べ、どの場所でも風が通れば乾くと納得した。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「重なっているところは乾きにくいよ」と伝える",
    "affection": 2
   },
   {
    "text": "物干しの空いている端を示す",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_24",
  "title": "ちいさな発見",
  "text": "今剣が庭の飛び石のそばでしゃがみこんでいた。葉の上を進む小さなてんとう虫を、審神者にも見せようと手招きする。",
  "cast": [
   "imanotsurugi"
  ],
  "groupScene": {
   "id": "solo_light_24",
   "group": "一振りの会話：笑い",
   "cast": [
    "imanotsurugi"
   ],
   "title": "ちいさな発見",
   "text": "今剣が庭の飛び石のそばでしゃがみこんでいた。葉の上を進む小さなてんとう虫を、審神者にも見せようと手招きする。",
   "open": [
    "あるじさま、みてください！　あんなにちいさいのに、くきをどんどんのぼっていきますよ！"
   ],
   "choices": [
    "隣にしゃがんで見守る",
    "「次はどこへ行くかな」と尋ねる"
   ],
   "replies": [
    [
     "しーっ。あとすこしです。……あっ、そらまでいっちゃいました！"
    ],
    [
     "あっちかな？　……わあ、はねがあったんですね。つぎはどこにとまるんでしょう！"
    ]
   ],
   "outcomes": [
    "てんとう虫が飛び立つと、今剣はその行方を見送った。葉の先まで登った小さな虫のことを、楽しそうに話していた。",
    "今剣は飛び立った虫に手を振った。今度は地面の小さな花を見つけ、審神者を呼んだ。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "隣にしゃがんで見守る",
    "affection": 2
   },
   {
    "text": "「次はどこへ行くかな」と尋ねる",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_25",
  "title": "籠の客",
  "text": "宗三が干していた籠に、小さな木の葉が何枚も舞い込んでいる。籠を持ち上げると、もう一枚がひらりと入った。",
  "cast": [
   "souza_samonji"
  ],
  "groupScene": {
   "id": "solo_light_25",
   "group": "一振りの会話：笑い",
   "cast": [
    "souza_samonji"
   ],
   "title": "籠の客",
   "text": "宗三が干していた籠に、小さな木の葉が何枚も舞い込んでいる。籠を持ち上げると、もう一枚がひらりと入った。",
   "open": [
    "……空にしておいたつもりなんですがね。庭の方は、随分と勝手に使ってくれる。"
   ],
   "choices": [
    "籠の葉を庭へ戻す",
    "「庭からのお届け物かな」と話す"
   ],
   "replies": [
    [
     "ありがとうございます。これで僕も、頼まれた仕事を終えられそうです。"
    ],
    [
     "それなら差出人に、次は籠ごと持っていかないよう伝えてください。"
    ]
   ],
   "outcomes": [
    "宗三は籠を日陰へ移した。空になった籠を見て、ようやく小さく息をついた。",
    "宗三は葉を庭に返した。次の風が吹く前に籠を取り込み、からかうように審神者を見た。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "籠の葉を庭へ戻す",
    "affection": 2
   },
   {
    "text": "「庭からのお届け物かな」と話す",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_26",
  "title": "料理人の誤算",
  "text": "燭台切が料理を小皿に盛り付けている。彩りを確かめ、最後の一切れを箸で移すと、皿がいっぱいになった。",
  "cast": [
   "shokudaikiri_mitsutada"
  ],
  "groupScene": {
   "id": "solo_light_26",
   "group": "一振りの会話：笑い",
   "cast": [
    "shokudaikiri_mitsutada"
   ],
   "title": "料理人の誤算",
   "text": "燭台切が料理を小皿に盛り付けている。彩りを確かめ、最後の一切れを箸で移すと、皿がいっぱいになった。",
   "open": [
    "うん、いい出来だ。……あれ、僕の味見の分まで盛っちゃった。"
   ],
   "choices": [
    "別の小皿を差し出す",
    "「一口ずつ味見しよう」と誘う"
   ],
   "replies": [
    [
     "ありがとう。見栄えに夢中になりすぎたかな。次は先に取っておこう。"
    ],
    [
     "いいね。じゃあ、味の感想も聞かせてくれるかい？"
    ]
   ],
   "outcomes": [
    "燭台切は少しだけ取り分け、盛り付けを整え直した。味見を済ませると、今度こそ皿を運んだ。",
    "二人分の小皿に料理が移った。燭台切は感想を聞き、次の皿を盛り付ける時の参考にした。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "別の小皿を差し出す",
    "affection": 2
   },
   {
    "text": "「一口ずつ味見しよう」と誘う",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_27",
  "title": "茶の飲み頃",
  "text": "鶯丸が縁側で茶を飲もうとしていた。熱そうな湯呑みを前に、庭をのんびり眺めている。",
  "cast": [
   "uguisumaru"
  ],
  "groupScene": {
   "id": "solo_light_27",
   "group": "一振りの会話：笑い",
   "cast": [
    "uguisumaru"
   ],
   "title": "茶の飲み頃",
   "text": "鶯丸が縁側で茶を飲もうとしていた。熱そうな湯呑みを前に、庭をのんびり眺めている。",
   "open": [
    "もう少し待つとするか。急いで飲むと、茶の味より熱さの方を覚えるからな。"
   ],
   "choices": [
    "「冷めるまで庭を眺めよう」と隣に座る",
    "少し冷めた茶を勧める"
   ],
   "replies": [
    [
     "ああ。……おや、眺めすぎたか。今度は冷めた茶の味を覚えそうだ。"
    ],
    [
     "ほう、こちらは飲み頃か。茶にまで先を越されたな。"
    ]
   ],
   "outcomes": [
    "鶯丸は冷めた茶をひと口飲み、特に不満もなさそうに次の茶を淹れた。",
    "鶯丸は勧められた茶を飲み、熱かった湯呑みはもう少し待つことにした。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「冷めるまで庭を眺めよう」と隣に座る",
    "affection": 2
   },
   {
    "text": "少し冷めた茶を勧める",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_28",
  "title": "扇の行方",
  "text": "三日月が縁側に座り、周囲を見回している。探しているらしい扇子は、開いたままその手にあった。",
  "cast": [
   "mikazuki_munechika"
  ],
  "groupScene": {
   "id": "solo_light_28",
   "group": "一振りの会話：笑い",
   "cast": [
    "mikazuki_munechika"
   ],
   "title": "扇の行方",
   "text": "三日月が縁側に座り、周囲を見回している。探しているらしい扇子は、開いたままその手にあった。",
   "open": [
    "さて、扇をどこへ置いたかな。先ほどまで使っていたのだが。"
   ],
   "choices": [
    "手元の扇子を指す",
    "「いま風を送っているのは何かな」と尋ねる"
   ],
   "replies": [
    [
     "おお、これはこれは。手元にあると近すぎて見えぬものだな。"
    ],
    [
     "風を送るものか。……はは、探す手間が省けたなあ。"
    ]
   ],
   "outcomes": [
    "三日月は扇子を閉じ、改めて開いた。さっきより少し楽しそうに風を送っていた。",
    "三日月は手の中の扇子を見て笑った。探し物のついでに、審神者の方にも風を送った。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "手元の扇子を指す",
    "affection": 2
   },
   {
    "text": "「いま風を送っているのは何かな」と尋ねる",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_29",
  "title": "おやつの試算",
  "text": "後家が菓子の袋を開け、皿を二枚並べた。最後に一個だけ残った菓子を見て、少し考え込む。",
  "cast": [
   "goke_kanemitsu"
  ],
  "groupScene": {
   "id": "solo_light_29",
   "group": "一振りの会話：笑い",
   "cast": [
    "goke_kanemitsu"
   ],
   "title": "おやつの試算",
   "text": "後家が菓子の袋を開け、皿を二枚並べた。最後に一個だけ残った菓子を見て、少し考え込む。",
   "open": [
    "主、数が奇数だった！　こういうの、半分にしたら解決だけど、これすっごく小さいんだよね。"
   ],
   "choices": [
    "「最後の一個は後家にどうぞ」と勧める",
    "「次のお茶に取っておこう」と提案する"
   ],
   "replies": [
    [
     "やった！　じゃあ、次のおやつの最後は主の分ね。"
    ],
    [
     "いいね！　……次のお茶、いつにする？　今聞いとくのもありじゃない？"
    ]
   ],
   "outcomes": [
    "後家は最後の一個を嬉しそうに食べた。袋を畳む前に、次は偶数入りのものを探すと言った。",
    "後家は残った一個を小さな容器にしまった。次の休憩が少し楽しみになった。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「最後の一個は後家にどうぞ」と勧める",
    "affection": 2
   },
   {
    "text": "「次のお茶に取っておこう」と提案する",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_30",
  "title": "寝癖の主張",
  "text": "姫鶴が鏡の前で髪を整えていた。ひと房だけ、櫛を通しても元の向きに戻ってしまう。",
  "cast": [
   "himetsuru_ichimonji"
  ],
  "groupScene": {
   "id": "solo_light_30",
   "group": "一振りの会話：笑い",
   "cast": [
    "himetsuru_ichimonji"
   ],
   "title": "寝癖の主張",
   "text": "姫鶴が鏡の前で髪を整えていた。ひと房だけ、櫛を通しても元の向きに戻ってしまう。",
   "open": [
    "んー、これさぁ。今日だけは言うこと聞かないって？　頑固じゃん。"
   ],
   "choices": [
    "小さな鏡を渡して後ろも見えるようにする",
    "「それも案外似合ってるよ」と伝える"
   ],
   "replies": [
    [
     "お、助かる。……後ろもか。今日はなかなかやるねぇ、おれの髪。"
    ],
    [
     "ん、ならいっか。……いや、やっぱあと一回だけ。"
    ]
   ],
   "outcomes": [
    "姫鶴は二枚の鏡で髪を確かめ、ようやく納得したように櫛を置いた。",
    "もう一度櫛を通してもひと房は元に戻った。姫鶴は笑って、今日はそのままにすることにした。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "小さな鏡を渡して後ろも見えるようにする",
    "affection": 2
   },
   {
    "text": "「それも案外似合ってるよ」と伝える",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_31",
  "title": "昔のお手玉",
  "text": "則宗が広間でお手玉を三つ取り出した。二つなら難なく扱えるが、三つ目を加えると一つが畳に落ちた。",
  "cast": [
   "ichimonji_norimune"
  ],
  "groupScene": {
   "id": "solo_light_31",
   "group": "一振りの会話：笑い",
   "cast": [
    "ichimonji_norimune"
   ],
   "title": "昔のお手玉",
   "text": "則宗が広間でお手玉を三つ取り出した。二つなら難なく扱えるが、三つ目を加えると一つが畳に落ちた。",
   "open": [
    "はは、昔はもう少し器用だったはずなんだがねえ。主もやってみるかい？"
   ],
   "choices": [
    "二つから一緒に練習する",
    "落とさず何回続くか数える"
   ],
   "replies": [
    [
     "おお、そうしてくれ。隠居にも練習は必要だな。"
    ],
    [
     "ほう、数えられると張り切ってしまうな。"
    ]
   ],
   "outcomes": [
    "二人は二つのお手玉で遊び、慣れてから三つに挑戦した。",
    "則宗は途中で落として笑い、もう一度挑戦した。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "二つから一緒に練習する",
    "affection": 2
   },
   {
    "text": "落とさず何回続くか数える",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_32",
  "title": "風に揺れる紐",
  "text": "南泉が机で帳面を読んでいた。窓辺の飾り紐が風で揺れるたび、目だけがそちらへ向く。",
  "cast": [
   "nansen_ichimonji"
  ],
  "groupScene": {
   "id": "solo_light_32",
   "group": "一振りの会話：笑い",
   "cast": [
    "nansen_ichimonji"
   ],
   "title": "風に揺れる紐",
   "text": "南泉が机で帳面を読んでいた。窓辺の飾り紐が風で揺れるたび、目だけがそちらへ向く。",
   "open": [
    "……おい、あの紐、さっきからうるせえな。音はしてねえけどよ。"
   ],
   "choices": [
    "窓を少し閉める",
    "飾り紐を結び直す"
   ],
   "replies": [
    [
     "おう、助かった。……別に見てたわけじゃねえからな。"
    ],
    [
     "そう、それだよ。揺れなきゃ気にならねえ……にゃ。"
    ]
   ],
   "outcomes": [
    "風が弱まると、南泉はようやく帳面に目を戻した。",
    "紐が静かになった。南泉はちらりと一度だけ確認してから、帳面の次の頁を開いた。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "窓を少し閉める",
    "affection": 2
   },
   {
    "text": "飾り紐を結び直す",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_33",
  "title": "訂正の訂正",
  "text": "長義が審神者に書類を返した。余白に端正な字で訂正案が書かれているが、その最後の一文字だけが間違っている。",
  "cast": [
   "yamanbagiri_chougi"
  ],
  "groupScene": {
   "id": "solo_light_33",
   "group": "一振りの会話：笑い",
   "cast": [
    "yamanbagiri_chougi"
   ],
   "title": "訂正の訂正",
   "text": "長義が審神者に書類を返した。余白に端正な字で訂正案が書かれているが、その最後の一文字だけが間違っている。",
   "open": [
    "ここを直せば問題ないかな。……ん？　まだ何かある？"
   ],
   "choices": [
    "余白の一文字をそっと指す",
    "「訂正案も一緒に確認しよう」と声を掛ける"
   ],
   "replies": [
    [
     "……なるほど。指摘は受け入れよう。俺の方も一か所、訂正だね。"
    ],
    [
     "いいとも。……ああ、そこか。確認は最後まで必要ということだ。"
    ]
   ],
   "outcomes": [
    "長義は自分の文字を丁寧に直した。書類を返す時には、今度こそ訂正箇所を二度確認した。",
    "二人で書類を見直した。長義は余白の訂正まで確認済みにしてから、少し可笑しそうに筆を置いた。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "余白の一文字をそっと指す",
    "affection": 2
   },
   {
    "text": "「訂正案も一緒に確認しよう」と声を掛ける",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_37",
  "title": "朝の返事",
  "text": "安定が縁側で洗った手拭いを畳んでいる。審神者が声を掛けると、手拭いを置きながら庭の鳥の方を見た。",
  "cast": [
   "yamatonokami_yasusada"
  ],
  "groupScene": {
   "id": "solo_light_37",
   "group": "一振りの会話：笑い",
   "cast": [
    "yamatonokami_yasusada"
   ],
   "title": "朝の返事",
   "text": "安定が縁側で洗った手拭いを畳んでいる。審神者が声を掛けると、手拭いを置きながら庭の鳥の方を見た。",
   "open": [
    "おはよう。……あ、ごめん。今の鳥にも返事しちゃった。先に鳴いたの、あっちだったから。"
   ],
   "choices": [
    "「鳥にもおはよう」と挨拶する",
    "手拭いを一緒に畳む"
   ],
   "replies": [
    [
     "ふふ、返事が来たね。主の挨拶はちゃんと通じたみたい。"
    ],
    [
     "ありがと。じゃあ僕はこっち。鳥には見張りでもしててもらおうか。"
    ]
   ],
   "outcomes": [
    "鳥はもう一度鳴いて飛び去った。安定はそれを見て、今度は審神者に改めて挨拶した。",
    "手拭いを畳み終えると鳥の声も止んだ。安定は「お疲れさま」と庭の方に言ってから笑った。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「鳥にもおはよう」と挨拶する",
    "affection": 2
   },
   {
    "text": "手拭いを一緒に畳む",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_40",
  "title": "空の小皿",
  "text": "縁側に菓子の入った皿と、空の小皿が置いてある。肥前は空の小皿を見て眉をひそめた。",
  "cast": [
   "hizen_tadahiro"
  ],
  "groupScene": {
   "id": "solo_light_40",
   "group": "一振りの会話：笑い",
   "cast": [
    "hizen_tadahiro"
   ],
   "title": "空の小皿",
   "text": "縁側に菓子の入った皿と、空の小皿が置いてある。肥前は空の小皿を見て眉をひそめた。",
   "open": [
    "……こっちは何だよ。おれの分がもうねえってことか？"
   ],
   "choices": [
    "「取り皿だよ」と教える",
    "菓子を一つ、小皿に取り分ける"
   ],
   "replies": [
    [
     "……紛らわしいとこに置くなよな。"
    ],
    [
     "ああ。……おまえも食えよ。"
    ]
   ],
   "outcomes": [
    "肥前は取り皿を手元に寄せた。菓子を取る前に、審神者の方へ皿を押した。",
    "肥前は菓子を口に運んだ。空の小皿は今度こそ役目を果たした。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "「取り皿だよ」と教える",
    "affection": 2
   },
   {
    "text": "菓子を一つ、小皿に取り分ける",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_41",
  "title": "障子の向こう",
  "text": "部屋の障子が、風でかたかた鳴っていた。肥前が廊下から顔をのぞかせる。",
  "cast": [
   "hizen_tadahiro"
  ],
  "groupScene": {
   "id": "solo_light_41",
   "group": "一振りの会話：笑い",
   "cast": [
    "hizen_tadahiro"
   ],
   "title": "障子の向こう",
   "text": "部屋の障子が、風でかたかた鳴っていた。肥前が廊下から顔をのぞかせる。",
   "open": [
    "おい、さっきから何やってんだ。……って、風かよ。"
   ],
   "choices": [
    "窓を少し閉める",
    "「何だと思ったの？」と尋ねる"
   ],
   "replies": [
    [
     "ああ。これで静かになるな。"
    ],
    [
     "……知らねえよ。誰かいるかと思っただけだ。"
    ]
   ],
   "outcomes": [
    "障子の音が止んだ。肥前は一度うなずいて廊下へ戻った。",
    "肥前は障子を眺め、風が鳴らすたびに少し面倒そうな顔をした。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "窓を少し閉める",
    "affection": 2
   },
   {
    "text": "「何だと思ったの？」と尋ねる",
    "trust": 2
   }
  ]
 },
 {
  "id": "solo_light_42",
  "title": "昼寝の場所",
  "text": "肥前が縁側に座っていた。眠そうな顔をしているが、庭の小鳥が鳴くたびに目を開けている。",
  "cast": [
   "hizen_tadahiro"
  ],
  "groupScene": {
   "id": "solo_light_42",
   "group": "一振りの会話：笑い",
   "cast": [
    "hizen_tadahiro"
   ],
   "title": "昼寝の場所",
   "text": "肥前が縁側に座っていた。眠そうな顔をしているが、庭の小鳥が鳴くたびに目を開けている。",
   "open": [
    "……うるせえな。あいつら、昼寝もしねえのか。"
   ],
   "choices": [
    "静かな部屋を案内する",
    "鳥の方を指して「元気だね」と言う"
   ],
   "replies": [
    [
     "ああ、そっちのがましだな。"
    ],
    [
     "……元気すぎんだよ。"
    ]
   ],
   "outcomes": [
    "肥前は立ち上がって部屋へ移った。ほどなくして静かな寝息が聞こえた。",
    "肥前は鳥の方を一度見てから、腕を組み直した。少しして、鳥の声に構わず眠り始めた。"
   ],
   "effects": [
    {
     "affection": 2
    },
    {
     "trust": 2
    }
   ]
  },
  "cooldown": 36,
  "choices": [
   {
    "text": "静かな部屋を案内する",
    "affection": 2
   },
   {
    "text": "鳥の方を指して「元気だね」と言う",
    "trust": 2
   }
  ]
 },
 {
  "id": "life60_kashu_photo",
  "title": "一枚だけのはず",
  "text": "広間で加州が、撮った写真を一枚ずつ眺めている。",
  "cast": [
   "kashuu_kiyomitsu"
  ],
  "groupScene": {
   "cast": [
    "kashuu_kiyomitsu"
   ]
  },
  "reform": {
   "id": "life60_kashu_photo",
   "cast": [
    "kashuu_kiyomitsu"
   ],
   "place": "hall",
   "title": "一枚だけのはず",
   "text": "広間で加州が、撮った写真を一枚ずつ眺めている。",
   "script": [
    [
     0,
     "んー、こっちも悪くないな。"
    ],
    [
     null,
     "似た構図の写真が、指を送るたびに現れる。"
    ],
    [
     0,
     "記念に一枚って思ったんだけどさ。光が違うと全然違うんだよね。"
    ],
    [
     0,
     "主、これとこれ。どっちがいいと思う？"
    ]
   ],
   "branches": [
    [
     "光が柔らかい方を指す。",
     [
      [
       0,
       "あ、やっぱそっち？　色がきれいなんだよね。"
      ]
     ],
     "加州はその写真に印を付けた。選ばれなかった方も、消すつもりはないらしい。"
    ],
    [
     "どちらも残しておこうと答える。",
     [
      [
       0,
       "でしょ？　捨てる理由ないよね。……あー、また増えた。"
      ]
     ],
     "画面には同じ日の記念写真がずらりと並んだ。"
    ],
    [
     "自分も写真を一枚撮ってみる。",
     [
      [
       0,
       "え、今の俺？　ちょっと待って、撮るなら言ってよー。"
      ]
     ],
     "加州は画面をのぞき込み、自然に笑っていた自分の顔を見て、まあいっか、と言った。"
    ]
   ],
   "ending": ""
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "光が柔らかい方を指す。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "どちらも残しておこうと答える。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "自分も写真を一枚撮ってみる。",
    "affection": 2,
    "trust": 1
   }
  ]
 },
 {
  "id": "life60_kashu_cloud",
  "title": "雲の流行",
  "text": "加州が縁側から空を見上げている。",
  "cast": [
   "kashuu_kiyomitsu"
  ],
  "groupScene": {
   "cast": [
    "kashuu_kiyomitsu"
   ]
  },
  "reform": {
   "id": "life60_kashu_cloud",
   "cast": [
    "kashuu_kiyomitsu"
   ],
   "place": "veranda",
   "title": "雲の流行",
   "text": "加州が縁側から空を見上げている。",
   "script": [
    [
     0,
     "あの雲、なんか凝った髪飾りみたいじゃない？"
    ],
    [
     null,
     "風が吹いて雲の端がほどける。"
    ],
    [
     0,
     "……あ、もう流行終わっちゃった。"
    ],
    [
     0,
     "次の新作、来ないかなー。"
    ]
   ],
   "branches": [],
   "ending": "加州は次の雲を待ちながら、足をぶらぶらさせていた。",
   "mood": "gentle"
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_kasen_riddle",
  "title": "雅ななぞなぞ",
  "text": "広間で歌仙が、宛名のない一枚の紙を読んで難しい顔をしている。紙は古いなぞなぞの本に挟まっていた。",
  "cast": [
   "kasen_kanesada"
  ],
  "groupScene": {
   "cast": [
    "kasen_kanesada"
   ]
  },
  "reform": {
   "id": "life60_kasen_riddle",
   "cast": [
    "kasen_kanesada"
   ],
   "place": "hall",
   "title": "雅ななぞなぞ",
   "text": "広間で歌仙が、宛名のない一枚の紙を読んで難しい顔をしている。紙は古いなぞなぞの本に挟まっていた。",
   "script": [
    [
     0,
     "月も星もあるのに、空ではない……か。"
    ],
    [
     0,
     "どうも答えが詩的すぎる。"
    ],
    [
     null,
     "紙の裏には「茶碗の柄」と小さく書いてあった。"
    ],
    [
     0,
     "おや、手紙ではなく出題だったのか。君もひとつ、問題を出してみないか。"
    ]
   ],
   "branches": [
    [
     "「朝夕は長く、昼には短くなるものは？」と出題する。",
     [
      [
       0,
       "影だね。うん、こちらの方が筋が通っている。"
      ]
     ],
     "歌仙は満足げに本を閉じ、今度は自分も問題を考え始めた。"
    ],
    [
     "答えの「茶碗の柄」に意外性があると伝える。",
     [
      [
       0,
       "そういう楽しみ方もあるか。……ならば負けてはいられないね。"
      ]
     ],
     "歌仙は手元の扇を眺め、難しそうななぞなぞをひとつ思いついた。"
    ],
    [
     "本を借りて一緒に次の問題を読む。",
     [
      [
       0,
       "次の問題は裏を見ずに考えてみよう。"
      ]
     ],
     "二人で答えを考えた。正解にたどり着くより、見当違いの答えを言い合う時間の方が長かった。"
    ]
   ],
   "ending": ""
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "「朝夕は長く、昼には短くなるものは？」と出題する。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "答えの「茶碗の柄」に意外性があると伝える。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "本を借りて一緒に次の問題を読む。",
    "affection": 2,
    "trust": 1
   }
  ]
 },
 {
  "id": "life60_kasen_bird",
  "title": "名も知らぬ歌い手",
  "text": "庭の木々の間に、昨日まで気づかなかった鳥の声がする。歌仙は花の様子を眺めに来たところだった。",
  "cast": [
   "kasen_kanesada"
  ],
  "groupScene": {
   "cast": [
    "kasen_kanesada"
   ]
  },
  "reform": {
   "id": "life60_kasen_bird",
   "cast": [
    "kasen_kanesada"
   ],
   "place": "garden",
   "title": "名も知らぬ歌い手",
   "text": "庭の木々の間に、昨日まで気づかなかった鳥の声がする。歌仙は花の様子を眺めに来たところだった。",
   "script": [
    [
     0,
     "庭の便りは、花だけじゃないらしいね。"
    ],
    [
     null,
     "歌仙がそっと近づくと、鳴き声がぴたりと止んだ。"
    ],
    [
     0,
     "おや。聴衆はお断りかい。"
    ],
    [
     null,
     "離れてみると、また鳴き始めた。"
    ],
    [
     0,
     "なかなか気難しい歌い手だ。こちらが席を選ばなくちゃならないね。"
    ]
   ],
   "branches": [],
   "ending": "歌仙は花を眺められるところに腰を下ろした。姿の見えない歌い手のおかげで、庭に出る楽しみが一つ増えた。",
   "mood": "gentle"
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_mutsu_radio",
  "title": "向こうから聞こえる声",
  "text": "陸奥守が小さなラジオのつまみを回している。",
  "cast": [
   "mutsunokami_yoshiyuki"
  ],
  "groupScene": {
   "cast": [
    "mutsunokami_yoshiyuki"
   ]
  },
  "reform": {
   "id": "life60_mutsu_radio",
   "cast": [
    "mutsunokami_yoshiyuki"
   ],
   "place": "hall",
   "title": "向こうから聞こえる声",
   "text": "陸奥守が小さなラジオのつまみを回している。",
   "script": [
    [
     0,
     "おお、こっちは音楽じゃ！"
    ],
    [
     null,
     "少し回すと、今度は落ち着いた声で天気予報が始まった。"
    ],
    [
     0,
     "向こうの空のことまで分かるがか。便利なもんぜよ。"
    ],
    [
     0,
     "おんし、次は何が聞こえると思う？"
    ]
   ],
   "branches": [
    [
     "音楽の局に戻してもらう。",
     [
      [
       0,
       "えいのう。知らん曲でも、調子は取れるぜよ。"
      ]
     ],
     "陸奥守は膝で拍子を取った。曲が終わる頃には、二人とも同じ調子で手を動かしていた。"
    ],
    [
     "知らない局を探してみたいと答える。",
     [
      [
       0,
       "そうこなくっちゃ！　まだまだ向こうに何かありそうじゃ。"
      ]
     ],
     "雑音の合間に海外の放送が聞こえた。陸奥守は意味が分からなくても楽しそうだった。"
    ],
    [
     "天気予報を最後まで聞く。",
     [
      [
       0,
       "ほう、明日は晴れか。なら庭でも歩くかのう。"
      ]
     ],
     "陸奥守はラジオを切る前に、もう一度明日の天気を確かめた。"
    ]
   ],
   "ending": ""
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "音楽の局に戻してもらう。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "知らない局を探してみたいと答える。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "天気予報を最後まで聞く。",
    "affection": 2,
    "trust": 1
   }
  ]
 },
 {
  "id": "life60_mutsu_shadow",
  "title": "長い影",
  "text": "夕暮れの庭で、陸奥守が地面に伸びた自分の影を眺めている。",
  "cast": [
   "mutsunokami_yoshiyuki"
  ],
  "groupScene": {
   "cast": [
    "mutsunokami_yoshiyuki"
   ]
  },
  "reform": {
   "id": "life60_mutsu_shadow",
   "cast": [
    "mutsunokami_yoshiyuki"
   ],
   "place": "garden",
   "title": "長い影",
   "text": "夕暮れの庭で、陸奥守が地面に伸びた自分の影を眺めている。",
   "script": [
    [
     0,
     "見い、今日はえらい背が高いぜよ。"
    ],
    [
     null,
     "腕を広げると、影も大きく腕を広げた。"
    ],
    [
     0,
     "おお、こりゃあ塀まで届くかもしれん！"
    ],
    [
     null,
     "一歩進んでみるが、影の先は塀の手前で途切れた。"
    ],
    [
     0,
     "はは、もうちっと日が沈むまで待つか。"
    ]
   ],
   "branches": [],
   "ending": "日が沈むにつれて、影は庭の薄闇に溶けていった。陸奥守は惜しそうに笑い、空を見上げた。",
   "mood": "gentle"
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_kunihiro_origami",
  "title": "折り紙の正体",
  "text": "山姥切国広が、折り紙の見本を見ながら何かを折っている。",
  "cast": [
   "yamanbagiri_kunihiro"
  ],
  "groupScene": {
   "cast": [
    "yamanbagiri_kunihiro"
   ]
  },
  "reform": {
   "id": "life60_kunihiro_origami",
   "cast": [
    "yamanbagiri_kunihiro"
   ],
   "place": "hall",
   "title": "折り紙の正体",
   "text": "山姥切国広が、折り紙の見本を見ながら何かを折っている。",
   "script": [
    [
     0,
     "……鶴だ。"
    ],
    [
     null,
     "机の上の作品は、首が少し短く、翼が丸い。"
    ],
    [
     0,
     "見本と違うのは分かってる。"
    ],
    [
     0,
     "だが、これはこれで鳥に見えるだろう。"
    ]
   ],
   "branches": [
    [
     "「丸くてかわいい鳥だね」と感想を伝える。",
     [
      [
       0,
       "……そうか。鳥に見えるなら、まあいい。"
      ]
     ],
     "国広はその鳥を窓辺に置いた。見本の鶴よりも、ずっと丸い影を落としていた。"
    ],
    [
     "隣で自分も折ってみる。",
     [
      [
       0,
       "そこは逆だ。……いや、俺も間違えたところだが。"
      ]
     ],
     "完成した二羽は、どちらも見本とは少し違う。国広は並べて置き、どこか納得した様子だった。"
    ],
    [
     "別の色の折り紙を差し出す。",
     [
      [
       0,
       "もう一羽か。今度は見本を見ずに折ってみる。"
      ]
     ],
     "国広が折った二羽目は、最初よりも少し長い首をしていた。"
    ]
   ],
   "ending": ""
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "「丸くてかわいい鳥だね」と感想を伝える。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "隣で自分も折ってみる。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "別の色の折り紙を差し出す。",
    "affection": 2,
    "trust": 1
   }
  ]
 },
 {
  "id": "life60_kunihiro_rain",
  "title": "雨の数え方",
  "text": "急な雨に、山姥切国広は干していた布を取り込んだ。縁側の端で雨脚が弱まるのを待っている。",
  "cast": [
   "yamanbagiri_kunihiro"
  ],
  "groupScene": {
   "cast": [
    "yamanbagiri_kunihiro"
   ]
  },
  "reform": {
   "id": "life60_kunihiro_rain",
   "cast": [
    "yamanbagiri_kunihiro"
   ],
   "place": "veranda",
   "title": "雨の数え方",
   "text": "急な雨に、山姥切国広は干していた布を取り込んだ。縁側の端で雨脚が弱まるのを待っている。",
   "script": [
    [
     null,
     "軒から落ちる水滴のうち、一つだけが妙に大きい。"
    ],
    [
     0,
     "……また外れた。"
    ],
    [
     null,
     "どうやら次にどこから落ちるか予想していたらしい。"
    ],
    [
     0,
     "今度は右だ。"
    ],
    [
     null,
     "ぽたり、と左側で音がした。"
    ],
    [
     0,
     "……もういい。布は無事なんだからな。"
    ]
   ],
   "branches": [],
   "ending": "しばらくして立ち上がった国広は、最後の一滴だけ右から落ちたことには気づかなかった。"
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_honey_music",
  "title": "音の奥行き",
  "text": "蜂須賀が蓄音機のような形をした音楽プレーヤーを眺めている。",
  "cast": [
   "hachisuka_kotetsu"
  ],
  "groupScene": {
   "cast": [
    "hachisuka_kotetsu"
   ]
  },
  "reform": {
   "id": "life60_honey_music",
   "cast": [
    "hachisuka_kotetsu"
   ],
   "place": "hall",
   "title": "音の奥行き",
   "text": "蜂須賀が蓄音機のような形をした音楽プレーヤーを眺めている。",
   "script": [
    [
     0,
     "見た目が昔風でも、仕組みは今のものなのか。"
    ],
    [
     null,
     "再生すると、軽やかな曲が広間に流れた。"
    ],
    [
     0,
     "いい音だ。……おや、次の曲はずいぶん賑やかだね。"
    ],
    [
     0,
     "主はどんな曲を好むんだい？"
    ]
   ],
   "branches": [
    [
     "静かな曲を選んで聴く。",
     [
      [
       0,
       "なるほど。細かな音までよく聞こえるね。"
      ]
     ],
     "蜂須賀は目を閉じ、曲が終わるまで静かに耳を傾けた。"
    ],
    [
     "賑やかな曲のまま楽しむ。",
     [
      [
       0,
       "はは、そうか。では今日はこの調子でいこう。"
      ]
     ],
     "いつの間にか蜂須賀の指が曲に合わせて動いていた。"
    ],
    [
     "蜂須賀のお気に入りを聞かせてほしいと頼む。",
     [
      [
       0,
       "いいとも。選ぶとなると、少し迷うな。"
      ]
     ],
     "蜂須賀は何曲か聴き比べ、ようやく一曲に決めた。"
    ]
   ],
   "ending": ""
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "静かな曲を選んで聴く。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "賑やかな曲のまま楽しむ。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "蜂須賀のお気に入りを聞かせてほしいと頼む。",
    "affection": 2,
    "trust": 1
   }
  ]
 },
 {
  "id": "life60_honey_light",
  "title": "庭の宝石",
  "text": "雨上がりの庭で蜂須賀が、葉に残った水滴を見て足を止めた。",
  "cast": [
   "hachisuka_kotetsu"
  ],
  "groupScene": {
   "cast": [
    "hachisuka_kotetsu"
   ]
  },
  "reform": {
   "id": "life60_honey_light",
   "cast": [
    "hachisuka_kotetsu"
   ],
   "place": "garden",
   "title": "庭の宝石",
   "text": "雨上がりの庭で蜂須賀が、葉に残った水滴を見て足を止めた。",
   "script": [
    [
     0,
     "この光り方は見事だな。"
    ],
    [
     null,
     "水滴の中に、逆さになった空が映っている。"
    ],
    [
     0,
     "……なるほど、空まで映るのか。"
    ],
    [
     null,
     "葉が風に揺れ、水滴がころりと落ちた。"
    ],
    [
     0,
     "ああ。長く眺めさせてはくれないらしい。"
    ]
   ],
   "branches": [],
   "ending": "蜂須賀は次の葉に目を移した。雨上がりの庭には、まだいくつも小さな輝きが残っていた。",
   "mood": "gentle"
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_hizen_book",
  "title": "あと一頁",
  "text": "書庫で棚から滑り落ちた本を拾っていた肥前が、一冊だけ持って縁側に来た。いつの間にか読みふけっている。",
  "cast": [
   "hizen_tadahiro"
  ],
  "groupScene": {
   "cast": [
    "hizen_tadahiro"
   ]
  },
  "reform": {
   "id": "life60_hizen_book",
   "cast": [
    "hizen_tadahiro"
   ],
   "place": "veranda",
   "title": "あと一頁",
   "text": "書庫で棚から滑り落ちた本を拾っていた肥前が、一冊だけ持って縁側に来た。いつの間にか読みふけっている。",
   "script": [
    [
     0,
     "……あんたの本か？"
    ],
    [
     null,
     "肥前が本を閉じかけ、指を頁に挟んだまま手を止める。"
    ],
    [
     0,
     "こいつ、逃げりゃ済むのに何で戻ってきたんだよ。"
    ],
    [
     0,
     "……先は言うなよ。"
    ]
   ],
   "branches": [
    [
     "「続き、読んでいいよ」と本を譲る。",
     [
      [
       0,
       "ん。……借りるぞ。"
      ]
     ],
     "夕方に本が返ってきた。感想は聞けなかったが、栞は最後の頁に挟まっていた。"
    ],
    [
     "自分も同じ場面が気になったと話す。",
     [
      [
       0,
       "だよな。……最後まで読まねぇと分かんねぇか。"
      ]
     ],
     "肥前は頁をめくった。しばらくして、納得したような短い声が聞こえた。"
    ],
    [
     "自分も本を一冊持ってきて隣に座る。",
     [
      [
       0,
       "そっちも読むのか。……静かにしろよ。"
      ]
     ],
     "二人とも本を開いた。時折、頁をめくる音だけが重なった。"
    ]
   ],
   "ending": ""
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "「続き、読んでいいよ」と本を譲る。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "自分も同じ場面が気になったと話す。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "自分も本を一冊持ってきて隣に座る。",
    "affection": 2,
    "trust": 1
   }
  ]
 },
 {
  "id": "life60_pair_stone",
  "title": "立派な石",
  "text": "大包平が庭先で拾った石を眺めている。鶯丸が足を止めた。",
  "cast": [
   "uguisumaru",
   "ookanehira"
  ],
  "groupScene": {
   "cast": [
    "uguisumaru",
    "ookanehira"
   ]
  },
  "reform": {
   "id": "life60_pair_stone",
   "cast": [
    "uguisumaru",
    "ookanehira"
   ],
   "place": "garden",
   "title": "立派な石",
   "text": "大包平が庭先で拾った石を眺めている。鶯丸が足を止めた。",
   "script": [
    [
     1,
     "どうだ、この形！　見事なものだろう！"
    ],
    [
     0,
     "ほう。ずいぶん偉そうな石だな。"
    ],
    [
     1,
     "風格があると言え！"
    ],
    [
     0,
     "では、隣に立ってみてくれ。"
    ],
    [
     1,
     "む？　こうか？"
    ],
    [
     0,
     "……はは。"
    ],
    [
     1,
     "何がおかしい！"
    ]
   ],
   "branches": [
    [
     "「大包平に似ているね」と感想を伝える。",
     [
      [
       1,
       "どこがだ！　俺の方が堂々としている！"
      ],
      [
       0,
       "そうだな。石の方が静かだ。"
      ]
     ],
     "大包平は言い返そうとして、石と鶯丸を交互に見た。"
    ],
    [
     "隣に小さな石を置いてみる。",
     [
      [
       1,
       "……それは何だ。"
      ],
      [
       0,
       "おや、俺か？　ずいぶん小さいな。"
      ]
     ],
     "大包平は二つの石を眺め、小さな方の向きを直した。"
    ],
    [
     "二振りのやり取りを黙って聞く。",
     [
      [
       1,
       "おい鶯丸、いつまで笑っている！"
      ],
      [
       0,
       "いや、なかなか立派な石だと思ってな。"
      ]
     ],
     "翌日もその石は庭の隅に置かれていた。"
    ]
   ],
   "ending": ""
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "「大包平に似ているね」と感想を伝える。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "隣に小さな石を置いてみる。",
    "affection": 2,
    "trust": 1
   },
   {
    "text": "二振りのやり取りを黙って聞く。",
    "affection": 2,
    "trust": 1
   }
  ]
 },
 {
  "id": "life60_pair_cat",
  "title": "昼下がりの攻防",
  "text": "縁側に座った南泉が、外した木の組み合わせパズルを前に考え込んでいる。",
  "cast": [
   "nansen_ichimonji",
   "himetsuru_ichimonji"
  ],
  "groupScene": {
   "cast": [
    "nansen_ichimonji",
    "himetsuru_ichimonji"
   ]
  },
  "reform": {
   "id": "life60_pair_cat",
   "cast": [
    "nansen_ichimonji",
    "himetsuru_ichimonji"
   ],
   "place": "veranda",
   "title": "昼下がりの攻防",
   "text": "縁側に座った南泉が、外した木の組み合わせパズルを前に考え込んでいる。",
   "script": [
    [
     null,
     "南泉は木片を一つずつ置き直している。"
    ],
    [
     1,
     "……南君。おれ、組み方、見てたけど。聞く？"
    ],
    [
     0,
     "いらねえ！　自分で戻せるっての……にゃ！"
    ],
    [
     1,
     "ふーん。"
    ],
    [
     null,
     "姫鶴はすっと立ち上がり、廊下へ戻っていった。"
    ]
   ],
   "branches": [],
   "ending": "足音が遠ざかると、南泉は木片を裏返した。ぴたりとはまる形を見つけ、満足げに残りを並べた。"
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_group_breakfast",
  "title": "朝一番の顔",
  "text": "広間に朝食が並ぶ。燭台切は一皿だけ布をかぶせて持ってきた。",
  "cast": [
   "shokudaikiri_mitsutada",
   "tsurumaru_kuninaga"
  ],
  "groupScene": {
   "cast": [
    "shokudaikiri_mitsutada",
    "tsurumaru_kuninaga"
   ]
  },
  "reform": {
   "id": "life60_group_breakfast",
   "cast": [
    "shokudaikiri_mitsutada",
    "tsurumaru_kuninaga"
   ],
   "place": "hall",
   "title": "朝一番の顔",
   "text": "広間に朝食が並ぶ。燭台切は一皿だけ布をかぶせて持ってきた。",
   "script": [
    [
     0,
     "おはよう。今日は畑の野菜がたくさん採れたんだ。"
    ],
    [
     1,
     "おっ、その皿だけ秘密か？"
    ],
    [
     0,
     "ほら、面白い形の大根があったんだよ。"
    ],
    [
     null,
     "布の下には、二股に分かれた大根が立っているように飾られていた。"
    ],
    [
     1,
     "ははっ、今にも歩き出しそうだな！"
    ],
    [
     0,
     "ふふ、煮てある方はちゃんと食べやすく切ったよ。"
    ],
    [
     1,
     "そいつは残念。こっちは一日飾っておきたいな。"
    ]
   ],
   "branches": [],
   "ending": "鶴丸は大根の立ち姿を真似してから席についた。朝食の皿には、食べやすく切った大根が並んでいた。"
  },
  "cooldown": 24,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_go1",
  "title": "一局目",
  "text": "三日月と鶯丸が広間で将棋盤を挟んでいる。",
  "cast": [
   "mikazuki_munechika",
   "uguisumaru"
  ],
  "groupScene": {
   "cast": [
    "mikazuki_munechika",
    "uguisumaru"
   ]
  },
  "reform": {
   "id": "life60_go1",
   "cast": [
    "mikazuki_munechika",
    "uguisumaru"
   ],
   "place": "hall",
   "title": "一局目",
   "text": "三日月と鶯丸が広間で将棋盤を挟んでいる。",
   "script": [
    [
     0,
     "さて、どこに置こうか。"
    ],
    [
     1,
     "ゆっくり考えるといい。"
    ],
    [
     null,
     "しばらくして、三日月が一枚の駒を進めた。"
    ],
    [
     1,
     "ほう。では、俺も考えるか。"
    ],
    [
     null,
     "それきり二振りとも動かなくなった。"
    ],
    [
     0,
     "ははは、茶にするか。"
    ]
   ],
   "branches": [],
   "ending": "夕方になっても盤の駒はほとんど動いていなかった。勝負はそのまま次の機会に持ち越された。",
   "series": "shogi",
   "step": 1
  },
  "cooldown": 0,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_go2",
  "title": "観戦席の誕生",
  "text": "以前の勝負の続きを指す三日月と鶯丸のそばに、大包平が立っている。三振りの持ち寄った茶と、政府から届いた季節の菓子もある。",
  "cast": [
   "mikazuki_munechika",
   "uguisumaru",
   "ookanehira"
  ],
  "groupScene": {
   "cast": [
    "mikazuki_munechika",
    "uguisumaru",
    "ookanehira"
   ]
  },
  "reform": {
   "id": "life60_go2",
   "cast": [
    "mikazuki_munechika",
    "uguisumaru",
    "ookanehira"
   ],
   "place": "hall",
   "title": "観戦席の誕生",
   "text": "以前の勝負の続きを指す三日月と鶯丸のそばに、大包平が立っている。三振りの持ち寄った茶と、政府から届いた季節の菓子もある。",
   "script": [
    [
     2,
     "おい！　それではいつまで経っても勝負がつかんぞ！"
    ],
    [
     0,
     "そう急くな。"
    ],
    [
     1,
     "大包平も一局どうだ？"
    ],
    [
     2,
     "ふん、見ていろ。俺ならすぐに決着をつけてやる！"
    ],
    [
     null,
     "鶯丸が席を譲り、盤を並べ直した。しばらくして、大包平が腕を組む。"
    ],
    [
     2,
     "……む。"
    ],
    [
     1,
     "茶でも淹れるか。……おや、菓子がないな。"
    ],
    [
     0,
     "はっはっは。待っている間にいただいたぞ。"
    ],
    [
     2,
     "俺の分までか！？"
    ],
    [
     1,
     "さて、次は菓子の取り分を決めてから始めるとするか。"
    ]
   ],
   "branches": [],
   "ending": "広間に新しい観戦席ができた。その日、大包平は最後まで盤の前を離れなかった。次の対局には、自分の分の菓子を持参することにした。",
   "series": "shogi",
   "step": 2,
   "delay": 6
  },
  "cooldown": 0,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_cat1",
  "title": "庭のお客",
  "text": "庭の塀の上に猫が一匹いる。大倶利伽羅のそばで鶴丸が足を止めた。",
  "cast": [
   "ookurikara",
   "tsurumaru_kuninaga"
  ],
  "groupScene": {
   "cast": [
    "ookurikara",
    "tsurumaru_kuninaga"
   ]
  },
  "reform": {
   "id": "life60_cat1",
   "cast": [
    "ookurikara",
    "tsurumaru_kuninaga"
   ],
   "place": "garden",
   "title": "庭のお客",
   "text": "庭の塀の上に猫が一匹いる。大倶利伽羅のそばで鶴丸が足を止めた。",
   "script": [
    [
     1,
     "おや、客が来てるじゃないか。"
    ],
    [
     0,
     "……勝手に来ただけだ。"
    ],
    [
     null,
     "猫は塀を下り、少し離れた場所に座った。"
    ],
    [
     1,
     "なら、席は空けておいてやろうか。"
    ],
    [
     0,
     "好きにしろ。"
    ],
    [
     null,
     "鶴丸が声を立てずに後ろへ下がる。猫はその場で目を細めた。"
    ]
   ],
   "branches": [],
   "ending": "猫はひと休みすると塀の向こうへ帰っていった。庭には、また来てもよさそうな静けさが残った。",
   "series": "gardenCat",
   "step": 1,
   "mood": "gentle"
  },
  "cooldown": 0,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "life60_cat2",
  "title": "また来た客",
  "text": "以前庭を訪れた猫に似た猫が、今日も塀の上にいる。",
  "cast": [
   "ookurikara",
   "tsurumaru_kuninaga"
  ],
  "groupScene": {
   "cast": [
    "ookurikara",
    "tsurumaru_kuninaga"
   ]
  },
  "reform": {
   "id": "life60_cat2",
   "cast": [
    "ookurikara",
    "tsurumaru_kuninaga"
   ],
   "place": "garden",
   "title": "また来た客",
   "text": "以前庭を訪れた猫に似た猫が、今日も塀の上にいる。",
   "script": [
    [
     1,
     "お、また来たのか？"
    ],
    [
     0,
     "……同じかどうかは分からん。"
    ],
    [
     1,
     "そりゃそうだ。名乗ってもらうわけにもいかないしな。"
    ],
    [
     null,
     "猫は塀の上で伸びをして、くるりと背を向けた。"
    ],
    [
     0,
     "……騒ぐと逃げるぞ。"
    ],
    [
     1,
     "おっと。では、静かにお迎えするとしよう。"
    ]
   ],
   "branches": [],
   "ending": "二振りは声を潜めて庭を眺めた。猫はしばらくそこに座り、気が済むと姿を消した。",
   "series": "gardenCat",
   "step": 2,
   "delay": 6,
   "mood": "gentle"
  },
  "cooldown": 0,
  "choices": [
   {
    "text": "見守った"
   }
  ]
 },
 {
  "id": "shared85_kitchen",
  "title": "菓子の模様",
  "text": "厨で同じ模様の菓子が並んでいる。ひとつだけ模様が反対向きに押されていた。",
  "sharedPlace": "kitchen",
  "optionalPair": true,
  "sharedVoices": {
   "kashuu_kiyomitsu": [
    "あれ、一個だけ模様が逆。これはこれで可愛くない？",
    "でしょ。ほかと違うのもアリだよね。",
    "じゃ、向きも見てから並べよっか。",
    "どれからなくなるか気になるね。"
   ],
   "kasen_kanesada": [
    "おや、型の向きがひとつ違ったようだね。",
    "意図せぬ趣もあるものだね。",
    "次は並べ方にも心を配ろう。",
    "取り合わせがよく見えるように皿を選ぼうか。"
   ],
   "hizen_tadahiro": [
    "……模様が逆でも味は変わんねえだろ。",
    "食えるんだから、それでいい。",
    "ま、次は気をつけりゃいいな。",
    "おれはどっちでもいい。早く食おうぜ。"
   ],
   "shokudaikiri_mitsutada": [
    "あ、ひとつだけ逆向きだ。盛り付けで活かせるかな。",
    "いいね、変化があると皿も映えるよ。",
    "うん、次は型を並べてから始めよう。",
    "みんなが選べるようにしておこうか。"
   ],
   "goke_kanemitsu": [
    "あっ、ここだけ向きが違うよ！　面白いね。",
    "いいじゃん、当たりみたいだ。",
    "次はみんなで向きを見ようよ。",
    "どれが人気か聞いてみよっか。"
   ],
   "uguisumaru": [
    "うむ、模様の向きが少々違うな。茶に合えばよいが。",
    "ひとつ違うのも悪くない。",
    "まあ、次には揃うだろう。",
    "ゆるりと選べばよいさ。"
   ],
   "ookurikara": [
    "……一つだけ逆だな。",
    "味まで変わるわけじゃない。",
    "次に押す時に見ればいい。",
    "好きなのを取ればいい。"
   ],
   "ookanehira": [
    "む、出来上がりに差があるぞ！",
    "なるほど、違う模様も見事だな！",
    "次こそ全部揃えてみせよう。",
    "どの模様が一番か、見ものだな。"
   ],
   "mutsunokami_yoshiyuki": [
    "おお、一つだけ逆向きじゃ。目立つのう！",
    "こりゃ面白い。当たりの菓子みたいじゃな。",
    "型の印を見ちょこう。",
    "好きな方を取ればえい。"
   ],
   "yamanbagiri_kunihiro": [
    "……ここだけ向きが違うな。",
    "模様が違っても菓子は菓子だ。",
    "型の印を見れば分かるか。",
    "俺は最後でいい。みんなに選んでもらえ。"
   ],
   "hachisuka_kotetsu": [
    "おや、模様が反対だね。押す向きが違ったのかな。",
    "皿に並べてみると案外きれいだね。",
    "目印を揃えるとよさそうだ。",
    "選べるように置いておこうか。"
   ],
   "jikkyuu_mitsutada": [
    "あれ、一つだけ模様が逆だね。",
    "皿に残しておくのも面白いね。",
    "型に目印があるか見ようか。",
    "好きな方を選べるといいね。"
   ],
   "sasanuki": [
    "お、一つだけ逆じゃん。",
    "こいつは迷子かな。",
    "次は型の目印を見とこうか。",
    "さ、好きなの取ってよ。"
   ],
   "mikazuki_munechika": [
    "ほう、一つだけ違う模様か。",
    "はは、違っていてもよいな。",
    "次は型の向きを覚えておくか。",
    "俺は残ったものをいただこう。"
   ],
   "himetsuru_ichimonji": [
    "ん、一個だけ逆。",
    "そのままでいいじゃん。",
    "次は印見とこ。",
    "ん、逆のやつも選べるようにしよ。"
   ],
   "souza_samonji": [
    "おや、一つだけ模様が逆ですね。",
    "ええ、違うものがあってもよいでしょう。",
    "次は押す前に確かめればよいのです。",
    "選ぶ人に任せましょう。"
   ]
  },
  "cooldown": 18,
  "choices": [
   {
    "text": "反対の模様も面白いと言う",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   },
   {
    "text": "次は型の向きを揃えようと提案する",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   },
   {
    "text": "皆が好きな模様を選べるように並べる",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   }
  ],
  "sharedEnds": [
   "反対向きの模様もそのまま残した。どちらが先になくなるか、皆で楽しみにした。",
   "型の向きを確かめ直した。次に作る菓子は模様が揃いそうだ。",
   "菓子を皿に並べ、好きな模様を選べるようにした。"
  ],
  "sharedSecond": {
   "kashuu_kiyomitsu": "よく見たら、向きが違うのはこの一個だけだね。",
   "kasen_kanesada": "向きが違っても、きれいに焼けているね。",
   "hizen_tadahiro": "冷める前に食えばいいだろ。",
   "shokudaikiri_mitsutada": "皿の端に置いたら目立つかな。",
   "goke_kanemitsu": "みんな気づくかな？",
   "uguisumaru": "茶を淹れる間に、なくなっていそうだな。",
   "ookurikara": "……味は同じだ。",
   "ookanehira": "む、ひとつだけ目立っているな。",
   "mutsunokami_yoshiyuki": "並べたらすぐ分かるのう。",
   "yamanbagiri_kunihiro": "目立つな、一つだけ。",
   "hachisuka_kotetsu": "焼き上がりはきれいだね。",
   "jikkyuu_mitsutada": "模様の元になったものは何だろう。",
   "sasanuki": "これだけ向かい風だったのかな。",
   "mikazuki_munechika": "一つずつ眺めると面白いものだ。",
   "himetsuru_ichimonji": "並べると目立つねぇ。",
   "souza_samonji": "焼き上がりには問題なさそうですね。"
  },
  "sharedSecondReplies": {
   "kashuu_kiyomitsu": [
    "じゃあ、この一個は目立つ場所に置こっか。",
    "型の目印も見とこうね。",
    "俺はこっちの向きがいいな。"
   ],
   "kasen_kanesada": [
    "皿の上でよいアクセントになりそうだ。",
    "型の目印も覚えておこう。",
    "同じ模様ばかりでないのもいいね。"
   ],
   "hizen_tadahiro": [
    "……なら残しとけ。",
    "冷める前に食えよ。",
    "数が足りりゃいい。"
   ],
   "shokudaikiri_mitsutada": [
    "逆の模様も盛り付けに活かせそうだね。",
    "型の印を見ておくよ。",
    "皿を分けると選びやすいかな。"
   ],
   "goke_kanemitsu": [
    "ふふ、誰が気づくか楽しみ！",
    "次はボクも見てるね！",
    "こっちも人気出そうだね！"
   ],
   "uguisumaru": [
    "菓子の味は変わらんだろう。",
    "まあ、次の楽しみだな。",
    "俺は茶に合うものをいただこう。"
   ],
   "ookurikara": [
    "……そのままでいい。",
    "ああ。",
    "……俺は残った方でいい。"
   ],
   "ookanehira": [
    "一つだけ違うのもなかなか目を引くぞ。",
    "うむ、次は仕上がりも揃えよう。",
    "さて、どれが選ばれるか。"
   ],
   "mutsunokami_yoshiyuki": [
    "当たりみたいじゃな。",
    "次は向きも確かめるぜよ。",
    "どっちが先になくなるかのう。"
   ],
   "yamanbagiri_kunihiro": [
    "わざわざ隠すことはない。",
    "ああ、次は揃うだろう。",
    "好きな方を選べばいい。"
   ],
   "hachisuka_kotetsu": [
    "これも味わいの一つかな。",
    "型も手入れしておこう。",
    "どちらも良い仕上がりだ。"
   ],
   "jikkyuu_mitsutada": [
    "違う向きも覚えておこう。",
    "次に作るとき役立つね。",
    "お茶も用意しようか。"
   ],
   "sasanuki": [
    "おもしろいね、こういうの。",
    "次は同じ向きで並ぶかな。",
    "オレはどっちでもいいよ。"
   ],
   "mikazuki_munechika": [
    "うむ、これも趣がある。",
    "なに、次の楽しみだ。",
    "茶をいただくとしよう。"
   ],
   "himetsuru_ichimonji": [
    "ん、悪くない。",
    "そ。覚えとこ。",
    "おれは残ったのでいいよ。"
   ],
   "souza_samonji": [
    "無理に揃えることもないでしょう。",
    "目印があれば迷いませんね。",
    "どちらを好むか、人それぞれでしょうね。"
   ]
  }
 },
 {
  "id": "shared85_veranda",
  "title": "縁側の小さな音",
  "text": "縁側でくつろいでいると、きゅっ、と妙な音がした。音の主は虫ではなく、風が動かした竹のすだれだった。",
  "sharedPlace": "veranda",
  "optionalPair": true,
  "sharedVoices": {
   "yamanbagiri_kunihiro": [
    "……音はするが、何もいないな。すだれか。",
    "……また鳴った。風のせいだな。",
    "ああ。これなら音はしない。",
    "虫かと思った。……違ったな。"
   ],
   "mutsunokami_yoshiyuki": [
    "おや、竹が風に鳴いちゅうのう。",
    "おお、また鳴いたぜよ。",
    "ほう、ちょっと動かしただけで静かになったのう。",
    "小鳥かと思うた。まっこと妙な音じゃ。"
   ],
   "jikkyuu_mitsutada": [
    "どこかで聞いたような音だね。ああ、あのすだれか。",
    "間を置いて鳴るのも面白いね。",
    "少しずらすだけで変わるんだね。",
    "初めは戸の音かと思ったよ。"
   ],
   "sasanuki": [
    "風に合わせて竹が鳴ってるんだねぇ。",
    "間が空くと、次が来るのを待っちゃうね。",
    "これなら風は通るし静かだね。",
    "船のきしむ音に少し似てたな。"
   ],
   "mikazuki_munechika": [
    "おや、妙な声がする。風に揺れるすだれか。",
    "はは、次はいつ鳴くのやら。",
    "うむ、静かな風もよいな。",
    "小さな鳥がいるのかと思ったぞ。"
   ],
   "himetsuru_ichimonji": [
    "……何。あ、すだれ。",
    "ん、また鳴ったね。",
    "ん、音は止まった。風は来るね。",
    "虫かと思った。ちがったね。"
   ],
   "souza_samonji": [
    "何かと思えば、風に揺れる竹でしたか。",
    "規則的には鳴らないのですね。",
    "少し離すだけで静かになるのですか。",
    "鳥の声かと。似ているようで違いましたね。"
   ],
   "kashuu_kiyomitsu": [
    "何の音？　あ、すだれか。",
    "今度はどんな音かな。",
    "これで静かになったね。",
    "俺、戸が鳴ったかと思った。"
   ],
   "kasen_kanesada": [
    "おや、すだれが鳴っていたのか。",
    "風の音にも間があるものだね。",
    "これなら静かに風を楽しめる。",
    "僕は鳥の声かと思ったよ。"
   ],
   "hachisuka_kotetsu": [
    "おや、竹が触れる音だったんだね。",
    "風の強さで音も変わるのかな。",
    "うん、これなら落ち着いて座れる。",
    "俺は戸の音かと思ったよ。"
   ],
   "heshikiri_hasebe": [
    "主、音の原因はすだれのようです。",
    "では、風が吹くのを待ちましょう。",
    "これで音は止みましたね。",
    "俺は戸が軋んだのかと思いました。"
   ],
   "tsurumaru_kuninaga": [
    "おっと、すだれが鳴っていたのか！",
    "次はいつ来るか、待ってみるか。",
    "はは、種明かしの後は静かだな。",
    "俺は小鳥かと思ったぜ。"
   ],
   "tomoegata_naginata": [
    "聞き慣れぬ音だと思ったが、竹か。",
    "うむ、風を待ってみよう。",
    "これなら静かに過ごせるな。",
    "俺は戸が動いたのかと思った。"
   ],
   "imanotsurugi": [
    "あっ、すだれがなっていたんですね！",
    "つぎはいつなるでしょう？",
    "わあ、しずかになりました！",
    "ぼくはとりかとおもいました！"
   ],
   "ichimonji_norimune": [
    "ほう、風が竹を鳴らしておるのか。",
    "さて、次はいつ鳴るかな。",
    "うむ、これで昼寝もできそうだ。",
    "僕は戸の音かと思ったよ。"
   ],
   "nansen_ichimonji": [
    "……虫かと思ったら、すだれの竹が鳴ってたのかよ。",
    "次はいつ鳴るんだ、にゃ。",
    "ふう、静かになったな。",
    "オレは何かいるのかと思ったぜ。"
   ],
   "yamanbagiri_chougi": [
    "すだれの竹が触れ合う音だったのか。",
    "風の強さで変わるか見てみよう。",
    "これで静かになったね。",
    "俺は戸の音だと思ったよ。"
   ],
   "yamatonokami_yasusada": [
    "あれ、すだれの音だったんだ。",
    "次の音、待ってみようか。",
    "うん、静かになったね。",
    "僕は虫の声かと思ったよ。"
   ]
  },
  "cooldown": 18,
  "choices": [
   {
    "text": "風が吹くまで音を待ってみる",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   },
   {
    "text": "すだれの位置を少し直す",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   },
   {
    "text": "何の音だと思ったか尋ねる",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   }
  ],
  "sharedEnds": [
   "風が通るたびに小さな音が鳴った。いつの間にか聞き慣れた音になっていた。",
   "すだれを整えると音が止んだ。風だけが涼しく通り抜けた。",
   "聞こえ方の違いが話題になり、しばらく縁側で過ごした。"
  ],
  "sharedSecond": {
   "yamanbagiri_kunihiro": "……あれが鳴っていたのか。",
   "mutsunokami_yoshiyuki": "ほう、風でそんな音が出るがか。",
   "jikkyuu_mitsutada": "なるほど、竹が触れ合っていたんだね。",
   "sasanuki": "風が止むと音も止むんだねぇ。",
   "mikazuki_munechika": "うむ、音の正体が分かったな。",
   "himetsuru_ichimonji": "ん、竹か。",
   "souza_samonji": "なるほど、姿が見えなかったわけですね。",
   "kashuu_kiyomitsu": "風が吹くたびに鳴るんだ。",
   "kasen_kanesada": "竹が触れる音だったんだね。",
   "hachisuka_kotetsu": "すだれの端が動いているね。",
   "heshikiri_hasebe": "竹が触れ合っているのですね。",
   "tsurumaru_kuninaga": "なるほど、風の仕業か。",
   "tomoegata_naginata": "風で竹が触れ合うのか。",
   "imanotsurugi": "かぜでうごいているんですね！",
   "ichimonji_norimune": "風もなかなか面白い音を立てるなあ。",
   "nansen_ichimonji": "風で動いてやがるな。",
   "yamanbagiri_chougi": "竹同士が触れているね。",
   "yamatonokami_yasusada": "風のたびに動くんだね。"
  },
  "sharedSecondReplies": {
   "yamanbagiri_kunihiro": [
    "……今度は少し間が空いたな。",
    "これなら座っていても気にならない。",
    "最初は戸が鳴ったのかと思った。"
   ],
   "mutsunokami_yoshiyuki": [
    "おお、風の強さで音が変わるのう。",
    "ほう、これで静かじゃ。",
    "わしゃ竹が割れたかと思うたぜよ。"
   ],
   "jikkyuu_mitsutada": [
    "音がする間隔も、風次第なんだね。",
    "これなら風も入ってくるね。",
    "僕は床板の音かと思ったよ。"
   ],
   "sasanuki": [
    "風が来たのが耳でも分かるねぇ。",
    "風通しは変わらないね。",
    "どこか船のきしみに似てたな。"
   ],
   "mikazuki_munechika": [
    "はは、次はなかなか鳴かぬな。",
    "うむ、涼しさはそのままか。",
    "俺は小鳥の声かと思ったぞ。"
   ],
   "himetsuru_ichimonji": [
    "ん、今の、ちょっと高かったね。",
    "ん。静かになった。",
    "戸の音かと思った。"
   ],
   "souza_samonji": [
    "風は同じようには吹かないものですね。",
    "随分と静かになりましたね。",
    "僕は戸の軋みかと思いました。"
   ],
   "kashuu_kiyomitsu": [
    "あ、また鳴った。",
    "座ってる時は静かな方がいいね。",
    "最初は気づかなかったな。"
   ],
   "kasen_kanesada": [
    "今のは少し高い音だ。",
    "風情を損なわずに済んだね。",
    "音だけでは分からないものだね。"
   ],
   "hachisuka_kotetsu": [
    "今度は長く鳴ったね。",
    "風通しはそのままでよかった。",
    "姿が見えないと迷うものだね。"
   ],
   "heshikiri_hasebe": [
    "今、鳴りました。",
    "これなら落ち着いて休めますね。",
    "耳だけでは判断しづらいものです。"
   ],
   "tsurumaru_kuninaga": [
    "おっ、今度は高い音だな。",
    "もう驚かされずに済むな。",
    "耳だけじゃ当てられないもんだな。"
   ],
   "tomoegata_naginata": [
    "今の音は短かったな。",
    "風はよく通るようだ。",
    "原因が分かれば気にならぬな。"
   ],
   "imanotsurugi": [
    "あ、またなりました！",
    "はい、かぜははいってきますね！",
    "おとだけではわかりませんね！"
   ],
   "ichimonji_norimune": [
    "おや、今度は短いな。",
    "静かなのもよいものだ。",
    "聞こえ方が違うのも面白いなあ。"
   ],
   "nansen_ichimonji": [
    "また鳴ったにゃ。",
    "これなら気にせず座れるぜ。",
    "紛らわしい音だよな。"
   ],
   "yamanbagiri_chougi": [
    "今のは長かったな。",
    "風通しを損なわずに済んだ。",
    "音だけでは判別しづらいものだね。"
   ],
   "yamatonokami_yasusada": [
    "あ、今鳴ったね。",
    "これなら昼寝もできそう。",
    "ちょっと紛らわしいね。"
   ]
  }
 },
 {
  "id": "shared85_hall",
  "title": "逆さまの案内札",
  "text": "広間の入口に「休憩中」と書かれた札が掛かっている。上下逆さまに掛けられていて、文字までひっくり返って見える。",
  "sharedPlace": "hall",
  "optionalPair": true,
  "sharedVoices": {
   "hachisuka_kotetsu": [
    "おや、せっかく丁寧に書いた札なのに向きが逆だね。",
    "これで見栄えもよくなったね。",
    "なるほど、読めはするものだね。",
    "気づいたときに伝えればよいだろう。"
   ],
   "tsurumaru_kuninaga": [
    "おっと、休憩の札が逆立ちしてるじゃないか！",
    "はは、これで普通の札に戻ったな。",
    "首を曲げずに読めるかい？　面白いな。",
    "掛けた奴も驚くだろうねえ。"
   ],
   "tomoegata_naginata": [
    "主、札の向きが逆になっている。",
    "うむ。これで迷う者はおるまい。",
    "逆でも文字は変わらぬものだな。",
    "そうしよう。次は気をつけてくれるだろう。"
   ],
   "heshikiri_hasebe": [
    "主、札が逆です。直しておきましょう。",
    "これで問題ございません。",
    "……読めなくはありませんね。",
    "承知しました。掛けた者にも伝えます。"
   ],
   "imanotsurugi": [
    "あるじさま、ふだがさかさまです！",
    "これでよめますね！",
    "ぼくもよんでみます！",
    "おしえてあげましょう！"
   ],
   "ichimonji_norimune": [
    "おや、札まで昼寝の姿勢になっておる。",
    "うむ、しゃんとしたなあ。",
    "はは、逆さの字を読むのも頭の体操だな。",
    "掛けた者にも笑い話として伝えようか。"
   ],
   "nansen_ichimonji": [
    "あ？　札が逆さじゃねえか。",
    "おう、これで読めるな。",
    "……意外と読める、にゃ。",
    "そいつも気づいてなかったんだろうな。"
   ],
   "yamanbagiri_chougi": [
    "字ははっきりしているのに、札が上下逆だね。",
    "これで案内として役に立つ。",
    "読めるが、普通の向きのほうが効率的だね。",
    "次は確認するよう伝えておこう。"
   ],
   "yamatonokami_yasusada": [
    "あれ、休憩中の札、逆さまじゃない？",
    "うん、これでいいね。",
    "少し変な感じだけど読めるね。",
    "そうしよう。きっと気づいてないよ。"
   ],
   "kashuu_kiyomitsu": [
    "あれ、札が逆さまじゃん。",
    "うん、これで普通に読めるね。",
    "首かしげたら読めるかも。",
    "次は気づいてくれるといいね。"
   ],
   "kasen_kanesada": [
    "おや、せっかくの文字が逆さまだね。",
    "うん、これで文字も映える。",
    "読めても、掲げ方には風情が欲しいね。",
    "誰にでも間違いはあるものだ。"
   ],
   "mutsunokami_yoshiyuki": [
    "おお、札が逆さまになっちゅう！",
    "これでよう見えるのう。",
    "はは、案外読めるもんじゃ。",
    "教えちゃれば次は間違わんじゃろ。"
   ],
   "yamanbagiri_kunihiro": [
    "……この札、逆さまだ。",
    "これで読めるな。",
    "読めなくはないが、直した方がいい。",
    "掛けた奴には伝えておこう。"
   ],
   "hizen_tadahiro": [
    "……札、ひっくり返ってんぞ。",
    "ああ、読めるようになったな。",
    "面倒くせえ。直せばいいだろ。",
    "ま、言っとけばいいな。"
   ],
   "shokudaikiri_mitsutada": [
    "あれ、札が逆さまだよ。",
    "うん、これならきちんと見えるね。",
    "読めるけど、やっぱり格好がつかないな。",
    "さりげなく知らせておこうか。"
   ],
   "goke_kanemitsu": [
    "あっ、札の向きが反対だよ！",
    "これでみんなも読めるね！",
    "あはは、意外と読めるね！",
    "次から気をつければいいよね。"
   ],
   "uguisumaru": [
    "おや、札が逆さまか。",
    "うむ、これで読めるな。",
    "まあ、読めなくはないが。",
    "掛けた者にも知らせておくか。"
   ],
   "ookurikara": [
    "……札が逆だ。",
    "ああ。",
    "読めても、案内なら向きは直せ。",
    "……伝えておけばいい。"
   ],
   "ookanehira": [
    "む、札が逆さまだぞ！",
    "うむ、これなら誰でもすぐに読めるぞ！",
    "俺なら逆さでも読めるぞ！",
    "次からは向きにも気を配ってもらおう。"
   ]
  },
  "cooldown": 18,
  "choices": [
   {
    "text": "札を正しい向きに直す",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   },
   {
    "text": "逆さのまま読めるか試す",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   },
   {
    "text": "掛けた者にそっと知らせようと提案する",
    "affection": 2,
    "otherAffection": 1,
    "pair": 2
   }
  ],
  "sharedEnds": [
   "札を正しい向きに直した。これなら通りかかる仲間にも読める。",
   "文字を目で追い、案外読めるものだと話した。最後には札を直しておいた。",
   "札を正しい向きに戻し、掛けた仲間にも事情を伝えた。"
  ],
  "sharedSecond": {
   "hachisuka_kotetsu": "字は丁寧に書かれているのにね。",
   "tsurumaru_kuninaga": "はは、書いた奴は気づいたかな？",
   "tomoegata_naginata": "なるほど、逆さまのままでは紛らわしい。",
   "heshikiri_hasebe": "掛け直せば済みそうです。",
   "imanotsurugi": "くびをかしげたらよめそうです！",
   "ichimonji_norimune": "ふむ、字そのものは立派なんだがねえ。",
   "nansen_ichimonji": "誰だよ、気づかず掛けたの。",
   "yamanbagiri_chougi": "掛けた時に確認しなかったのかな。",
   "yamatonokami_yasusada": "ほんとだ。気づかなかったなあ。",
   "kashuu_kiyomitsu": "字はきれいなのに惜しいね。",
   "kasen_kanesada": "筆の運びは見事なんだがね。",
   "mutsunokami_yoshiyuki": "掛けた時は気づかんかったがか。",
   "yamanbagiri_kunihiro": "書いた文字は悪くない。",
   "hizen_tadahiro": "誰も気づかなかったのかよ。",
   "shokudaikiri_mitsutada": "丁寧に書いた札なのにね。",
   "goke_kanemitsu": "よく見ると字はちゃんとしてるね。",
   "uguisumaru": "茶を持っていたら気づかんかもしれんな。",
   "ookurikara": "掛ける向きを間違えたらしいな。",
   "ookanehira": "文字は立派なんだがな！"
  },
  "sharedSecondReplies": {
   "hachisuka_kotetsu": [
    "うん、これなら読みやすい。",
    "少し首が疲れるね。",
    "次は向きにも気を配ってもらおう。"
   ],
   "tsurumaru_kuninaga": [
    "はは、今度は見慣れた景色だな。",
    "おっと、文字が頭の中で転がるな。",
    "ちょっとした笑い話になるかもな。"
   ],
   "tomoegata_naginata": [
    "うむ、これなら案内の役目を果たせる。",
    "わざわざ逆に読む必要もないがな。",
    "そうしよう。掛けるときに確かめればよい。"
   ],
   "heshikiri_hasebe": [
    "これで休憩の案内も明確です。",
    "読むことはできますが、直すべきでしょう。",
    "こちらからも伝えておきます。"
   ],
   "imanotsurugi": [
    "はい、これならすぐにわかります！",
    "わあ、くびをかしげても、なかなかよめませんね！",
    "つぎはまちがえないといいですね！"
   ],
   "ichimonji_norimune": [
    "うむ、札も落ち着いたな。",
    "はは、字まで逆立ちしとるようだ。",
    "驚かせないようにな。"
   ],
   "nansen_ichimonji": [
    "おう、やっと普通になったな。",
    "ちっ、首が疲れるだろ。",
    "まあ、掛け間違いなら仕方ねえな。"
   ],
   "yamanbagiri_chougi": [
    "これなら本来の案内として使えるね。",
    "読めるが、わざわざ読みにくくすることもない。",
    "次は掛ける時に確かめてもらおう。"
   ],
   "yamatonokami_yasusada": [
    "うん、これでみんなも迷わないね。",
    "ふふ、普段と違う見え方だね。",
    "掛けた時は気づかなかったんだね。"
   ],
   "kashuu_kiyomitsu": [
    "これなら見栄えもいいよ。",
    "ちょっと目が回りそう。",
    "こっそり教えてあげよっか。"
   ],
   "kasen_kanesada": [
    "これで札の役目を果たせる。",
    "面白いが長くは眺めていられないね。",
    "次は向きにも気を配ろう。"
   ],
   "mutsunokami_yoshiyuki": [
    "これなら迷わんのう。",
    "頭まで逆さになりそうぜよ。",
    "笑い話になりそうじゃな。"
   ],
   "yamanbagiri_kunihiro": [
    "ああ、これなら分かる。",
    "わざわざ逆に読むのか。",
    "次は気づくだろう。"
   ],
   "hizen_tadahiro": [
    "これでいいだろ。",
    "首が疲れるぞ。",
    "次は間違えんなってな。"
   ],
   "shokudaikiri_mitsutada": [
    "これなら入口もすっきりしたね。",
    "ふふ、普段と違う読み方だね。",
    "次からは大丈夫だろうね。"
   ],
   "goke_kanemitsu": [
    "うん、ばっちりだね！",
    "首を曲げると読めそう！",
    "一緒に知らせようよ。"
   ],
   "uguisumaru": [
    "さて、腰を下ろすか。",
    "はは、変わった読み方だな。",
    "次は間違えまい。"
   ],
   "ookurikara": [
    "これでいい。",
    "直せば済む話だ。",
    "分かった。"
   ],
   "ookanehira": [
    "よし、これでよい。",
    "ほう、意外と読めるものだ。",
    "掛けた者にも知らせておこう。"
   ]
  },
  "legacyOnly": true
 }
];
window.ANNIVERSARY={
 "title": "本丸の節目",
 "text": "これまでの日々を振り返り、次の年月に向けた方針を考える。",
 "choices": [
  {
   "text": "暮らしを大切にする",
   "unity": 13
  },
  {
   "text": "歴史を守る仕事に励む",
   "experience": 10
  },
  {
   "text": "皆に役割を委ねる",
   "trust": 5,
   "stability": 5
  }
 ]
};
window.EVENT_OUTCOMES={
 "tea": [
  "湯呑みを傾けながら、庭を行き来する小鳥を眺めた。忙しかった午前とは違う時間が流れていた。",
  "声を掛けると、思い思いの湯呑みを持った仲間が集まった。誰かが昨日見た雲の話を始め、笑い声が重なった。",
  "残りの用事を分けて、各自の休憩時間を確保した。縁側へ戻る頃には、急須に新しい茶が用意されていた。"
 ],
 "garden": [
  "皆で手分けして小径を整えた。箒の跡を辿って歩くと、草に隠れていた小さな石が日の光を浴びていた。",
  "庭当番に判断を任せ、必要な道具を揃えた。夕方、当番が整えた小径を案内してくれた。",
  "苗を選んで空いた花壇へ植えた。まだ花の少ない一角だが、新しい葉が伸びる頃を楽しみにできる。"
 ],
 "meal": [
  "皆と食卓を囲んだ。料理の話から旅先で食べたものの話へと移り、膳が空になる頃まで話題は尽きなかった。",
  "次の献立を相談すると、懐かしい味や初めて食べてみたい料理が挙がった。当番は候補を帳面に書き留めた。",
  "当番に料理の感想と礼を伝えた。嬉しそうに頷いた当番は、今日の出汁にはいつもと違う工夫があるのだと教えてくれた。"
 ],
 "health": [
  "急がない用事は延期し、必要な連絡を仲間に託した。審神者は休養の時間を確保した。",
  "政府の支援について連絡し、予定を調整した。返事を待つ間も、審神者は休めるようにした。",
  "今日の予定から無理のない範囲を選び直した。残りは後日へ回し、休憩の時間を設けた。"
 ],
 "illness": [
  "療養に必要な時間を確保し、業務の引き継ぎ先を決めた。連絡帳には、急ぎの用事だけを載せることになった。",
  "医療支援の案内に沿って生活の予定を見直した。体調に合わせて過ごし、必要な相談を続けることにした。",
  "皆で本丸の今後について意見を出し合った。すぐには決まらないことも残ったが、休養を妨げない形で次の話し合いを設けた。"
 ],
 "anniversary": [
  "皆の暮らしを支える方針を確かめた。",
  "歴史を守る仕事への意気込みを伝えた。",
  "役割を分け、皆の判断を尊重することにした。"
 ],
 "bell_wind": [
  "風鈴を軒の奥へ移すと、音の間に庭の葉が揺れる音が聞こえた。",
  "風鈴をしまった。途端に木々のざわめきが近くなったように感じられた。",
  "二人で軒先を歩き、風が通るたびに一度だけ澄んだ音が響く場所を見つけた。"
 ],
 "extra_rice": [
  "余ったご飯をおにぎりにし、希望する仲間へ分けた。",
  "余ったご飯を小分けにして冷凍した。",
  "炊事当番とご飯を小分けにし、使った器を片づけた。"
 ],
 "mixed_slippers": [
  "二組の持ち主が揃い、履き心地の違いにようやく気づいたという話で場が和んだ。",
  "それぞれの持ち主を確かめ、違う印を置き場所に付けた。次に帰ってきた仲間が、迷わず自分の履物を見つけた。",
  "持ち主に確認したあと、玄関の隅まで履物を揃え直した。通り道が広くなり、次の当番も使いやすくなった。"
 ],
 "gift_wrapping": [
  "短い紙を二枚重ね、色の境目を帯のように見せた。予定になかった二色の包みは、机の上で小さな工芸品のように見えた。",
  "新しい紙を用意し、箱をすっきり包んだ。余った紙は次の贈り物に使えるよう、折り目を付けずに棚へ戻した。",
  "声を掛けると、仲間がそれぞれの余り紙を持ってきた。ぴったりの一枚が見つかり、残った紙も皆で使える箱に集めた。"
 ],
 "lost_bookmark": [
  "覚えていた場面を手掛かりに頁をめくると、ようやく続きが見つかった。審神者は先の展開を想像してみた。",
  "余り紙から新しい栞を作った。読みかけの頁を探して挟むと、閉じた本から小さな色がのぞいた。",
  "少し前の頁から読み返すことにした。先ほど見落としていた挿絵にも気づき、話が弾んだ。"
 ],
 "sleepy_cat": [
  "しばらく眺めていると、猫が耳を一度だけ動かした。そのまま眠り続ける姿を見て、二人は声を潜めた。",
  "少し離れた日陰に水を置いた。猫を起こさないように、二人は静かにその場を離れた。",
  "庭の向こうを回ることにした。遠回りの途中で、普段通らない道の景色を眺める時間ができた。"
 ],
 "too_many_flowers": [
  "空き瓶を花器に見立てると、小さな花束が窓辺にいくつも並んだ。瓶の形が違うおかげで、それぞれの花に違った趣が生まれた。",
  "飾りたい部屋を尋ねてから花を分けた。広間だけでなく、書庫や休憩室にも季節の色が加わった。",
  "押し花用の花を選んだ。花の名前と日付を添え、乾いてからしおりや記録に使うことにした。"
 ],
 "quiet_birthday": [
  "余った飾りを玄関に掛けた。帰ってきた仲間もそこで足を止め、広間で何か楽しいことがあったらしいと笑った。",
  "折れないよう飾りをしまい、箱に次の祝い用と記した。後日使う楽しみが一つ増えた。",
  "飾りを卓の中央に置き、皆で今日の出来事を話した。ひとしきり笑ったあと、飾りをしまって祝いの支度を締めくくった。"
 ],
 "sunny_blankets": [
  "日差しのある時間を見ながら順番を決めた。先に干した布団を取り込むと、次の当番が迷わず場所を使えた。",
  "庭の端を見て回り、通り道を塞がず日が当たる場所を見つけた。そこにも布団を広げ、皆で場所を分け合った。",
  "今日は半分だけ干し、残りは無理のない日に回すことにした。空いた時間には、皆それぞれの用事を済ませた。"
 ],
 "tea_temperature": [
  "新しい茶を淹れると、立ちのぼる香りに話が一度途切れた。湯呑みを置いてから、先ほどの話の続きをゆっくり楽しんだ。",
  "冷めた茶をそのまま味わうと、温かいときとは少し違う香りに気づいた。話題はいつしか茶そのものに移った。",
  "次に茶を淹れるときには、まず一口味わうことにした。今日は冷めた茶を飲み終え、湯呑みを片付けながら話の続きを交わした。"
 ],
 "quiet_time": [
  "審神者は木陰を離れた。庭を渡る風に葉が揺れ、そこには静かな時間が戻った。",
  "知らせだけを伝えて広間へ向かった。大倶利伽羅は席を立たなかったが、伝言には短く頷いた。",
  "大倶利伽羅は木陰に残ることを選んだ。審神者は急ぎの用事ではなかったことを思い出し、一人で広間へ戻った。"
 ],
 "seasonalCold": [
  "気遣いに礼を伝え、無理に話を続けず休むことにした。見舞いに来た刀は静かに戸口を離れた。",
  "必要な連絡だけを伝え、残りの業務は仲間に任せた。引き継ぎを終えた審神者は、休養に時間を充てた。",
  "政府への相談を頼み、支援の連絡を待つことにした。審神者は予定を取りやめ、静かな部屋で過ごした。"
 ],
 "managementWarning": [
  "政府へ支援の利用を申し込み、必要な物資と業務分担を見直した。休養を取れるよう、当番表も調整した。",
  "急がない業務を整理し、休養と当番の分担を見直した。しばらくは新しい方針で運営することになった。",
  "今回は運営方針を変更しないことにした。通知は保管し、今後の状態を確認するための記録に残した。"
 ]
};
window.COLD_VISITS={
 "kashuu_kiyomitsu": [
  "湯気の立つ白湯と小さな盆",
  "今日は顔色がよくないじゃん。無理して笑わなくてもいいよ。",
  "ゆっくりしてなよ。お茶、ここに置いとくから。",
  "ん、みんなに伝えとく。気にしなくていいって。",
  "そっか。連絡は俺に任せて、休んでて。"
 ],
 "kasen_kanesada": [
  "薄い色の花を挿した一輪挿し",
  "静かな部屋も、花が一輪あれば少しは風情があるだろう。",
  "それがいい。今日の景色は明日も楽しめるよ。",
  "承知した。帳面は僕が引き受けよう。",
  "手配を整えよう。心穏やかに待っていてくれ。"
 ],
 "mutsunokami_yoshiyuki": [
  "窓辺の明るい光と温かい飲み物",
  "今日は先のことは置いちょき。ゆっくりしたらえい。",
  "おう、それがえい。元気になったらまた話そう。",
  "任せちょけ。皆にも知らせてくるぜよ。",
  "分かった。連絡を取ってくるき、休んじょれ。"
 ],
 "yamanbagiri_kunihiro": [
  "畳の端に置かれた畳んだ布",
  "……ここに置く。今は何も片付けなくていい。",
  "分かった。静かにしておく。",
  "俺が持っていく。無理に起きる必要はない。",
  "連絡しておく。戻ったら知らせる。"
 ],
 "hachisuka_kotetsu": [
  "整えられた盆ときれいな手拭い",
  "こういう日こそ、自分のことを疎かにしないでほしいな。",
  "うん。必要なものは遠慮なく知らせてくれ。",
  "承知した。手分けして進めておこう。",
  "支援の手配を確認してくるよ。"
 ],
 "jikkyuu_mitsutada": [
  "窓辺に置かれた庭の小さな花",
  "今朝咲いた花だよ。今日は眺めるだけで十分だろうね。",
  "そうしよう。庭の記録は、また元気な日に。",
  "残りの記録は僕が預かるよ。",
  "分かった。連絡が来たら伝えるね。"
 ],
 "hizen_tadahiro": [
  "湯呑みと小さな器",
  "……何だよ、起きなくていい。置いとくだけだ。",
  "おう。冷める前に飲めるなら飲んどけ。",
  "帳面か。分かる奴に渡してくる。",
  "分かった。話は通しておく。"
 ],
 "sasanuki": [
  "風の音が聞こえる静かな廊下",
  "今日は流れに乗らずに休む日でもいいんじゃない？",
  "そうそう、今日は岸でひと息。",
  "了解。用事は流さず引き継いどくよ。",
  "連絡を頼んでくる。あとはゆっくりね。"
 ],
 "tsurumaru_kuninaga": [
  "音を立てないように置かれた紙の花",
  "今日ばかりは驚かせないさ。ゆっくり休んでくれ。",
  "了解。静かな一日も悪くないな。",
  "皆に任せる段取りならできてるぜ。",
  "おっと、そいつは手配しておこう。"
 ],
 "ookurikara": [
  "戸口に置かれた白湯の盆",
  "……用事はない。これを置きに来ただけだ。",
  "ああ。邪魔はしない。",
  "必要なことは伝える。",
  "連絡してくる。休んでいろ。"
 ],
 "tomoegata_naginata": [
  "きちんと整えられた室内",
  "主、必要なことがあれば俺に言え。今は休息を。",
  "承知した。静かに過ごせるようにしよう。",
  "俺が務めを引き受ける。",
  "政府との連絡を取り次ごう。"
 ],
 "heshikiri_hasebe": [
  "整理された書類と連絡帳",
  "主、書類は済ませておきました。今日はどうぞごゆっくり。",
  "かしこまりました。必要なものを用意します。",
  "お任せください。皆へ引き継ぎます。",
  "承知しました。政府に連絡いたします。"
 ],
 "ookanehira": [
  "戸の向こうから聞こえる足音",
  "休むべき時に休むのも大事なことだ。今日は任せておけ。",
  "よし。しっかり休め。",
  "引き継ぎは俺が確認しておく。",
  "分かった。連絡を取ってくる。"
 ],
 "imanotsurugi": [
  "庭から届いた小さな絵",
  "きょうは、みんなでしずかにすごしますね。",
  "はい！ またげんきなときにおはなししましょう。",
  "ほかのひとにもつたえてきますね。",
  "おとなのひとたちにおねがいしてきます！"
 ],
 "souza_samonji": [
  "障子に映る静かな庭の影",
  "休むことまで気を遣う必要はないでしょう。",
  "ええ。静かにしておきます。",
  "承りました。皆に知らせましょう。",
  "それなら、連絡を取り次いでおきます。"
 ],
 "shokudaikiri_mitsutada": [
  "台所から届いた温かな湯気",
  "今日はゆっくりしてね。急ぎのことはみんなで片付けておくよ。",
  "うん。必要なものは用意しておくね。",
  "任せて。手分けしておくよ。",
  "了解。連絡を済ませてくるね。"
 ],
 "uguisumaru": [
  "蓋のついた湯呑み",
  "急いでも仕方がない日もある。今日は静かに過ごせ。",
  "ああ。茶の時間は逃げないさ。",
  "皆に伝えておこう。",
  "分かった。頼んでくる。"
 ],
 "mikazuki_munechika": [
  "淡い光が差す畳と静かな庭",
  "はは、今日の務めは休むことだな。時は明日にも巡る。",
  "うむ。静かな一日もよいものだ。",
  "皆と分けて務めよう。",
  "うむ、知らせを頼んでこよう。"
 ],
 "goke_kanemitsu": [
  "小さな籠にまとめられた日用品",
  "今日はみんなに頼っていいんだよ。足りないものはある？",
  "了解。そっと置いておくね。",
  "うん、分けて済ませよう。",
  "連絡してくるね。"
 ],
 "himetsuru_ichimonji": [
  "音のしないように閉じられた戸",
  "今日は静かにしとく。必要なもんがあったら言って。",
  "ん。じゃ、ゆっくり。",
  "分かった。伝えとく。",
  "連絡しとくね。"
 ],
 "ichimonji_norimune": [
  "読みかけの本を置いた文机",
  "おや、こういう時はのんびりしていればよいのさ。",
  "うむ。急ぐ必要はないな。",
  "そうか、残りは引き受けよう。",
  "手配を頼んでくるとしよう。"
 ],
 "nansen_ichimonji": [
  "日向に置かれた座布団",
  "今日は無理すんなって。静かにしとくから。",
  "おう、ゆっくりな。",
  "分かった。みんなに言っとく。",
  "連絡してくるにゃ……ああ、任せろ。"
 ],
 "yamanbagiri_chougi": [
  "順序よく並べられた伝言の札",
  "予定は調整できる。今は休む方が合理的だろう。",
  "それでいい。後で状況を知らせるよ。",
  "引き継ぎ先を明確にしておこう。",
  "必要な連絡は済ませておく。"
 ],
 "yamatonokami_yasusada": [
  "日誌に挟まれた小さな栞",
  "今日はここまでにしよう。続きは明日だっていいんだよ。",
  "うん。ゆっくりしてね。",
  "僕から皆に知らせておくよ。",
  "連絡してくるね。"
 ]
};

window.GROUP_SCENES=EVENTS.filter(e=>e.groupScene&&!e.reform).map(e=>e.groupScene);
window.DAILY_REFORM=EVENTS.filter(e=>e.reform).map(e=>e.reform);
