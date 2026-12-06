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
 {text:'京都国立博物館へ（歴史に触れる）',trait:'歴史研究',memory:'博物館で歴史に触れた',bonds:{sasanuki:150},effects:{resources:40}},
 {text:'花の咲く庭園へ',trait:'自然観察',memory:'庭園で花を眺めた',bonds:{jikkyuu_mitsutada:100},effects:{unity:8,stability:3}},
 {text:'海辺へ遊びに行く',trait:'交流・対話',memory:'海辺の思い出',bonds:{sasanuki:75,mutsunokami_yoshiyuki:75},effects:{health:3,unity:5}}]},
 {id:'interest',age:5,title:'好きなこと',text:'夢中になれるものが見つかった。',choices:[
 {text:'歴史の本や昔話',trait:'歴史研究',memory:'歴史の本に夢中になった',effects:{resources:40},bonds:{tomoegata_naginata:80}},
 {text:'絵や色、ものづくり',trait:'生活環境の整備',memory:'ものづくりを楽しんだ',effects:{resources:80,unity:6},bonds:{kashuu_kiyomitsu:80,kasen_kanesada:80}},
 {text:'家族や友達と過ごす',trait:'交流・対話',memory:'身近な人との交流を大切にした',effects:{unity:8,resources:10},bonds:{}}]},
 {id:'study',age:10,title:'学びの時間',text:'自由時間を何に使おう？',choices:[
 {text:'資料を整理する',trait:'本丸運営',memory:'資料整理を学んだ',effects:{resources:70},bonds:{heshikiri_hasebe:80}},
 {text:'植物の世話をする',trait:'自然観察',memory:'植物の世話を覚えた',effects:{stability:5,unity:5},bonds:{jikkyuu_mitsutada:100}},
 {text:'新しい場所を知る',trait:'歴史研究',memory:'新しい土地に興味を持った',effects:{resources:30,unity:3},bonds:{mutsunokami_yoshiyuki:100}}]},
 {id:'future',age:16,title:'これからの自分',text:'将来について考える時間ができた。',choices:[
 {text:'人を支える仕事に興味がある',trait:'教育・育成',memory:'人を支えることを志した',effects:{unity:7,resources:20},bonds:{tomoegata_naginata:100}},
 {text:'自分のペースで学びたい',trait:'本丸運営',memory:'自分のペースを大切にした',effects:{stability:6,resources:30},bonds:{ookurikara:80}},
 {text:'新しい体験を楽しみたい',trait:'自然観察',memory:'未知の体験に心を向けた',effects:{resources:40,unity:5},bonds:{tsurumaru_kuninaga:100}}]}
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
