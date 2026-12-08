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
window.CARD_GROUPS=[
 ['encounter','遭遇','◇',['時の影','異変の兆候','時空の揺らぎ','正体不明の気配','奇妙な光','途切れた連絡','再び現れた異変','静まり返った一帯']],
 ['discovery','発見・調査','花',['季節外れの花','古い日誌','忘れられた庭','珍しい品物','古い建物','不思議な風景','欠けた記録','予想外の資料']],
 ['exchange','交流','輪',['道中の雑談','昔の思い出','互いの得意分野','休憩中の食事','調査方針の相談','懐かしい景色','仲間への気遣い','意見の違い']],
 ['rest','休息・体調','茶',['小休止','食事の提案','疲労の蓄積','体調の変化','静かな休憩所','気分転換','仲間の様子','帰還の提案']],
 ['weather','天候・ハプニング','雲',['突然の雨','深い霧','強い日差し','雪景色','道に迷った','荷物の整理','予定の変更','連絡の遅れ']],
 ['special','特殊','星',['来歴に関わる記録','かつて見た景色','同じ刀派の記憶','歴史の断片','以前の調査の続き','珍しい時空現象','政府からの追加入電','思いがけない再発見']]
];
window.MISSION_CARDS=CARD_GROUPS.flatMap(([kind,label,glyph,titles])=>titles.map((title,i)=>({id:kind+'_'+i,kind,label,glyph,title})));
window.CARD_RULES={light:{count:3,goal:7,partial:4,bonus:100,weights:[5,45,15,15,15,5]},normal:{count:4,goal:9,partial:5,bonus:60,weights:[25,20,20,15,10,10]},important:{count:5,goal:11,partial:6,bonus:80,weights:[35,20,10,10,10,15]},investigation:{count:5,goal:11,partial:6,bonus:50,weights:[10,45,10,10,5,20]}};
window.CARD_TEXT={encounter:'部隊から、時空の異変について報告が届いた。',discovery:'部隊が調査先で新たな手掛かりを見つけた。',exchange:'部隊の刀たちが道中の出来事を話し合っている。',rest:'部隊から休息について相談が届いた。',weather:'現地の様子が変わり、予定の確認が必要になった。',special:'部隊から思いがけない記録について知らせが届いた。'};
// [選択,成果,疲労,好感,信頼,資源,結果,記録フラグ]
window.CARD_CHOICES={
 encounter:[['部隊に対応を任せる',3,5,0,2,0,'部隊から対応完了の報告が届いた。'],['無理なく調査を続けてもらう',2,2,0,1,0,'部隊は調査を再開した。'],['異変の記録を残してもらう',2,3,0,1,10,'異変の記録が届いた。']],
 discovery:[['詳しく記録してもらう',3,4,0,2,20,'詳細な資料を得た。',1],['部隊の判断に任せる',3,2,1,1,10,'必要な資料をまとめた。',1],['簡単な報告だけ受ける',1,0,0,1,5,'簡単な記録を残した。']],
 exchange:[['部隊の報告を見届ける',3,-2,0,0,0,'仲間との交流を楽しんだ。']],
 rest:[['十分な休息を取ってもらう',3,-8,1,1,0,'休息を取り、疲労が和らいだ。'],['休憩時間は部隊に任せる',2,-4,0,2,0,'部隊で相談して休息を取った。']],
 weather:[['部隊に予定の調整を任せる',3,2,0,2,0,'部隊は予定を調整した。'],['状況の報告を受ける',2,1,0,1,5,'現地の様子が記録に残った。']],
 special:[['詳しい記録を依頼する',3,5,0,2,10,'通常の調査記録を得た。',1],['部隊の判断に任せる',3,2,0,1,5,'部隊が記録をまとめた。',1],['簡単な報告を受ける',1,0,0,1,0,'概要を記録した。']]
};
for(const [k,r] of Object.entries(CARD_RULES)){if(JOURNEY_TYPES[k]){JOURNEY_TYPES[k].rounds=r.count;JOURNEY_TYPES[k].desc=`現地から届く${r.count}枚の絵札を読み、部隊の報告に応じて任務を進める。`;}}
for(const m of INVESTIGATIONS)m.desc='五枚の絵札で記録を集め、最後に調査を総括する。歴史知識は不要。';
window.REPAIR_MOTIFS=['桜','月','楓','雪'];
window.CARD_VOICES={
 kashuu_kiyomitsu:{default:'こっちは順調。皆の様子も見ておくね。',rest:'ちょっと休憩しない？'},
 kasen_kanesada:{default:'記録に残すべきことはありそうだね。',discovery:'なかなか興味深い資料だ。'},
 mutsunokami_yoshiyuki:{default:'面白いもんが見つかったぜよ。記録しちょこう。'},
 yamanbagiri_kunihiro:{default:'状況は確認した。報告を送る。'},
 hachisuka_kotetsu:{default:'資料の価値を確かめておきたいね。'},
 jikkyuu_mitsutada:{default:'気になるものがあるね。記録しておこうか。',discovery:'おや、これは興味深いね。'},
 hizen_tadahiro:{default:'……報告することがあるぞ。',rest:'……そろそろ飯にしねえか。'},
 sasanuki:{default:'へえ、面白い景色だね。'},
 tsurumaru_kuninaga:{default:'おっと、これは思いがけない出来事だな。'},
 ookurikara:{default:'……確認した。報告する。'},
 tomoegata_naginata:{default:'現地の状況を報告しよう。'},
 heshikiri_hasebe:{default:'主、現地からの報告です。ご確認ください。'},
 ookanehira:{default:'成果はきちんと報告しておこう。'},
 imanotsurugi:{default:'おもしろいものがありましたよ！'},
 souza_samonji:{default:'記録に残しておくことにしましょうか。'},
 shokudaikiri_mitsutada:{default:'皆の様子を確認しておくよ。',rest:'そろそろ一息入れてもいいんじゃないかな。'},
 uguisumaru:{default:'まあ、落ち着いて記録をまとめよう。',rest:'少し茶でも飲んでいこうか。'}
};
// 各札の短い固有描写。選択肢は分類ごとの共通ルールを使用する。
const cardDescriptions=[
 ['時の影が淡く光っている。','記録に小さな異変が見つかった。','景色の一部がゆらめいて見える。','説明のつかない気配が報告された。','空に見慣れない光が浮かんでいる。','しばらく途切れていた連絡が戻った。','以前と似た不思議な現象が現れた。','辺りが急に静かになったという。'],
 ['季節に合わない花が咲いている。','古い日誌の一頁が見つかった。','人の手を離れた庭が残っている。','珍しい工芸品の記録が見つかった。','古い建物の記録を得た。','見慣れない風景が広がっている。','記録の一部が欠けている。','予想していなかった資料が見つかった。'],
 ['道中、何気ない雑談が始まった。','昔の本丸の話題が出た。','それぞれの得意なことを話している。','持参した食事の話になった。','調査の記録について意見を交わしている。','見覚えのある景色の話になった。','仲間の様子を気に掛けている。','記録のまとめ方について意見が分かれた。'],
 ['一息つきたいとの連絡があった。','食事の時間を取る提案が届いた。','少し疲れが見えてきたという。','部隊が体調について報告した。','静かに休める場所が見つかった。','気分を切り替える時間を提案された。','仲間の疲れを気遣う声が上がった。','今後の予定について相談が届いた。'],
 ['突然雨が降り始めた。','霧が辺りを包んでいる。','日差しが強くなった。','雪の景色が広がっている。','部隊が予定を確認し直している。','持参した資料の整理が必要になった。','予定の変更について連絡が届いた。','遅れていた報告が届いた。'],
 ['刀の来歴に関わる資料が見つかった。','見覚えのある景色だという。','刀派にまつわる記録を見つけた。','時代を伝える断片が残されている。','以前の調査と似た記録を得た。','珍しい時空の現象が観測された。','政府から追加の調査連絡が届いた。','思いがけず古い資料を再発見した。']
];
MISSION_CARDS.forEach((c,i)=>c.description=cardDescriptions[Math.floor(i/8)][i%8]);

// 0.9.8: playable mission list and shorter games.
CARD_RULES.normal.count=3; CARD_RULES.normal.goal=7; CARD_RULES.normal.partial=4;
CARD_RULES.important.count=4; CARD_RULES.important.goal=9; CARD_RULES.important.partial=5;
delete CARD_RULES.investigation;
for(const [k,r] of Object.entries(CARD_RULES)){JOURNEY_TYPES[k].rounds=r.count;JOURNEY_TYPES[k].desc=`${r.count}枚の絵札で部隊の報告を確認する。`;}
for(const m of INVESTIGATIONS){m.kind='investigationMatch';m.desc='同じ紋章を2枚ずつ照合する。歴史知識は不要。';}
const activityReport=MISSIONS.find(m=>m.id==='report');activityReport.name='本丸の活動報告';activityReport.reward=0;activityReport.desc='政府へ定期活動報告を提出する。';
window.PLAYABLE_MISSIONS=[activityReport,...INVESTIGATIONS];
window.INVESTIGATION_MOTIFS=['星','月','鏡','雷'];
// 12 one-time investigations: nine tickets in total; no repeat ticket farming.
INVESTIGATIONS.forEach((m,i)=>m.reward=[1,1,1,0,1,1,1,0,1,1,1,0][i]);
