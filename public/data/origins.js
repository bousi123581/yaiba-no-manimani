window.ORIGINS=[
 {id:'ordinary',name:'一般家庭',weight:55,child:'家族で出かける日を心待ちにして、毎朝、台所のカレンダーを指でなぞった。',school:'図書室で古い歴史の本を開く機会があった。',route:'適性検査'},
 {id:'relative',name:'審神者の血縁',weight:25,child:'親戚の家で、昔の人たちの暮らしを守る仕事の話を聞いた。',school:'親族の手紙に、見慣れない本丸の風景が描かれていた。',route:'親族の推薦'},
 {id:'shrine',name:'神社に縁のある家庭',weight:12,child:'祭りの日、家族と一緒に神社の参道を掃いた。小さな手にも、箒が少しずつなじんできた。',school:'地域の行事の手伝いを通じ、人との縁を大切にするようになった。',route:'適性検査'},
 {id:'government',name:'政府関係者の家系',weight:8,child:'家族に仕事のことを尋ねてみた。教えてもらえたのは、昔の出来事に関わる仕事だということだけだった。',school:'歴史資料の整理を手伝う機会があった。',route:'政府の推薦'}
];
window.TRAITS=Object.keys(CFG.traitBonuses);

// 現行の幼少期イベント。旧個別縁用の4イベントは発生させない。
window.CHILD_EVENTS=[];
// 旧セーブ移行専用。選択番号と取得済みの縁・得意分野を維持する。
window.LEGACY_CHILD_BOND_EVENTS=[
 {id:'trip',age:3,choices:[
 {trait:'歴史研究',memory:'博物館で歴史に触れた',groupBonds:{craftLegend:CFG.groupBond.perChoice}},
 {trait:'自然観察',memory:'庭園で花を眺めた',groupBonds:{plants:CFG.groupBond.perChoice}},
 {trait:'交流・対話',memory:'海辺の思い出',groupBonds:{tosa:CFG.groupBond.perChoice}}]},
 {id:'interest',age:5,choices:[
 {trait:'歴史研究',memory:'歴史の本に夢中になった',groupBonds:{heian:CFG.groupBond.perChoice}},
 {trait:'生活環境の整備',memory:'ものづくりを楽しんだ',groupBonds:{craftLegend:CFG.groupBond.perChoice}},
 {trait:'交流・対話',memory:'身近な人との交流を大切にした',groupBonds:{}}]},
 {id:'study',age:10,choices:[
 {trait:'本丸運営',memory:'資料整理を学んだ',groupBonds:{craftLegend:CFG.groupBond.perChoice}},
 {trait:'自然観察',memory:'植物の世話を覚えた',groupBonds:{plants:CFG.groupBond.perChoice}},
 {trait:'歴史研究',memory:'新しい土地に興味を持った',groupBonds:{tosa:CFG.groupBond.perChoice}}]},
 {id:'future',age:16,choices:[
 {trait:'教育・育成',memory:'人を支えることを志した',groupBonds:{}},
 {trait:'本丸運営',memory:'自分のペースを大切にした',groupBonds:{}},
 {trait:'自然観察',memory:'未知の体験に心を向けた',groupBonds:{}}]}
];
// School experiences also remain available after early appointment.
for(const [id,age,title,text,items] of [
 ['primary',6,'小学校入学','新しい教室でどんな時間を過ごそう？',['友達と話す','本を読む','絵を描く']],
 ['schoolTrip',8,'学校行事','学校行事の準備が始まった。',['係の仕事を手伝う','自然を観察する','友達と計画を立てる']],
 ['middleSchool',12,'中学校入学','新しい学校で興味のある活動を選ぶ。',['文化部を見学する','仲間と取り組む活動を見学する','図書室を訪ねる']],
 ['hobby',14,'夢中になったもの','自由時間をどう過ごそう？',['ものづくり','歴史の調べもの','庭の観察']],
 ['career',15,'進路を考える','これからの学びについて相談する機会があった。',['人を支える仕事を考える','人と関わる仕事を考える','組織を支える仕事を考える']],
 ['adult',18,'成人の節目','これからの暮らしを考えた。',['学びを続ける','暮らしを整える','身近な人に感謝する']],
 ['workLife',20,'社会での経験','学びや仕事を通じて新しい経験を得た。',['記録を整理する','人と協力する','新しいことを学ぶ']]
]) CHILD_EVENTS.push({id,age,title,text,choices:items.map((t,i)=>({text:t,memory:title+'：'+t,aptitude:({primary:['交流・対話','歴史研究','生活環境の整備'],schoolTrip:['本丸運営','自然観察','交流・対話'],middleSchool:['生活環境の整備','教育・育成','歴史研究'],hobby:['生活環境の整備','歴史研究','自然観察'],career:['教育・育成','交流・対話','本丸運営'],adult:['歴史研究','生活環境の整備','交流・対話'],workLife:['本丸運営','教育・育成','自然観察']})[id][i],effects:{}}))});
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
 [null,"",""],
 [null,"",""],
 [null,"",""],
 ['yamatonokami_yasusada','沖田総司と新選組','幕末の京都の記録'],
 [null,"",""],
 [null,"",""]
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

 literature:{name:'細川・文芸文化',tags:['ゆかり：細川'],members:['mikazuki_munechika','imanotsurugi']},
 tea:{name:'茶の湯・暮らしの文化',members:['jikkyuu_mitsutada','uguisumaru','kasen_kanesada','shokudaikiri_mitsutada']},
 plants:{name:'植物と季節の文化',members:['jikkyuu_mitsutada','tsurumaru_kuninaga']}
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
  ['craftLegend','名刀とその写し','名刀と写しの違いを自由研究にする'],
  ['literature','細川家に伝わる和歌','細川家と和歌を自由研究にする']]],
 [17,'history17','記憶をたどる','自分の関心を深めるため、昔の人々と文化の記録を読み返した。',[
  ['literature','和歌や昔の文学','和歌や昔の文学の記録を読み返す'],
  ['tea','茶の湯と暮らしの文化','茶の湯の記録を読み返す'],
  ['craftLegend','古い工芸品の記録と伝承','工芸品の記録と伝承を読み返す'],
  ['uesugi','上杉家に伝わる刀','上杉家に伝わる刀の記録を読み返す'],
  ['plants','植物や季節を描く文化','植物や季節の文化の記録を読み返す']]]
]){
 const options=topics.map(([group,subject,text])=>({text,group,memory:`${age}歳：${subject}に関心を持った`,groupBonds:{[group]:CFG.groupBond.perChoice},effects:{}}));
 CHILD_EVENTS.push({id,age,title,text:lead+'　興味のある題材を選べます。',history:true,preOnly:true,choices:[...options,{text:'何もしない・今回は見送る',memory:'この日は自由に過ごした',effects:{}}]});
}
CHILD_EVENTS.sort((a,b)=>a.age-b.age);

