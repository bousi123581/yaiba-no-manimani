window.Save={
 read(){try{let raw=localStorage.getItem(CFG.saveKey);if(!raw)return null;let s=Game.migrate(JSON.parse(raw));return s}catch(e){return null}},
 write(s){try{localStorage.setItem(CFG.saveKey,JSON.stringify(s));this.rememberEncounters(s);return true}catch(e){return false}},
 encounters(s){let ids=new Set();try{for(let id of JSON.parse(localStorage.getItem(CFG.saveKey+'-encounters')||'[]'))ids.add(id)}catch(e){}for(let a of this.archive()){for(let x of a.ending?.swords||[])ids.add(x.id);for(let id of Object.keys(a.legacy||{}))ids.add(id)}for(let x of s?.swords||[])ids.add(x.id);for(let id of Object.keys(s?.legacy||{}))ids.add(id);return [...ids].filter(id=>Game.get(id))},
 rememberEncounters(s,extra=[]){try{let ids=[...new Set([...this.encounters(s),...extra.filter(id=>Game.get(id))])];localStorage.setItem(CFG.saveKey+'-encounters',JSON.stringify(ids));return true}catch(e){return false}},
 archive(){try{let a=JSON.parse(localStorage.getItem(CFG.saveKey+'-archive')||'[]');return Array.isArray(a)?a.map(Game.retireArchive):[]}catch(e){return []}},
 remember(s){try{let a=this.archive(),key=s.name+'|'+s.seed+'|'+s.month;if(!a.some(x=>x.key===key)){a.unshift({key,name:s.name,month:s.month,appointed:s.appointed,ending:s.ending,moments192:life192Rows(s),rank:s.rank,birthRank:s.birthRank,origin:s.origin,province:s.province,legacy:Game.nextLegacy(s)});localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(a.slice(0,40)))}return true}catch(e){return false}},
 download(name,blob){let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)},
 export(s){this.download('yaiba-save.json',new Blob([JSON.stringify({save:s,archive:this.archive(),encounters:this.encounters(s)},null,2)],{type:'application/json'}))},
 async import(file){if(file.size>8e6)throw Error('ファイルが大きすぎます');let x=JSON.parse(await file.text()),s=Game.migrate(x.save||x);this.rememberEncounters(this.read());if(Array.isArray(x.archive))try{localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(x.archive.slice(0,40).map(Game.retireArchive)))}catch(e){}this.rememberEncounters(s,Array.isArray(x.encounters)?x.encounters:[]);if(!this.write(s))throw Error('保存容量を確認してください。');return s}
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
 ['moon_ss','一夜に咲く花','霊力供給で月下美人（SS）に到達した。',s=>s.promoted&&s.rank===5],['promotion','霊力供給','霊力ランクが昇格した。',s=>s.rank>s.birthRank],['schoolPrimary','新しい教室','小学校入学の出来事を経験した。',s=>(s.childChoices?.primary||0)>0],['schoolMiddle','次の教室','中学校入学の出来事を経験した。',s=>(s.childChoices?.middleSchool||0)>0]];
 for(let c of Game.chars()){a.push(['meet:'+c.id,c.name+'との縁',c.name+'を迎えた。',s=>s.swords.some(x=>x.id===c.id)]);for(let [i,label] of ['相棒','懐刀','我が忠臣'].entries())a.push(['loyal:'+c.id+':'+i,c.name+'・'+label,c.name+'との'+label+'の関係が成立した。',s=>s.swords.some(x=>x.id===c.id&&x.relationship?.route==='loyal'&&x.relationship.progress>=(i+1)*2)]);if(Game.romanceData(c.id)){for(let [i,label] of ['好意','恋慕','恋刀','婚姻'].entries()){let stage=i+1,id=stage===4?'married':'stage'+stage;a.push(['story:'+c.id+':'+id,c.name+'・物語の'+label,'恋刀の物語で'+label+'の主要章を読了した（旧版の記録を含む）。',s=>s.swords.some(x=>x.id===c.id&&x.romance?.stage>=stage)||!!window.Novel?.data[c.id]?.some((sc,j)=>sc.kind==='milestone'&&sc.stage===stage&&Novel.progress(c.id,s).completed.includes(j))]);}}}
 for(const id of window.Novel?.ids||[]){const name=Game.get(id).name;a.push(['reading:'+id,name+'・全編読了',name+'の全収録章を読了した。',s=>Novel.progress(id,s).completed.length===Novel.data[id].length]);}
 if(window.Novel?.ids.length)a.push(['reading:all','すべての物語を巡って',`全${Novel.ids.length}振りの物語を読了した。`,()=>false]);
 for(const id of window.Novel?.ids||[]){if(Save.achievements()['read:'+id])a.push(['read:'+id,Game.get(id).name+'・旧版読了','旧版（0.10.10）の全編を読了した記録。',()=>false]);}
 a.push(['century191','百寿','百歳を迎えた。',s=>Game.age(s)>=100],['auditB191','掌に残るもの','依代と共に現世へ戻った。',s=>s.ending?.audit?.route==='B'],['auditC191','門の向こうで','現世に懐かしい声が響いた。',s=>s.ending?.audit?.route==='C']);a.push(['end:escape','帰らぬ本丸','本丸を離れ、現世で生涯を終えた。',s=>s.ending?.key==='escape']);a.push(['end:hundred','百年の約束','人の世で、恋刀と最後まで添い遂げた。',s=>s.ending?.key==='hundred']);
 for(const id of Object.keys(VEIL))a.push(['end:hundred:'+id,Game.get(id).name+'と百年の約束','二人で過ごした年月を記録した。',s=>s.ending?.key==='hundred'&&s.ending.partner===id]);
 a.push(['end:veil','神隠し','人の世を離れ、恋刀と境を越えた。',s=>s.ending?.key==='kamikakushi']);
 for(const id of Object.keys(VEIL))a.push(['end:veil:'+id,Game.get(id).name+'と境の向こうへ','この刀と神隠しの結末を迎えた。',s=>s.ending?.key==='kamikakushi'&&s.ending.partner===id]);
 for(let [key,e] of Object.entries(ENDINGS))a.push(['end:'+key,e.title,e.reason+'の人生を記録した。',s=>s.ending?.key===key]);a.push(['festival192','祭りの記憶','七歳でふるさとの祭りに参加した。',s=>s.childChoices?.festival192>0]);a.push(['inherit:gate','受け継いだ鍵','前任者の本丸と一振りを引き継いだ。',s=>!!s.heirId],['inherit:year','二度目の春へ','継いだ本丸で就任一周年を迎えた。',s=>!!s.heirId&&Game.years(s)>=1],['raid:stand','門を背に','襲撃の際、皆と本丸を守る道を選んだ。',s=>!!s.defended199],['raid:win','夜明けの番人','政府の援軍が着く前に本丸を守り切った。',s=>!!s.secured199]);
