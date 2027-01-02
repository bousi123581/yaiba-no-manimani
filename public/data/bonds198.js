// 読み込み順は origins.js → 人物登録 → このファイル。
// 新しい刀派・旧主は additions の末尾へ。既存の縁なら既存IDを使い topics だけ追加できる。
// {id:'stable_id', name:'表示名', tags:['刀派：○○'], members:[], topics:[
//   {event:'history13', text:'審神者が選ぶ行動', memory:'日誌に残る結果'}]}
// tags は人物の groups と完全一致。members はタグを共有しない個別ID。重複は合算しない。
(()=>{
 const additions=[{"id":"ukai","topics":[{"event":"history9","text":"刀に刻まれた「雲」の字を探す","memory":"刀の写真を一枚ずつめくった。同じ「雲」の字でも、横に続く字が違う。見つけた分だけノートに写した。"}],"name":"鵜飼","members":["unshou"]},{"id":"aoe","topics":[{"event":"history9","text":"川のほとりで刀を作った人たちを調べる","memory":"古い地図に青江の地名を見つけた。川の曲がり方を頼りに、今の地図にも小さな丸をつけた。"}],"name":"青江","members":["juzumaru_tsunetsugu"]},{"id":"heian","topics":[{"event":"history13","text":"源氏に伝わる二振りの太刀を調べる","memory":"本を替えるたび、太刀の名が増えていく。名前を紙に書いて並べ、同じ一振りを指すものを線で結んだ。"}]},{"id":"tenkaFive","topics":[{"event":"history17","text":"天下五剣のうち、二振りを選んで見比べる","memory":"同じ縮尺にそろえた写真を並べた。長さも反りも違うのに、どちらにも目を奪われた。"}],"name":"天下五剣","members":["mikazuki_munechika","juzumaru_tsunetsugu"]},{"id":"awata","name":"粟田口","members":["yagen_toushirou","midare_toushirou","gokotai","ichigo_hitofuri"],"topics":[{"event":"history9","text":"京都の粟田口で刀を作った人々の本を開く","memory":"同じ刀工が作った刀を図版で探した。短い刀の並ぶ頁に、長い太刀も一振り見つけた。"}]},{"id":"gou","name":"江","members":["buzen_gou","samidare_gou","murakumo_gou"],"topics":[{"event":"history9","text":"名前の刻まれていない刀の作者を調べる","memory":"図書室で郷義弘の刀の写真を見た。銘がなくても、刃や地鉄に手がかりがあるという。"}]},{"id":"hijikata","name":"土方歳三","members":["horikawa_kunihiro","izuminokami_kanesada"],"topics":[{"event":"history13","text":"土方歳三の足取りを地図に描く","memory":"多摩、京、そして箱館。地図を広げ直さないと旅の終わりまで入りきらなかった。"}]},{"id":"toyotomi","name":"豊臣秀吉","members":["ichigo_hitofuri"],"topics":[{"event":"history13","text":"大坂城に集められた品を調べる","memory":"秀吉が身近に置いた刀の長さを、資料をもとに実物大の紙に写した。"}]},
  {id:'horikawa',topics:[{event:'history13',text:'堀川国広が各地を旅した足取りを追う',memory:'国広が刀を打った土地を地図に記すと、思いがけず長い旅路が浮かび上がった。'}]},
  {id:'kanesada',topics:[{event:'history13',text:'「兼定」と刻まれた刀の銘を見比べる',memory:'同じ「兼定」でも字の形が違う。資料の写真を並べ、気づいたところをノートに写した。'}]}
 ];
 const groups=HISTORY_BOND_GROUPS, own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const warn=[],ids=new Set(CHARACTERS.filter(c=>c.enabled!==false).map(c=>c.id));
 for(const g of additions){
  if(!/^[a-z][a-zA-Z0-9_]*$/.test(g.id)||g.id in Object.prototype)throw Error('縁ID不正 '+g.id);
  if(!own(groups,g.id)){
   if(!g.name)throw Error('縁の名称なし '+g.id);
   groups[g.id]={name:g.name,tags:g.tags||[],members:g.members||[]};
  }else if(g.name||g.tags||g.members)throw Error('縁ID重複 '+g.id);
 }
 for(const c of CHARACTERS){
  const keys=new Set(c.bondGroups||[]);
  for(const [id,g] of Object.entries(groups)){
   if(g.members?.includes(c.id)||g.tags?.some(tag=>c.groups?.includes(tag)))keys.add(id);
  }
  for(const k of keys)if(!own(groups,k))warn.push(c.name+'：未登録の縁 '+k);
  c.bondGroups=[...keys].filter(k=>own(groups,k));
 }
 const members=k=>CHARACTERS.filter(c=>ids.has(c.id)&&c.bondGroups.includes(k));
 for(const g of additions)for(const item of g.topics||[]){
  const e=CHILD_EVENTS.find(e=>e.history&&e.id===item.event);
  if(!e||!item.text?.trim()||!item.memory?.trim())throw Error('縁の題材が不完全 '+g.id);
  if(e.choices.some(c=>c.group===g.id||c.text===item.text))throw Error('縁の題材重複 '+g.id);
  if(!members(g.id).length)continue;
  // 見送りは旧セーブと同じ番号に残し、表示だけ最後にする。
  e.choices.push({text:item.text,memory:item.memory,group:g.id,groupBonds:{[g.id]:CFG.groupBond.perChoice},effects:{},extra198:true});
 }
 const links=Object.entries(groups).map(([id,g])=>{
  const people=members(id),ages=CHILD_EVENTS.filter(e=>e.history&&e.choices.some(c=>c.group===id)).map(e=>e.age);
  for(const m of g.members||[])if(!ids.has(m))warn.push(g.name+'：対象外の人物 '+m);
  if(!people.length||!ages.length)warn.push(g.name+'：対象者か選択肢が不足');
  return {id,name:g.name,people:people.map(c=>c.name),ages};
 });
 for(const c of CHARACTERS)if(ids.has(c.id)&&!links.some(g=>g.ages.length&&c.bondGroups.includes(g.id)))warn.push(c.name+'：選べる縁なし');
 window.bondReview198={links,warn};
})();

