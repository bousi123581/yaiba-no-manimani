// skills の順：出陣（架空パズル）、調査、調整。
window.MISSIONS=[
 {id:'report',name:'新任本丸の活動報告',rank:0,kind:'match',reward:1,resources:120,desc:'本丸の活動を報告する。'},
 {id:'history',name:'歴史資料の調査',rank:0,kind:'sort',reward:1,resources:150,desc:'年号の書かれた資料を古い順に並べる。'},
 {id:'sortie',name:'出陣・時空の紋様調査',rank:0,kind:'sortie',reward:1,resources:180,desc:'部隊を選び、架空の紋様パズルを解いて任務を完了する。'},
 {id:'expedition',name:'遠征成果の提出',rank:0,kind:'pattern',reward:1,resources:150,desc:'架空の紋様を照合し、遠征記録を完成させる。'},
 {id:'exchange',name:'本丸間の交流',rank:1,kind:'match',reward:1,resources:180,desc:'担当の得意分野を考えて交流を準備する。'},
 {id:'audit',name:'政府の監査',rank:2,kind:'match',reward:2,resources:220,desc:'書類と確認項目を照合する。'},
 {id:'sort',name:'特殊な歴史調査',rank:3,kind:'sort',reward:2,resources:250,desc:'複数の歴史資料を年代順に整理する。'},
 {id:'distortion',name:'時空異常の調査',rank:3,kind:'pattern',reward:3,resources:300,desc:'架空の時空紋様を照合する。'},
 {id:'support',name:'他本丸への支援',rank:4,kind:'match',reward:3,resources:350,desc:'支援物資と依頼内容を整理する。'}
];
window.PUZZLES={symbols:['桜','月','星','雲','雪','風'],sort:[{label:'平城京への遷都',year:710},{label:'平安京への遷都',year:794},{label:'鎌倉幕府の成立（1192年の征夷大将軍任命）',year:1192},{label:'江戸幕府の成立',year:1603},{label:'大政奉還',year:1867},{label:'日本国憲法施行',year:1947}],match:[{q:'資源の数量を確認する',a:'会計記録'},{q:'当番の担当者を確認する',a:'当番表'},{q:'本丸の設備の状態を確認する',a:'設備点検票'},{q:'調査した年月を確認する',a:'活動日誌'}]};

