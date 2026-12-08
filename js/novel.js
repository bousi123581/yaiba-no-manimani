/* Independent reading catalogue. Choices select narrative focus, never an avatar's actions. */
window.Novel=(()=>{
 const key='yaiba-novel-reader-v1', labels=['交流','好意','恋慕','恋刀','婚姻'];
 const ids=Object.keys(ROMANCE_STORIES).filter(id=>id!=='imanotsurugi'&&NOVEL_NOTES[id]);
 const data=Object.fromEntries(ids.map(id=>{
  const [motif,...rest]=NOVEL_NOTES[id], notes=rest.slice(0,4), extra=rest[4];
  const base=ROMANCE_STORIES[id].map((sc,i,all)=>{
   const [title,stage,,,,intro,dialogue,end,memory]=sc,prev=all[i-1],after=stage===4&&prev?.[1]===4;
   const chapter=after?'婚姻後':labels[stage];
   const context=after?`長く使われた${motif}には、以前の暮らしの跡が残っていた。`:notes[Math.max(0,stage-1)];
   return {title,stage,chapter,intro,dialogue,end,memory,context,recap:prev?.[8]||'',motif,source:'existing'};
  });
  for(const [title,end] of extra){base.push({title,stage:4,chapter:'婚姻後',intro:`季節が巡り、暮らしの中で${title}という小さな出来事があった。`,context:`${motif}は、二人が以前に話し合った日々の記録にも残っている。`,dialogue:[],end,memory:title,recap:base.at(-1).memory,motif,source:'outline'});}
  // The original last chapter is the late-life epilogue for some routes.
  if(['hizen_tadahiro','jikkyuu_mitsutada','tsurumaru_kuninaga'].includes(id)){const pos=ROMANCE_STORIES[id].length-1;base.push(base.splice(pos,1)[0]);}
  return [id,base.map((sc,i)=>{const long=window.NOVEL_LONG?.[id]?.[sc.title];return {...sc,...(long||{}),source:long?'expanded':sc.source,recap:base[i-1]?.memory||''};})];
 }));
 // The new authored episodes are interleaved with the four fixed milestone chapters.
 const j='jikkyuu_mitsutada';
 if(window.NOVEL_MODAL_JIKKYUU){const {milestones,daily}=window.NOVEL_MODAL_JIKKYUU;const asScene=(r,kind)=>{const [title,stage,intro,dialogue,context,alternate,end]=r;return {title,stage,chapter:kind==='daily'?labels[stage]+'・日常':labels[stage],kind,intro,dialogue,context,alternate,end,memory:title,motif:'花の手帳',source:'authored107',focusLabels:window.NOVEL_MODAL_JIKKYUU.details?.[title]?.[0],closingLine:window.NOVEL_MODAL_JIKKYUU.details?.[title]?.[1]};};const old=data[j].filter(x=>x.chapter==='婚姻後');data[j]=[...milestones.flatMap(r=>[asScene(r,'milestone'),...daily.filter(d=>d[1]===r[1]).map(d=>asScene(d,'daily'))]),...old];}
 // Authored, fixed narratives: preserve the old titles to migrate saved reading positions.
 for(const [id,rows] of Object.entries(window.NOVEL_AUTHORED108||{})){if(!data[id])continue;const motif=NOVEL_NOTES[id][0];data[id]=rows.map(r=>({...r,motif,chapter:r.kind==='daily'?(r.stage===4?'婚姻後':labels[r.stage]+'・日常'):labels[r.stage],source:'authored108'}));}
 for(const id of ids){let prev=-1;data[id]=data[id].map((sc,i)=>{const kind=sc.kind||(sc.chapter==='婚姻後'||sc.stage===prev||sc.stage===0?'daily':'milestone');prev=sc.stage;return {...sc,kind,recap:i?data[id][i-1].memory:''};});}
 // v109: insert individual daily scenes between fixed chapters; keep all original titles.
 const legacy108=Object.fromEntries(ids.map(id=>[id,data[id].map(sc=>sc.title)]));
 for(const [id,groups] of Object.entries(window.NOVEL_AUTHORED109||{})){
  const original=data[id];if(!original)continue;
  const notes=NOVEL_NOTES[id].slice(1,5),motif=NOVEL_NOTES[id][0];
  const add=(r,previous,old=null)=>({...r,chapter:r.stage===4?'婚姻後':labels[r.stage]+'・日常',motif,source:old?'expanded109':'authored109',context:notes[r.stage-1],alternate:previous?`「${previous.title}」の後、${motif}をめぐる日々が続いていた。`:notes[r.stage-1],end:old?old.end+' '+r.end:r.end,memory:old?.memory||r.memory});
  let combined=[];
  for(const sc of original){
   const replacement=groups[4].find(r=>r.title===sc.title);
   if(replacement){combined.push(add(replacement,combined.at(-1),sc));continue;}
   if(sc.kind==='milestone'){
    const intro=window.NOVEL_MILESTONE109?.[id]?.[sc.stage-1];
    combined.push({...sc,...(intro?{intro,source:'milestone109'}:{})});
    if(sc.stage<4)for(const r of groups[sc.stage])combined.push(add(r,combined.at(-1)));
   }else combined.push(sc);
  }
  data[id]=combined.map((sc,i)=>({...sc,recap:combined[i-1]?.memory||''}));
 }
 // v110: two companion chapters per stage. They share the fixed main story,
 // and have independent reading endings, not choices of relationship outcomes.
 const legacy109=Object.fromEntries(ids.map(id=>[id,data[id].map(sc=>sc.title)]));
 const version=window.NOVEL_SUPPLEMENTS110?4:3;
 for(const id of ids){const extra=window.NOVEL_SUPPLEMENTS110?.[id];if(!extra)continue;
  const combined=[];for(const sc of data[id]){const primary=sc.kind==='milestone'?window.NOVEL_PRIMARY110?.[id]?.[sc.stage]:null;
   if(primary){const labels=['刀の心に残ったこと','彼女の心に残ったこと','その日の余韻'],closing=sc.closingLine||primary.line;combined.push({...sc,...(primary.dialogue?{originalDialogue:sc.dialogue,dialogue:primary.dialogue}:{}),focusLabels:labels,outcomes:[primary.knife+'\n\n'+sc.end,primary.woman+'\n\n'+sc.end,sc.end].map((text,i)=>({label:labels[i],text,dialogue:[['k',closing]]})),editorial:'primary110'});}else combined.push(sc);if(sc.kind==='milestone')for(const r of extra.filter(x=>x.stage===sc.stage)){combined.push({...r,kind:'variant',chapter:labels[r.stage]+'・補章',motif:sc.motif,source:'authored110',context:r.outcomes[0].text,alternate:r.outcomes[1].text,end:r.outcomes[2].text,focusLabels:r.outcomes.map(x=>x.label),recap:sc.memory});}}
  data[id]=combined;
 }
 let sessionRecords={};function read(){try{let o=JSON.parse(localStorage.getItem(key)||'{}');return {...(o&&typeof o==='object'&&!Array.isArray(o)?o:{}),...sessionRecords}}catch{return {...sessionRecords}}}
 function progress(id){const p=read()[id],len=data[id]?.length||0;let chapter=Number.isInteger(p?.chapter)?p.chapter:0,completed=Array.isArray(p?.completed)?p.completed:[];
 if(p&&p.modalVersion!==version){
  let titles=p.modalVersion===3?legacy109[id]||[]:legacy108[id]||[];
  if(id===j&&![1,2,3].includes(p.modalVersion)){const map=[0,6,12,18,19,20,21,22,23];titles=map.map(i=>titles[i]);}
  else if(![2,3].includes(p.modalVersion)&&window.NOVEL_LEGACY107?.[id])titles=window.NOVEL_LEGACY107[id];
  const map=titles.map(t=>data[id].findIndex(sc=>sc.title===t));chapter=map[chapter]>=0?map[chapter]:0;completed=completed.map(i=>map[i]).filter(i=>Number.isInteger(i)&&i>=0);
 }
 return {chapter:Math.max(0,Math.min(len-1,chapter)),focus:[1,2,3,4].includes(p?.modalVersion)&&[0,1,2].includes(p.focus)?p.focus:-1,completed:[...new Set(completed.filter(i=>Number.isInteger(i)&&i>=0&&i<len))],modalVersion:version};}
 function store(id,p){if(!ids.includes(id))return;try{const o=read();o[id]=p;sessionRecords[id]=p;localStorage.setItem(key,JSON.stringify(o))}catch{}}
 function focusText(sc,focus){if(sc.outcomes?.[focus])return sc.outcomes[focus].text;if(focus===2)return sc.end;if(focus===0)return sc.context;if(sc.alternate)return sc.alternate;return sc.recap?`前の章では「${sc.recap}」が記録された。今回の出来事は、その後の時間の中にある。`:`物語の最初の出来事。${sc.motif}が、この先の章にも登場する。`;}
 // Old scenes retain their existing three reading perspectives. Each new
 // companion chapter has three individually authored closing paragraphs.
 function outcome(sc,focus){if(sc.outcomes?.[focus])return sc.outcomes[focus];const text=focusText(sc,focus);return {label:(sc.focusLabels||['刀の心情','出来事の背景','その後の記録'])[focus],text:focus!==2&&text!==sc.end?text+'\n\n'+sc.end:text,dialogue:sc.closingLine?[['k',sc.closingLine]]:[]};}
 function exportRecords(){const raw=read();return {version:1,characters:Object.fromEntries(ids.filter(id=>Object.hasOwn(raw,id)).map(id=>{const p=progress(id);return [id,{chapter:data[id][p.chapter].title,focus:p.focus,completed:p.completed.map(i=>data[id][i].title)}]}))};}
 function importRecords(records){if(records?.version!==1||!records.characters||typeof records.characters!=='object'||Array.isArray(records.characters))return 0;
  let count=0;for(const id of ids){const r=records.characters[id];if(!r||typeof r!=='object'||!Array.isArray(r.completed))continue;const p=progress(id), lookup=new Map(data[id].map((sc,i)=>[sc.title,i]));const imported=r.completed.filter(t=>typeof t==='string'&&lookup.has(t)).map(t=>lookup.get(t));p.completed=[...new Set([...p.completed,...imported])].sort((a,b)=>a-b);if(lookup.has(r.chapter)){p.chapter=lookup.get(r.chapter);p.focus=[-1,0,1,2].includes(r.focus)?r.focus:-1;}store(id,p);count++;}return count;
 }
 // v0.10.10 exported numeric indexes in `novel`, rather than title keys.
 function importLegacySnapshot(snapshot){if(!snapshot||typeof snapshot!=='object'||Array.isArray(snapshot))return 0;
  const characters={};for(const id of ids){const r=snapshot[id],titles=legacy109[id];if(!r||r.modalVersion!==3||!titles||!Number.isInteger(r.chapter)||r.chapter<0||r.chapter>=titles.length||!Array.isArray(r.completed))continue;
   const completed=r.completed.filter(i=>Number.isInteger(i)&&i>=0&&i<titles.length).map(i=>titles[i]);const focus=[0,1,2].includes(r.focus)?r.focus:-1;
   if(r.chapter===0&&focus===-1&&!completed.length)continue;characters[id]={chapter:titles[r.chapter],focus,completed};
  }return importRecords({version:1,characters});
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
 const readingThresholds=[[35,35,6],[50,65,24],[70,90,60],[95,85,84]];
 function readerTrack(s){
  let t=s.readerTrack;
  if(!t||typeof t!=='object'||Array.isArray(t))t=s.readerTrack={choices:{},book:null,nextAt:0};
  if(!t.choices||typeof t.choices!=='object'||Array.isArray(t.choices))t.choices={};
  if(!ids.includes(t.book)||t.choices[t.book]!=='book')t.book=null;
  if(!Number.isInteger(t.nextAt)||t.nextAt<0)t.nextAt=0;
  return t;
 }
 function readingUnlocked(s,id,stage=1){
  const x=s.swords?.find(x=>x.id===id),rule=readingThresholds[Math.max(0,Math.min(3,stage-1))];
  return !!x&&Number.isInteger(x.joined)&&x.affection>=rule[0]&&x.trust>=rule[1]&&s.month-x.joined>=rule[2];
 }
 function readingChoices(s,id){
  const t=readerTrack(s);if(!Game.get(id)||Object.hasOwn(t.choices,id)||!readingUnlocked(s,id))return [];
  return ids.includes(id)&&!t.book&&progress(id).completed.length<data[id].length?['book','loyal']:['loyal'];
 }
 function nextBookScene(s,id){
  if(!ids.includes(id))return null;const p=progress(id),i=data[id].findIndex((_,i)=>!p.completed.includes(i));
  if(i<0||!readingUnlocked(s,id,Math.max(1,data[id][i].stage)))return null;
  return {kind:'chapter',id,i,focus:p.chapter===i?p.focus:-1};
 }
 function selectReading(s,id,choice){
  if(!readingChoices(s,id).includes(choice))return null;const t=readerTrack(s);t.choices[id]=choice;t.nextAt=s.month+3;
  if(choice==='book'){t.book=id;return nextBookScene(s,id)||{kind:'waiting',id};}
  return {kind:'loyal',id};
 }
 function readingNotice(s){
  if(!s||s.phase!=='honmaru'||s.ending||s.pending||s.settings?.readingNotices===false||!Number.isInteger(s.appointed)||s.month<216)return null;
  const t=readerTrack(s);if(s.month<t.nextAt)return null;
  // Only the reader's book slot is exclusive. Every actual loyalty route remains available.
  const id=(s.swords||[]).find(x=>readingChoices(s,x.id).length)?.id;
  if(id){t.nextAt=s.month+1;return {kind:'choice',id};}
  const entry=nextBookScene(s,t.book);if(entry){t.nextAt=s.month+3;return entry;}
  return null;
 }
 return {ids,data,progress,store,focusText,outcome,exportRecords,importRecords,importLegacySnapshot,readingCandidate,readingNotice,readerTrack,readingUnlocked,readingChoices,selectReading,nextBookScene};
})();
