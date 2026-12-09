/* Independent reading catalogue. Revised scenes select an adult fictional character's everyday actions; legacy scenes retain reading perspectives. */
window.Novel=(()=>{
 const key='yaiba-novel-reader-v1', labels=['交流','好意','恋慕','恋刀','婚姻'];
 const data=window.NOVEL_FINAL;
 const ids=Object.keys(data), j='jikkyuu_mitsutada', version=4;
 const {legacy108,legacy109,legacy107}=window.NOVEL_LEGACY_TITLES;
 const revision=4, acceptsFocus=(sc,p)=>(!sc?.fixedReading||p.focus===0||p.focus===-1)&&(!(sc?.editorialAction||sc?.fixedReading)||(p?.editorialRevision||0)>=(sc.editorialRevision||1));

 let sessionRecords={};function read(){try{let o=JSON.parse(localStorage.getItem(key)||'{}');return {...(o&&typeof o==='object'&&!Array.isArray(o)?o:{}),...sessionRecords}}catch{return {...sessionRecords}}}
 function progress(id,life){const p=(life===undefined?read():life?.readingRecords||{})[id],len=data[id]?.length||0;let chapter=Number.isInteger(p?.chapter)?p.chapter:0,completed=Array.isArray(p?.completed)?p.completed:[];
 if(p&&p.modalVersion!==version){
  let titles=p.modalVersion===3?legacy109[id]||[]:legacy108[id]||[];
  if(id===j&&![1,2,3].includes(p.modalVersion)){const map=[0,6,12,18,19,20,21,22,23];titles=map.map(i=>titles[i]);}
  else if(![2,3].includes(p.modalVersion)&&legacy107?.[id])titles=legacy107[id];
  const map=titles.map(t=>data[id].findIndex(sc=>sc.title===t));chapter=map[chapter]>=0?map[chapter]:0;completed=completed.map(i=>map[i]).filter(i=>Number.isInteger(i)&&i>=0);
 }
 chapter=Math.max(0,Math.min(len-1,chapter));const focus=[1,2,3,4].includes(p?.modalVersion)&&[0,1,2].includes(p.focus)&&acceptsFocus(data[id]?.[chapter],p)?p.focus:-1;return {chapter,focus,editorialRevision:revision,completed:[...new Set(completed.filter(i=>Number.isInteger(i)&&i>=0&&i<len))],modalVersion:version};}
 function store(id,p,life){if(!ids.includes(id))return;if(life){life.readingRecords??={};life.readingRecords[id]=JSON.parse(JSON.stringify(p));}try{const o=read(),prior=progress(id);const merged={...p,completed:[...new Set([...prior.completed,...p.completed])].sort((a,b)=>a-b)};o[id]=merged;sessionRecords[id]=merged;localStorage.setItem(key,JSON.stringify(o))}catch{}}
 function focusText(sc,focus){return sc.outcomes?.[focus]?.text??sc.outcomes?.[0]?.text??'';}
 function outcome(sc,focus){return sc.outcomes[focus];}
 function exportRecords(){const raw=read();return {version:1,characters:Object.fromEntries(ids.filter(id=>Object.hasOwn(raw,id)).map(id=>{const p=progress(id);return [id,{chapter:data[id][p.chapter].title,focus:p.focus,editorialRevision:revision,completed:p.completed.map(i=>data[id][i].title)}]}))};}
 function importRecords(records){if(records?.version!==1||!records.characters||typeof records.characters!=='object'||Array.isArray(records.characters))return 0;
  let count=0;for(const id of ids){const r=records.characters[id];if(!r||typeof r!=='object'||!Array.isArray(r.completed))continue;const p=progress(id), lookup=new Map(data[id].map((sc,i)=>[sc.title,i]));const imported=r.completed.filter(t=>typeof t==='string'&&lookup.has(t)).map(t=>lookup.get(t));p.completed=[...new Set([...p.completed,...imported])].sort((a,b)=>a-b);if(lookup.has(r.chapter)){p.chapter=lookup.get(r.chapter);p.focus=[-1,0,1,2].includes(r.focus)&&acceptsFocus(data[id][p.chapter],r)?r.focus:-1;}store(id,p);count++;}return count;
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
 function readingDue(s){if(!s||s.phase!=='honmaru'||s.ending||s.pending||s.settings?.readingNotices===false||!Number.isInteger(s.appointed)||s.month<216)return false;const t=s.readerTrack||{},choices=t.choices||{},book=ids.includes(t.book)&&choices[t.book]==='book'?t.book:null;if(s.month<(Number.isInteger(t.nextAt)?t.nextAt:0))return false;return (s.swords||[]).some(x=>Game.get(x.id)&&!Object.hasOwn(choices,x.id)&&readingUnlocked(s,x.id))||!!nextBookScene(s,book);}
 function readingNotice(s){
  if(!s||s.phase!=='honmaru'||s.ending||s.pending||s.settings?.readingNotices===false||!Number.isInteger(s.appointed)||s.month<216)return null;
  const t=readerTrack(s);if(s.month<t.nextAt)return null;
  // The selected book excludes new loyalty scenes for that sword only.
  const id=(s.swords||[]).find(x=>readingChoices(s,x.id).length)?.id;
  if(id){t.nextAt=s.month+1;return {kind:'choice',id};}
  const entry=nextBookScene(s,t.book);if(entry){t.nextAt=s.month+3;return entry;}
  return null;
 }
 return {readingDue,ids,data,progress,store,focusText,outcome,exportRecords,importRecords,importLegacySnapshot,readingCandidate,readingNotice,readerTrack,readingRule,readingUnlocked,readingChoices,selectReading,nextBookScene};
})();