const life192={
primary:['隣の席の子が、筆箱に小さな刀の飾りをつけていた。どこで買ったのか、ちょっと気になる。','「その刀、見せて」|休み時間が終わる頃には、お互いの宝物の話になっていた。','図書室で同じ形の刀を探す|絵本の中の武者は、よく似た刀を腰に差していた。','色紙で刀を折ってみる|鞘まで作ると、隣の子も真似をし始めた。'],
schoolTrip:['遠足で古いお城を訪れた。お昼まで、班のみんなで城跡を見て回ることになった。','地図を広げて道順を決める|石段の少ない道を見つけた。お弁当も傾かずに済んだ。','石垣の隙間をのぞいてみる|小さなすみれが咲いていた。帰り道にも、もう一度のぞいた。','みんなで昔のお城を想像する|台所の場所を考えていたら、そろってお腹が鳴った。'],
middleSchool:['部活動の体験日。体育館から威勢のいい掛け声が聞こえる。隣の教室をのぞくと、ふわりと墨の匂いがした。','書道部で好きな一字を書く|半紙いっぱいに書いた「刀」の字を、家に持ち帰った。','剣道部の先輩に足運びを教わる|後から来た同級生に教えてみたら、自分の足も少し滑らかに動いた。','図書室で郷土史の棚を探す|毎日渡る橋にも、名前の由来になった合戦があった。'],
hobby:['古い道具を集めた展示で、花の透かし彫りがある鍔に目を奪われた。帰ってからも、あの花が気にかかる。','厚紙を切り抜いて模様を写す|光にかざすと、机の上に小さな花が咲いた。','どんな人が使ったのか調べる|持ち主は分からなかった。代わりに、鍔を作った職人の名を覚えた。','庭で同じ花を探す|足元の小さな花を、初めて膝をついて眺めた。'],
career:['進路希望の用紙を前に、鉛筆が止まった。「何になりたいか、まだ決めなくていいよ。どんな時が嬉しかった？」と先生が尋ねた。','「誰かに、分かったって笑ってもらえた時」|友達に勉強を教えた日のことを話した。先生は嬉しそうに頷いた。','「初めて会った人と、話が弾んだ時」|町の案内役を体験できると聞き、申し込み用紙を一枚もらった。','「文化祭で、みんなの準備が間に合った時」|裏方の仕事をあれほど楽しんでいたと、話しながら気づいた。'],
adult:['十八歳になったら開けようと決めていた手紙を、家族から受け取った。封筒に、幼い頃の字で「未来の自分へ」とある。','昔の疑問に今の答えを書き添える|調べても分からないことが一つだけ残った。次の自分への宿題にした。','大切なものをしまう箱を用意する|手紙の隣に、ずっと捨てられなかった小さなお守りを置いた。','取っておいてくれた家族にお礼を言う|手紙に描いた似顔絵を見て、みんなでひとしきり笑った。'],
workLife:['町の古い蔵から、何十年分もの祭りの写真が出てきた。休日に整理を手伝うことになった。','写真を年代順に並べる|同じ場所で撮った写真を並べると、町の移り変わりが見えてきた。','子どもたちと展示を作る|子どもたちがつけた見出しに、足を止めて読む人が増えた。','写真と同じ場所を歩いてみる|建物は変わっても、道の曲がり角には同じ大木が立っていた。']
};
for(const e of CHILD_EVENTS){
 const row=life192[e.id];
 if(row){e.text=row[0];row.slice(1).forEach((v,i)=>{const [text,memory]=v.split('|');Object.assign(e.choices[i],{text,memory})})}
 if(e.history)e.text=({history4:'寝る前に、家族が絵本を何冊も抱えてきた。今夜はどのお話を読んでもらおう。',history9:'図書室の机に、司書が広げたままの古い地図があった。今とは違う町の名を見ていると、昔の人の暮らしが気になってきた。',history13:'夏休みの自由研究。祖父母の世代より、もっと昔から残っているものを一つ取り上げることになった。',history17:'机を片づけていると、以前の自由研究が出てきた。今なら、あの頃とは違うことに目が留まりそうだ。'})[e.id]||e.text;
 Object.assign(e.choices.at(-1),{text:e.history?'今日はここまでにする':'今は決めずにおく',memory:'心に残ったことをそっと思い返した。'});
}
const local192=[
'神社の境内に、土をこねて作った小さな鬼の面が並んでいた。','浜の祭りで、神輿を担ぐ人たちの掛け声が波の音に重なった。','祇園祭の宵山。山鉾の提灯に灯がともり、笛の音が通りにこぼれた。','春日大社の参道で、石燈籠に一つ、また一つと火が入った。','祭りの山車が曲がり角に差しかかると、からくり人形が頭を下げた。','町の秋祭り。子ども神輿の列が、白い壁の続く通りを進んでいく。','夕暮れの祭りで、竹筒の中の灯が坂道の上まで続いていた。','おはら祭の踊り連が通りを埋めた。隣の子も真似をして手を上げた。','港の祭りで、提灯をつけた船が水面に長い光の筋を引いていった。','青森ねぶた祭。大きな武者のねぶたがこちらを向いた。跳人の鈴がいっせいに鳴る。','博多祇園山笠の飾り山を見上げた。今にも飛び出しそうな武者の手には、一振りの刀。','石見神楽の大蛇が舞台いっぱいにとぐろを巻いた。客席の子どもたちが身を乗り出す。','どんと焼きの日。正月飾りを持ち寄った広場に、竹のはぜる音が響いた。','おわら風の盆。編笠をかぶった踊り手が、三味線に合わせて坂を下りてくる。','秋祭りの行列が通りを進み、飾りをつけた馬が目の前を通った。','百万石行列。沿道から手を振ると、甲冑姿の一人がこちらに気づいた。','夏祭りの夜。軒先の赤い金魚の提灯が、風に吹かれて尾を揺らした。','祇園太鼓の音が近づいてきた。山車の両側で、ばちが目にも留まらぬ速さで動く。','唐津くんち。大きな鯛の曳山が現れると、通りがぱっと賑やかになった。','町の祭りで、何本もの提灯を掲げた山車がゆっくりと動き出した。','神輿が商店街に入ってきた。いつもは静かな店主が、誰よりも大きな声を出している。'];
const festival192={id:'festival192',age:7,preOnly:true,title:'ふるさとの祭り',text:'家族と地元の祭りに出かけた。',choices:[
 {text:'家族に祭りの由来を尋ねる',aptitude:'歴史研究',memory:'帰りに町の古い写真を見せてもらった。そこにも、今日と同じ祭りが写っていた。'},
 {text:'背伸びしている友達に場所を譲る',aptitude:'交流・対話',memory:'少しずつ横に詰めて、最後は二人並んで見ることができた。'},
 {text:'家に帰ったら絵に描こうと、じっと見る',aptitude:'生活環境の整備',memory:'色鉛筆で描いた祭りの絵は、しばらく家の玄関を飾った。'}]};
