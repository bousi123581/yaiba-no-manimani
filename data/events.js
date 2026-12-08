// 共通イベント。speaker は会話カテゴリ。効果はゲーム内の数値のみ。
window.EVENTS=[
 {id:'tea',title:'縁側のお茶',text:'当番の合間に、お茶の支度が整った。',speaker:'daily',choices:[{text:'一緒に休憩する',affection:4,trust:2,health:3},{text:'皆を誘う',unity:9},{text:'仕事を分担して休む',trust:4,health:2}]},
 {id:'garden',title:'庭の手入れ',text:'季節に合わせて庭を整えることになった。',speaker:'season',choices:[{text:'皆で手入れする',unity:4,affection:3},{text:'担当の刀に任せる',trust:4,resources:40},{text:'花を増やす',resources:-40,unity:6}]},
 {id:'meal',title:'本丸の食卓',text:'台所から良い香りが漂ってくる。',speaker:'daily',choices:[{text:'皆と食事をする',unity:6,affection:3},{text:'献立を相談する',trust:3,unity:3},{text:'当番に感謝する',affection:4}]},
 {id:'repair',title:'設備の見直し',text:'長く使った建具の修繕が必要になった。',speaker:'task',choices:[{text:'資源を使って整備する',resources:-80,stability:8},{text:'政府に支援を相談する',experience:2,stability:4},{text:'皆で片付けを進める',unity:4,stability:3}]},
 {id:'archive',title:'古い記録',text:'本丸の日誌を整理していると、以前の出来事が目に留まった。',speaker:'long',choices:[{text:'思い出を語る',affection:5,trust:3},{text:'年表に記録する',experience:5},{text:'皆と読み返す',unity:5}]},
 {id:'seasonal',title:'季節の便り',text:'新しい季節が訪れた。皆が庭の様子を気にしている。',speaker:'season',choices:[{text:'庭を眺める',affection:3,health:2},{text:'小さな催しを開く',resources:-30,unity:7},{text:'いつも通り過ごす',trust:2}]},
 {id:'health',title:'休養の提案',text:'このところ疲れがたまっている。刀剣男士たちが休養を提案した。',speaker:'care',choices:[{text:'業務を委任して休む',health:18,trust:5},{text:'政府の支援を受ける',health:13,experience:1},{text:'仕事量を調整する',health:10}]},
 {id:'pair',title:'当番の合間',text:'二振りが同じ当番を終え、庭先で言葉を交わしている。',speaker:'task',pair:true,choices:[{text:'協力に感謝する',unity:5,trust:3,pair:8},{text:'二振りに休憩を勧める',pair:6,unity:4},{text:'それぞれのやり方を尊重する',pair:5,trust:2}]},
 {id:'crisis',title:'本丸の異常警報',text:'架空の時空異常により本丸の結界が不安定になった。政府の支援を受け、紋様を整える必要がある。',speaker:'care',game:'pattern',choices:[]},
 {id:'illness',title:'療養の時期',text:'体調の変化があり、政府から療養の案内が届いた。',speaker:'care',choices:[{text:'療養と業務の委任を選ぶ',health:19,trust:5},{text:'医療支援を受けながら暮らす',health:11},{text:'本丸の今後を相談する',health:6,unity:6}]}
];
window.ANNIVERSARY={title:'本丸の節目',text:'これまでの日々を振り返り、次の年月に向けた方針を考える。',choices:[{text:'暮らしを大切にする',unity:13},{text:'歴史を守る仕事に励む',experience:10},{text:'皆に役割を委ねる',trust:5,stability:5}]};
// 0.4 ハプニング。cast 指定のイベントは該当刀が両方いる時だけ抽選。
EVENTS.push(
 {id:'surprise_petals',title:'思いがけない花吹雪',text:'鶴丸が用意した紙の花びらが長谷部の書類に舞い落ちた。二振りは顔を見合わせている。',cast:['tsurumaru_kuninaga','heshikiri_hasebe'],choices:[{text:'鶴丸に片付けを頼む',trust:2,stability:2},{text:'長谷部を労う',otherAffection:4,otherTrust:3,unity:1},{text:'一緒に笑って片付ける',otherAffection:2,unity:7,affection:2}]},
 {id:'missing_tea',title:'消えた茶菓子',text:'お茶の支度をしていた当番が、茶菓子の皿を探していた。別の部屋へ運んだ者がいるかもしれない。',speaker:'daily',choices:[{text:'皆で探してみる',unity:4,affection:2},{text:'新しいお菓子を用意する',resources:-20,unity:5},{text:'お茶だけでも楽しもう',trust:2,health:1}]},
 {id:'rain_laundry',title:'急な雨',text:'晴れていた庭に急に雨が降り始めた。物干しには、まだ取り込んでいない布が残っている。',speaker:'task',choices:[{text:'一緒に片付ける',unity:4,affection:3},{text:'近侍に任せてお茶を用意する',unity:4,trust:2},{text:'干し場所を整備する',resources:-35,stability:5}]},
 {id:'flower_pot',title:'鉢植えの行方',text:'いつもの場所に鉢植えがない。庭を見渡すと、離れた場所に見覚えのある鉢が置かれていた。',speaker:'season',choices:[{text:'移した理由を聞く',trust:6},{text:'新しい場所を一緒に考える',affection:4,unity:2},{text:'そのまま様子を見よう',stability:2,trust:2}]},
 {id:'lost_letter',title:'宛名のない手紙',text:'廊下に宛名のない手紙が落ちていた。誰のものか、当番の刀が困っている。',speaker:'task',choices:[{text:'持ち主を一緒に探す',trust:4,unity:2},{text:'近侍に預ける',stability:3,trust:2},{text:'皆に落とし物を知らせる',unity:5}]},
 {id:'surplus_harvest',title:'豊作の知らせ',text:'畑の収穫が思ったより多かった。台所では使い道を相談している。',speaker:'daily',choices:[{text:'皆で食事会を開く',unity:6,affection:3},{text:'保存食を作る',resources:80,stability:2},{text:'他の本丸と分け合う',experience:2,unity:2}]},
 {id:'quiet_library',title:'本の雪崩',text:'書庫の整理中、棚から数冊の本が滑り落ちた。幸い誰にも怪我はなく、当番の刀が床に散らばった本を見下ろしている。',speaker:'task',choices:[{text:'一緒に整理する',trust:3,affection:3},{text:'棚を整備する',resources:-40,stability:5},{text:'休憩してから再開する',unity:3,health:1}]},
 {id:'unexpected_guest',title:'思わぬおすそ分け',text:'政府から届いた荷物を開けると、季節の菓子が入っていた。どのように分けるか、皆で相談することになった。',speaker:'daily',choices:[{text:'お茶会を開く',unity:8},{text:'当番の刀に配ってもらう',trust:3,affection:2},{text:'後日の楽しみに取っておく',stability:2,resources:20}]}
);
// 0.5：事件の前後を一つの場面として扱う。期間は月単位。
EVENTS.push(
 {id:'bell_wind',title:'風鈴の音',text:'風鈴がひっきりなしに鳴る。風が強いので、皆が少し気にしている。',choices:[{text:'風の弱い場所へ移す',stability:3,trust:2},{text:'しばらく外しておく',health:1},{text:'音を楽しめる場所を探す',affection:3,unity:2}]},
 {id:'extra_rice',title:'炊きすぎたご飯',text:'炊事当番がいつもより多く米を炊いてしまった。',choices:[{text:'おにぎりにして配ろう',unity:7},{text:'明日の分に取っておこう',resources:25},{text:'当番と一緒に片付けよう',affection:3,trust:2}]},
 {id:'mixed_slippers',title:'似た履物',text:'玄関に同じような履物が二組並んでいた。取り違えてしまったらしく、持ち主が自分のものを探している。',choices:[{text:'持ち主に声を掛ける',unity:3},{text:'目印を付けよう',stability:3},{text:'一緒に並べ直す',affection:3}]},
 {id:'wet_veranda',title:'濡れた縁側',text:'朝の雨で縁側が濡れている。座れる場所を探す刀がいた。',choices:[{text:'一緒に拭こう',affection:3,unity:2},{text:'今日は室内で休もう',health:2},{text:'日が出るまで待とう',unity:2}]},
 {id:'gift_wrapping',title:'包み紙の工夫',text:'贈り物を包む紙が足りなくなり、当番が考え込んでいる。',choices:[{text:'手元の紙で工夫しよう',experience:2,trust:2},{text:'新しい紙を用意する',resources:-15,unity:3},{text:'皆に余りがないか聞こう',unity:3}]},
 {id:'lost_bookmark',title:'栞の代わり',text:'読みかけの本から栞がなくなり、どこまで読んだか分からなくなった。',choices:[{text:'一緒に頁を探す',affection:4},{text:'新しい栞を作る',trust:3},{text:'もう一度読むのもいいね',unity:2}]},
 {id:'sleepy_cat',title:'庭の来客',text:'庭の端で猫が眠っている。通りかかった刀が足を止めた。',choices:[{text:'静かに見守ろう',affection:3},{text:'水を置いておこう',affection:3},{text:'邪魔をせず別の道を通ろう',trust:2}]},
 {id:'too_many_flowers',title:'花瓶が足りない',text:'庭から持ち帰った花が思いのほか多く、花瓶が足りない。',choices:[{text:'空き瓶を使おう',resources:10,experience:1},{text:'皆の部屋に分けよう',unity:5},{text:'押し花にして残そう',trust:3,affection:2}]},
 {id:'quiet_birthday',title:'小さな祝い',text:'皆で小さな祝いの支度をしていたら、飾りが一つ余った。',choices:[{text:'玄関にも飾ろう',unity:3},{text:'次の祝いに取っておこう',stability:2},{text:'皆で記念に眺めよう',unity:3,affection:2}]},
 {id:'sunny_blankets',title:'日向の取り合い',text:'日当たりのよい場所に布団が集まっている。干す場所を譲り合うことになった。',choices:[{text:'順番を決めよう',trust:3,stability:2},{text:'別の場所も探そう',unity:3},{text:'今日は半分だけ干そう',health:1}]},
 {id:'ink_stain',title:'墨のしみ',text:'日誌を書く手元から墨が一滴、机に落ちた。幸い、書きかけの頁は汚れなかった。',choices:[{text:'一緒に拭き取ろう',affection:3},{text:'下敷きを用意しよう',resources:-10,stability:3},{text:'予備の布を探そう',trust:2}]},
 {id:'tea_temperature',title:'冷めたお茶',text:'話に夢中になっているうちに、お茶がすっかり冷めてしまった。',choices:[{text:'淹れ直して話を続ける',affection:4},{text:'冷たいまま飲もう',health:1},{text:'次は温かいうちに飲もう',trust:2}]}
);
// 選択に対応する地の文。無関係な別会話の台詞を差し込まない。
window.EVENT_OUTCOMES={
 tea:['二人で茶を飲み、ひと息ついた。','皆を呼ぶと、縁側が賑やかになった。','残りの仕事を分け、落ち着いて茶を飲んだ。'],
 garden:['皆で庭を整え、道具を片付けた。','担当の刀が庭を整え、あとで報告に来た。','季節に合う花の苗を選び、空いていた花壇に植えた。庭に新しい色が加わった。'],
 meal:['同じ食卓を囲み、料理の話をした。','好みを聞きながら次の献立を決めた。','当番に礼を伝え、食事をおいしくいただいた。'],
 repair:['必要な資材を揃え、建具を整えた。','政府に修繕の必要な箇所を伝え、支援を手配してもらった。','皆で物を移動し、修繕しやすくした。'],
 archive:['古い日誌を開き、当時の思い出を語り合った。','出来事を年表に追記した。','皆を呼び、それぞれの記憶を聞いた。'],
 seasonal:['庭を歩き、季節の変化を眺めた。','皆で小さな催しを楽しんだ。','催しは開かず、いつも通り当番を済ませた。休憩の折に庭を眺め、季節の移ろいを話題にした。'],
 health:['仕事を分担し、休養に専念した。','政府の支援を受け、生活の負担を減らした。','予定を減らし、無理のないペースにした。'],
 illness:['療養の間、近侍が業務を引き継いだ。','支援を受け、普段の生活を続けた。','これからの本丸について皆と話し合った。'],
 anniversary:['皆の暮らしを支える方針を確かめた。','歴史を守る仕事への意気込みを伝えた。','役割を分け、皆の判断を尊重することにした。'],
 missing_tea:['茶菓子が別室から見つかった。皆でお茶を楽しんだ。','新しい菓子を用意してお茶にした。','温かい茶を飲みながら話した。'],
 rain_laundry:['皆で急いで布を取り込んだ。まだ乾いていないものは軒下へ干し直した。','近侍が布を取り込み、温かい茶を囲んだ。','雨の日でも困らないよう干し場所を整えた。'],
 flower_pot:['鉢を移した当番に尋ねると、日がよく当たる場所を選んだという。移した先の鉢を一緒に確かめた。','一緒に鉢の位置を決め直した。','新しい場所で育つ様子を見守ることにした。'],
 lost_letter:['当番と心当たりのある者に尋ねて回ると、手紙を落とした刀が名乗り出た。封を開けずに本人へ返した。','手紙を近侍に預けた。後で近侍から、持ち主が見つかり返却できたとの報告を受けた。','落とし物を知らせたところ、持ち主が取りに来た。'],
 surplus_harvest:['収穫した野菜を皆で味わった。','余った分を保存食にした。','分けられる野菜を箱に詰め、他の本丸へ届けた。後日、礼の知らせが届いた。'],
 quiet_library:['散らばった本を一緒に棚へ戻した。','本を床から拾い、棚の緩んだ部分を直した。本を戻し、傾かないことを確かめた。','落ちた本を通路から拾い上げ、ひと休みした。作業を再開する時に棚の状態を確かめ、本を戻した。'],
 unexpected_guest:['皆で菓子を分け、お茶を楽しんだ。','当番が各部屋に菓子を届けた。','菓子を保管し、後日の楽しみにした。'],
 bell_wind:['風鈴を移すと音が穏やかになった。','風が弱まるまで風鈴を外した。','ちょうどよい場所が見つかり、皆で音を楽しんだ。'],extra_rice:['おにぎりを作り、皆で分けた。','翌日の分を取り分け、保存の支度をした。炊事当番は翌朝の献立も書き添えた。','余った飯を器に移して保存し、炊事当番と釜を片付けた。'],mixed_slippers:['履物を取り違えた二人に声を掛け、互いのものを確かめてもらった。','持ち主を確かめてから、それぞれの置き場所に違う目印を付けた。次からは並んでいても区別しやすくなった。','二組の履物を持ち主に確かめてもらった。それぞれの場所に並べ直し、玄関を片付けた。'],wet_veranda:['縁側を拭き、座れるようにした。','室内で一息ついた。','室内で待つうちに日が差した。縁側の水滴が乾いてから、外へ出た。'],gift_wrapping:['短い包み紙を二枚重ね、継ぎ目が目立たないように折った。贈り物は手元の紙だけで包めた。','新しい紙で贈り物を包んだ。','皆に声を掛けると、贈り物を覆える大きさの紙が見つかった。持ち寄った紙を使って包み終えた。'],lost_bookmark:['読みかけの頁が見つかった。','覚えている場面を手掛かりに頁を探し、次に迷わないよう新しい栞を挟んだ。','少し前の頁から読み直した。'],sleepy_cat:['猫が目を覚ますまで静かに見守った。','水を置き、そっと離れた。','別の道を通り、猫を起こさずに済んだ。'],too_many_flowers:['空き瓶を洗って水を入れ、花瓶に収まらなかった花を生けた。倒れないよう安定した場所に置いた。','花を部屋ごとに分け、各部屋にある器に生けてもらった。余った花も飾る場所が決まった。','花瓶に入らなかった花から押し花にするものを選び、紙に挟んだ。乾くまで取り出さずに置くことにした。'],quiet_birthday:['玄関にも小さな飾りが加わった。','飾りを次の祝いまで保管した。','余った飾りも卓に置き、支度を終えた皆で眺めた。'],sunny_blankets:['最初に干した布団を取り込む時刻を決めた。日向が空いてから次の組を広げた。','庭の端で、布団を広げても通行の妨げにならない日向を探した。空いた物干しに残りを掛けた。','今日は半分だけ日向に干した。残りは別の日に回すことにした。'],ink_stain:['机を拭き、日誌の続きを書いた。','机の墨を拭き取ってから日誌の下に敷物を置いた。筆を取り直し、続きを書いた。','予備の布で机を拭いた。'],tea_temperature:['新しい茶を淹れ、話の続きを楽しんだ。','冷めた茶を飲み、話に戻った。','冷めた茶を飲み終え、次は淹れたてのうちに味わおうと話した。']
};
EVENTS.find(e=>e.id==='lost_letter').cooldown=CFG.letterCooldown;
// 同グループの専用会話：通常の交流後に解放。複数候補を追加できる。
for(const g of GROUP_SCENES)EVENTS.push({id:g.id,title:g.title,text:g.text,cast:g.cast,groupScene:g,minPair:45,cooldown:24,choices:g.choices.map((text,i)=>({text,...g.effects[i]}))});
EVENTS.push({id:'unity_low',title:'本丸の話し合い',text:'当番の予定がうまく合わず、近侍が皆の意見を聞く時間を提案した。',maxUnity:39,choices:[{text:'皆の意見を聞いて予定を調整する',unity:10,trust:3},{text:'少し休憩してから話す',unity:6,health:3},{text:'今の予定をそのまま続ける',unity:-3,trust:-2}]},{id:'unity_high',title:'みんなの持ち寄り',text:'皆がそれぞれお茶や菓子を持ち寄ってきた。',minUnity:80,choices:[{text:'一緒に楽しむ',unity:3,affection:3},{text:'準備してくれた皆に礼を言う',trust:3,unity:2}]});
EVENT_OUTCOMES.unity_low=['皆で予定を調整し、無理なく当番を進めることにした。','一息ついてから、落ち着いて相談した。','予定は変えず、後日改めて相談することになった。'];
EVENT_OUTCOMES.unity_high=['皆とお茶を囲んだ。','準備をしてくれた皆に感謝を伝えた。'];

