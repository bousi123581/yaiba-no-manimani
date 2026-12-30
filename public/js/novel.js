/* Independent reading catalogue. Revised scenes select an adult fictional character's everyday actions; legacy scenes retain reading perspectives. */
window.Novel=(()=>{
 const key='yaiba-novel-reader-v61', labels=['交流','好意','恋慕','恋刀','婚姻'];
 const data=window.NOVEL_FINAL;
 const ids=Object.keys(data), j='jikkyuu_mitsutada', version=5;
 const revision=Math.max(15,...Object.values(data).flat().map(sc=>sc.editorialRevision||0)), acceptsFocus=(sc,p)=>(!sc?.fixedReading||p.focus===0||p.focus===-1)&&(!(sc?.editorialAction||sc?.fixedReading)||(p?.editorialRevision||0)>=(sc.editorialRevision||1));

 // Historical display titles remain readable in v1 reading-record backups.
 const legacyTitles={"ookanehira:0009":["異なる展示","広間の語らい"],"yamanbagiri_chougi:0026":["古い評価表","古い貸出札"],"sasanuki:0026":["港の地図の記憶"],"hizen_tadahiro:0003":["いつもの場所"],"hizen_tadahiro:0004":["土鍋の底"],"hizen_tadahiro:0011":["それだけじゃねえだろ"],"hizen_tadahiro:0012":["鍋の蓋の音"],"hizen_tadahiro:0019":["気持ちの行方"],"hizen_tadahiro:0020":["二つの献立"],"hizen_tadahiro:0027":["これからの暮らし"],"hizen_tadahiro:0028":["器をしまう棚"],"jikkyuu_mitsutada:0001":["花の名前を覚えて"],"jikkyuu_mitsutada:0002":["小さな標本札"],"jikkyuu_mitsutada:0009":["手帳の余白"],"jikkyuu_mitsutada:0010":["香りのない記録"],"jikkyuu_mitsutada:0017":["忘れたくないもの"],"jikkyuu_mitsutada:0018":["異なる筆跡"],"jikkyuu_mitsutada:0025":["まだ白い頁に"],"jikkyuu_mitsutada:0026":["表紙の修繕"],"heshikiri_hasebe:0001":["休日の使い方"],"heshikiri_hasebe:0002":["印のない予定"],"heshikiri_hasebe:0009":["主命のない時間"],"heshikiri_hasebe:0010":["小さな買い物"],"heshikiri_hasebe:0017":["長谷部自身の言葉"],"heshikiri_hasebe:0018":["言い直した一文"],"heshikiri_hasebe:0025":["二つの約束"],"heshikiri_hasebe:0026":["二冊の帳面"],"tsurumaru_kuninaga:0001":["予想外の返答"],"tsurumaru_kuninaga:0002":["開かない箱"],"tsurumaru_kuninaga:0009":["何もない午後"],"tsurumaru_kuninaga:0010":["用意のない茶会"],"tsurumaru_kuninaga:0017":["一番の予想外"],"tsurumaru_kuninaga:0018":["秘密のない札"],"tsurumaru_kuninaga:0025":["仕掛け人への贈り物"],"tsurumaru_kuninaga:0026":["昔の紙鳥"],"ookurikara:0026":["縁側の板"],"tomoegata_naginata:0009":["自身の希望"],"tomoegata_naginata:0010":["選ぶ椅子"],"tomoegata_naginata:0017":["役目の外側"],"tomoegata_naginata:0018":["役割の分け方"],"tomoegata_naginata:0025":["暮らしの約束"],"tomoegata_naginata:0026":["当番の交代"],"ookanehira:0001":["記録の欄外"],"ookanehira:0002":["記録の数字"],"ookanehira:0010":["欄外の礼"],"ookanehira:0017":["競うものではない"],"ookanehira:0018":["違う強み"],"ookanehira:0025":["新しい欄"],"ookanehira:0026":["帳面の新しい欄"],"souza_samonji:0001":["窓辺の鉢"],"souza_samonji:0002":["窓の向き"],"souza_samonji:0009":["行きたい場所"],"souza_samonji:0010":["庭の出口"],"souza_samonji:0017":["選ばれることと選ぶこと"],"souza_samonji:0018":["別の予定"],"souza_samonji:0025":["開いた窓"],"souza_samonji:0026":["開いた庭戸"],"shokudaikiri_mitsutada:0001":["台所の休日"],"shokudaikiri_mitsutada:0002":["焦げ目の皿"],"shokudaikiri_mitsutada:0009":["料理をしない日"],"shokudaikiri_mitsutada:0010":["料理のない昼"],"shokudaikiri_mitsutada:0017":["食事のあと"],"shokudaikiri_mitsutada:0018":["任せる包丁"],"shokudaikiri_mitsutada:0025":["献立の余白"],"shokudaikiri_mitsutada:0026":["献立の余白の日"],"uguisumaru:0001":["新しい茶葉"],"uguisumaru:0002":["茶筒の底"],"uguisumaru:0009":["不定期の茶会"],"uguisumaru:0010":["待たない茶会"],"uguisumaru:0017":["茶の冷めるまで"],"uguisumaru:0018":["違う茶葉"],"uguisumaru:0025":["茶葉の選び方"],"uguisumaru:0026":["古い茶杓"],"mikazuki_munechika:0001":["月の見える席"],"mikazuki_munechika:0002":["月の薄い夜"],"mikazuki_munechika:0009":["雨の月見"],"mikazuki_munechika:0010":["月の出の時刻"],"mikazuki_munechika:0017":["月とは別の約束"],"mikazuki_munechika:0018":["時計と月"],"mikazuki_munechika:0025":["二つの椅子"],"mikazuki_munechika:0026":["暦の余白の記憶"],"goke_kanemitsu:0001":["おすそ分けの籠"],"goke_kanemitsu:0002":["籠の底の布"],"goke_kanemitsu:0009":["持ち寄りの日"],"goke_kanemitsu:0010":["持ち帰った果実"],"goke_kanemitsu:0017":["食卓から離れて"],"goke_kanemitsu:0018":["籠を分ける"],"goke_kanemitsu:0025":["次の食卓"],"goke_kanemitsu:0026":["籠の修理の記憶"],"himetsuru_ichimonji:0001":["庭先の静けさ"],"himetsuru_ichimonji:0002":["木陰の茶卓"],"himetsuru_ichimonji:0009":["話したいとき"],"himetsuru_ichimonji:0010":["静かな帰り道"],"himetsuru_ichimonji:0017":["自分の都合だけでなく"],"himetsuru_ichimonji:0018":["別の席"],"himetsuru_ichimonji:0025":["静かな祝い"],"himetsuru_ichimonji:0026":["静かな祝いの菓子"],"ichimonji_norimune:0001":["隠居の茶席"],"ichimonji_norimune:0002":["古い帳面の紙"],"ichimonji_norimune:0009":["余白のある日"],"ichimonji_norimune:0010":["昔と違う菓子"],"ichimonji_norimune:0017":["役目を置いた席"],"ichimonji_norimune:0018":["余白への書き足し"],"ichimonji_norimune:0025":["帳面の次の頁"],"ichimonji_norimune:0026":["帳面の差し替え"],"nansen_ichimonji:0001":["庭の来客"],"nansen_ichimonji:0002":["日向の足跡"],"nansen_ichimonji:0009":["日向の場所"],"nansen_ichimonji:0010":["猫の昼寝の記憶"],"nansen_ichimonji:0017":["飾らない言葉"],"nansen_ichimonji:0018":["日陰と日向"],"nansen_ichimonji:0025":["日向を残して"],"nansen_ichimonji:0026":["水皿の交換"],"yamanbagiri_chougi:0001":["目録の余白"],"yamanbagiri_chougi:0002":["目録の番号"],"yamanbagiri_chougi:0009":["違う評価"],"yamanbagiri_chougi:0010":["評価の余白"],"yamanbagiri_chougi:0017":["比較ではない答え"],"yamanbagiri_chougi:0018":["対等な異論"],"yamanbagiri_chougi:0025":["二人分の余白"],"yamatonokami_yasusada:0001":["当番帳の記憶"],"yamatonokami_yasusada:0002":["当番帳のしおり"],"yamatonokami_yasusada:0009":["新しい習慣"],"yamatonokami_yasusada:0010":["昔と今の道具"],"yamatonokami_yasusada:0017":["今の自分として"],"yamatonokami_yasusada:0018":["今の考え"],"yamatonokami_yasusada:0025":["新しい予定表"],"yamatonokami_yasusada:0026":["当番帳の更新"]};
 let sessionRecords={};function read(){try{let o=JSON.parse(localStorage.getItem(key)||'{}');return {...(o&&typeof o==='object'&&!Array.isArray(o)?o:{}),...sessionRecords}}catch{return {...sessionRecords}}}
 function progress(id,life){const p=(life===undefined?read():life?.readingRecords||{})[id],len=data[id]?.length||0;let chapter=Number.isInteger(p?.chapter)?p.chapter:0,completed=Array.isArray(p?.completed)?p.completed:[];
 if(p&&p.modalVersion!==version){chapter=0;completed=[];}
 chapter=Math.max(0,Math.min(len-1,chapter));const focus=p?.modalVersion===version&&[0,1,2].includes(p.focus)&&acceptsFocus(data[id]?.[chapter],p)?p.focus:-1;return {chapter,focus,editorialRevision:revision,completed:[...new Set(completed.filter(i=>Number.isInteger(i)&&i>=0&&i<len))],modalVersion:version};}
 function store(id,p,life){if(!ids.includes(id))return;if(life){if(Add199[id]&&p.completed?.includes(6)){const x=life.swords?.find(x=>x.id===id);if(x)x.married199??=life.month}life.readingRecords??={};life.readingRecords[id]=JSON.parse(JSON.stringify(p));window.Game?.scheduleSupply(life);}try{const o=read(),prior=progress(id);const merged={...p,completed:[...new Set([...prior.completed,...p.completed])].sort((a,b)=>a-b)};o[id]=merged;sessionRecords[id]=merged;localStorage.setItem(key,JSON.stringify(o))}catch{}}
 function quoteSaniwa(t){const x=String(t??'').trim();return x.startsWith('『')&&x.endsWith('』')?x:'『'+x.replace(/^「|」$/g,'')+'』';}
 function focusText(sc,focus){return sc.outcomes?.[focus]?.text??sc.outcomes?.[0]?.text??'';}
 function outcome(sc,focus){return sc.outcomes[focus];}
 function exportRecords(){const raw=read();return {version:1,characters:Object.fromEntries(ids.filter(id=>Object.hasOwn(raw,id)).map(id=>{const p=progress(id);return [id,{chapter:data[id][p.chapter].title,focus:p.focus,editorialRevision:revision,completed:p.completed.map(i=>data[id][i].title)}]}))};}
 function importRecords(records){if(records?.version!==1||!records.characters||typeof records.characters!=='object'||Array.isArray(records.characters))return 0;
  let count=0;for(const id of ids){const r=records.characters[id];if(!r||typeof r!=='object'||!Array.isArray(r.completed))continue;const p=progress(id), lookup=new Map(data[id].map((sc,i)=>[sc.title,i]));data[id].forEach((sc,i)=>{for(const title of legacyTitles[sc.id]||[])if(!lookup.has(title))lookup.set(title,i);});const imported=r.completed.filter(t=>typeof t==='string'&&lookup.has(t)).map(t=>lookup.get(t));p.completed=[...new Set([...p.completed,...imported])].sort((a,b)=>a-b);if(lookup.has(r.chapter)){p.chapter=lookup.get(r.chapter);p.focus=[-1,0,1,2].includes(r.focus)&&acceptsFocus(data[id][p.chapter],r)?r.focus:-1;}store(id,p);count++;}return count;
 }
 // Calendar-based reading reminder. No sword affinity, ownership, or relationship data
 // is read or changed. Book selection follows only the independent reader's history.
 function readingCandidate(){
  const books=ids.map(id=>({id,p:progress(id)})).filter(({id,p})=>p.completed.length<data[id].length);
  const book=books.find(({p})=>p.completed.length>0||p.focus>=0)||books[0];
  if(!book)return null;
  const {id,p}=book;const i=p.completed.includes(p.chapter)?data[id].findIndex((_,i)=>!p.completed.includes(i)):p.chapter;
  return {id,i,focus:i===p.chapter?p.focus:-1};
 }
 // A per-life anthology reading schedule, never a sword relationship route.
 const readingThresholds=[[25,25,6],[45,55,24],[65,80,60],[90,85,84]];
 function readerTrack(s){
  let t=s.readerTrack;
  if(!t||typeof t!=='object'||Array.isArray(t))t=s.readerTrack={choices:{},book:null,nextAt:0};
  if(!t.choices||typeof t.choices!=='object'||Array.isArray(t.choices))t.choices={};
  if(!ids.includes(t.book)||t.choices[t.book]!=='book')t.book=null;
  if(!Number.isInteger(t.nextAt)||t.nextAt<0)t.nextAt=0;
  return t;
 }
 function readingRule(stage=1){return readingThresholds[Math.max(0,Math.min(3,stage-1))].slice();}
 function readingUnlocked(s,id,stage=1){
  const x=s.swords?.find(x=>x.id===id),rule=readingRule(stage);
  return !!x&&Number.isInteger(x.joined)&&x.affection>=rule[0]&&x.trust>=rule[1]&&s.month-x.joined>=rule[2];
 }
 function readingChoices(s,id){
  const t=readerTrack(s);if(!Game.get(id)||Object.hasOwn(t.choices,id)||!readingUnlocked(s,id))return [];
  return ids.includes(id)&&!t.book&&progress(id,s).completed.length<data[id].length?['book','loyal']:['loyal'];
 }
 function nextBookScene(s,id){
  if(!ids.includes(id))return null;const p=progress(id,s),i=data[id].findIndex((_,i)=>!p.completed.includes(i));
  if(i<0||!readingUnlocked(s,id,Math.max(1,data[id][i].stage)))return null;
  return {kind:'chapter',id,i,focus:p.chapter===i?p.focus:-1};
 }
 function selectReading(s,id,choice){
  if(!readingChoices(s,id).includes(choice))return null;const t=readerTrack(s);t.choices[id]=choice;t.nextAt=s.month+3;
  if(choice==='book'){t.book=id;Game.suppressLoyalPending(s);return nextBookScene(s,id)||{kind:'waiting',id};}
  return {kind:'loyal',id};
 }
 function readingDue(s){if(!s||s.phase!=='honmaru'||s.ending||s.pending||!Number.isInteger(s.appointed)||s.month<216)return false;const t=s.readerTrack||{},choices=t.choices||{},book=ids.includes(t.book)&&choices[t.book]==='book'?t.book:null;if(s.month<(Number.isInteger(t.nextAt)?t.nextAt:0))return false;return (s.swords||[]).some(x=>Game.get(x.id)&&!Object.hasOwn(choices,x.id)&&readingUnlocked(s,x.id))||!!nextBookScene(s,book);}
 function readingNotice(s){
  if(!s||s.phase!=='honmaru'||s.ending||s.pending||!Number.isInteger(s.appointed)||s.month<216)return null;
  const t=readerTrack(s);if(s.month<t.nextAt)return null;
  // The selected book excludes new loyalty scenes for that sword only.
  const id=(s.swords||[]).find(x=>readingChoices(s,x.id).length)?.id;
  if(id){t.nextAt=s.month+1;return {kind:'choice',id};}
  const entry=nextBookScene(s,t.book);if(entry){t.nextAt=s.month+3;return entry;}
  return null;
 }
 return {quoteSaniwa,readingDue,ids,data,progress,store,focusText,outcome,exportRecords,importRecords,readingCandidate,readingNotice,readerTrack,readingRule,readingUnlocked,readingChoices,selectReading,nextBookScene};
})();
