window.Save={
 read(){try{let raw=localStorage.getItem(CFG.saveKey);if(!raw)return null;let s=Game.migrate(JSON.parse(raw));return s}catch(e){return null}},
 write(s){try{localStorage.setItem(CFG.saveKey,JSON.stringify(s));this.rememberEncounters(s);return true}catch(e){return false}},
 encounters(s){let ids=new Set();try{for(let id of JSON.parse(localStorage.getItem(CFG.saveKey+'-encounters')||'[]'))ids.add(id)}catch(e){}for(let a of this.archive()){for(let x of a.ending?.swords||[])ids.add(x.id);for(let id of Object.keys(a.legacy||{}))ids.add(id)}for(let x of s?.swords||[])ids.add(x.id);for(let id of Object.keys(s?.legacy||{}))ids.add(id);return [...ids].filter(id=>Game.get(id))},
 rememberEncounters(s,extra=[]){try{let ids=[...new Set([...this.encounters(s),...extra.filter(id=>Game.get(id))])];localStorage.setItem(CFG.saveKey+'-encounters',JSON.stringify(ids));return true}catch(e){return false}},
 archive(){try{return JSON.parse(localStorage.getItem(CFG.saveKey+'-archive')||'[]')}catch(e){return []}},
 remember(s){try{let a=this.archive(),key=s.name+'|'+s.seed+'|'+s.month;if(!a.some(x=>x.key===key)){a.unshift({key,name:s.name,month:s.month,appointed:s.appointed,ending:s.ending,rank:s.rank,birthRank:s.birthRank,origin:s.origin,legacy:Game.nextLegacy(s)});localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(a.slice(0,40)))}return true}catch(e){return false}},
 download(name,blob){let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)},
 export(s){this.download('yaiba-save.json',new Blob([JSON.stringify({save:s,archive:this.archive(),encounters:this.encounters(s)},null,2)],{type:'application/json'}))},
 async import(file){if(file.size>8e6)throw Error('ファイルが大きすぎます');let x=JSON.parse(await file.text()),s=Game.migrate(x.save||x);this.rememberEncounters(this.read());if(Array.isArray(x.archive))try{localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(x.archive.slice(0,40)))}catch(e){}this.rememberEncounters(s,Array.isArray(x.encounters)?x.encounters:[]);this.write(s);return s}
};

function achievementCatalog(){let a=[
 ['appointed','はじまりの一振り','審神者に就任した。',s=>s.appointed!==null],
 ['first','初鍛刀','初鍛刀を終えた。',s=>s.swords.length>=2],
 ['ten','十年の歩み','就任10周年を迎えた。',s=>Game.years(s)>=10],
 ['thirty','三十年の歩み','就任30周年を迎えた。',s=>Game.years(s)>=30],
 ['fifty','五十年の歩み','就任50周年を迎えた。',s=>Game.years(s)>=50],
 ['tenSwords','賑やかな本丸','十振りを迎えた。',s=>s.swords.length>=10],
 ['special','特別認可','特別鍛刀を行った。',s=>Game.specialUsed(s)>0],
 ['special3','三度の特別認可','特別鍛刀を3回行った。',s=>Game.specialUsed(s)>=3],
 ['firstMission','時の調査','特命調査を達成した。',s=>s.investigationDone?.length>0],
 ['allMission','時の記録者','全12段階の特命調査を達成した。',s=>s.investigationDone?.length>=12],
 ['repair','四季の守護','結界を完全に修復した。',s=>s.perfectRepair],
 ['ward','守られた本丸','結界で異変を防いだ。',s=>s.wardPrevented],
 ['recovery','立て直された本丸','運営を立て直した。',s=>s.recoveredManagement],
 ['promotion','霊力共鳴','霊力ランクが昇格した。',s=>s.rank>s.birthRank],['schoolPrimary','新しい教室','小学校入学の出来事を経験した。',s=>(s.childChoices?.primary||0)>0],['schoolMiddle','次の教室','中学校入学の出来事を経験した。',s=>(s.childChoices?.middleSchool||0)>0]];
 for(let c of Game.chars()){a.push(['meet:'+c.id,c.name+'との縁',c.name+'を迎えた。',s=>s.swords.some(x=>x.id===c.id)]);for(let [i,label] of ['相棒','懐刀','我が忠臣'].entries())a.push(['loyal:'+c.id+':'+i,c.name+'・'+label,c.name+'との'+label+'の関係が成立した。',s=>s.swords.some(x=>x.id===c.id&&x.relationship?.route==='loyal'&&x.relationship.progress>=(i+1)*2)]);if(Game.romanceData(c.id)){for(let [i,label] of ['好意','恋慕','恋刀','婚姻'].entries()){let stage=i+1,id=stage===4?'married':'stage'+stage;a.push(['story:'+c.id+':'+id,c.name+'・物語の'+label,'別の本丸の第三者視点の物語で'+label+'の章を記録した。',s=>s.swords.some(x=>x.id===c.id&&x.romance?.stage>=stage)]);}}}
 for(let [key,e] of Object.entries(ENDINGS))a.push(['end:'+key,e.title,e.reason+'の人生を記録した。',s=>s.ending?.key===key]);return a.map(([id,title,desc,test])=>({id,title,desc,test}));}
Save.achievements=function(){try{return JSON.parse(localStorage.getItem(CFG.saveKey+'-achievements')||'{}')||{}}catch{return {}}};
Save.updateAchievements=function(s){let got=this.achievements(),news=[];for(let a of achievementCatalog())if(!got[a.id]&&a.test(s)){got[a.id]={stamp:Game.stamp(s),month:s.month};news.push(a);}try{localStorage.setItem(CFG.saveKey+'-achievements',JSON.stringify(got))}catch{}return news};
const oldExport=Save.export;Save.export=function(s){this.download('yaiba-save.json',new Blob([JSON.stringify({save:s,archive:this.archive(),encounters:this.encounters(s),achievements:this.achievements()},null,2)],{type:'application/json'}))};
const oldImport=Save.import;Save.import=async function(file){let s=await oldImport.call(this,file),x=JSON.parse(await file.text());if(x.achievements&&typeof x.achievements==='object'){let valid=new Set(achievementCatalog().map(a=>a.id)), merged=this.achievements();for(let [id,v] of Object.entries(x.achievements))if(valid.has(id)&&typeof v?.stamp==='string'&&Number.isFinite(v.month))merged[id]=v;try{localStorage.setItem(CFG.saveKey+'-achievements',JSON.stringify(merged))}catch{}}this.updateAchievements(s);return s};
