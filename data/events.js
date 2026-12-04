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
 {id:'missing_tea',title:'消えた茶菓子',text:'お茶の時間。用意した茶菓子が見当たらない。どうやら別の部屋に運ばれていたらしい。',speaker:'daily',choices:[{text:'皆で探してみる',unity:4,affection:2},{text:'新しいお菓子を用意する',resources:-20,unity:5},{text:'お茶だけでも楽しもう',trust:2,health:1}]},
 {id:'rain_laundry',title:'急な雨',text:'晴れていた空から雨が落ちてきた。干していた布を皆で取り込むことになった。',speaker:'task',choices:[{text:'一緒に片付ける',unity:4,affection:3},{text:'近侍に任せてお茶を用意する',unity:4,trust:2},{text:'干し場所を整備する',resources:-35,stability:5}]},
 {id:'flower_pot',title:'鉢植えの行方',text:'庭の鉢植えがいつもの場所にない。日当たりを考えて、誰かが移してくれたようだ。',speaker:'season',choices:[{text:'移した理由を聞く',trust:6},{text:'新しい場所を一緒に考える',affection:4,unity:2},{text:'そのまま様子を見よう',stability:2,trust:2}]},
 {id:'lost_letter',title:'宛名のない手紙',text:'廊下に宛名のない手紙が落ちていた。誰のものか、当番の刀が困っている。',speaker:'task',choices:[{text:'持ち主を一緒に探す',trust:4,unity:2},{text:'近侍に預ける',stability:3,trust:2},{text:'皆に落とし物を知らせる',unity:5}]},
 {id:'surplus_harvest',title:'豊作の知らせ',text:'畑の収穫が思ったより多かった。台所では使い道を相談している。',speaker:'daily',choices:[{text:'皆で食事会を開く',unity:6,affection:3},{text:'保存食を作る',resources:80,stability:2},{text:'他の本丸と分け合う',experience:2,unity:2}]},
 {id:'quiet_library',title:'本の雪崩',text:'書庫を整理していたところ、本が棚からずれて床に広がった。怪我はなく、当番の刀は困った顔をしている。',speaker:'task',choices:[{text:'一緒に整理する',trust:3,affection:3},{text:'棚を整備する',resources:-40,stability:5},{text:'休憩してから再開する',unity:3,health:1}]},
 {id:'unexpected_guest',title:'思わぬおすそ分け',text:'政府から届いた荷物に、季節のお菓子が入っていた。皆で分けることにした。',speaker:'daily',choices:[{text:'お茶会を開く',unity:8},{text:'当番の刀に配ってもらう',trust:3,affection:2},{text:'後日の楽しみに取っておく',stability:2,resources:20}]}
);
// 0.5：事件の前後を一つの場面として扱う。期間は月単位。
EVENTS.push(
 {id:'bell_wind',title:'風鈴の音',text:'風鈴がひっきりなしに鳴る。風が強いので、皆が少し気にしている。',choices:[{text:'風の弱い場所へ移す',stability:3,trust:2},{text:'しばらく外しておく',health:1},{text:'音を楽しめる場所を探す',affection:3,unity:2}]},
 {id:'extra_rice',title:'炊きすぎたご飯',text:'炊事当番がいつもより多く米を炊いてしまった。',choices:[{text:'おにぎりにして配ろう',unity:7},{text:'明日の分に取っておこう',resources:25},{text:'当番と一緒に片付けよう',affection:3,trust:2}]},
 {id:'mixed_slippers',title:'似た履物',text:'玄関で似た履物が入れ替わり、持ち主が困っている。',choices:[{text:'持ち主に声を掛ける',unity:3},{text:'目印を付けよう',stability:3},{text:'一緒に並べ直す',affection:3}]},
 {id:'wet_veranda',title:'濡れた縁側',text:'朝の雨で縁側が濡れている。座れる場所を探す刀がいた。',choices:[{text:'一緒に拭こう',affection:3,unity:2},{text:'今日は室内で休もう',health:2},{text:'日が出るまで待とう',unity:2}]},
 {id:'gift_wrapping',title:'包み紙の工夫',text:'贈り物を包む紙が足りなくなり、当番が考え込んでいる。',choices:[{text:'手元の紙で工夫しよう',experience:2,trust:2},{text:'新しい紙を用意する',resources:-15,unity:3},{text:'皆に余りがないか聞こう',unity:3}]},
 {id:'lost_bookmark',title:'栞の代わり',text:'読みかけの本から栞がなくなり、どこまで読んだか分からなくなった。',choices:[{text:'一緒に頁を探す',affection:4},{text:'新しい栞を作る',trust:3},{text:'もう一度読むのもいいね',unity:2}]},
 {id:'sleepy_cat',title:'庭の来客',text:'庭の端で猫が眠っている。通りかかった刀が足を止めた。',choices:[{text:'静かに見守ろう',affection:3},{text:'水を置いておこう',affection:3},{text:'邪魔をせず別の道を通ろう',trust:2}]},
 {id:'too_many_flowers',title:'花瓶が足りない',text:'庭から持ち帰った花が思いのほか多く、花瓶が足りない。',choices:[{text:'空き瓶を使おう',resources:10,experience:1},{text:'皆の部屋に分けよう',unity:5},{text:'押し花にして残そう',trust:3,affection:2}]},
 {id:'quiet_birthday',title:'小さな祝い',text:'皆で小さな祝いの支度をしていたら、飾りが一つ余った。',choices:[{text:'玄関にも飾ろう',unity:3},{text:'次の祝いに取っておこう',stability:2},{text:'皆で記念に眺めよう',unity:3,affection:2}]},
 {id:'sunny_blankets',title:'日向の取り合い',text:'日当たりのよい場所に布団が集まっている。干す場所を譲り合うことになった。',choices:[{text:'順番を決めよう',trust:3,stability:2},{text:'別の場所も探そう',unity:3},{text:'今日は半分だけ干そう',health:1}]},
 {id:'ink_stain',title:'墨のしみ',text:'日誌を書く机に墨が一滴落ちた。紙は無事だった。',choices:[{text:'一緒に拭き取ろう',affection:3},{text:'下敷きを用意しよう',resources:-10,stability:3},{text:'予備の布を探そう',trust:2}]},
 {id:'tea_temperature',title:'冷めたお茶',text:'話に夢中になっているうちに、お茶がすっかり冷めてしまった。',choices:[{text:'淹れ直して話を続ける',affection:4},{text:'冷たいまま飲もう',health:1},{text:'次は温かいうちに飲もう',trust:2}]}
);
// 選択に対応する地の文。無関係な別会話の台詞を差し込まない。
window.EVENT_OUTCOMES={
 tea:['二人で茶を飲み、ひと息ついた。','皆を呼ぶと、縁側が賑やかになった。','残りの仕事を分け、落ち着いて茶を飲んだ。'],
 garden:['皆で庭を整え、道具を片付けた。','担当の刀が庭を整え、あとで報告に来た。','花を選び、庭に新しい色が加わった。'],
 meal:['同じ食卓を囲み、料理の話をした。','好みを聞きながら次の献立を決めた。','当番に礼を伝え、食事をおいしくいただいた。'],
 repair:['必要な資材を揃え、建具を整えた。','政府へ相談し、支援の手配を受けた。','皆で物を移動し、修繕しやすくした。'],
 archive:['古い日誌を開き、当時の思い出を語り合った。','出来事を年表に追記した。','皆を呼び、それぞれの記憶を聞いた。'],
 seasonal:['庭を歩き、季節の変化を眺めた。','皆で小さな催しを楽しんだ。','普段どおりの暮らしを大切にした。'],
 health:['仕事を分担し、休養に専念した。','政府の支援を受け、生活の負担を減らした。','予定を減らし、無理のないペースにした。'],
 illness:['療養の間、近侍が業務を引き継いだ。','支援を受け、普段の生活を続けた。','これからの本丸について皆と話し合った。'],
 anniversary:['皆の暮らしを支える方針を確かめた。','歴史を守る仕事への意気込みを伝えた。','役割を分け、皆の判断を尊重することにした。'],
 missing_tea:['茶菓子が別室から見つかった。皆でお茶を楽しんだ。','新しい菓子を用意してお茶にした。','温かい茶を飲みながら話した。'],
 rain_laundry:['皆で布を取り込み、濡れずに済んだ。','近侍が布を取り込み、温かい茶を囲んだ。','雨の日でも困らないよう干し場所を整えた。'],
 flower_pot:['日当たりのために移したと分かり、納得した。','一緒に鉢の位置を決め直した。','新しい場所で育つ様子を見守ることにした。'],
 lost_letter:['持ち主が見つかり、手紙を返した。','近侍に預け、無事に返却された。','落とし物を知らせたところ、持ち主が取りに来た。'],
 surplus_harvest:['収穫した野菜を皆で味わった。','余った分を保存食にした。','他の本丸から礼の知らせが届いた。'],
 quiet_library:['散らばった本を一緒に棚へ戻した。','棚を整え、本がずれにくくなった。','一息ついてから整理を終えた。'],
 unexpected_guest:['皆で菓子を分け、お茶を楽しんだ。','当番が各部屋に菓子を届けた。','菓子を保管し、後日の楽しみにした。'],
 bell_wind:['風鈴を移すと音が穏やかになった。','風が弱まるまで風鈴を外した。','ちょうどよい場所が見つかり、皆で音を楽しんだ。'],extra_rice:['おにぎりを作り、皆で分けた。','余ったご飯を保存した。','一緒に後片付けを済ませた。'],mixed_slippers:['持ち主に戻った。','目印のおかげで区別しやすくなった。','玄関を一緒に整えた。'],wet_veranda:['縁側を拭き、座れるようにした。','室内で一息ついた。','日が差し、縁側が乾いた。'],gift_wrapping:['手元の紙で綺麗に包めた。','新しい紙で贈り物を包んだ。','余った紙を持ち寄って包んだ。'],lost_bookmark:['読みかけの頁が見つかった。','一緒に栞を作った。','少し前の頁から読み直した。'],sleepy_cat:['猫が目を覚ますまで静かに見守った。','水を置き、そっと離れた。','別の道を通り、猫を起こさずに済んだ。'],too_many_flowers:['空き瓶に花を生けた。','各部屋に花が飾られた。','花を紙に挟んで残した。'],quiet_birthday:['玄関にも小さな飾りが加わった。','飾りを次の祝いまで保管した。','皆で飾りを眺めた。'],sunny_blankets:['順に布団を干した。','別の日向を見つけた。','無理せず半分ずつ干すことにした。'],ink_stain:['机を拭き、日誌の続きを書いた。','下敷きを敷き、机を守った。','予備の布で机を拭いた。'],tea_temperature:['新しい茶を淹れ、話の続きを楽しんだ。','冷めた茶を飲み、話に戻った。','次のお茶の時間を楽しみにした。']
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
EVENT_OUTCOMES.quiet_time=['一人で過ごす時間を尊重し、別の場所へ向かった。','用件だけを伝え、後で話すことにした。','急な頼みに、彼は困った様子で返した。いったん話を切り上げた。'];