// 裏コマンドを開く時だけ実行。本編の抽選・保存は変更しない。
window.rosterReview198=function(){
 return Game.chars().map(c=>{
  const id=c.id,issues=[],love=c.romanceEnabled??(id!=='imanotsurugi');
  const need=(test,key)=>{if(!test)issues.push(key)};
  const full=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(v=>v!=null&&String(v).trim());
  const pairs=(a,n)=>a?.length===n&&a.every(v=>full(v,2));
  const mini=m=>m?.intro&&m.voice&&['choices','replies','outcomes'].every(k=>full(m[k],2));
  need(c.name&&c.icon&&c.firstPerson&&c.masterAddress,'人物基本情報');
  need(c.bondGroups.length,'縁');
  const heir=ARRIVALS.heirs[id];
  need(heir?.intro&&heir.line&&heir.first&&heir.year&&pairs(heir.pairs,3),'継承');
  if(c.scoutEnabled)need(pairs(ARRIVALS.scouts[id]?.pairs,3)&&c.scoutAlias&&c.dialogue?.scout?.length,'スカウト');
  need(full(c.scenes?.personal,3)&&full(c.dialogue?.journeyCare,3),'個別・帰還');
  need(full(c.spiritCare,3)&&full(COLD_VISITS[id],5),'休養・風邪');
  need(full(NEAR1113[id],4)&&full(c.pause196,4)&&full(c.management196,2),'近侍・節目・運営');
  need(DAILY1111.invitations[id]&&DAILY1111.inviteActions[id]&&DAILY1111.inviteBrief[id]&&DailyTone.inviteAccept[id],'誘い');
  for(const [key,n] of Object.entries({daily:2,consult:1})){
   const a=AUTHORED_CHAT[id]?.[key];need(a?.length>=n&&a.every(m=>mini(m)||m.intro&&m.voice&&["choices","replies","outcomes"].every(k=>full(m[k],3))),key==='daily'?'日常':'相談')
  }
  for(const [key,label,n] of [['outing','外出',10],['garden','馬当番',5],['tidy','畑仕事',5]]){
   const a=REUSED_MINI[id]?.[key];need(Array.from({length:n},(_,j)=>a?.[j]).every(mini),label)
  }
  const loy=LOYAL_STORIES[id],arc=Game.ARC191[id],nov=NOVEL_FINAL[id];
  need(READING_INTROS[id]&&loy?.length===6&&loy.every(x=>x.intro&&full(x.choices,3)&&full(x.replies,3)),'忠臣');
  need(arc?.story&&arc.audit&&arc.advice&&arc.rest&&Game.V190[id],'終幕・監査・謀反');
  if(love){
   need(nov?.length===8&&nov.every((v,i)=>v.stage===1+Math.floor(i/2)&&v.kind===(i%2?'variant':'milestone')&&v.outcomes?.length===3),'恋刀');
   need(RELATION_DAILY_EDITORIAL.variants.filter(v=>v.character===id&&v.route==='novel'&&(v.status==='approved'||v.status==='integrated'&&!!Add199[id])).length===8,'恋刀の日常');
   need(SPIRIT_NIGHTS[id]?.length===2&&SPIRIT_NIGHTS[id].every(n=>full(n.choices,2)&&full(n.endings,2)),'霊力供給');
   need(VEIL[id]?.gift&&VEIL[id].call&&VEIL[id].after,'神隠し');
  }else need(!nov&&!VEIL[id]&&!SPIRIT_NIGHTS[id],'対象外ルートを確認');
  return {name:c.name,issues,love}
 })
};