// 休養の選択は体調と霊力の双方に反映。
for(const e of EVENTS.filter(x=>["health","illness"].includes(x.id)))for(const c of e.choices)c.spirit=CFG.specialRestSpirit;
EVENTS.push({id:'quiet_time',title:'静かな時間',text:'庭の端で大倶利伽羅が静かに過ごしている。こちらに気づくと、短く声を掛けた。',cast:['ookurikara'],choices:[{text:'分かった。またあとでね',trust:3},{text:'用件だけ伝えてもいい？',trust:1},{text:'今すぐ一緒に来てほしい',affection:-2,trust:-2}]});
EVENT_OUTCOMES.quiet_time=['一人で過ごす時間を尊重し、別の場所へ向かった。','用件だけを伝え、後で話すことにした。','大倶利伽羅は急な頼みを聞いても席を立たなかった。用件を改めることにして、その場を離れた。'];
EVENTS.push({id:'seasonalCold',title:'風邪のお見舞い',text:'少し体調を崩した審神者のもとへ、刀剣男士が様子を見に来た。',speaker:'care',cooldown:12,choices:[{text:'ゆっくり休養する',effects:{health:8,spirit:25,trust:1}},{text:'業務を分担してもらう',effects:{health:5,spirit:15,trust:2}},{text:'政府に相談し、休養する',effects:{health:8,spirit:20}}]});
EVENTS.push({id:'managementWarning',title:'本丸運営の改善勧告',text:'政府から本丸の暮らしと運営を見直すよう連絡が届いた。休養や支援によって改善できる。',speaker:'care',choices:[{text:'政府の支援を受けて改善する',effects:{health:5,spirit:25,unity:12,stability:15,resources:150}},{text:'休養と業務の見直しを行う',effects:{health:5,spirit:25,unity:8,stability:10}},{text:'現在の運営方針を維持する',effects:{}}]});

