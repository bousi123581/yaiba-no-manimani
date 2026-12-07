window.ORIGINS=[
 {id:'ordinary',name:'一般家庭',weight:55,child:'家族と暮らし、季節ごとの小さな楽しみを見つけて育った。',school:'図書室で古い歴史の本を開く機会があった。',route:'適性検査'},
 {id:'relative',name:'審神者の血縁',weight:25,child:'親族から、遠い時代を守る仕事の話を聞いて育った。',school:'親族の手紙に、見慣れない本丸の風景が描かれていた。',route:'親族の推薦'},
 {id:'shrine',name:'神社に縁のある家庭',weight:12,child:'祭事や季節の行事が身近な環境で育った。',school:'地域の行事の手伝いを通じ、人との縁を大切にするようになった。',route:'適性検査'},
 {id:'government',name:'政府関係者の家系',weight:8,child:'家族は詳しく語らない仕事に携わっていた。',school:'歴史資料の整理を手伝う機会があった。',route:'政府の推薦'}
];
window.TRAITS=Object.keys(CFG.traitBonuses);

// 選択の効果と縁の重みはここで変更可能。就任予定年齢より前に発生。
window.CHILD_EVENTS=[
 {id:'trip',age:3,title:'家族とのお出かけ',text:'家族でお出かけすることになった。どこに行こう？',choices:[
 {text:'京都国立博物館へ（歴史に触れる）',trait:'歴史研究',memory:'博物館で歴史に触れた',groupBonds:{craftLegend:CFG.groupBond.perChoice},effects:{resources:40}},
 {text:'花の咲く庭園へ',trait:'自然観察',memory:'庭園で花を眺めた',groupBonds:{plants:CFG.groupBond.perChoice},effects:{unity:8,stability:3}},
 {text:'海辺へ遊びに行く',trait:'交流・対話',memory:'海辺の思い出',groupBonds:{tosa:CFG.groupBond.perChoice},effects:{health:3,unity:5}}]},
 {id:'interest',age:5,title:'好きなこと',text:'夢中になれるものが見つかった。',choices:[
 {text:'歴史の本や昔話',trait:'歴史研究',memory:'歴史の本に夢中になった',effects:{resources:40},groupBonds:{heian:CFG.groupBond.perChoice}},
 {text:'絵や色、ものづくり',trait:'生活環境の整備',memory:'ものづくりを楽しんだ',effects:{resources:80,unity:6},groupBonds:{craftLegend:CFG.groupBond.perChoice}},
 {text:'家族や友達と過ごす',trait:'交流・対話',memory:'身近な人との交流を大切にした',effects:{unity:8,resources:10},groupBonds:{}}]},
 {id:'study',age:10,title:'学びの時間',text:'自由時間を何に使おう？',choices:[
 {text:'資料を整理する',trait:'本丸運営',memory:'資料整理を学んだ',effects:{resources:70},groupBonds:{craftLegend:CFG.groupBond.perChoice}},
 {text:'植物の世話をする',trait:'自然観察',memory:'植物の世話を覚えた',effects:{stability:5,unity:5},groupBonds:{plants:CFG.groupBond.perChoice}},
 {text:'新しい場所を知る',trait:'歴史研究',memory:'新しい土地に興味を持った',effects:{resources:30,unity:3},groupBonds:{tosa:CFG.groupBond.perChoice}}]},
 {id:'future',age:16,title:'これからの自分',text:'将来について考える時間ができた。',choices:[
 {text:'人を支える仕事に興味がある',trait:'教育・育成',memory:'人を支えることを志した',effects:{unity:7,resources:20},groupBonds:{}},
 {text:'自分のペースで学びたい',trait:'本丸運営',memory:'自分のペースを大切にした',effects:{stability:6,resources:30},groupBonds:{}},
 {text:'新しい体験を楽しみたい',trait:'自然観察',memory:'未知の体験に心を向けた',effects:{resources:40,unity:5},groupBonds:{}}]}
];
// 笹貫の所蔵確認：京都国立博物館 2026 特集展示。展示時期はゲーム内の架空設定。
// https://www.kyohaku.go.jp/jp/exhibitions/feature/b/2026_sword/
// School experiences also remain available after early appointment.
for(const [id,age,title,text,items] of [
 ['primary',6,'小学校入学','新しい教室でどんな時間を過ごそう？',['友達と話す','本を読む','絵を描く']],
 ['schoolTrip',8,'学校行事','学校行事の準備が始まった。',['係の仕事を手伝う','自然を観察する','友達と計画を立てる']],
 ['middleSchool',12,'中学校入学','新しい学校で興味のある活動を選ぶ。',['文化部を見学する','運動部を見学する','図書室を訪ねる']],
 ['hobby',14,'夢中になったもの','自由時間をどう過ごそう？',['ものづくり','歴史の調べもの','庭の観察']],
 ['career',15,'進路を考える','これからの学びについて相談する機会があった。',['興味のある分野を学ぶ','周囲の人に相談する','自分のペースで考える']],
 ['adult',18,'成人の節目','これからの暮らしを考えた。',['学びを続ける','暮らしを整える','身近な人に感謝する']],
 ['workLife',20,'社会での経験','学びや仕事を通じて新しい経験を得た。',['記録を整理する','人と協力する','新しいことを学ぶ']]
]) CHILD_EVENTS.push({id,age,title,text,choices:items.map((t,i)=>({text:t,memory:title+'：'+t,effects:i===0?{unity:2}:i===1?{resources:20}:{stability:2}}))});
CHILD_EVENTS.sort((a,b)=>a.age-b.age);

