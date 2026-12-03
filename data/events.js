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