for(const m of MISSIONS){m.level=CFG.missionUnlockLevel+(m.rank*2);}
// 出陣は架空の時空紋様を揃える抽象パズル。
window.PUZZLES.sortieGlyphs=['桜','月','星','風','雲','雪'];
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
window.JOURNEY_SCENES=[
 {title:'春の記録',text:'古い日誌に「花が開いた朝」とだけ記されている。',hint:'花の記録に対応する断片を選ぼう。',options:['花の香り','雪の音','月の光'],correct:0},
 {title:'雨上がりの記録',text:'時の記録から、雨上がりの音が聞こえてきた。',hint:'水の音に対応する断片を選ぼう。',options:['乾いた葉','水滴の音','星の瞬き'],correct:1},
 {title:'夕暮れの記録',text:'古い記録には「日が沈む頃」とある。',hint:'夕暮れの色に対応する断片を選ぼう。',options:['朝露','昼の光','夕焼け'],correct:2},
 {title:'冬の記録',text:'白い庭を写した記録に、一部分だけ空白がある。',hint:'冬の庭を思わせる断片を選ぼう。',options:['雪の結晶','夏の蝉','青い稲'],correct:0},
 {title:'海辺の記録',text:'遠い海辺の記録に、繰り返す音が残っている。',hint:'海の音を選ぼう。',options:['鐘の音','波の音','紙の音'],correct:1},
 {title:'夜の記録',text:'灯りが消えた庭に、空の光が残っている。',hint:'夜空の断片を選ぼう。',options:['朝の雲','昼の陽','月明かり'],correct:2}
];
window.JOURNEY_CARE=['おかえり。まずはゆっくり休んで','どんな景色だった？　話を聞かせて','皆で記録をまとめよう'];
for(const m of INVESTIGATIONS){m.kind='journey';m.desc='過去の時代に残された架空の記録を集める。歴史知識は不要。';}
// 旧出陣の入口も新しい調査へ。旧歴史問題のデータそのものは削除しない。
for(const m of MISSIONS.filter(m=>m.id==='sortie'||m.id==='history'||m.id==='sort')){m.kind='journey';m.desc='過去の時代の記録を調査する。歴史の問題は出ません。';}
// 追加の選択形式。史実暗記は一切不要。
JOURNEY_SCENES.push(
 {kind:'route',title:'昔の町を歩く',text:'刀剣男士から、昔の町の様子が届いた。記録する風景を一つ選んでほしいという。',hint:'どの風景も記録に残せる。好みで選ぼう。',options:['川沿いの暮らし','庭先の季節','市の賑わい'],outcomes:['川沿いの人々の暮らしを記録した。','庭に咲く草花の記録を持ち帰ることにした。','市の賑わいを日誌に残すことにした。'],bonus:[{trust:2},{affection:2},{unity:2}]},
 {kind:'route',title:'小さな寄り道',text:'調査中、古い庭と工房、休憩所の記録が見つかった。どれを詳しく調べようか。',hint:'正解は一つではない。残したいものを選ぼう。',options:['庭の記録','工房の記録','旅人の休憩所'],outcomes:['庭の景色が記録に加わった。','ものを大切にする人々の記録が加わった。','昔の旅人の暮らしが記録に加わった。'],bonus:[{affection:2},{trust:2},{affection:2}]},
 {kind:'sequence',title:'一日の記録',text:'「朝に戸を開け、昼に庭を手入れし、夕方に灯りをともした」という文章が残っている。',hint:'文章に沿って一日の順番を復元しよう。',options:['庭の手入れ→灯り→戸を開ける','戸を開ける→庭の手入れ→灯り','灯り→戸を開ける→庭の手入れ'],correct:1},
 {kind:'sequence',title:'旅の日誌',text:'古い日誌には「雨宿りのあと、空が晴れ、帰宅して茶を飲んだ」とある。',hint:'日誌の順番通りに並んだ記録を選ぼう。',options:['茶→晴れ→雨宿り','晴れ→雨宿り→茶','雨宿り→晴れ→茶'],correct:2},
 {kind:'reflection',title:'残したい一頁',text:'持ち帰れる記録は一頁だけ。参加した刀から、何を残すか相談が届いた。',hint:'どれも大切な記録。選んだ内容が思い出になる。',options:['昔の人の暮らし','皆が見た美しい風景','刀たちの感想'],outcomes:['暮らしの記録を大切に保管した。','風景を絵に残すことになった。','刀たちの言葉を日誌に記すことにした。'],bonus:[{trust:3},{unity:3},{trust:2}]},
 {kind:'sequence',title:'庭の移ろい',text:'記録には「蕾がふくらみ、花が開き、花びらが散った」とある。',hint:'記録に書かれた移ろいを復元しよう。',options:['蕾→開花→花びら','花びら→蕾→開花','開花→花びら→蕾'],correct:0}
);
// 0.5 新規ミニゲーム。歴史暗記や現実の戦闘知識は不要。
window.MINIGAME_DATA={
 battle:{title:'時の影との戦闘',desc:'架空の時の影を、光の札で鎮めよう。手札の霊力と残りターンを見て選ぶ。',cards:[{name:'光の札',desc:'霊力2・影を3鎮める',cost:2,power:3},{name:'守りの札',desc:'霊力1・結界を3回復',cost:1,ward:3},{name:'調律の札',desc:'霊力を3回復',cost:0,charge:3}]},
 expedition:{title:'遠征・お土産集め',desc:'三つまで持ち帰れる。荷物の重さは6まで。価値の合計を増やそう。',items:[{name:'薬草',weight:1,value:2},{name:'古い絵葉書',weight:1,value:3},{name:'陶器',weight:3,value:5},{name:'茶葉',weight:2,value:4},{name:'布地',weight:2,value:3},{name:'木箱',weight:4,value:6},{name:'季節の花',weight:1,value:2},{name:'古い手帳',weight:2,value:4}]},
 investigation:{title:'特命調査・記憶の照合',desc:'伏せられた記録を二枚ずつ開き、同じ絵柄の三組を見つけよう。5回まで試せる。',symbols:['🌸','🌙','🍃','❄','☀','🌊']}
};
for(const m of INVESTIGATIONS)m.desc='失われた記録を照合する記憶ゲーム。歴史知識は不要。';
JOURNEY_TYPES.light.desc='過去の風景からお土産を集め、限られた荷物枠で持ち帰る。';
JOURNEY_TYPES.normal.desc='架空の時の影を光の札で鎮める、短いターン制の戦闘。';
JOURNEY_TYPES.important.desc='時の記録の断片を照合し、記憶を復元する。';
window.GAME_CARE={battle:['おかえり。まずはゆっくり休んで','時の影はどんな様子だった？','今回のことを記録にまとめよう'],expedition:['おかえり。まずはゆっくり休んで','どんな品を見つけたの？','持ち帰った品の記録をまとめよう'],investigation:['おかえり。まずはゆっくり休んで','絵柄を照合してみてどうだった？','調査の記録をまとめよう']};
JOURNEY_TYPES.important.desc='本丸の安定に関わる時の影を鎮める、規模の大きな出陣。';
