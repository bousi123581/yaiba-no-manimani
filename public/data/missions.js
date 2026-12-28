// skills の順：出陣（架空パズル）、調査、調整。
window.MISSIONS=[
 {id:'report',name:'新任本丸の活動報告',rank:0,kind:'match',reward:1,resources:120,desc:'本丸の活動を報告する。'}
];
window.PUZZLES={match:[{"q":"資源の数量を確認する","a":"会計記録"},{"q":"当番の担当者を確認する","a":"当番表"},{"q":"本丸の設備の状態を確認する","a":"設備点検票"},{"q":"調査した年月を確認する","a":"活動日誌"}]};

for(const m of MISSIONS){m.level=CFG.missionUnlockLevel+(m.rank*2);}
// 出陣は架空の時空紋様を揃える抽象パズル。
// 本編ではレベル順に一度ずつ発生。旧来の任務は開発画面で確認可能。
window.INVESTIGATIONS=CFG.investigationLevels.map((level,i)=>({id:`investigation_${i+1}`,name:`特命調査・${['春霞','青葉','夕凪','月影','紅葉','初雪','花明かり','星渡り','風待ち','暁','時の庭','巡る季節'][i%12]}`,rank:0,level,kind:'sortie',reward:i<2?1:i<5?2:3,resources:180+i*30,desc:'時空に現れた架空の紋様を照合し、調査記録を完成させる。'}));
MISSIONS.push(...INVESTIGATIONS);
// 0.4: 歴史知識不要の架空の時代調査。旧問題は資料として保持し、本編から除外。
window.JOURNEY_TYPES={
 light:{name:'軽めの遠征',desc:'過去の季節の記録を持ち帰る、小さな調査。',rounds:1,resources:80},
 normal:{name:'通常出陣',desc:'時の記録に現れた欠けを確かめる調査。',rounds:2,resources:150},
 important:{name:'重要出陣',desc:'政府から託された時の記録の復元調査。',rounds:3,resources:230}
};
window.JOURNEY_POLICIES=[{text:'慎重に、無理なく',score:1,fatigue:3},{text:'積極的に記録を集める',score:2,fatigue:7},{text:'皆の意見を尊重する',score:1,fatigue:4}];
// ヒントを読み、架空の記憶の断片を選ぶ。実際の歴史や戦術の知識は不要。
window.JOURNEY_CARE=['おかえり。まずはゆっくり休んで','どんな景色だった？　話を聞かせて','皆で記録をまとめよう'];
for(const m of INVESTIGATIONS){m.kind='journey';m.desc='過去の時代に残された架空の記録を集める。歴史知識は不要。';}
// 旧出陣の入口も新しい調査へ。旧歴史問題のデータそのものは削除しない。
// 追加の選択形式。史実暗記は一切不要。
// 0.5 新規ミニゲーム。歴史暗記や現実の戦闘知識は不要。
for(const m of INVESTIGATIONS)m.desc='失われた記録を照合する記憶ゲーム。歴史知識は不要。';
JOURNEY_TYPES.light.desc='過去の風景からお土産を集め、限られた荷物枠で持ち帰る。';
JOURNEY_TYPES.normal.desc='架空の時の影を光の札で鎮める、短いターン制の戦闘。';
JOURNEY_TYPES.important.desc='時の記録の断片を照合し、記憶を復元する。';
window.GAME_CARE={battle:['おかえり。まずはゆっくり休んで','時の影はどんな様子だった？','今回のことを記録にまとめよう'],expedition:['おかえり。まずはゆっくり休んで','どんな品を見つけたの？','持ち帰った品の記録をまとめよう'],investigation:['おかえり。まずはゆっくり休んで','どうだった？','調査の記録をまとめよう']};
JOURNEY_TYPES.important.desc='本丸の安定に関わる時の影を鎮める、規模の大きな出陣。';