CHILD_EVENTS.push(festival192);CHILD_EVENTS.sort((a,b)=>a.age-b.age);
function childhood192(s,id){
 const e=CHILD_EVENTS.find(v=>v.id===id);if(id!=='festival192')return e;
 if(!CFG.provinces.includes(s.province))s.province=CFG.provinces[(s.seed>>>0)%CFG.provinces.length];
 return {...e,text:local192[CFG.provinces.indexOf(s.province)]+'　家族と並んで、しばらく見入った。'};
}
const moments192={
 history4:['夜の京を歩く隊士の話','都に現れた鬼の話','土佐の海へ漕ぎ出す船の話','阿波の藍染めと薩摩の焼き物の話','刀の鍔に隠れた動物の話'],
 history9:['京の町を新選組はどう歩いた？','伊達家が築いた仙台の城下町は？','信長の城の周りには何があった？','謙信のいた越後は雪深かった？','龍馬は土佐からどこへ行った？'],
 history13:['長船で刀が作られた理由を探る','刀に刻まれた「一」の字を追う','古備前の刀の写真を見比べる','名刀の写しが作られた理由を探る','細川家に伝わる和歌を読み解く'],
 history17:['昔の人が別れに詠んだ歌を読む','茶会で使われた道具を調べる','職人が代々受け継いだ技をたどる','上杉家の刀が歩んだ道をたどる','屏風に描かれた草花の名を探す']
};
for(const e of CHILD_EVENTS){
 if(e.history)moments192[e.id].forEach((t,i)=>e.choices[i].text=t);
 if(e!==festival192) [e.choices.at(-1).text,e.choices.at(-1).memory]=({
 history4:['今日は子守歌をねだる','歌の終わりを聞く前に眠ってしまった。'],history9:['今日は地図を眺める','自分の町を見つけ、指でそっと丸を描いた。'],history13:['もう少し題材を探す','帰りに図書室の開館日を確かめた。'],history17:['昔の自分の字を眺める','余白に描いた落書きに、思わず笑みがこぼれた。'],
 primary:['まずは自分の荷物を片づける','筆箱の飾りが揺れるたび、ついそちらを見てしまった。'],schoolTrip:['班のみんなの後についていく','石段を上った先で、町が一望できた。'],middleSchool:['今日は校内を一周する','中庭で昼休みにぴったりの木陰を見つけた。'],hobby:['今度もう一度見に行く','次の休みに、暦に小さな花を描き込んだ。'],career:['「少し考えてもいいですか」','先生は用紙を返し、また明日、と言ってくれた。'],adult:['一人でゆっくり読み返す','最後の一行だけは、今の自分も同じ気持ちだった。'],workLife:['写真を一枚ずつ眺める','見覚えのある笑顔を見つけて、思わず手が止まった。']})[e.id];
}

CHILD_EVENTS.push({id:'bell192',age:5,preOnly:true,title:'帰り道の鈴',text:'友達と神社の前を通るたび、鈴がちりんと鳴る。今日は門の前に、小さな鈴が一つ落ちていた。「あれ、いつも聞こえる音だ！」',choices:[
 {text:'友達と一緒に社務所に届ける',aptitude:'交流・対話',memory:'巫女さんに二人そろってお礼を言われた。帰り道、どちらからともなく手をつないだ。'},
 {text:'どこから落ちたのか、上を見てみる',aptitude:'自然観察',memory:'木の枝に赤い糸が残っていた。鈴を届けた時、糸のことも忘れずに伝えた。'},
 {text:'一度だけ鳴らしてから届ける',memory:'手の中の鈴を鳴らすと、誰もいない拝殿の奥から、もう一度ちりんと音がした。'}]});
CHILD_EVENTS.sort((a,b)=>a.age-b.age);
