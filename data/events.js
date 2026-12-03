// 共通イベント。speaker は会話カテゴリ。効果はゲーム内の数値のみ。
window.EVENTS=[
 {id:'tea',title:'縁側のお茶',text:'当番の合間に、お茶の支度が整った。',speaker:'daily',choices:[{text:'一緒に休憩する',affection:4,trust:2,fatigue:-8},{text:'皆を誘う',unity:5,morale:4},{text:'仕事を分担して休む',trust:4,fatigue:-5}]},
 {id:'garden',title:'庭の手入れ',text:'季節に合わせて庭を整えることになった。',speaker:'season',choices:[{text:'皆で手入れする',unity:4,affection:3},{text:'担当の刀に任せる',trust:4,resources:40},{text:'花を増やす',resources:-40,morale:6}]},
 {id:'meal',title:'本丸の食卓',text:'台所から良い香りが漂ってくる。',speaker:'daily',choices:[{text:'皆と食事をする',morale:6,affection:3},{text:'献立を相談する',trust:3,unity:3},{text:'当番に感謝する',affection:4}]},
 {id:'repair',title:'設備の見直し',text:'長く使った建具の修繕が必要になった。',speaker:'task',choices:[{text:'資源を使って整備する',resources:-80,stability:8},{text:'政府に支援を相談する',government:3,stability:4},{text:'皆で片付けを進める',unity:4,stability:3}]},
 {id:'archive',title:'古い記録',text:'本丸の日誌を整理していると、以前の出来事が目に留まった。',speaker:'long',choices:[{text:'思い出を語る',affection:5,trust:3},{text:'年表に記録する',experience:5},{text:'皆と読み返す',unity:5}]},
 {id:'seasonal',title:'季節の便り',text:'新しい季節が訪れた。皆が庭の様子を気にしている。',speaker:'season',choices:[{text:'庭を眺める',affection:3,fatigue:-5},{text:'小さな催しを開く',resources:-30,morale:7},{text:'いつも通り過ごす',trust:2}]},
 {id:'health',title:'休養の提案',text:'このところ疲れがたまっている。刀剣男士たちが休養を提案した。',speaker:'care',choices:[{text:'業務を委任して休む',health:10,fatigue:-25,trust:5},{text:'政府の支援を受ける',health:8,fatigue:-15,government:2},{text:'仕事量を調整する',health:6,fatigue:-12}]},
 {id:'pair',title:'当番の合間',text:'二振りが同じ当番を終え、庭先で言葉を交わしている。',speaker:'task',pair:true,choices:[{text:'協力に感謝する',unity:5,trust:3,pair:8},{text:'二振りに休憩を勧める',morale:4,pair:6},{text:'それぞれのやり方を尊重する',pair:5,trust:2}]},
 {id:'crisis',title:'本丸の異常警報',text:'架空の時空異常により本丸の結界が不安定になった。政府の支援を受け、紋様を整える必要がある。',speaker:'care',game:'pattern',choices:[]},
 {id:'illness',title:'療養の時期',text:'体調の変化があり、政府から療養の案内が届いた。',speaker:'care',choices:[{text:'療養と業務の委任を選ぶ',health:12,fatigue:-20,trust:5},{text:'医療支援を受けながら暮らす',health:8,fatigue:-10},{text:'本丸の今後を相談する',health:6,unity:6}]}
];
window.ANNIVERSARY={title:'本丸の節目',text:'これまでの日々を振り返り、次の年月に向けた方針を考える。',choices:[{text:'暮らしを大切にする',morale:8,unity:5},{text:'歴史を守る仕事に励む',government:8,experience:6},{text:'皆に役割を委ねる',trust:5,stability:5}]};
// 0.4 ハプニング。cast 指定のイベントは該当刀が両方いる時だけ抽選。
EVENTS.push(
 {id:'surprise_petals',title:'思いがけない花吹雪',text:'鶴丸が用意した紙の花びらが長谷部の書類に舞い落ちた。二振りは顔を見合わせている。',cast:['tsurumaru_kuninaga','heshikiri_hasebe'],choices:[{text:'鶴丸に片付けを頼む',trust:2,stability:2},{text:'長谷部を労う',otherAffection:4,otherTrust:3,morale:1},{text:'一緒に笑って片付ける',morale:4,unity:3,affection:2,otherAffection:2}]},
 {id:'missing_tea',title:'消えた茶菓子',text:'お茶の時間。用意した茶菓子が見当たらない。どうやら別の部屋に運ばれていたらしい。',speaker:'daily',choices:[{text:'皆で探してみる',unity:4,affection:2},{text:'新しいお菓子を用意する',resources:-20,morale:5},{text:'お茶だけでも楽しもう',trust:2,fatigue:-3}]},
 {id:'rain_laundry',title:'急な雨',text:'晴れていた空から雨が落ちてきた。干していた布を皆で取り込むことになった。',speaker:'task',choices:[{text:'一緒に片付ける',unity:4,affection:3},{text:'近侍に任せてお茶を用意する',morale:4,trust:2},{text:'干し場所を整備する',resources:-35,stability:5}]},
 {id:'flower_pot',title:'鉢植えの行方',text:'庭の鉢植えがいつもの場所にない。日当たりを考えて、誰かが移してくれたようだ。',speaker:'season',choices:[{text:'移した理由を聞く',understanding:4,trust:2},{text:'新しい場所を一緒に考える',affection:4,unity:2},{text:'そのまま様子を見よう',stability:2,trust:2}]},
 {id:'lost_letter',title:'宛名のない手紙',text:'廊下に宛名のない手紙が落ちていた。誰のものか、当番の刀が困っている。',speaker:'task',choices:[{text:'持ち主を一緒に探す',trust:4,unity:2},{text:'近侍に預ける',stability:3,trust:2},{text:'皆に落とし物を知らせる',morale:2,unity:3}]},
 {id:'surplus_harvest',title:'豊作の知らせ',text:'畑の収穫が思ったより多かった。台所では使い道を相談している。',speaker:'daily',choices:[{text:'皆で食事会を開く',morale:6,affection:3},{text:'保存食を作る',resources:80,stability:2},{text:'他の本丸と分け合う',government:4,unity:2}]},
 {id:'quiet_library',title:'本の雪崩',text:'書庫を整理していたところ、本が棚からずれて床に広がった。怪我はなく、当番の刀は困った顔をしている。',speaker:'task',choices:[{text:'一緒に整理する',trust:3,affection:3},{text:'棚を整備する',resources:-40,stability:5},{text:'休憩してから再開する',morale:3,fatigue:-4}]},
 {id:'unexpected_guest',title:'思わぬおすそ分け',text:'政府から届いた荷物に、季節のお菓子が入っていた。皆で分けることにした。',speaker:'daily',choices:[{text:'お茶会を開く',morale:5,unity:3},{text:'当番の刀に配ってもらう',trust:3,affection:2},{text:'後日の楽しみに取っておく',stability:2,resources:20}]}
);