for(const [i,title] of ['届いた改善要請','監査の通告','門前の監査官','最後の照会'].entries()){const n=6*(i+1);a.push(['audit:'+n,title,'監査の第'+(i+1)+'段階「'+['改善要請','監査通告','立入監査','最終審査'][i]+'」を迎えた。',s=>Math.max(s.auditPeak199||0,s.audit191||0)>=n])}
for(const [id,q] of Object.entries(VISITORS))a.push(['guest:'+id,q.badge,Game.get(id).name+'を専用の出会いから迎えた。',s=>s.vis100?.people?.[id]?.state==='joined']);
a.push(['guest:all','五つの縁','一度の人生で特別な縁を持つ五振りが揃った。',s=>Object.keys(VISITORS).every(id=>Game.active(s).some(x=>x.id===id))]);
a.push(['kebi:find','戦のあとに','検非違使の調査で太刀を拾った。',s=>s.k104?.found],['kebi:both','おかえり、兄弟','同じ本丸に髭切と膝丸を迎えた。',s=>['higekiri','hizamaru'].every(id=>Game.active(s).some(x=>x.id===id))],['genji:ties','ふたつの誓い','一振りと恋刀、もう一振りと我が忠臣の縁を結んだ。',s=>{let r=Game.active(s).filter(x=>twin12[x.id]).map(x=>Game.bond190(s,x));return r.includes('恋刀')&&r.includes('忠臣')}]);
return a.map(([id,title,desc,test])=>({id,title,desc,test}));}
Save.achievements=function(){try{return JSON.parse(localStorage.getItem(CFG.saveKey+'-achievements')||'{}')||{}}catch{return {}}};
Save.updateAchievements=function(s){if(!s)return [];let got=this.achievements(),news=[];const reached=new Set(Array.isArray(s.earned194)?s.earned194:[]);
 for(let a of achievementCatalog())if(a.test(s)){if(LifeStats.eligible(a.id))reached.add(a.id);if(!got[a.id]){got[a.id]={stamp:Game.stamp(s),month:s.month};news.push(a)}}s.first104=[...new Set([...(Array.isArray(s.first104)?s.first104:[]),...news.map(a=>a.id)])];s.earned194=[...reached];try{localStorage.setItem(CFG.saveKey+'-achievements',JSON.stringify(got))}catch{}return news};
