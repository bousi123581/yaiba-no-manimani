const assert=require('node:assert/strict');
global.window=global;const storage={};global.localStorage={getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=String(v),removeItem:k=>delete storage[k]};
for(const f of ['config','origins','characters','events','missions','endings','romance_stories','loyal_stories','novel_notes','novel_long','novel_modal','novel_authored108','novel_authored109','novel_supplements110'])require('../data/'+f+'.js');require('../js/engine');require('../js/novel');require('../js/save');
const legacy=require('./novel_legacy109.json'),legacy108=require('./novel_legacy108.json'),key='yaiba-novel-reader-v1';let count=0,focus=0,oldCount=0,primary=0,supplement=0;
function clear(){for(const k of Object.keys(storage))delete storage[k]}
function readAll(id){let p=Novel.progress(id);p.completed=Novel.data[id].map((_,i)=>i);Novel.store(id,p)}
function file(x){const body=JSON.stringify(x);return {size:Buffer.byteLength(body),text:async()=>body};}
(async()=>{
assert.equal(Novel.ids.length,28);assert(!Novel.data.imanotsurugi);
for(const id of Novel.ids){const scenes=Novel.data[id];assert.equal(scenes.length,id==='hizen_tadahiro'?34:32);assert.equal(new Set(scenes.map(x=>x.title)).size,scenes.length);let last=-1;for(let st=1;st<=4;st++){const list=scenes.filter(x=>x.stage===st);assert.equal(list.length,8);assert.equal(list.filter(s=>s.kind==='milestone').length,1);assert.equal(list.filter(s=>s.kind==='variant').length,2);assert.equal(list.filter(s=>s.kind==='daily').length,5);assert.equal(list[0].kind,'milestone');}
 for(const sc of scenes){assert(sc.stage>=last);last=sc.stage;assert(sc.intro&&sc.end&&sc.dialogue.length>=2);const o=[0,1,2].map(f=>Novel.outcome(sc,f));assert(o.every(x=>x.label&&x.text));if(sc.kind==='milestone'||sc.kind==='variant'){assert.equal(new Set(o.map(x=>x.text)).size,3);assert(o.every(x=>x.dialogue?.[0]?.[1]));assert.equal(sc.focusLabels.length,3);if(sc.kind==='milestone')primary++;else supplement++;}count++;focus+=o.length;}
 last=-1;for(const [i,title] of legacy[id].entries()){const ni=scenes.findIndex(x=>x.title===title);assert(ni>last);last=ni;localStorage.setItem(key,JSON.stringify({[id]:{chapter:i,completed:[i],focus:2,modalVersion:3}}));let p=Novel.progress(id);assert.equal(p.chapter,ni);assert.deepEqual(p.completed,[ni]);assert.equal(p.focus,2);assert.equal(p.modalVersion,4);Novel.store(id,p);assert.deepEqual(Novel.progress(id),p);oldCount++;}
 for(const [i,title] of legacy108[id].entries()){localStorage.setItem(key,JSON.stringify({[id]:{chapter:i,completed:[i],focus:1,modalVersion:2}}));assert.equal(scenes[Novel.progress(id).chapter].title,title);}
}
assert.deepEqual([count,focus,oldCount,primary,supplement],[898,2694,674,112,224]);assert.equal(Novel.ids.flatMap(id=>Novel.data[id]).filter(sc=>sc.originalDialogue&&sc.dialogue.length===5).length,100);
for(const [id,titles] of Object.entries(NOVEL_LEGACY107))for(const [i,title] of titles.entries()){localStorage.setItem(key,JSON.stringify({[id]:{chapter:i,completed:[i],focus:1,modalVersion:1}}));assert.equal(Novel.data[id][Novel.progress(id).chapter].title,title);}
clear();const id='jikkyuu_mitsutada';const p=Novel.progress(id);p.completed=[0];p.chapter=1;p.focus=2;Novel.store(id,p);assert.deepEqual(Save.updateReadingAchievements().map(a=>a.id),['story:'+id+':stage1']);assert.equal(Save.updateReadingAchievements().length,0);assert(!Save.read());
let out;Save.download=(name,b)=>out=b;Save.export(null);const backup=JSON.parse(await out.text());assert.equal(backup.save,null);assert.equal(backup.reading.characters[id].chapter,Novel.data[id][1].title);assert.equal(backup.reading.characters[id].focus,2);
clear();assert.equal(await Save.import(file(backup)),null);assert(Save.lastImportReadingOnly);assert.deepEqual(Novel.progress(id),p);assert(Save.achievements()['story:'+id+':stage1']);
const life=Game.create('試験',{},123,{peaceful:true});Save.write(life);const before=JSON.stringify(Save.read());let next=Novel.progress(id);next.completed.push(2);Novel.store(id,next);await Save.import(file(backup));assert.equal(JSON.stringify(Save.read()),before);assert.deepEqual(Novel.progress(id).completed,[0,2]);
// Reading-only backups do not replace current life, invalid titles do not corrupt progress.
assert.equal(Novel.importRecords({version:1,characters:{[id]:{chapter:'invalid',completed:['invalid'],focus:9}}}),1);assert.deepEqual(Novel.progress(id).completed,[0,2]);
Save.export(life);const full=JSON.parse(await out.text());clear();assert((await Save.import(file(full))).seed===life.seed);assert(!Save.lastImportReadingOnly);assert.deepEqual(Novel.progress(id).completed,[0,2]);
// Legacy backup without reading: preserve existing reading, import life normally.
const {reading,...legacySave}=full;await Save.import(file(legacySave));assert.deepEqual(Novel.progress(id).completed,[0,2]);
for(const c of Novel.ids)readAll(c);const news=Save.updateReadingAchievements();assert.equal(Object.keys(Save.achievements()).filter(k=>k.startsWith('reading:')).length,29);assert.equal(Object.keys(Save.achievements()).filter(k=>k.startsWith('story:')).length,112);assert(news.some(a=>a.id==='reading:all'));assert.equal(Save.updateReadingAchievements().length,0);
console.log('PASS: 28 characters, 898 scenes, 2694 outcomes, 112 primary and 224 supplemental endings, 674 v109 migrations, older migrations; reading achievements (112+29), standalone/full JSON backup, merging, legacy compatibility.');
})().catch(e=>{console.error(e);process.exitCode=1});
