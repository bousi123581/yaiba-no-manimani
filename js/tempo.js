/* UI-side pacing: never mutates game state or changes eligibility. */
window.Tempo=(()=>{
 const modes={careful:'じっくり',exchange:'交流重視',progress:'進行重視'};
 const mode=s=>Object.hasOwn(modes,s?.settings?.tempo)?s.settings.tempo:'careful';
 const day=s=>['manual','rest','chat','duty'].includes(s?.settings?.dayPolicy)?s.settings.dayPolicy:mode(s)==='careful'?'manual':'rest';
 const skip=s=>s?.settings?.skipOrdinarySortie??mode(s)!=='careful';
 function decision(s){const p=s?.pending,m=mode(s);if(!s?.settings?.auto||!p||s.ending||p.type==='result')return null;
 if(p.manual||p.attack||p.summonedId||p.puzzle)return null;
 if(p.type==='sortieOffer'&&!p.voluntary&&['normal','light'].includes(p.mode)&&skip(s))return {act:'resolve',arg:'1',delay:1600};
 if(p.type==='day'&&day(s)==='rest')return {act:'resolve',arg:'1',delay:2500};
 if(p.type==='day'&&['chat','duty'].includes(day(s))){const a=Game.available(s),id=a.find(x=>x.id===s.interactionFocus)?.id||a.find(x=>x.id===s.near)?.id||a[0]?.id;if(id)return {act:day(s)==='chat'?'beginChat':'duty',arg:id+(day(s)==='chat'?'|random':'|tidy'),delay:2500};}
 if(m==='progress'&&(p.type==='routine'||p.type==='lifeScene'&&p.kind==='invite'||p.type==='event'&&Game.dailyCategory(EVENTS.find(e=>e.id===p.id)||{})==='common'))return {act:'resolve',arg:'0',delay:2000};
 return null;}
 return {modes,mode,day,skip,decision};
})();
