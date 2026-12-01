/* セーブ正規化・旧版退避。破損した旧データを上書きしない。 */
(() => {
 const oldNormalize=normalizeState, oldFresh=fresh;
 const number=(v,def,min,max)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):def;
 function lifeAge(age){return Math.min(REBUILD.maxAge,age+8+Math.floor(Math.random()*Math.max(1,REBUILD.maxAge-age-7)));}
 function extras(d){
  if(!d)return null;
  d.age=number(d.age,15,5,120);d.year=number(d.year,1,1,120);
  // 霊力の花・最大行動数は固定。旧セーブの残数は範囲内に保持し、次季で全回復。
  const rankDef=ranks.find(r=>r.r===d.rank?.r)||ranks.find(r=>r.r==="B");
  const oldMax=d.maxActions;const priorActions=d.actions;d.rank={...rankDef};d.maxActions=rankDef.acts;const bonus=oldMax===rankDef.acts-1&&d.actionAllowanceVersion!==1?1:0;d.actions=Math.trunc(number(priorActions,d.maxActions,0,d.maxActions)+bonus);d.actions=Math.min(d.maxActions,d.actions);d.actionAllowanceVersion=1;
  d.dayAction=Math.trunc(number(d.dayAction,d.maxActions-d.actions,0,d.maxActions));
  d.startAge=number(d.startAge,d.age,5,d.age);
  d.deathAge=number(d.deathAge,lifeAge(d.age),d.age,120);
  d.health=number(d.health,d.deathAge<=30?55:85,0,100);
  d.sanName=typeof d.sanName==="string"?d.sanName.slice(0,24):"";
  // 旧版の8季節周期を、新版の4季節周期の進捗率に換算。
  d.seasonSteps=number(d.seasonSteps,0,0,7);
  if(d.timelineVersion!==2){if(d.age<35)d.seasonSteps=Math.floor(d.seasonSteps/2);d.timelineVersion=2;}
  d.seasonSteps=Math.min(3,Math.trunc(d.seasonSteps));
  d.globalFlags=d.globalFlags&&typeof d.globalFlags==="object"?d.globalFlags:{};
  normalizeStoryMemory(d);normalizePersonality(d);
  d.destroyed=Array.isArray(d.destroyed)?d.destroyed:[];
  d.eventCounts=d.eventCounts&&typeof d.eventCounts==="object"?d.eventCounts:{};
  if((d.eventCounts.cold||0)>0&&!Number.isFinite(d.globalFlags.lastColdYear))d.globalFlags.lastColdYear=d.year;
  d.pendingEvents=Array.isArray(d.pendingEvents)?d.pendingEvents:[];
  d.actionCounts=d.actionCounts&&typeof d.actionCounts==="object"?d.actionCounts:{};
  d.white=100-number(d.black,0,0,100);d.black=100-d.white;
  d.owned.forEach(o=>{o.aff=number(o.aff,30,0,100);o.trust=o.aff;o.hp=number(o.hp,({健康:100,軽傷:70,中傷:45,重傷:20})[o.condition]??100,0,100);o.fatigue=number(o.fatigue,0,0,100);o.flags=o.flags&&typeof o.flags==="object"?o.flags:{};});
  if(d.saveVersion!==REBUILD.version){const e=d.globalFlags.currentEvent;if(e){if(e.kind==="cold"&&d.eventCounts.cold){e.prepared=true;e.stage="choice";}else if(e.kind!=="cold"){delete d.globalFlags.currentEvent;d.pendingEvents.unshift({kind:e.kind,id:e.id,threshold:e.threshold,year:e.year});}}delete d.globalFlags.activeEvent;}d.saveVersion=REBUILD.version;syncAnnualMissions(d);return d;
 }
 window.normalizeState=data=>extras(oldNormalize(data));
 window.fresh=()=>extras(oldFresh());
 window.load=()=>{
  try{const raw=localStorage.getItem(REBUILD.saveKey);if(!raw)return null;const d=JSON.parse(raw);
   if(d?.saveVersion!==REBUILD.version && !localStorage.getItem(REBUILD.saveKey+"_backup_v10"))localStorage.setItem(REBUILD.saveKey+"_backup_v10",raw);
   if(d?.actionAllowanceVersion!==1&&!localStorage.getItem(REBUILD.saveKey+"_backup_v104"))localStorage.setItem(REBUILD.saveKey+"_backup_v104",raw);
   rememberDiscoveries(d);return normalizeState(d);
  }catch(e){console.error("セーブ読込失敗",e);return null;}
 };
 window.save=()=>{
  if(!G)return false;
  if(G.globalFlags?.devSandbox)return true;
  normalizeTrust();syncAnnualMissions(G);G.saveVersion=REBUILD.version;G.white=100-clamp(G.black||0);G.battle=BATTLE||null;
  try{localStorage.setItem(REBUILD.saveKey,JSON.stringify(G));rememberDiscoveries(G);return true;}
  catch(e){console.error("セーブ保存失敗",e);if(!window.saveWarningShown){window.saveWarningShown=true;alert("セーブを保存できません。ブラウザの空き容量・設定を確認してください。");}return false;}
 };
})();
