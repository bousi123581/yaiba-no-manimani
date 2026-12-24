window.Save={
 read(){try{let raw=localStorage.getItem(CFG.saveKey);if(!raw)return null;let s=Game.migrate(JSON.parse(raw));return s}catch(e){return null}},
 write(s){try{localStorage.setItem(CFG.saveKey,JSON.stringify(s));this.rememberEncounters(s);return true}catch(e){return false}},
 encounters(s){let ids=new Set();try{for(let id of JSON.parse(localStorage.getItem(CFG.saveKey+'-encounters')||'[]'))ids.add(id)}catch(e){}for(let a of this.archive()){for(let x of a.ending?.swords||[])ids.add(x.id);for(let id of Object.keys(a.legacy||{}))ids.add(id)}for(let x of s?.swords||[])ids.add(x.id);for(let id of Object.keys(s?.legacy||{}))ids.add(id);return [...ids].filter(id=>Game.get(id))},
 rememberEncounters(s,extra=[]){try{let ids=[...new Set([...this.encounters(s),...extra.filter(id=>Game.get(id))])];localStorage.setItem(CFG.saveKey+'-encounters',JSON.stringify(ids));return true}catch(e){return false}},
 archive(){try{let a=JSON.parse(localStorage.getItem(CFG.saveKey+'-archive')||'[]');return Array.isArray(a)?a.map(Game.retireArchive):[]}catch(e){return []}},
 remember(s){try{let a=this.archive(),key=s.name+'|'+s.seed+'|'+s.month;if(!a.some(x=>x.key===key)){a.unshift({key,name:s.name,month:s.month,appointed:s.appointed,ending:s.ending,rank:s.rank,birthRank:s.birthRank,origin:s.origin,province:s.province,legacy:Game.nextLegacy(s)});localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(a.slice(0,40)))}return true}catch(e){return false}},
 download(name,blob){let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)},
 export(s){this.download('yaiba-save.json',new Blob([JSON.stringify({save:s,archive:this.archive(),encounters:this.encounters(s)},null,2)],{type:'application/json'}))},
 async import(file){if(file.size>8e6)throw Error('ファイルが大きすぎます');let x=JSON.parse(await file.text()),s=Game.migrate(x.save||x);this.rememberEncounters(this.read());if(Array.isArray(x.archive))try{localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(x.archive.slice(0,40).map(Game.retireArchive)))}catch(e){}this.rememberEncounters(s,Array.isArray(x.encounters)?x.encounters:[]);this.write(s);return s}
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
 ['promotion','霊力供給','霊力ランクが昇格した。',s=>s.rank>s.birthRank],['schoolPrimary','新しい教室','小学校入学の出来事を経験した。',s=>(s.childChoices?.primary||0)>0],['schoolMiddle','次の教室','中学校入学の出来事を経験した。',s=>(s.childChoices?.middleSchool||0)>0]];
 for(let c of Game.chars()){a.push(['meet:'+c.id,c.name+'との縁',c.name+'を迎えた。',s=>s.swords.some(x=>x.id===c.id)]);for(let [i,label] of ['相棒','懐刀','我が忠臣'].entries())a.push(['loyal:'+c.id+':'+i,c.name+'・'+label,c.name+'との'+label+'の関係が成立した。',s=>s.swords.some(x=>x.id===c.id&&x.relationship?.route==='loyal'&&x.relationship.progress>=(i+1)*2)]);if(Game.romanceData(c.id)){for(let [i,label] of ['好意','恋慕','恋刀','婚姻'].entries()){let stage=i+1,id=stage===4?'married':'stage'+stage;a.push(['story:'+c.id+':'+id,c.name+'・物語の'+label,'恋刀の物語で'+label+'の主要章を読了した（旧版の記録を含む）。',s=>s.swords.some(x=>x.id===c.id&&x.romance?.stage>=stage)]);}}}
 for(const id of window.Novel?.ids||[]){const name=Game.get(id).name;a.push(['reading:'+id,name+'・全編読了',name+'の全収録章を読了した。',()=>false]);}
 if(window.Novel?.ids.length)a.push(['reading:all','すべての物語を巡って',`全${Novel.ids.length}振りの物語を読了した。`,()=>false]);
 for(const id of window.Novel?.ids||[]){if(Save.achievements()['read:'+id])a.push(['read:'+id,Game.get(id).name+'・旧版読了','旧版（0.10.10）の全編を読了した記録。',()=>false]);}
 a.push(['end:veil','神隠し','人の世を離れ、恋刀と境を越えた。',s=>s.ending?.key==='kamikakushi']);
 for(const id of Object.keys(VEIL))a.push(['end:veil:'+id,Game.get(id).name+'と境の向こうへ',VEIL[id].last,s=>s.ending?.key==='kamikakushi'&&s.ending.partner===id]);
 for(let [key,e] of Object.entries(ENDINGS))a.push(['end:'+key,e.title,e.reason+'の人生を記録した。',s=>s.ending?.key===key]);return a.map(([id,title,desc,test])=>({id,title,desc,test}));}
