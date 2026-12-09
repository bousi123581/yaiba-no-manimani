/* UI-side pacing: never mutates game state or changes eligibility. */
window.Tempo=(()=>{
 const modes={careful:'じっくり',exchange:'交流重視',progress:'進行重視'};
 const mode=s=>Object.hasOwn(modes,s?.settings?.tempo)?s.settings.tempo:'careful';
 const day=s=>['manual','rest','chat','duty'].includes(s?.settings?.dayPolicy)?s.settings.dayPolicy:mode(s)==='careful'?'manual':'rest';
 const skip=s=>s?.settings?.skipOrdinarySortie??mode(s)!=='careful';
 const quiet=s=>s?.settings?.quickResult??mode(s)!=='careful';
 const ordinaryResult=p=>p?.type==='result'&&!p.manual&&!p.attack&&!p.summonedId&&(!p.triggerWho&&p.title==='穏やかな時間'||(Number.isInteger(p.briefFrom)||!!p.miniSummary)&&!p.rows?.some(r=>r.kind==='notice'&&/療養|襲撃|危機|特命|関係性|忠臣/.test(r.text)));
 function decision(s){const p=s?.pending,m=mode(s);if(!p||s.ending||m==='careful')return null;
 if(quiet(s)&&ordinaryResult(p))return {act:'resolve',arg:'0',delay:p.title==='穏やかな時間'?450:m==='progress'?1200:3000,notice:true};
 if(p.manual||p.attack||p.summonedId||p.puzzle)return null;
 if(p.type==='sortieOffer'&&!p.voluntary&&['normal','light'].includes(p.mode)&&skip(s))return {act:'resolve',arg:'1',delay:1600,notice:true};
 if(p.type==='day'&&day(s)==='rest')return {act:'resolve',arg:'1',delay:2500,notice:true};
 if(p.type==='day'&&['chat','duty'].includes(day(s))){const a=Game.available(s),id=a.find(x=>x.id===s.bondFocus)?.id||a.find(x=>x.id===s.near)?.id||a[0]?.id;if(id)return {act:day(s)==='chat'?'beginChat':'duty',arg:id+(day(s)==='chat'?'|daily':'|tidy'),delay:2500};}
 if(m==='progress'&&(p.type==='routine'||p.type==='lifeScene'&&p.kind==='invite'||p.type==='event'&&Game.dailyCategory(EVENTS.find(e=>e.id===p.id)||{})==='common'))return {act:'resolve',arg:'0',delay:2000};
 return null;}
 return {modes,mode,day,skip,quiet,ordinaryResult,decision};
})();