// v0.11.7 の選択番号の解釈用。旧セーブの記録専用で、現行の選択肢には使用しない。
window.CHILD_HISTORY_TOPICS=[
 ['kashuu_kiyomitsu','新選組・沖田総司','幕末の京都の暮らし'],
 ['kasen_kanesada','細川忠興と和歌','戦国時代の文芸'],
 ['mutsunokami_yoshiyuki','坂本龍馬の手紙','土佐から広がる人の縁'],
 ['yamanbagiri_kunihiro','堀川の工芸文化','作品の写しと伝承'],
 ['hachisuka_kotetsu','蜂須賀家の歴史','阿波の文化と工芸'],
 ['jikkyuu_mitsutada','三好実休の来歴','堺の茶の湯文化'],
 ['hizen_tadahiro','肥前の歴史','幕末を生きた人々の記録'],
 ['sasanuki','薩摩の昔話','波平の工芸文化'],
 ['tsurumaru_kuninaga','鶴の意匠と古い伝承','平安時代の文化'],
 ['ookurikara','伊達家の歴史','仙台の城下町文化'],
 ['tomoegata_naginata','巴紋と古い図案','名のない工芸品の記録'],
 ['heshikiri_hasebe','織田信長の時代','戦国期の城下の暮らし'],
 ['ookanehira','古備前の工芸','文化財を伝える記録'],
 ['imanotsurugi','源義経の物語（伝承）','平家物語の世界'],
 ['souza_samonji','戦国の贈答文化','大名家を巡る記録'],
 ['shokudaikiri_mitsutada','伊達家の食文化','備前長船の工芸'],
 ['uguisumaru','古備前の文化','時代を越えて残る工芸'],
 ['mikazuki_munechika','平安貴族の暮らし','三条宗近の時代の文化'],
 ['goke_kanemitsu','上杉家の歴史','備前長船の文化'],
 ['himetsuru_ichimonji','上杉家にまつわる伝承','一文字の工芸文化'],
 ['ichimonji_norimune','一文字の来歴','古い記録と伝承'],
 ['nansen_ichimonji','猫にまつわる昔話','一文字の工芸文化'],
 ['yamanbagiri_chougi','長船の工芸文化','本歌と写しの考え方'],
 ['samidare_gou','五月雨を詠んだ和歌','江の来歴'],
 ['murakumo_gou','村雲を描いた古い絵','江の工芸文化'],
 ['buzen_gou','豊前の地名と歴史','江の来歴'],
 ['yamatonokami_yasusada','沖田総司と新選組','幕末の京都の記録'],
 ['izuminokami_kanesada','土方歳三の手紙','幕末の新選組の歴史'],
 ['horikawa_kunihiro','土方歳三と仲間たち','堀川の工芸文化']
];
// 旧版の歴史題材を、年齢別の内容に沿って一つのグループに移行する。
window.LEGACY_HISTORY_BOND_GROUPS=[['shinsengumi','shinsengumi'],['literature','literature'],['tosa','tosa'],['horikawa','craftLegend'],['regionalCraft','regionalCraft'],['tea','tea'],['tosa','tosa'],['regionalCraft','regionalCraft'],['heian','heian'],['date','date'],['craftLegend','craftLegend'],['oda','oda'],['kobizen','kobizen'],['heian','heian'],['oda','oda'],['date','osafune'],['kobizen','craftLegend'],['heian','heian'],['uesugi','osafune'],['uesugi','ichimonji'],['ichimonji','craftLegend'],['ichimonji','ichimonji'],['osafune','craftLegend'],['literature','go'],['plants','go'],['go','go'],['shinsengumi','shinsengumi'],['shinsengumi','shinsengumi'],['shinsengumi','horikawa']];
// Keep old indices stable; existing choices are not reordered.
for(const e of CHILD_EVENTS)e.choices.push({text:'何もしない・今回は見送る',memory:'この日は自由に過ごした',effects:{}});
// v0.11.8: 既存のゆかり・刀派を再利用し、地域・文化・伝承の分類を補う。
// tags は既存の groups、members は縁専用の補足。既存の刀同士の交流グループは変更しない。
window.HISTORY_BOND_GROUPS={
 shinsengumi:{name:'新選組',tags:['ゆかり：新選組']},
 tosa:{name:'土佐',tags:['ゆかり：土佐']},
 date:{name:'伊達',tags:['ゆかり：伊達']},
 oda:{name:'織田',tags:['ゆかり：織田']},
 uesugi:{name:'上杉',members:['goke_kanemitsu','himetsuru_ichimonji']},
 heian:{name:'平安時代・源氏の伝承',tags:['ゆかり：源氏','刀派：三条'],members:['tsurumaru_kuninaga','ookanehira','uguisumaru']},
 regionalCraft:{name:'阿波・薩摩の工芸',tags:['ゆかり：蜂須賀','刀派：虎徹','刀派：波平']},
 craftLegend:{name:'工芸と伝承',members:['tomoegata_naginata','yamanbagiri_kunihiro','yamanbagiri_chougi','hachisuka_kotetsu','sasanuki','ichimonji_norimune']},
 horikawa:{name:'堀川',tags:['刀派：堀川']},
 kanesada:{name:'兼定',tags:['刀派：兼定']},
 osafune:{name:'長船',tags:['刀派：長船']},
 ichimonji:{name:'一文字',tags:['刀派：一文字']},
 kobizen:{name:'古備前',tags:['刀派：古備前']},
 go:{name:'江',tags:['刀派：江']},
 literature:{name:'細川・文芸文化',tags:['ゆかり：細川'],members:['samidare_gou','mikazuki_munechika','imanotsurugi']},
 tea:{name:'茶の湯・暮らしの文化',members:['jikkyuu_mitsutada','uguisumaru','kasen_kanesada','shokudaikiri_mitsutada']},
 plants:{name:'植物と季節の文化',members:['jikkyuu_mitsutada','samidare_gou','murakumo_gou','tsurumaru_kuninaga']}
};
// 各年代の題材は5つ。見送りを含めて6択。就任前のみ発生する点は従来通り。
for(const [age,id,title,lead,topics] of [
 [4,'history4','昔話の時間','家族と昔の話を読んでみることになった。',[
  ['shinsengumi','幕末の京都の昔話','幕末の京都の昔話を聞く'],
  ['heian','平安時代の物語や伝承','平安時代の物語を読む'],
  ['tosa','土佐の海と昔の暮らし','土佐の海辺の昔話を聞く'],
  ['regionalCraft','阿波と薩摩の工芸','阿波と薩摩の工芸の昔話を聞く'],
  ['craftLegend','古い図案や工芸品の伝承','古い図案の物語を読む']]],
 [9,'history9','歴史の寄り道','図書室で興味を持った時代や人のことを調べてみよう。',[
  ['shinsengumi','幕末の京都の歴史','幕末の京都について調べる'],
  ['date','伊達家と仙台の城下町','仙台の城下町について調べる'],
  ['oda','織田家と戦国時代の城下町','織田家と城下町について調べる'],
  ['uesugi','上杉家と越後の歴史','越後の歴史について調べる'],
  ['tosa','幕末の土佐と人々の交流','幕末の土佐について調べる']]],
 [13,'history13','文化と来歴','授業の自由研究で、ひとつの文化や伝承を選ぶことになった。',[
  ['osafune','備前長船の工芸文化','備前長船の工芸を自由研究にする'],
  ['ichimonji','一文字の工芸と来歴','一文字の工芸を自由研究にする'],
  ['kobizen','古備前の文化財','古備前の文化を自由研究にする'],
  ['horikawa','堀川の工芸と作品の写し','作品の写しと伝承を自由研究にする'],
  ['kanesada','兼定と戦国・幕末の工芸','兼定の工芸文化を自由研究にする']]],
 [17,'history17','記憶をたどる','自分の関心を深めるため、昔の人々と文化の記録を読み返した。',[
  ['literature','和歌や昔の文学','和歌や昔の文学の記録を読み返す'],
  ['tea','茶の湯と暮らしの文化','茶の湯の記録を読み返す'],
  ['craftLegend','古い工芸品の記録と伝承','工芸品の記録と伝承を読み返す'],
  ['go','江の来歴と工芸文化','江の工芸文化の記録を読み返す'],
  ['plants','植物や季節を描く文化','植物や季節の文化の記録を読み返す']]]
]){
 const options=topics.map(([group,subject,text])=>({text,group,memory:`${age}歳：${subject}に関心を持った`,groupBonds:{[group]:CFG.groupBond.perChoice},effects:{}}));
 CHILD_EVENTS.push({id,age,title,text:lead+'　興味のある題材を選べます。',history:true,preOnly:true,choices:[...options,{text:'何もしない・今回は見送る',memory:'この日は自由に過ごした',effects:{}}]});
}
CHILD_EVENTS.sort((a,b)=>a.age-b.age);