// 0.9.7: 架空の出来事を記録する絵札。実際の戦術は扱わない。
window.MISSION_CARDS=[
 {
  "n": 1,
  "id": "field165_1",
  "kind": "exchange",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "増えた隊員",
  "description": "宿場で部隊が点呼を取ると、\n何度数えても返事が一つ多い。",
  "voices": {
   "heshikiri_hasebe": "主、申し訳ありません。こちらでも確認しておりますが、人数に間違いは……いや、待て。今の声はどこからだ？",
   "tsurumaru_kuninaga": "ははっ、こいつは驚きだ！　知らないうちに部隊が一振り増えてるじゃないか",
   "yamatonokami_yasusada": "……ねえ、主。もう一回、僕の名前を呼んでみてくれる？"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "宿の九官鳥が返事を覚えていた。\n部隊の出発後も「はいっ！」と鳴いた。",
    0
   ]
  ],
  "recap": [
   "点呼の返事を九官鳥が覚え、一振り多く聞こえる騒ぎになった。"
  ]
 },
 {
  "n": 2,
  "id": "field165_2",
  "kind": "exchange",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "道案内はお任せを",
  "description": "三毛猫が部隊の先を歩いては、\n振り返ってひと声鳴く。",
  "voices": {
   "nansen_ichimonji": "……なんだよ。さっきからこっち見て鳴きやがって。……わかった、わかったって……にゃ",
   "himetsuru_ichimonji": "んー？　なぁに。……ついて来いってこと？",
   "ookurikara": "……俺に構うな。行きたいところがあるなら勝手に行け"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "猫が案内したのは魚屋だった。\n猫は魚と刀剣男士を交互に見た。",
    0
   ]
  ],
  "recap": [
   "三毛猫に案内され、魚屋に立ち寄った。"
  ],
  "duo": [
   [
    "nansen_ichimonji",
    "……なんだよ、その顔は"
   ],
   [
    "yamanbagiri_chougi",
    "いや？　随分と話が弾んでいたようだからね"
   ],
   [
    "nansen_ichimonji",
    "通じてねぇよ！　……にゃ！"
   ]
  ]
 },
 {
  "n": 3,
  "id": "field165_3",
  "kind": "exchange",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "立派な門番",
  "description": "鵞鳥が部隊の行く手をふさいだ。\n右へ避けても左へ避けてもついてくる。",
  "voices": {
   "ookanehira": "ほう。この俺の動きについてくるか。……おい、何がおかしい！",
   "kashuu_kiyomitsu": "えー……俺、なんかした？　さっきからすっごい睨まれてるんだけど",
   "sasanuki": "おっと、そっちは駄目？　じゃあこっち……も駄目かぁ。手厳しいねぇ"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "雛が次々と道を横切った。\n最後の一羽が渡ると、親鳥は道を譲った。",
    0
   ]
  ],
  "recap": [
   "道を守る鵞鳥に出合い、雛が渡り終えるのを待った。"
  ]
 },
 {
  "n": 4,
  "id": "field165_4",
  "kind": "exchange",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "お辞儀の終わりどころ",
  "description": "刀剣男士が鹿の会釈に応じると、\n鹿はまた頭を下げた。挨拶が終わらない。",
  "voices": {
   "tomoegata_naginata": "……ふむ。こちらが礼を返すたび、あちらも礼を返してくる。これは、いつまで続けるものだ？",
   "mikazuki_munechika": "はっはっは。なかなか礼儀正しいものだなあ",
   "hachisuka_kotetsu": "こちらから先に切り上げるのも、なんだか申し訳ない気がしてきたよ"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "神職が餌をやると、鹿は顔を上げた。\nお辞儀はおねだりだったらしい。",
    0
   ]
  ],
  "recap": [
   "餌をねだる鹿と何度もお辞儀を交わした。"
  ]
 },
 {
  "n": 5,
  "id": "field165_5",
  "kind": "exchange",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "背後から聞こえる声",
  "description": "歩くたび、刀剣男士の背後で鳥が鳴く。\n足を止めると声もやむ。",
  "voices": {
   "yamanbagiri_kunihiro": "……誰だ。さっきから俺の後ろにいるのは",
   "imanotsurugi": "あれ？　ぼくがあるくと、ことりさんもいっしょにあるいているみたいですね！",
   "hizen_tadahiro": "……うるせえな。どこで鳴いてやがんだ"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "鳴いていたのは土産のひよこの玩具。\n荷の中で、歩くたびに押されていた。",
    0
   ]
  ],
  "recap": [
   "背後で鳴いていたのは、土産のひよこの玩具だった。"
  ]
 },
 {
  "n": 6,
  "id": "field165_6",
  "kind": "exchange",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "人気者の膝",
  "description": "茶屋で子猫が刀剣男士の膝に乗った。\n一匹下りると、次の一匹が飛び乗る。",
  "voices": {
   "souza_samonji": "……僕の膝に、そんなに価値があるとは知りませんでしたね",
   "yamanbagiri_chougi": "なるほど。どうやら順番待ちまでできているようだね",
   "uguisumaru": "まあ、急ぐ用もない。好きにさせておけばいいさ"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "子猫が去り、刀剣男士が腰を浮かせた。\n今度は母猫が膝に収まった。",
    0
   ]
  ],
  "recap": [
   "子猫に続いて母猫にまで膝を貸した。"
  ]
 },
 {
  "n": 7,
  "id": "field165_7",
  "kind": "exchange",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "ずいぶん親しげな馬",
  "description": "馬小屋で雨宿り中の刀剣男士。\n肩には、眠そうな馬の顎が乗っている。",
  "voices": {
   "heshikiri_hasebe": "……おい。何をしている。俺はお前の顎を乗せるためにいるんじゃないぞ",
   "shokudaikiri_mitsutada": "あはは、気に入ってくれたのかい？　でもね、ちょっと重いかなあ……",
   "mutsunokami_yoshiyuki": "がっはっは！　おまん、えらい人懐っこいのう！"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "馬番によると、いつもの癖だという。\n刀剣男士は雨がやむまで肩を貸した。",
    0
   ]
  ],
  "recap": [
   "雨宿りの間、馬に肩を貸した。"
  ]
 },
 {
  "n": 8,
  "id": "field165_8",
  "kind": "exchange",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "白い足跡",
  "description": "粉屋の黒猫が逃げた。\n白い足跡は部隊の荷物の前で途切れた。",
  "voices": {
   "tsurumaru_kuninaga": "おや、こいつは面白い。俺の他にも、真っ白な奴がいるらしいな",
   "nansen_ichimonji": "……おい、先に言っとくが、この足跡はオレのじゃねぇからな……にゃ！",
   "jikkyuu_mitsutada": "ふふ。隠れているつもりなのかな。ずいぶん分かりやすいね"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "荷の陰にいたのは真っ白な猫。\n店主が粉を拭うと、黒い毛が現れた。",
    0
   ]
  ],
  "recap": [
   "粉まみれになった黒猫を見つけて店主に返した。"
  ]
 },
 {
  "n": 9,
  "id": "field165_9",
  "kind": "weather",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "風に飛ばされた笠",
  "description": "風に飛ばされた笠が石仏の頭に収まり、\n旅人は困った顔で手を合わせている。",
  "voices": {
   "ichimonji_norimune": "うははは！　こりゃあ、ずいぶんと似合ってるじゃないか",
   "mikazuki_munechika": "おやおや。仏様も、今日は日差しが眩しかったと見える",
   "kasen_kanesada": "風にも、なかなか洒落たことをするものがいるね"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "刀剣男士も一礼し、笠を外した。\n旅人は今度こそ紐をしっかり結んだ。",
    0
   ]
  ],
  "recap": [
   "石仏の頭に収まった笠を旅人に返した。"
  ]
 },
 {
  "n": 10,
  "id": "field165_10",
  "kind": "weather",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "転がってきた大根",
  "description": "荷車から大根が転げ落ちた。\n部隊が拾う中、一本だけ妙な方へ跳ねた。",
  "voices": {
   "yamatonokami_yasusada": "えっ、ちょっと。なんで避けた方に転がってくるのさ！",
   "mutsunokami_yoshiyuki": "おおっ、えらい元気な大根じゃのう！",
   "goke_kanemitsu": "待って待って待って！　ボク、両手がもういっぱいなんだけど！"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "跳ねた大根は、見事な二股だった。\n荷主がお礼にその一本をくれた。",
    0
   ]
  ],
  "recap": [
   "転がる大根を拾い集め、お礼に二股の大根をもらった。"
  ]
 },
 {
  "n": 11,
  "id": "field165_11",
  "kind": "weather",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "向こうの山の誰かさん",
  "description": "峠で刀剣男士が声を上げた。\nこだまが返り、さらに「聞こえるかー！」",
  "voices": {
   "imanotsurugi": "あれれ？　やまびこさんのほうから、はなしかけてきましたよ！",
   "yamanbagiri_chougi": "へえ。ここのこだまは、随分とお喋りなんだね",
   "sasanuki": "ははっ。じゃあ、ちょっと質問でもしてみようかなぁ"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "こだまの正体は向こうの山の旅人。\n刀剣男士は山越しに天気の話をした。",
    0
   ]
  ],
  "recap": [
   "こだまだと思った声の主と、山を隔てて話した。"
  ]
 },
 {
  "n": 12,
  "id": "field165_12",
  "kind": "weather",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "立派な似顔絵",
  "description": "子供が刀剣男士の似顔絵を描いた。\n顔はそっくりだが、足が八本ある。",
  "voices": {
   "kashuu_kiyomitsu": "えっ、待って。俺の顔は可愛く描けてるのに、なんで下はこうなったの？",
   "ookanehira": "……何故だ。何故、この俺に足が八本もある！",
   "himetsuru_ichimonji": "んー……これ、下のほう、どうなってんの？"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "子供が指したのは絵の下半分。\n刀剣男士は大だこに乗っていた。",
    0
   ]
  ],
  "recap": [
   "子供が大だこに乗った刀剣男士の似顔絵を描いてくれた。"
  ]
 },
 {
  "n": 13,
  "id": "field165_13",
  "kind": "weather",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "団扇の弟子",
  "description": "刀剣男士が火起こしを手伝うと、\n団扇に合わせて犬が前足を振った。",
  "voices": {
   "shokudaikiri_mitsutada": "おっ、上手だね。じゃあ、もうちょっと速くしてもついてこられるかな？",
   "ookurikara": "……何をしている。俺の真似をしても、火は起きないぞ",
   "uguisumaru": "はは、なかなか筋がいいじゃないか"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "刀剣男士が手を止めれば、犬も止める。\n火がつくまで息はぴったりだった。",
    0
   ]
  ],
  "recap": [
   "火起こしを手伝うと、店の犬まで扇ぐ真似を始めた。"
  ]
 },
 {
  "n": 14,
  "id": "field165_14",
  "kind": "weather",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "動けない理由",
  "description": "刀剣男士の袖に蝶が止まった。\n腕を上げても、羽を広げたままだ。",
  "voices": {
   "yamanbagiri_kunihiro": "……そこにいたら、動けないだろう",
   "kasen_kanesada": "蝶に足止めされるとはね。まあ、春らしくていいじゃないか",
   "souza_samonji": "……随分と無防備なことですね。僕が何だと思っているんでしょう"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "飛び立った蝶は反対の袖へ。\n刀剣男士はそっと花に移してやった。",
    0
   ]
  ],
  "recap": [
   "両袖を行き来する蝶を花へ移した。"
  ]
 },
 {
  "n": 15,
  "id": "field165_15",
  "kind": "weather",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "売り物ではありません",
  "description": "店番を頼まれた刀剣男士に客が値を聞く。\n指さしたのは、腰に差した刀だった。",
  "voices": {
   "hachisuka_kotetsu": "見る目があることは認めよう。だが、残念ながらこれは売り物ではないんだ",
   "ichimonji_norimune": "うははは！　さて、いくらと言われてもなあ。こればかりは僕の一存じゃあ売れんよ",
   "hizen_tadahiro": "……はあ？　売るわけねえだろ。ほかを当たれ"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "店主が売り物ではないと説明した。\n客は名残惜しそうに刀を眺めて帰った。",
    0
   ]
  ],
  "recap": [
   "店番を頼まれ、自分の刀を売り物と間違われた。"
  ]
 },
 {
  "n": 16,
  "id": "field165_16",
  "kind": "weather",
  "label": "ハプニング",
  "glyph": "笑",
  "title": "懐からの贈り物",
  "description": "荷運びを手伝った刀剣男士に、\n村の子供が小さな包みを渡した。",
  "voices": {
   "jikkyuu_mitsutada": "……これはまた、大事に集めたものをくれたんだね",
   "tomoegata_naginata": "石に、木の実に、葉か。……あの子にとっては、これらが宝なのだな",
   "goke_kanemitsu": "ふふっ。こんなにいっぱい、ボクがもらっちゃっていいのかなあ"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -2,
    0,
    0,
    0,
    "中には磨いた小石や木の実がぎっしり。\n刀剣男士は宝物を荷の一番上にしまった。",
    0
   ]
  ],
  "recap": [
   "荷運びを手伝ったお礼に子供の宝物をもらった。"
  ]
 },
 {
  "n": 17,
  "id": "field165_17",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "梅干しの破壊力",
  "description": "刀剣男士が木陰で弁当を開いた。\n梅干しを一口かじり、顔をしかめた。",
  "voices": {
   "nansen_ichimonji": "すっ……すっぱ！　んだよ、これ……！　顔が戻んねぇ……にゃ！",
   "kashuu_kiyomitsu": "うわっ、すっぱ……！　今の顔、絶対主に見られたくないんだけど……",
   "imanotsurugi": "ひゃあっ！　おくちのなかが、きゅーってなりました！"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "今年の梅はひときわ酸っぱい。\nそれでも弁当箱に残ったのは種だけだ。",
    0
   ]
  ],
  "recap": [
   "昼食の梅干しが随分と酸っぱかったようだ。"
  ],
  "duo": [
   [
    "nansen_ichimonji",
    "すっ……すっぱ……にゃっ！"
   ],
   [
    "yamanbagiri_chougi",
    "っふふ。随分と面白い顔をするんだね、猫殺しくん"
   ],
   [
    "nansen_ichimonji",
    "だったらお前も食ってみろよ！"
   ],
   [
    "yamanbagiri_chougi",
    "別に、その程度のことで……っ"
   ],
   [
    "nansen_ichimonji",
    "……ぷっ"
   ],
   [
    "yamanbagiri_chougi",
    "……何かな"
   ]
  ]
 },
 {
  "n": 18,
  "id": "field165_18",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "焼き魚の匂いに誘われて",
  "description": "港に漂う焼き魚の香りに部隊が足を止めた。\n予定より早い昼食を本丸に相談した。",
  "voices": {
   "mutsunokami_yoshiyuki": "主、ちくと早いが、ここらで飯にせんかえ？　えい匂いがしゆうがじゃ！",
   "hizen_tadahiro": "……なあ。飯、もう食ってもいいか。腹減った",
   "sasanuki": "ねえ、主。せっかく海まで来たんだしさ、ちょっと寄り道してもいい？"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "いいよ。そこでお昼にしよう",
    3,
    -8,
    1,
    1,
    0,
    "部隊は港で昼食を取った。\n焼き魚に炊きたての飯がよく合った。",
    0
   ],
   [
    "予定の場所まで持っていけるものはある？",
    2,
    -4,
    0,
    2,
    0,
    "部隊は焼き魚の握り飯を買った。\n休憩場所で開くと、まだ温かかった。",
    0
   ]
  ],
  "recap": [
   "港で焼き魚と炊きたての飯を堪能した。",
   "焼き魚の握り飯を休憩場所で味わった。"
  ]
 },
 {
  "n": 19,
  "id": "field165_19",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "箸がない",
  "description": "部隊が弁当を開くと、箸がない。\n今日のおかずは煮豆と煮物だ。",
  "voices": {
   "yamanbagiri_kunihiro": "……箸か。近くに竹があれば、なんとかなるが……",
   "hachisuka_kotetsu": "まいったな。出発前に、そこまで確かめておくべきだったか",
   "tsurumaru_kuninaga": "こいつは驚いた。さて、この豆をどうやって食べたものかな？"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "茶屋で箸を分けてもらい、昼食を済ませた。\n片付けると、布の間から箸が一本だけ出た。",
    0
   ]
  ],
  "recap": [
   "茶屋で箸を分けてもらい、弁当を食べることができた。"
  ],
  "duo": [
   [
    "tsurumaru_kuninaga",
    "光坊、今日は手掴みで食べる趣向かい？"
   ],
   [
    "shokudaikiri_mitsutada",
    "そんな趣向を凝らした覚えはないんだけどね……"
   ],
   [
    "tsurumaru_kuninaga",
    "ははっ、そりゃあ残念だ"
   ],
   [
    "shokudaikiri_mitsutada",
    "残念がってないで、鶴さんも探してくれるかい？"
   ]
  ]
 },
 {
  "n": 20,
  "id": "field165_20",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "食後のひと眠り",
  "description": "昼食を終え、部隊に眠気がさした。\n隊長は本丸に休憩の延長を申し出た。",
  "voices": {
   "himetsuru_ichimonji": "ねえ、主ぃ。もうちょい休んでっていい？　……ん、寝てない。まだ",
   "mikazuki_munechika": "主よ、少しばかり長く休んでもよいか？　いやあ、なかなか心地のよい場所でな",
   "uguisumaru": "急ぎの用がないなら、もう少しここで休みたいんだが、どうだ？"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "少し眠ってきてもいいよ",
    3,
    -8,
    1,
    1,
    0,
    "刀剣男士は安全な場所で短く眠った。\n目を覚まし、予定どおり出発した。",
    0
   ],
   [
    "もう少し休んだら、ゆっくり出発しよう",
    2,
    -4,
    0,
    2,
    0,
    "部隊は木陰で茶を飲んでひと休み。\n眠気が去ってから次の目的地へ向かった。",
    0
   ]
  ],
  "recap": [
   "昼食後に短い仮眠を取り、任務を再開した。",
   "木陰で足を伸ばし、茶を飲んでひと息ついた。"
  ],
  "groupResult": "部隊は交代で見張りに立ち、仮眠を取った。\n眠気も取れ、予定どおり任務を再開した。"
 },
 {
  "n": 21,
  "id": "field165_21",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "焼き餅の行方",
  "description": "刀剣男士が囲炉裏で餅を焼いている。\n食べ頃の餅が風船のように膨らんだ。",
  "voices": {
   "imanotsurugi": "わあっ！　どこまでおおきくなるんでしょう！",
   "yamatonokami_yasusada": "……ちょっと待って。これ、そろそろ破裂するんじゃない？",
   "ichimonji_norimune": "おお、元気のいい餅だなあ。どれ、もうちょっと見てみるか"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "刀剣男士は膨らんだ餅を海苔で巻いた。\n表はこんがり、中はとろりと焼けていた。",
    0
   ]
  ],
  "recap": [
   "大きく膨らんだ餅を海苔で巻いて食べた。"
  ]
 },
 {
  "n": 22,
  "id": "field165_22",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "茶屋の看板娘",
  "description": "茶屋の主人が自慢の看板娘を呼んだ。\n鈴を鳴らして現れたのは赤い首輪の猫だ。",
  "voices": {
   "nansen_ichimonji": "……なんだよ。こっち見んなって。……にゃあ",
   "souza_samonji": "なるほど。これは確かに、お客が集まりそうですね",
   "ookurikara": "……茶を飲みに来ただけだ。膝に乗せるつもりはない"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "猫はひとしきり客の相手をすると、\n店先で丸くなり、昼寝を始めた。",
    0
   ]
  ],
  "recap": [
   "茶屋の看板娘は赤い首輪をつけた猫だった。"
  ],
  "duo": [
   [
    "nansen_ichimonji",
    "なんでそっちに行くんだよ、お前……"
   ],
   [
    "ookurikara",
    "……知らん"
   ],
   [
    "nansen_ichimonji",
    "……別に、こっちに来てほしいわけじゃねぇけど"
   ],
   [
    "ookurikara",
    "そうか"
   ],
   [
    "nansen_ichimonji",
    "……にゃあ"
   ]
  ]
 },
 {
  "n": 23,
  "id": "field165_23",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "おこげ争奪戦",
  "description": "刀剣男士が野営地で飯をよそうと、\n鍋底にきつね色のおこげが現れた。",
  "voices": {
   "shokudaikiri_mitsutada": "うん、いい具合だね。ここにちょっと醤油を垂らすと、また美味しいんだ",
   "goke_kanemitsu": "わぁ、いい色！　ボク、ここのところ食べたいなあ",
   "hizen_tadahiro": "……そこ、まだ残ってんだろ。くれよ"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "刀剣男士はおこげを最後の一口に残した。\n食べ終えても、香ばしさが口に残った。",
    0
   ]
  ],
  "recap": [
   "野営地で香ばしいおこげを味わった。"
  ],
  "groupResult": "部隊はおこげを人数分に分けた。\n大きさを比べつつ、最後の一粒まで味わった。",
  "duo": [
   [
    "mutsunokami_yoshiyuki",
    "おっ、えい具合に焦げちゅうのう！"
   ],
   [
    "hizen_tadahiro",
    "……それ、おれが食う"
   ],
   [
    "mutsunokami_yoshiyuki",
    "なんじゃ、わしも食いたいぜよ"
   ],
   [
    "hizen_tadahiro",
    "だったら半分だ。……おい、そっちの方がでけえだろうが！"
   ]
  ]
 },
 {
  "n": 24,
  "id": "field165_24",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "冷たい瓜",
  "description": "暑い昼下がり、部隊は休み処に着いた。\n湧き水に真桑瓜が浮かんでいる。",
  "voices": {
   "imanotsurugi": "つめたーい！　あまくて、とってもおいしいですよ！",
   "ookanehira": "ほう！　これはなかなかのものだな！",
   "yamanbagiri_chougi": "へえ、よく冷えている。こういうのも悪くないね"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "冷えた瓜で部隊の喉が潤った。\n出発前に水筒にも湧き水を分けてもらった。",
    0
   ]
  ],
  "recap": [
   "冷たい真桑瓜を食べ、湧き水を分けてもらった。"
  ]
 },
 {
  "n": 25,
  "id": "field165_25",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "どちらも捨てがたい",
  "description": "胡桃味噌か草団子か。予算は一種類分。\n部隊から本丸へ、土産の相談が届いた。",
  "voices": {
   "kasen_kanesada": "君ならどちらを選ぶかな。土産にしようと思うのだけれど、どうにも甲乙つけ難くてね",
   "kashuu_kiyomitsu": "ねえ、主。甘いのとしょっぱいの、今どっちの気分？",
   "goke_kanemitsu": "ねえねえ、どっちがいい？　ボクはねえ、両方！　……って言いたいところなんだけどさ"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "胡桃味噌の団子が食べたいな",
    3,
    -8,
    1,
    1,
    0,
    "部隊は胡桃味噌の団子を選んだ。\n包みから香ばしい匂いが漏れた。",
    0
   ],
   [
    "草団子にしよう",
    2,
    -4,
    0,
    2,
    0,
    "部隊は鮮やかな緑の草団子を選んだ。\n店主が餡をたっぷりのせてくれた。",
    0
   ]
  ],
  "recap": [
   "本丸で胡桃味噌の団子を温め直して味わった。",
   "帰還後、茶と草団子でひと息ついた。"
  ]
 },
 {
  "n": 26,
  "id": "field165_26",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "厨当番からの心遣い",
  "description": "肌寒い山道で部隊が湯を沸かした。\n弁当の隅に小さな包みが入っている。",
  "voices": {
   "hizen_tadahiro": "……こんなもんまで入ってたのか。あいつ、いつの間に……",
   "yamanbagiri_kunihiro": "……温かいな。……帰ったら、礼を言っておかないと",
   "tomoegata_naginata": "湯を注ぐだけで出来上がるのか。なるほど、これは覚えておこう"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "包みの中身は厨当番の味噌玉だった。\n湯に溶くと、本丸の味がした。",
    0
   ]
  ],
  "recap": [
   "厨当番が忍ばせた味噌玉で体を温めた。"
  ]
 },
 {
  "n": 27,
  "id": "field165_27",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "足湯の誘惑",
  "description": "山を下りた部隊が宿場に足湯を見つけた。\n隊長が休憩の前倒しを本丸に相談した。",
  "voices": {
   "mikazuki_munechika": "主よ、ここに面白いものがあるぞ。足だけ湯に浸かるのだそうだ。少々試してみてもよいか？",
   "himetsuru_ichimonji": "あのさ、足湯あるんだけど。……入ってきていい？",
   "uguisumaru": "ずいぶん歩いたからな。ここらでひと休みしていっても構わないか？"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "ゆっくり温まってきて",
    3,
    -8,
    1,
    1,
    0,
    "部隊は足湯でゆっくり温まった。\n歩き疲れた足も軽くなった。",
    0
   ],
   [
    "短めに休んで、次の宿場にも寄ろう",
    2,
    -4,
    0,
    2,
    5,
    "部隊は短めに足を休めて出発した。\n次の宿場で物資も補充できた。",
    0
   ]
  ],
  "recap": [
   "足湯で歩き疲れた足を休めた。",
   "足湯の後、次の宿場で物資を補充した。"
  ]
 },
 {
  "n": 28,
  "id": "field165_28",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "二段重の秘密",
  "description": "部隊の昼食はずっしり重い二段重。\n上も下も、一面の白い飯だった。",
  "voices": {
   "ookanehira": "……待て。飯の量に文句はない。だが、おかずはどうした！",
   "yamatonokami_yasusada": "えっ。上もご飯で、下もご飯？　……本当に？",
   "kashuu_kiyomitsu": "ちょっと、さすがにこれだけじゃ……ん？　なんかいい匂いしない？"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "飯の下から鶏肉と錦糸卵が現れた。\n厨当番の仕掛けに刀剣男士が笑った。",
    0
   ]
  ],
  "recap": [
   "二段重の白飯の下から鶏肉や錦糸卵が現れた。"
  ]
 },
 {
  "n": 29,
  "id": "field165_29",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "茶柱",
  "description": "刀剣男士が淹れた茶に茶柱が立った。\n湯呑みの真ん中で揺れている。",
  "voices": {
   "kasen_kanesada": "おや、茶柱か。今日は何か良いことがありそうだね",
   "mikazuki_munechika": "はっはっは。さて、この幸運は誰のところへ行くのだろうなあ",
   "uguisumaru": "茶が美味いだけでも十分だが、なかなか気が利いているな"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "茶葉の包みから小さな菓子が出てきた。\n幸運はもう訪れたらしい。",
    0
   ]
  ],
  "recap": [
   "茶柱が立った後、茶葉の包みに小さな菓子を見つけた。"
  ],
  "duo": [
   [
    "uguisumaru",
    "大包平、茶柱が立ったぞ"
   ],
   [
    "ookanehira",
    "そうか"
   ],
   [
    "uguisumaru",
    "お前の湯呑みには？"
   ],
   [
    "ookanehira",
    "……立っていない"
   ],
   [
    "uguisumaru",
    "そうかそうか"
   ],
   [
    "ookanehira",
    "何故そんなに嬉しそうなんだ、お前は！"
   ]
  ]
 },
 {
  "n": 30,
  "id": "field165_30",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "雨の日の昼食",
  "description": "昼時に雨が降り出した。隊長が尋ねる。\n近くの小屋で食べるか、宿場まで進むか。",
  "voices": {
   "heshikiri_hasebe": "主、雨脚が強くなってまいりました。ここで一度、休憩を挟んでもよろしいでしょうか",
   "jikkyuu_mitsutada": "この先まで行けば温かいものが食べられるそうだけれど……どうしようか、主",
   "yamanbagiri_kunihiro": "近くに小屋がある。……ここで雨をやり過ごすか？"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "小屋で雨宿りをしながら食べよう",
    3,
    -8,
    1,
    1,
    0,
    "部隊は小屋で弁当を広げた。\n食べ終える頃には雨もやんだ。",
    0
   ],
   [
    "雨が弱まったら宿場へ向かって",
    2,
    -4,
    0,
    2,
    0,
    "雨が弱まり、部隊は宿場へ向かった。\n食事処で握り飯に温かい汁物を添えた。",
    0
   ]
  ],
  "recap": [
   "小屋で雨音を聞きながら弁当を広げた。",
   "雨が弱まってから宿場で温かい汁物を味わった。"
  ]
 },
 {
  "n": 31,
  "id": "field165_31",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "焼き栗の反撃",
  "description": "刀剣男士が村でもらった栗を焼くと、\n切れ目の浅い一粒がぱんと弾けた。",
  "voices": {
   "tsurumaru_kuninaga": "おおっと！　こいつは一本取られたな！",
   "mutsunokami_yoshiyuki": "うおっ！　なんじゃあ、栗かえ！　たまげたぜよ！",
   "imanotsurugi": "わあっ！　くりがとびましたよ！"
  },
  "authored": true,
  "auto": true,
  "battle": false,
  "customChoices": [
   [
    "",
    3,
    -8,
    1,
    1,
    0,
    "刀剣男士は残りの栗に深く切れ目を入れた。\n今度は甘くほくほくに焼けた。",
    0
   ]
  ],
  "recap": [
   "弾けた一粒に驚かされながら、栗を焼いて味わった。"
  ]
 },
 {
  "n": 32,
  "id": "field165_32",
  "kind": "rest",
  "label": "ご飯・休憩",
  "glyph": "茶",
  "title": "帰ったら何を食べようか",
  "description": "帰還を控えた部隊から夕餉の話が出た。\n本丸でも厨当番が献立に迷っている。",
  "voices": {
   "shokudaikiri_mitsutada": "そういえば、今日の夕飯はもう決まってるのかな？　まだなら、僕も帰ってから手伝うよ",
   "hizen_tadahiro": "……で、今日の晩飯はなんだよ。こっちはもう腹ぺこなんだけどな",
   "goke_kanemitsu": "主ー、今日のご飯、なに？　ボク、もうお腹ぺこぺこ！"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "今日はお肉にしようか",
    3,
    -8,
    1,
    1,
    0,
    "審神者は肉料理を頼んだ。\n厨では付け合わせの野菜も刻み始めた。",
    0
   ],
   [
    "温かい鍋がいいかな",
    2,
    -4,
    0,
    2,
    0,
    "審神者は温かい鍋を頼んだ。\n厨から出汁の香りが漂い始めた。",
    0
   ],
   [
    "帰ってきたら、一緒に決めよう",
    3,
    -4,
    1,
    1,
    0,
    "審神者は部隊の帰りを待った。\n夕餉の献立は皆で相談して決まった。",
    0
   ]
  ],
  "recap": [
   "本丸の厨で、肉と野菜をたっぷり使った夕食を用意した。",
   "帰還した頃には、出汁のよい香りが広間まで漂っていた。",
   "帰還した部隊と審神者が一緒に夕餉を決めた。"
  ]
 },
 {
  "n": 33,
  "id": "field165_33",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "早すぎる陣太鼓",
  "description": "援軍を待って鳴らすはずの陣太鼓。\n時間遡行軍が太鼓を狙っている。\n進軍を早めさせまいと隊長が指示を仰いだ。",
  "voices": {
   "yamatonokami_yasusada": "まだ進軍の時刻じゃない。あいつら、先に合図を出させるつもりだね。……どうする、主？",
   "heshikiri_hasebe": "主、敵の狙いは陣太鼓かと。ご命令を。必ずやお応えいたします",
   "yamanbagiri_chougi": "なるほど、合図を利用するつもりか。……さて、主。どう動こうか？"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "陣太鼓を守ることを最優先にして",
    3,
    5,
    0,
    2,
    0,
    "部隊は陣太鼓を守り抜いた。\n援軍の到着を待って太鼓が鳴った。",
    0
   ],
   [
    "周囲に潜んでいる敵も含めて討伐して",
    2,
    2,
    0,
    1,
    0,
    "部隊は陣の周囲に潜む敵も討った。\n進軍の合図は予定どおりに響いた。",
    0
   ],
   [
    "兵たちに気づかれないよう、敵を陣の外へ引き離して",
    2,
    3,
    0,
    1,
    10,
    "部隊は敵を陣の外へ誘い出した。\n兵に悟られず、本来の進軍を守った。",
    0
   ]
  ],
  "recap": [
   "陣太鼓を利用した歴史改変を阻止した。軍勢は本来の時刻に進軍を開始した。"
  ]
 },
 {
  "n": 34,
  "id": "field165_34",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "閉ざされる城門",
  "description": "退却中の兵がまだ城外にいる。\n時間遡行軍が門を閉じようとするのを見て、\n隊長が本丸に指示を仰いだ。",
  "voices": {
   "ookanehira": "まだ戻っていない兵がいるぞ！　奴らの好きにはさせん。主、指示を！",
   "yamanbagiri_kunihiro": "門を閉めさせるわけにはいかない。……あんたの指示を聞かせてくれ"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "城門を守って、最後の兵が戻るまで持ちこたえて",
    3,
    5,
    0,
    2,
    0,
    "部隊は城門を守り抜いた。\n最後の兵が駆け込んでから門が閉じた。",
    0
   ],
   [
    "城内に侵入した時間遡行軍を討伐して",
    2,
    2,
    0,
    1,
    0,
    "部隊は城内の敵を討った。\n兵は全員、無事に城へ戻った。",
    0
   ]
  ],
  "recap": [
   "城門の早期閉鎖を阻止し、退却中の兵たちが城内へ戻るのを見届けた。"
  ]
 },
 {
  "n": 35,
  "id": "field165_35",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "夜明けの渡し船",
  "description": "夜明けに和議の使者が川を渡る。\n時間遡行軍が船頭の小屋を囲み、\n隊長が本丸に指示を仰いだ。",
  "voices": {
   "sasanuki": "船頭さんが出てこられなきゃ、舟も出せないってわけか。……主、どうする？",
   "ookurikara": "船頭はまだ無事だ。……指示があるなら、今のうちに言え"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "船頭の安全を優先して",
    3,
    5,
    0,
    2,
    0,
    "部隊は船頭を守り、敵を退けた。\n使者を乗せた船が朝日の中を渡った。",
    0
   ],
   [
    "渡し場にいる敵をすべて討伐して",
    2,
    2,
    0,
    1,
    0,
    "部隊は渡し場の敵を一掃した。\n使者の到着に船の支度が間に合った。",
    0
   ]
  ],
  "recap": [
   "時間遡行軍の妨害を退け、和議の書状を持つ使者が川を渡るのを確認した。"
  ]
 },
 {
  "n": 36,
  "id": "field165_36",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "狼煙が途切れた理由",
  "description": "狼煙台が襲われ、番兵が林に逃げた。\nこれでは敵の接近を城に知らせられない。\n隊長が本丸に指示を仰いだ。",
  "voices": {
   "mutsunokami_yoshiyuki": "こりゃいかん！　あそこが途切れたら、城まで知らせが届かんぜよ。主、どうするがか？",
   "tomoegata_naginata": "主、番兵は無事だ。だが、敵がいる限り、持ち場へは戻れぬだろう"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "狼煙台を奪い返して",
    3,
    5,
    0,
    2,
    0,
    "部隊が狼煙台を奪い返した。\n合図に応え、隣の山にも煙が上がった。",
    0
   ],
   [
    "番兵たちの安全を確保してから敵を退けて",
    2,
    2,
    0,
    1,
    0,
    "部隊は番兵を保護して敵を討った。\n持ち場に戻った番兵が狼煙を上げた。",
    0
   ],
   [
    "狼煙を上げるための薪も守って",
    2,
    3,
    0,
    1,
    10,
    "部隊は薪を守り、敵を退けた。\n番兵の上げた狼煙が城へ危機を伝えた。",
    0
   ]
  ],
  "recap": [
   "狼煙台を解放し、城まで本来の知らせが届くようにした。"
  ]
 },
 {
  "n": 37,
  "id": "field165_37",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "医師の行く先",
  "description": "病児のもとへ急ぐ医師を時間遡行軍が追う。\nその子も将来、多くの命を救う医師になる。\n部隊が本丸に指示を求めた。",
  "voices": {
   "jikkyuu_mitsutada": "……あの子が助からなければ、その先で救われる命まで変わってしまうね。主、どうしようか",
   "shokudaikiri_mitsutada": "急いだ方がよさそうだね。……主、僕たちはどう動けばいい？"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "医師が目的地に着くまで護衛して",
    3,
    5,
    0,
    2,
    0,
    "部隊が陰から医師を護衛した。\n医師は子供の家に着き、治療を始めた。",
    0
   ],
   [
    "追っている時間遡行軍を討伐して",
    2,
    2,
    0,
    1,
    0,
    "部隊は医師を追う敵を討った。\nやがて子供の命が助かったと知らせが届いた。",
    0
   ]
  ],
  "recap": [
   "医師の往診を妨げる時間遡行軍を撃退し、本来救われる命を守った。"
  ]
 },
 {
  "n": 38,
  "id": "field165_38",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "花嫁行列を狙う影",
  "description": "二家の争いを収める婚礼の日。\n時間遡行軍が花嫁行列の渡る橋を狙う。\n隊長が本丸に指示を仰いだ。",
  "voices": {
   "souza_samonji": "婚姻ひとつで家の行く末が決まる。……いつの世も、そういうものですね。さて、どうなさいます？",
   "yamanbagiri_chougi": "祝いの日に水を差そうとはね。……主、指示を頼むよ"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "橋を壊されないように守って",
    3,
    5,
    0,
    2,
    0,
    "部隊は橋を守り抜いた。\n花嫁行列の最後尾まで無事に渡り切った。",
    0
   ],
   [
    "行列が来る前に敵を橋から遠ざけて",
    2,
    2,
    0,
    1,
    0,
    "部隊は行列が着く前に敵を橋から遠ざけた。\n花嫁の駕籠は予定どおり橋を渡った。",
    0
   ]
  ],
  "recap": [
   "花嫁行列を狙った歴史改変を阻止し、婚姻が無事に結ばれた。"
  ]
 },
 {
  "n": 39,
  "id": "field165_39",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "燃やされる絵図",
  "description": "用水路の絵図が眠る蔵に、火を持つ敵が迫る。\n部隊が本丸に指示を求めた。",
  "voices": {
   "kasen_kanesada": "長い年月をかけて描き上げたものを、一瞬で灰にするつもりか。……君、どうする？",
   "hachisuka_kotetsu": "絵図だけでなく、火が回れば町にも被害が及ぶ。主、判断を頼むよ"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "火を放たれる前に敵を討って",
    3,
    5,
    0,
    2,
    0,
    "部隊は火を放たれる前に敵を討った。\n翌朝、絵図は無事に引き渡された。",
    0
   ],
   [
    "蔵の周囲を守りながら敵を退けて",
    2,
    2,
    0,
    1,
    0,
    "部隊は蔵の周囲で敵を退けた。\n町に火の手が上がることもなかった。",
    0
   ],
   [
    "ほかに火を放とうとしている敵がいないか確認して",
    2,
    3,
    0,
    1,
    10,
    "部隊は裏手の敵も見つけて討った。\n隠された火種も残さず消した。",
    0
   ]
  ],
  "recap": [
   "用水路の絵図を焼失から守り、工事が予定どおり始まることを確認した。"
  ]
 },
 {
  "n": 40,
  "id": "field165_40",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "刀剣男士を狙うもの",
  "description": "調査中の部隊に時間遡行軍が迫る。\n狙いは刀剣男士自身だ。隊長が指示を求めた。",
  "voices": {
   "kashuu_kiyomitsu": "……あー、これ、俺たちを狙ってるね。主、どうする？　相手していい？",
   "hizen_tadahiro": "ちっ、しつけえな。……主、こいつら斬っちまっていいか？",
   "yamatonokami_yasusada": "へえ、向こうから来てくれるんだ。……主、命令は？"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "無理のない範囲で迎え撃って",
    3,
    5,
    0,
    2,
    0,
    "部隊は追手を迎え撃った。\n周囲の安全を確かめ、調査を再開した。",
    0
   ],
   [
    "これ以上追ってこられないようにして、任務を優先して",
    2,
    2,
    0,
    1,
    0,
    "部隊は敵がひるんだ隙に追跡を振り切った。\n次の調査地へ無事に到着した。",
    0
   ]
  ],
  "recap": [
   "部隊を狙う時間遡行軍の襲撃を退け、任務を継続した。"
  ]
 },
 {
  "n": 41,
  "id": "field165_41",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "途絶えた本丸との通信",
  "description": "本丸との通信が途絶えた直後、敵が現れた。\n隊長は指示を待たず、応戦を命じた。",
  "voices": {
   "heshikiri_hasebe": "主！　……っ、聞こえませんか。……ならば、ここは俺が判断する",
   "yamanbagiri_kunihiro": "……返事がない。だが、ここで立ち止まるわけにはいかない",
   "ookanehira": "主との連絡が取れんだと？　……ふん、この程度で俺が怯むと思うなよ！"
  },
  "authored": true,
  "auto": true,
  "battle": true,
  "customChoices": [
   [
    "",
    3,
    5,
    0,
    2,
    0,
    "部隊が敵の妨害装置を壊し、通信が戻った。\n無事を聞いた審神者がほっと息をついた。",
    0
   ]
  ],
  "recap": [
   "通信妨害を行っていた時間遡行軍を撃破し、本丸との連絡を回復した。"
  ]
 },
 {
  "n": 42,
  "id": "field165_42",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "雨に紛れた襲撃",
  "description": "雨の山道で、両側から時間遡行軍が迫った。\n本丸に連絡する間もなく戦闘が始まった。",
  "voices": {
   "ookurikara": "……そこにいるのは分かっていた",
   "imanotsurugi": "かくれていたって、ぼくにはわかりますよ！",
   "ichimonji_norimune": "おやおや。じじいに雨の中で働けってか。……仕方ないねえ"
  },
  "authored": true,
  "auto": true,
  "battle": true,
  "customChoices": [
   [
    "",
    3,
    5,
    0,
    2,
    0,
    "部隊は挟み撃ちを切り抜けた。\n隊長は任務を続けられると本丸に伝えた。",
    0
   ]
  ],
  "recap": [
   "雨に紛れて襲撃してきた時間遡行軍を撃退した。"
  ]
 },
 {
  "n": 43,
  "id": "field165_43",
  "kind": "special",
  "label": "歴史改変",
  "glyph": "史",
  "title": "すり替えられた書状",
  "description": "大名宛ての書状が偽物にすり替わった。\n使者が宿を発つ前にと、部隊が指示を仰いだ。",
  "voices": {
   "yamanbagiri_chougi": "筆跡までよく似せてある。ずいぶん手の込んだ真似をするね。……主、どうする？",
   "ichimonji_norimune": "たかが紙切れ一枚で戦の行方が変わる。まったく、厄介なものだなあ"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "本物の書状を探して",
    3,
    5,
    0,
    2,
    10,
    "部隊は宿の裏手で本物を発見した。\n使者は正しい書状を持って出発した。",
    1
   ],
   [
    "時の政府に復元を依頼する",
    3,
    2,
    0,
    1,
    5,
    "審神者の要請で時の政府が書状を復元した。\n出発前の使者の手元に本物が戻った。",
    1
   ],
   [
    "すり替えが起きた場所を調べて",
    1,
    0,
    0,
    1,
    0,
    "部隊は荷物の預け先で本物を取り戻した。\nすり替えに使われた道具も回収した。",
    0
   ]
  ],
  "recap": [
   "援軍に関する書状のすり替えを解消し、本来の内容が届けられた。"
  ]
 },
 {
  "n": 44,
  "id": "field165_44",
  "kind": "special",
  "label": "歴史改変",
  "glyph": "史",
  "title": "開かない関所",
  "description": "旅人の名が関所の帳面から消えた。\n後に歌人となる旅人は今日ここを通るはず。\n隊長が記録の確認を求めた。",
  "voices": {
   "kasen_kanesada": "この旅を経て生まれる歌もある。ここで引き返させるわけにはいかないね。君、何か分かったかい？",
   "jikkyuu_mitsutada": "名前のあったところだけ、紙の様子がおかしいんだ。……主の方で、確かめられるかな？"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "改変前の記録を政府に確認してもらう",
    3,
    5,
    0,
    2,
    10,
    "時の政府が改変前の記録を照合した。\n帳面に名が戻り、旅人は通行を許された。",
    1
   ],
   [
    "関所に残っている別の帳面を調べて",
    3,
    2,
    0,
    1,
    5,
    "部隊は別の帳面に旅人の名を見つけた。\n記録の裏が取れ、旅人は関所を通った。",
    1
   ]
  ],
  "recap": [
   "関所の帳面に加えられた改変を解消し、旅人が本来の旅を続けられるようにした。"
  ]
 },
 {
  "n": 45,
  "id": "field165_45",
  "kind": "special",
  "label": "歴史改変",
  "glyph": "史",
  "title": "季節外れの桜",
  "description": "真冬の村で桜が満開になった。\n根元には時間を進める器具がある。\n隊長が本丸に対処を尋ねた。",
  "voices": {
   "mikazuki_munechika": "冬に桜とは、なんとも風流な眺めだが……このまま愛でているわけにもいかぬな",
   "himetsuru_ichimonji": "……雪の中で桜、ね。きれいだけどさ、これ、どうすんの？"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "器具を止めて、周囲の様子を確認して",
    3,
    5,
    0,
    2,
    10,
    "部隊が器具を止めると、雪解けも止まった。\n村には本来の冬景色が戻った。",
    1
   ],
   [
    "政府に器具の回収と時間の修復を依頼する",
    3,
    2,
    0,
    1,
    5,
    "時の政府が器具を回収し、時間を修復した。\n作物にも影響は残らなかった。",
    1
   ]
  ],
  "recap": [
   "季節を狂わせていた器具を取り除き、村の時間を正常に戻した。"
  ]
 },
 {
  "n": 46,
  "id": "field165_46",
  "kind": "special",
  "label": "歴史改変",
  "glyph": "史",
  "title": "消えた橋",
  "description": "川に架かっていたはずの橋がない。\n過去の工事が妨げられたらしい。\n隊長が調査の方針を尋ねた。",
  "voices": {
   "mutsunokami_yoshiyuki": "橋を壊したんじゃのうて、初めからなかったことにしたっちゅうがか……。主、どうするぜよ？",
   "uguisumaru": "なるほどな。橋ひとつなくなるだけで、人の行き来も随分と変わるだろう。さて、どうしたものか"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "橋を架ける予定だった時代へ調査を依頼する",
    3,
    5,
    0,
    2,
    10,
    "工事の時代に調査が入り、妨害が解かれた。\n部隊の目の前に橋が戻った。",
    1
   ],
   [
    "橋がなくなったことで生じた影響を調べて",
    3,
    2,
    0,
    1,
    5,
    "部隊が往来の変化から原因を突き止めた。\n時の政府が歴史を修復した。",
    1
   ],
   [
    "政府に周辺の歴史を照合してもらう",
    1,
    0,
    0,
    1,
    0,
    "時の政府が記録に基づいて橋を復元した。\n村人の往来が再開した。",
    0
   ]
  ],
  "recap": [
   "橋の建設にまつわる歴史改変が修復され、村々を結ぶ交通路が元に戻った。"
  ]
 },
 {
  "n": 47,
  "id": "field165_47",
  "kind": "special",
  "label": "歴史改変",
  "glyph": "史",
  "title": "救ってはならない命",
  "description": "今日、戦で命を落とすはずの武将が倒れた。\n傍らにある器具で傷を癒やせば歴史が変わる。\n隊長が静かに指示を仰いだ。",
  "voices": {
   "yamanbagiri_kunihiro": "……主。俺たちが守るべき歴史は、分かっている。……分かっては、いるんだが",
   "souza_samonji": "生きることすら許されない。……歴史を守るというのは、つくづく残酷ですね",
   "yamatonokami_yasusada": "……助けられるのに、助けちゃいけないんだよね。……ねえ、主"
  },
  "authored": true,
  "auto": false,
  "battle": false,
  "customChoices": [
   [
    "器具を回収して、そこを離れて。あとは私が政府に伝える",
    3,
    5,
    0,
    2,
    10,
    "部隊は器具だけを回収し、その場を離れた。\n審神者が政府への報告を引き受けた。",
    1
   ],
   [
    "政府に器具の回収を要請する。あなたたちは戻ってきて",
    3,
    2,
    0,
    1,
    5,
    "時の政府が器具の回収を引き受けた。\n部隊は武将を残し、帰路についた。",
    1
   ]
  ],
  "recap": [
   "時間遡行軍による介入を阻止した。歴史は本来の流れを辿った。"
  ]
 },
 {
  "n": 48,
  "id": "field165_48",
  "kind": "encounter",
  "label": "戦闘",
  "glyph": "戦",
  "title": "帰還を阻む影",
  "description": "帰還直前、時間遡行軍が転送地点を襲った。\n帰路を断たれ、隊長が本丸に指示を仰いだ。",
  "voices": {
   "heshikiri_hasebe": "主、敵が帰還を妨害しております。……ご安心ください。必ずや、あなたのもとへ戻ります",
   "kashuu_kiyomitsu": "もう、帰れると思ったのに……。主、そっちから状況見えてる？",
   "tsurumaru_kuninaga": "やれやれ、最後の最後にとんだ驚きだな。さて、主。どうする？"
  },
  "authored": true,
  "auto": false,
  "battle": true,
  "customChoices": [
   [
    "転送地点を守りながら敵を退けて",
    3,
    5,
    0,
    2,
    0,
    "部隊は転送地点を守りながら敵を退けた。\n本丸への転送が始まった。",
    0
   ],
   [
    "周辺の敵をすべて討伐してから帰還して",
    2,
    2,
    0,
    1,
    10,
    "部隊は周囲の敵を一掃した。\n安全を確かめ、全員で帰還した。",
    0
   ],
   [
    "別の帰還地点を政府に手配してもらう。無理はしないで",
    2,
    3,
    0,
    1,
    10,
    "時の政府が別の転送地点を手配した。\n部隊は戦闘を避け、無事に帰還した。",
    0
   ]
  ],
  "recap": [
   "帰還を妨害する時間遡行軍を退け、部隊は無事に本丸へ帰還した。"
  ]
 }
];
window.DROP_LINES={"kashuu_kiyomitsu":"主、刀見つけたよ。……ねえ、この子も連れて帰っていいよね？","kasen_kanesada":"おや、こんなところに一振り。……これもまた、何かの縁かな","mutsunokami_yoshiyuki":"おおっ！　主、刀を見つけたぜよ！","yamanbagiri_kunihiro":"……刀だ。主、本丸へ持ち帰るぞ","hachisuka_kotetsu":"主、刀を見つけたよ。ここに置いていくわけにはいかないね","jikkyuu_mitsutada":"……そうか。君も、誰かを待っていたのかな","hizen_tadahiro":"……刀が落ちてた。持って帰りゃいいんだろ？","sasanuki":"おっと、こんなところに。……はは、放っておけないねぇ","tsurumaru_kuninaga":"こいつはいい驚きだ！　さて、どんな奴が出てくるかな？","ookurikara":"……刀を拾った。持ち帰る","tomoegata_naginata":"主、刀を一振り発見した。そちらへ持ち帰ろう","heshikiri_hasebe":"主、刀を一振り発見いたしました。大切にお持ち帰りいたします","ookanehira":"ほう。なかなか立派な刀じゃないか！","imanotsurugi":"あるじさまー！　かたなをみつけましたよ！","souza_samonji":"……こんなところに置き去りとは。貴方のもとへ連れて帰りましょうか","shokudaikiri_mitsutada":"おや、こんなところにいたんだね。さあ、一緒に帰ろうか","uguisumaru":"ふむ、刀か。……主、土産が一つ増えたぞ","mikazuki_munechika":"おお、こんなところにおったか。では、共に帰るとしよう","goke_kanemitsu":"主ー、刀見つけたよ！　どんな子かなあ。楽しみだね","himetsuru_ichimonji":"ん？　……あ、刀だ。ねえ、主。拾ってきたよ","ichimonji_norimune":"おやおや。こんなところでお目にかかるとはねえ","nansen_ichimonji":"……ん？　おい、主。刀が落ちてるぜ。……にゃ","yamanbagiri_chougi":"へえ、こんなところに。主、君のもとへ一振り連れて帰るよ","yamatonokami_yasusada":"あれ、刀だ。……主、新しい仲間になるかもしれないよ"};
window.DROP_FIND='帰り道、草むらに光るものがあった。\n草を分けると、そこに一振りの刀。\n拾い上げた手に、かすかな気配が伝わった。';
window.DROP_HOME='本丸へ持ち帰られた一振りに、審神者が霊力を注ぐ。やがて刀は淡い光に包まれ、舞い散る桜の花びらの中から、人の姿が現れた。';
window.CARD_RULES={light:{count:3,goal:7,partial:4,bonus:100},normal:{count:4,goal:9,partial:5,bonus:60},important:{count:5,goal:11,partial:6,bonus:80},investigation:{count:5,goal:11,partial:6,bonus:50}};
for(const [k,r] of Object.entries(CARD_RULES)){if(JOURNEY_TYPES[k]){JOURNEY_TYPES[k].rounds=r.count;JOURNEY_TYPES[k].desc=`現地から届く${r.count}枚の絵札を読み、部隊の報告に応じて任務を進める。`;}}
for(const m of INVESTIGATIONS)m.desc='五枚の絵札で記録を集め、最後に調査を総括する。歴史知識は不要。';
window.REPAIR_MOTIFS=['桜','月','楓','雪'];
// 0.9.8: playable mission list and shorter games.
CARD_RULES.normal.count=3; CARD_RULES.normal.goal=7; CARD_RULES.normal.partial=4;
CARD_RULES.important.count=4; CARD_RULES.important.goal=9; CARD_RULES.important.partial=5;
delete CARD_RULES.investigation;
for(const [k,r] of Object.entries(CARD_RULES)){JOURNEY_TYPES[k].rounds=r.count;JOURNEY_TYPES[k].desc=`${r.count}枚の絵札で部隊の報告を確認する。`;}
for(const m of INVESTIGATIONS){m.kind='investigationMatch';m.desc='同じ紋章を2枚ずつ照合する。歴史知識は不要。';}
const activityReport=MISSIONS.find(m=>m.id==='report');activityReport.name='本丸の活動報告';activityReport.reward=0;activityReport.desc='政府へ定期活動報告を提出する。';
window.PLAYABLE_MISSIONS=[activityReport,...INVESTIGATIONS];
window.INVESTIGATION_MOTIFS=['星','月','鏡','雷'];
// 一度限りの12調査。1回2～3枚、人生全体の特別鍛刀上限は従来どおり。
INVESTIGATIONS.forEach((m,i)=>m.reward=i<2?3:2);

for(const k of ['battle','expedition']) GAME_CARE[k]=['おかえり。ゆっくり休んでね','道中の話を聞かせて','任務の報告をお願い'];