// Reading records are independent from the life save and never advanced by an avatar.
Save.updateReadingAchievements=function(){if(!window.Novel)return [];const got=this.achievements(),catalog=new Map(achievementCatalog().map(a=>[a.id,a])),news=[];const stamp=new Date().toLocaleDateString('ja-JP')+' · 読了';let all=true;
 const unlock=id=>{if(!got[id]&&catalog.has(id)){got[id]={stamp,month:0,source:'reading'};news.push(catalog.get(id));}};
 for(const id of Novel.ids){const p=Novel.progress(id),scenes=Novel.data[id],completed=new Set(p.completed);for(let i=0;i<scenes.length;i++){const sc=scenes[i];if(sc.kind==='milestone'&&completed.has(i))unlock('story:'+id+':'+(sc.stage===4?'married':'stage'+sc.stage));}if(completed.size===scenes.length)unlock('reading:'+id);else all=false;}
 if(all&&Novel.ids.length)unlock('reading:all');if(news.length)try{localStorage.setItem(CFG.saveKey+'-achievements',JSON.stringify(got))}catch{}return news;
};
const oldImport=Save.import;
Save.backupText=function(s){this.updateReadingAchievements();return JSON.stringify({format:'yaiba-v61',save:s||null,archive:this.archive(),encounters:this.encounters(s),achievements:this.achievements(),reading:window.Novel?.exportRecords()})};
Save.export=function(s){this.download('yaiba-save.json',new Blob([this.backupText(s)],{type:'application/json'}))};
Save.import=async function(file){if(file.size>8e6)throw Error('ファイルが大きすぎます');const x=JSON.parse(await file.text());if(!x||typeof x!=='object'||Array.isArray(x)||x.format!=='yaiba-v61')throw Error('旧版のセーブはこの試験版では引き継げません。元の版で保管してください。');this.lastImportReadingOnly=false;let s;
 if(Object.hasOwn(x,'save')&&x.save===null){if(x.reading?.version!==1||!x.reading.characters||typeof x.reading.characters!=='object'||Array.isArray(x.reading.characters))throw Error('対応していない読書記録です');this.lastImportReadingOnly=true;s=this.read();if(Array.isArray(x.archive)){const seen=new Set(),merged=[...this.archive(),...x.archive].filter(a=>a&&typeof a.key==='string'&&!seen.has(a.key)&&seen.add(a.key));try{localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(merged.slice(0,40)))}catch{}}this.rememberEncounters(s,Array.isArray(x.encounters)?x.encounters:[]);
 }else s=await oldImport.call(this,file);
 if(x.achievements&&typeof x.achievements==='object'&&!Array.isArray(x.achievements)){const valid=new Set([...achievementCatalog().map(a=>a.id),...(window.Novel?.ids||[]).map(id=>'read:'+id)]),merged=this.achievements();for(const [id,v] of Object.entries(x.achievements))if(valid.has(id)&&typeof v?.stamp==='string'&&Number.isFinite(v.month)&&!merged[id])merged[id]=v;try{localStorage.setItem(CFG.saveKey+'-achievements',JSON.stringify(merged))}catch{}}
 if(window.Novel){if(x.reading)Novel.importRecords(x.reading);}if(s)this.updateAchievements(s);this.updateReadingAchievements();return s;
};

// ブラウザ保存領域の概算（UTF-16）。記録は削除しない。
Save.storageBytes=function(){try{let total=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.startsWith(CFG.saveKey)||k==='yaiba-novel-reader-v61'))total+=2*(k.length+(localStorage.getItem(k)||'').length);}return total;}catch{return 0;}};

function life192Rows(t){
 const e=t.ending||{},a=t.swords||e.swords||[],rows=[],add=(k,v)=>{if(v)rows.push([k,v])},name=id=>Game.get(id)?.name;
 const month=e.depart??e.exile?.start??e.r?.at??t.month;
 if(t.appointed!=null&&!e.exile&&!e.audit&&!e.r&&!e.partner)add('就任',Math.floor(t.appointed/12)+'歳　／　在任 '+Math.floor((month-t.appointed)/12)+'年'+((month-t.appointed)%12)+'か月');
 if(!e.partner)add(t.heirId||e.heirId?'初期刀（継承）':'初期刀',name(t.initial||e.initial));
 add('初鍛刀',name(a.find(x=>x.summonKind==='初鍛刀')?.id));
 if(!e.partner&&!e.exile)add('最後の近侍',name(t.near||e.attendant));
 if(t.rank!=null&&t.birthRank!=null)add('霊力',[...new Set([t.birthRank,t.rank])].map(i=>CFG.flowers[i]+'（'+CFG.ranks[i]+'）').join(' → '));
 if(a.length)add('迎えた刀剣男士',a.length+'振り');
 if(t.missionCount)add('政府任務',t.missionCount+'件');
 if(t.investigationDone?.length)add('特命調査',t.investigationDone.length+'段階達成');
 const book=t.readerTrack?.book;
 if(book&&name(book)&&!e.partner)add('恋刀の物語',name(book)+'　'+window.lifeStage193(t,{id:book}).replace('恋刀ルート　',''));
 const loyal=a.filter(x=>x.relationship?.route==='loyal'&&x.relationship.progress>=6).map(x=>name(x.id)).filter(Boolean);
 if(loyal.length)add('忠臣',loyal.join('、'));
 if(t.childChoices?.festival192>0)add('七歳の思い出',t.province+'の祭り');
 return rows
}