for(const e of EVENTS.filter(e=>["seasonalCold","managementWarning"].includes(e.id)))for(const c of e.choices){Object.assign(c,c.effects);delete c.effects;}

// Ver.0.10.1 独自創作の固有交流10件。
{const additional=[
 {
  "id": "v101_pair_1",
  "group": "ゆかりの交流",
  "cast": [
   "ichimonji_norimune",
   "himetsuru_ichimonji"
  ],
  "title": "茶席の間合い",
  "text": "則宗が茶を用意していると、姫鶴が少し離れて座った。",
  "open": [
   "おや、今日はそこか。茶はここにあるぞ。",
   "ん。後でもらう。今はここでいい。"
  ],
  "choices": [
   "静かに見守る",
   "茶を置いていく",
   "別の席を用意する"
  ],
  "replies": [
   [
    "はは、好きなようにするがよい。",
    "ん、ありがと。"
   ],
   [
    "気を遣わせたな。いただこう。",
    "そこに置いといて。"
   ],
   [
    "ふむ、席は多い方がよいな。",
    "そうだね。好きなとこ選べるし。"
   ]
  ],
  "outcomes": [
   "則宗は茶を淹れ、姫鶴は少し離れた席で休んでいた。互いの席を詰めることなく茶の時間が続いた。",
   "茶を置いてその場を離れた。姫鶴は好きな時に湯呑みを取ることができた。",
   "座布団を一枚増やすと、どちらも好きな場所を選べるようになった。"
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
 {
  "id": "v101_pair_2",
  "group": "ゆかりの交流",
  "cast": [
   "himetsuru_ichimonji",
   "nansen_ichimonji"
  ],
  "title": "縁側の猫",
  "text": "姫鶴が縁側で休んでいると、南泉が庭の猫を見つけた。",
  "open": [
   "あ、あそこにいる。南泉、知り合い？",
   "知り合いじゃねえよ！ ……寝てるだけだろ。"
  ],
  "choices": [
   "猫をそっと見守る",
   "水を用意する",
   "二振りにお茶を勧める"
  ],
  "replies": [
   [
    "ん。起こさないでおこ。",
    "おう、そうしとけ。"
   ],
   [
    "日陰に置けばいいんじゃない？",
    "ああ。びっくりさせんなよ。"
   ],
   [
    "じゃ、ここで飲もうかな。",
    "俺にもくれ。"
   ]
  ],
  "outcomes": [
   "二振りは縁側から庭の猫を眺めた。猫は眠ったままで、誰も近づかなかった。",
   "水を日陰に置いた。姫鶴と南泉は猫を起こさないよう縁側へ戻った。",
   "二振りに茶を用意した。猫が起きるまで、縁側で静かに茶を飲んだ。"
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
 {
  "id": "v101_pair_3",
  "group": "ゆかりの交流",
  "cast": [
   "samidare_gou",
   "murakumo_gou"
  ],
  "title": "雨宿りの一句",
  "text": "雨が降り、五月雨と村雲が軒下にいた。",
  "open": [
   "雨音がよく聞こえますね。ひと句、考えてみましょうか。",
   "雨さん、ここなら濡れないし、もう少し待てるね。"
  ],
  "choices": [
   "雨の音を聞く",
   "温かいお茶を持ってくる",
   "句を記録する"
  ],
  "replies": [
   [
    "静けさの中にも音がありますね。",
    "なんか落ち着くね。"
   ],
   [
    "ありがとうございます。ゆっくりいただきます。",
    "あったかい……助かるよ。"
   ],
   [
    "では、今の景色を言葉にしてみましょう。",
    "後で読み返すのもいいかもね。"
   ]
  ],
  "outcomes": [
   "軒下で三人は雨音に耳を澄ませた。五月雨は葉から落ちる雫の音にも気づいた。",
   "軒下へ温かい茶を運んだ。村雲は湯呑みを手に取り、雨脚が弱まるのを待った。",
   "五月雨は雨の庭を題に句帳へ書き留めた。村雲もその頁を眺めた。"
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
 {
  "id": "v101_pair_4",
  "group": "ゆかりの交流",
  "cast": [
   "buzen_gou",
   "murakumo_gou"
  ],
  "title": "歩幅を合わせて",
  "text": "豊前が散歩に出るところで村雲が足を止めた。",
  "open": [
   "お、雲さん。今日はゆっくり行くか？",
   "うん。遠くまで行かなくてもいい？"
  ],
  "choices": [
   "近くを散歩する",
   "休憩を先にする",
   "別々に過ごす"
  ],
  "replies": [
   [
    "いいぜ。庭の先にも見るもんはあるからな。",
    "それなら行けそう。"
   ],
   [
    "おう、風の通るとこで休むか。",
    "ありがと、少し座りたい。"
   ],
   [
    "じゃ、帰ったら景色の話でもしようぜ。",
    "うん、気をつけてね。"
   ]
  ],
  "outcomes": [
   "豊前と村雲は庭の近くをゆっくり歩いた。遠くへは行かず、花の咲いた場所を見て戻った。",
   "風が通る場所に座り、村雲が落ち着いてから散歩に出た。",
   "豊前は散歩へ出かけ、村雲は庭で休んだ。帰ってきた豊前が見つけた景色の話をした。"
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
 {
  "id": "v101_pair_5",
  "group": "ゆかりの交流",
  "cast": [
   "yamanbagiri_kunihiro",
   "yamanbagiri_chougi"
  ],
  "title": "違う目録",
  "text": "国広と長義が備品の目録を前に意見を交わしていた。",
  "open": [
   "……こっちの方が、使う者には分かりやすいと思う。",
   "なるほど。理由があるなら聞こうじゃないか。"
  ],
  "choices": [
   "両案を見比べる",
   "試用してみる",
   "二振りに任せる"
  ],
  "replies": [
   [
    "使う者に確かめればいい。",
    "よし、判断の基準を揃えよう。"
   ],
   [
    "……結果を見れば分かる。",
    "それなら結論を急ぐ必要はないね。"
   ],
   [
    "分かった。使い勝手を確かめる。",
    "任された以上、納得できる案を出そう。"
   ]
  ],
  "outcomes": [
   "二つの目録を並べ、備品を使う者にも見てもらった。探しやすさを基準に違いを整理した。",
   "二つの方式を実際の当番で試すことにした。使い勝手を確かめた上で改めて決める。",
   "二振りはそれぞれの案を持って備品棚へ向かった。使う者の意見も聞いてから決めることにした。"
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
 {
  "id": "v101_pair_6",
  "group": "ゆかりの交流",
  "cast": [
   "kashuu_kiyomitsu",
   "yamatonokami_yasusada"
  ],
  "title": "当番の筆跡",
  "text": "二振りが古い当番帳を眺めていた。",
  "open": [
   "ねえ安定、この字、俺のじゃないからね。",
   "えー、そう？ でもここは清光の字だと思うけど。"
  ],
  "choices": [
   "昔の記録を読む",
   "新しい帳面を用意する",
   "二振りの話を見守る"
  ],
  "replies": [
   [
    "ちょっと、変なところばっか見ないでよ。",
    "懐かしいね。今はずっと読みやすくなったよ。"
   ],
   [
    "いいじゃん。今度はきれいに書こ。",
    "僕も手伝うよ。"
   ],
   [
    "まあ、こんなこともあったね。",
    "うん。今も悪くないよね。"
   ]
  ],
  "outcomes": [
   "古い当番帳をめくり、清光と安定は互いの筆跡を探した。以前の仕事を思い出しながら読んだ。",
   "新しい帳面を用意し、二振りで見出しを書いた。古い帳面も記録として棚へ戻した。",
   "清光と安定は当番帳をめくり、以前の出来事について話し続けた。"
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
 {
  "id": "v101_pair_7",
  "group": "ゆかりの交流",
  "cast": [
   "izuminokami_kanesada",
   "horikawa_kunihiro"
  ],
  "title": "手入れの道具",
  "text": "和泉守が道具を探すと、堀川が箱を持ってきた。",
  "open": [
   "国広、あの布どこにやった？",
   "兼さん、昨日こっちにしまったでしょう。ほら。"
  ],
  "choices": [
   "目印を付ける",
   "二振りに整理を任せる",
   "お茶に誘う"
  ],
  "replies": [
   [
    "おう、それなら探す手間が省けるな。",
    "いいですね。よく使うものから付けましょう。"
   ],
   [
    "任せろ。俺にも分かる置き方にするぜ。",
    "はい、兼さん。一緒にやりましょう。"
   ],
   [
    "じゃあ、片付けてからな。",
    "はい。お茶の支度もしますね。"
   ]
  ],
  "outcomes": [
   "よく使う道具の置き場所に目印を付けた。和泉守は必要な布がすぐ見つかることを確かめた。",
   "和泉守が置き場所を決め、堀川が箱を整理した。二振りで使う道具を取り出しやすくした。",
   "二振りは道具を片付け終えた。堀川が茶を用意し、当番の区切りに休んだ。"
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
 {
  "id": "v101_pair_8",
  "group": "ゆかりの交流",
  "cast": [
   "kasen_kanesada",
   "izuminokami_kanesada"
  ],
  "title": "器選び",
  "text": "歌仙と和泉守が万屋から持ち帰った器を比べていた。",
  "open": [
   "こちらの形には、余白の美しさがあるね。",
   "おれは使いやすい方がいいと思うけどな。"
  ],
  "choices": [
   "両方使ってみる",
   "皆の好みを聞く",
   "用途を分ける"
  ],
  "replies": [
   [
    "そうだね。実際の食卓でこそ分かることもある。",
    "おう、使えばいいところが分かるだろ。"
   ],
   [
    "うん、使う者の意見も大切だ。",
    "じゃ、広間に並べてみようぜ。"
   ],
   [
    "なるほど、使い分けも雅だね。",
    "それならどっちも無駄にならねえな。"
   ]
  ],
  "outcomes": [
   "二種類の器を食卓へ出して使い比べた。歌仙と和泉守はそれぞれの良いところを確かめた。",
   "器を広間に並べ、皆が普段使いたいものを尋ねた。二振りはその意見を聞いた。",
   "器の形と使いやすさを比べ、料理に合わせて使い分けることにした。"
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
 {
  "id": "v101_pair_9",
  "group": "ゆかりの交流",
  "cast": [
   "jikkyuu_mitsutada",
   "goke_kanemitsu"
  ],
  "title": "庭からのおすそ分け",
  "text": "実休が庭の花を記録していると、後家が野菜の籠を運んできた。",
  "open": [
   "今日はよく育ったね。こちらの花も新しい蕾があるよ。",
   "ほんとだ！ みんなにも見てもらいたいな。"
  ],
  "choices": [
   "広間に飾る",
   "成長を記録する",
   "皆に育て方を伝える"
  ],
  "replies": [
   [
    "いいね。名前の札も添えようか。",
    "じゃあ、野菜も台所に持っていくよ。"
   ],
   [
    "日付を書いておくと、来年も比べられるね。",
    "収穫の方も書いとこうかな。"
   ],
   [
    "うん。次に育てる人が困らないように。",
    "それなら、手伝いたい人も増えるかもね。"
   ]
  ],
  "outcomes": [
   "実休は花を広間に飾り、名前の札を添えた。後家は収穫した野菜を台所へ届けた。",
   "実休は蕾の様子と日付を書き、後家も収穫した野菜を記録した。",
   "実休と後家は次の庭仕事に役立つよう、花や野菜を育てた時の工夫を皆に伝えた。"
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
 {
  "id": "v101_pair_10",
  "group": "ゆかりの交流",
  "cast": [
   "shokudaikiri_mitsutada",
   "goke_kanemitsu"
  ],
  "title": "余った食材",
  "text": "燭台切と後家が食材の籠を見比べていた。",
  "open": [
   "せっかくなら、おいしく使い切りたいね。",
   "うん！ 皆の分にできそうな料理、考えようよ。"
  ],
  "choices": [
   "献立を相談する",
   "保存食を作る",
   "食事会を提案する"
  ],
  "replies": [
   [
    "じゃあ、旬の味を生かしてみようか。",
    "いいね。みんなの好みも聞いてくるよ。"
   ],
   [
    "うん、後日の食卓にも役立つね。",
    "それなら小分けにしておこう。"
   ],
   [
    "腕の見せどころだね。",
    "楽しみ！ 準備は任せて。"
   ]
  ],
  "outcomes": [
   "燭台切は旬の食材で献立を考えた。後家が皆の好みを聞き、料理を決めた。",
   "二振りは食材を小分けにし、保存できるものを選んだ。後日の献立にも使うことにした。",
   "燭台切と後家は食事会の準備を分担した。余った食材を皆で味わうことになった。"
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
 }
];
GROUP_SCENES.push(...additional);for(const g of additional)EVENTS.push({id:g.id,title:g.title,text:g.text,cast:g.cast,groupScene:g,minPair:40,cooldown:24,choices:g.choices.map((text,i)=>({text,...g.effects[i]}))});}

// v0.11.7: fictional seasonal cold visits. All 29 guests have an original opening and three responses.
window.COLD_VISITS={
 kashuu_kiyomitsu:['湯気の立つ白湯と小さな盆','今日は顔色がよくないじゃん。無理して笑わなくてもいいよ。','ゆっくりしてなよ。お茶、ここに置いとくから。','ん、みんなに伝えとく。気にしなくていいって。','そっか。連絡は俺に任せて、休んでて。'],
 kasen_kanesada:['薄い色の花を挿した一輪挿し','静かな部屋も、花が一輪あれば少しは風情があるだろう。','それがいい。今日の景色は明日も楽しめるよ。','承知した。帳面は僕が引き受けよう。','手配を整えよう。心穏やかに待っていてくれ。'],
 mutsunokami_yoshiyuki:['窓辺の明るい光と温かい飲み物','今日は先のことは置いちょき。ゆっくりしたらえい。','おう、それがえい。元気になったらまた話そう。','任せちょけ。皆にも知らせてくるぜよ。','分かった。連絡を取ってくるき、休んじょれ。'],
 yamanbagiri_kunihiro:['畳の端に置かれた畳んだ布','……ここに置く。今は何も片付けなくていい。','分かった。静かにしておく。','俺が持っていく。無理に起きる必要はない。','連絡しておく。戻ったら知らせる。'],
 hachisuka_kotetsu:['整えられた盆ときれいな手拭い','こういう日こそ、自分のことを疎かにしないでほしいな。','うん。必要なものは遠慮なく知らせてくれ。','承知した。手分けして進めておこう。','支援の手配を確認してくるよ。'],
 jikkyuu_mitsutada:['窓辺に置かれた庭の小さな花','今朝咲いた花だよ。今日は眺めるだけで十分だろうね。','そうしよう。庭の記録は、また元気な日に。','残りの記録は僕が預かるよ。','分かった。連絡が来たら伝えるね。'],
 hizen_tadahiro:['湯呑みと小さな器','……何だよ、起きなくていい。置いとくだけだ。','おう。冷める前に飲めるなら飲んどけ。','帳面か。分かる奴に渡してくる。','分かった。話は通しておく。'],
 sasanuki:['風の音が聞こえる静かな廊下','今日は流れに乗らずに休む日でもいいんじゃない？','そうそう、今日は岸でひと息。','了解。用事は流さず引き継いどくよ。','連絡を頼んでくる。あとはゆっくりね。'],
 tsurumaru_kuninaga:['音を立てないように置かれた紙の花','今日ばかりは驚かせないさ。ゆっくり休んでくれ。','了解。静かな一日も悪くないな。','皆に任せる段取りならできてるぜ。','おっと、そいつは手配しておこう。'],
 ookurikara:['戸口に置かれた白湯の盆','……用事はない。これを置きに来ただけだ。','ああ。邪魔はしない。','必要なことは伝える。','連絡してくる。休んでいろ。'],
 tomoegata_naginata:['きちんと整えられた室内','主、必要なことがあれば俺に言え。今は休息を。','承知した。静かに過ごせるようにしよう。','俺が務めを引き受ける。','政府との連絡を取り次ごう。'],
 heshikiri_hasebe:['整理された書類と連絡帳','主、書類は済ませておきました。今日はどうぞごゆっくり。','かしこまりました。必要なものを用意します。','お任せください。皆へ引き継ぎます。','承知しました。政府に連絡いたします。'],
 ookanehira:['戸の向こうから聞こえる足音','休むべき時に休むのも大事なことだ。今日は任せておけ。','よし。しっかり休め。','引き継ぎは俺が確認しておく。','分かった。連絡を取ってくる。'],
 imanotsurugi:['庭から届いた小さな絵','きょうは、みんなでしずかにすごしますね。','はい！ またげんきなときにおはなししましょう。','ほかのひとにもつたえてきますね。','おとなのひとたちにおねがいしてきます！'],
 souza_samonji:['障子に映る静かな庭の影','休むことまで気を遣う必要はないでしょう。','ええ。静かにしておきます。','承りました。皆に知らせましょう。','それなら、連絡を取り次いでおきます。'],
 shokudaikiri_mitsutada:['台所から届いた温かな湯気','今日はゆっくりしてね。急ぎのことはみんなで片付けておくよ。','うん。必要なものは用意しておくね。','任せて。手分けしておくよ。','了解。連絡を済ませてくるね。'],
 uguisumaru:['蓋のついた湯呑み','急いでも仕方がない日もある。今日は静かに過ごせ。','ああ。茶の時間は逃げないさ。','皆に伝えておこう。','分かった。頼んでくる。'],
 mikazuki_munechika:['淡い光が差す畳と静かな庭','はは、今日の務めは休むことだな。時は明日にも巡る。','うむ。静かな一日もよいものだ。','皆と分けて務めよう。','うむ、知らせを頼んでこよう。'],
 goke_kanemitsu:['小さな籠にまとめられた日用品','今日はみんなに頼っていいんだよ。足りないものはある？','了解。そっと置いておくね。','うん、分けて済ませよう。','連絡してくるね。'],
 himetsuru_ichimonji:['音のしないように閉じられた戸','今日は静かにしとく。必要なもんがあったら言って。','ん。じゃ、ゆっくり。','分かった。伝えとく。','連絡しとくね。'],
 ichimonji_norimune:['読みかけの本を置いた文机','おや、こういう時はのんびりしていればよいのさ。','うむ。急ぐ必要はないな。','そうか、残りは引き受けよう。','手配を頼んでくるとしよう。'],
 nansen_ichimonji:['日向に置かれた座布団','今日は無理すんなって。静かにしとくから。','おう、ゆっくりな。','分かった。みんなに言っとく。','連絡してくるにゃ……ああ、任せろ。'],
 yamanbagiri_chougi:['順序よく並べられた伝言の札','予定は調整できる。今は休む方が合理的だろう。','それでいい。後で状況を知らせるよ。','引き継ぎ先を明確にしておこう。','必要な連絡は済ませておく。'],
 samidare_gou:['窓の外で静かに鳴る雨','今日は雨音を聞くくらいでよいでしょう。どうかゆっくり。','はい。静かな時間をお過ごしください。','承りました。皆に伝えます。','連絡をお願いしてきましょう。'],
 murakumo_gou:['柔らかな座布団と静かな部屋','今日はゆっくりできるといいね。用事はあとで大丈夫だよ。','うん。そっとしておくね。','分かった。みんなと相談する。','連絡してくるね。'],
 buzen_gou:['静かな廊下に置いた連絡帳','急ぐ用事はこっちで引き受ける。今日は休んどきな。','おう。ひと息ついてな。','任せとけ。皆に声かけてくる。','分かった。話を通してくる。'],
 yamatonokami_yasusada:['日誌に挟まれた小さな栞','今日はここまでにしよう。続きは明日だっていいんだよ。','うん。ゆっくりしてね。','僕から皆に知らせておくよ。','連絡してくるね。'],
 izuminokami_kanesada:['廊下の端へ片付けられた道具','仕事は逃げねえよ。今日は休んどけ。','ああ、それでいい。','任せな。段取りはつけとく。','分かった。連絡しとくぜ。'],
 horikawa_kunihiro:['片付いた机と用意された伝言帳','今日は僕たちに任せてください。必要なことがあれば呼んでくださいね。','はい。静かにしておきますね。','もちろんです。分担を確認してきます。','承知しました。連絡を取り次ぎます。']
};
{const e=EVENTS.find(e=>e.id==='seasonalCold');e.title='風邪のお見舞い';e.text='ふと体調を崩し、今日は部屋で静かに過ごすことになった。廊下から控えめな声が聞こえる。';e.choices=[{text:'お礼を伝えて休む',health:8,spirit:25,affection:3},{text:'残りの業務を任せる',health:5,spirit:15,trust:3},{text:'政府の支援を頼んで休む',health:8,spirit:20}];EVENT_OUTCOMES.seasonalCold=['気遣いに礼を伝えると、部屋には穏やかな時間が戻った。','残っていた仕事を引き継いでもらい、安心して休める時間ができた。','必要な連絡を取り次いでもらい、静かな部屋で休養した。'];}
// Explicitly classify common individual and operational choices. Keep other rewards unchanged.
{const kinds={tea:['a','a','t'],garden:['t','t','a'],meal:['a','a','a'],repair:['t','t','t'],archive:['a','t','a'],seasonal:['a','a','a'],health:['t','t','t'],illness:['t','t','t'],missing_tea:['a','a','a'],rain_laundry:['t','t','t'],flower_pot:['a','a','a'],lost_letter:['t','t','t'],surplus_harvest:['a','t','t'],quiet_library:['t','t','a'],unexpected_guest:['a','t','a'],bell_wind:['t','t','a'],extra_rice:['t','t','t'],mixed_slippers:['t','t','t'],wet_veranda:['t','a','a'],gift_wrapping:['t','t','t'],lost_bookmark:['a','a','a'],sleepy_cat:['a','a','a'],too_many_flowers:['t','a','a'],quiet_birthday:['a','t','a'],sunny_blankets:['t','t','t'],ink_stain:['t','t','t'],tea_temperature:['a','a','a'],quiet_time:['a','t',null],unity_low:['t','t',null]};for(const e of EVENTS){const types=kinds[e.id];if(!types)continue;for(let i=0;i<e.choices.length;i++){const k=types[i];if(!k)continue;const c=e.choices[i],v=Math.max(3,c.affection||0,c.trust||0);delete c.affection;delete c.trust;c[k==='a'?'affection':'trust']=v; c.relationKind=k;}}}