Save.achievements=function(){try{return JSON.parse(localStorage.getItem(CFG.saveKey+'-achievements')||'{}')||{}}catch{return {}}};
Save.updateAchievements=function(s){if(!s)return [];let got=this.achievements(),news=[];for(let a of achievementCatalog())if(!got[a.id]&&a.test(s)){got[a.id]={stamp:Game.stamp(s),month:s.month};news.push(a);}try{localStorage.setItem(CFG.saveKey+'-achievements',JSON.stringify(got))}catch{}return news};
// Reading records are independent from the life save and never advanced by an avatar.
Save.updateReadingAchievements=function(){if(!window.Novel)return [];const got=this.achievements(),catalog=new Map(achievementCatalog().map(a=>[a.id,a])),news=[];const stamp=new Date().toLocaleDateString('ja-JP')+' · 読了';let all=true;
 const unlock=id=>{if(!got[id]&&catalog.has(id)){got[id]={stamp,month:0,source:'reading'};news.push(catalog.get(id));}};
 for(const id of Novel.ids){const p=Novel.progress(id),scenes=Novel.data[id],completed=new Set(p.completed);for(let i=0;i<scenes.length;i++){const sc=scenes[i];if(sc.kind==='milestone'&&completed.has(i))unlock('story:'+id+':'+(sc.stage===4?'married':'stage'+sc.stage));}if(completed.size===scenes.length)unlock('reading:'+id);else all=false;}
 if(all&&Novel.ids.length)unlock('reading:all');if(news.length)try{localStorage.setItem(CFG.saveKey+'-achievements',JSON.stringify(got))}catch{}return news;
};
const oldImport=Save.import;
Save.export=function(s){this.updateReadingAchievements();this.download('yaiba-save.json',new Blob([JSON.stringify({format:'yaiba-v61',save:s||null,archive:this.archive(),encounters:this.encounters(s),achievements:this.achievements(),reading:window.Novel?.exportRecords()},null,2)],{type:'application/json'}))};
Save.import=async function(file){if(file.size>8e6)throw Error('ファイルが大きすぎます');const x=JSON.parse(await file.text());if(!x||typeof x!=='object'||Array.isArray(x)||x.format!=='yaiba-v61')throw Error('旧版のセーブはこの試験版では引き継げません。元の版で保管してください。');this.lastImportReadingOnly=false;let s;
 if(Object.hasOwn(x,'save')&&x.save===null){if(x.reading?.version!==1||!x.reading.characters||typeof x.reading.characters!=='object'||Array.isArray(x.reading.characters))throw Error('対応していない読書記録です');this.lastImportReadingOnly=true;s=this.read();if(Array.isArray(x.archive)){const seen=new Set(),merged=[...this.archive(),...x.archive].filter(a=>a&&typeof a.key==='string'&&!seen.has(a.key)&&seen.add(a.key));try{localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(merged.slice(0,40)))}catch{}}this.rememberEncounters(s,Array.isArray(x.encounters)?x.encounters:[]);
 }else s=await oldImport.call(this,file);
 if(x.achievements&&typeof x.achievements==='object'&&!Array.isArray(x.achievements)){const valid=new Set([...achievementCatalog().map(a=>a.id),...(window.Novel?.ids||[]).map(id=>'read:'+id)]),merged=this.achievements();for(const [id,v] of Object.entries(x.achievements))if(valid.has(id)&&typeof v?.stamp==='string'&&Number.isFinite(v.month)&&!merged[id])merged[id]=v;try{localStorage.setItem(CFG.saveKey+'-achievements',JSON.stringify(merged))}catch{}}
 if(window.Novel){if(x.reading)Novel.importRecords(x.reading);}if(s)this.updateAchievements(s);this.updateReadingAchievements();return s;
};

// ブラウザ保存領域の概算（UTF-16）。記録は削除しない。
Save.storageBytes=function(){try{let total=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.startsWith(CFG.saveKey)||k==='yaiba-novel-reader-v61'))total+=2*(k.length+(localStorage.getItem(k)||'').length);}return total;}catch{return 0;}};
