const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
global.window=global;const storage={};global.localStorage={getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=String(v),removeItem:k=>delete storage[k]};
for(const f of ['config','origins','characters','events','missions','endings','romance_stories','loyal_stories','novel_notes','novel_long','novel_modal','novel_authored108','novel_authored109','novel_supplements110'])require('../data/'+f+'.js');require('../js/engine');require('../js/novel');require('node:vm').runInThisContext(fs.readFileSync(path.join(__dirname,'../js/save.js'),'utf8'));
const legacy=require('./novel_legacy109.json');
(async()=>{
assert.equal(CHARACTERS.filter(c=>c.icon==='tbc_sord.png').length,22);
assert.equal(new Set(CHARACTERS.map(c=>c.icon)).size,8);
for(const c of CHARACTERS){assert(fs.existsSync(path.join(__dirname,'../assets/icons',c.icon)));}
let n=0;for(const id of Novel.ids){for(const [i,title] of legacy[id].entries()){localStorage.removeItem('yaiba-novel-reader-v1');assert.equal(Novel.importLegacySnapshot({[id]:{modalVersion:3,chapter:i,focus:2,completed:[i]}}),1);const p=Novel.progress(id);assert.equal(Novel.data[id][p.chapter].title,title);assert.deepEqual(p.completed,[p.chapter]);assert.equal(p.focus,2);n++;}}
assert.equal(n,674);
let id=Novel.ids[0], p=Novel.progress(id);p.completed=[0];p.chapter=0;Novel.store(id,p);assert.equal(Novel.importLegacySnapshot({[id]:{modalVersion:3,chapter:0,focus:-1,completed:[]}}),0);assert.deepEqual(Novel.progress(id),p);
let life=Game.create('試験',{},123,{peaceful:true});const backup={save:life,novel:{[id]:{modalVersion:3,chapter:5,completed:[0,5],focus:1}},achievements:{['read:'+id]:{stamp:'旧読了記録',month:0}}};const body=JSON.stringify(backup);await Save.import({size:Buffer.byteLength(body),text:async()=>body});assert.equal(Novel.data[id][Novel.progress(id).chapter].title,legacy[id][5]);assert.equal(Save.achievements()['read:'+id].stamp,'旧読了記録');assert(achievementCatalog().some(a=>a.id==='read:'+id));assert(!Save.achievements()['reading:'+id]);assert.deepEqual(Save.updateAchievements(null),[]);
console.log('PASS: 7 dedicated icons + shared placeholder for 22 characters, 674 legacy v0.10.10 numeric positions, legacy JSON and achievement retention, no default progress overwrite.');
})().catch(e=>{console.error(e);process.exitCode=1});
