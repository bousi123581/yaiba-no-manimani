const assert=require('node:assert/strict');global.window=global;const storage={};global.localStorage={getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=String(v)};
for(const f of ['romance_stories','novel_notes','novel_long','novel_modal','novel_authored108','novel_authored109'])require('../data/'+f+'.js');require('../js/novel');
const old=require('./novel_legacy108.json'),key='yaiba-novel-reader-v1';let count=0,focus=0,migrated=0,newDaily=0,expanded=0,major=0;
assert.equal(Novel.ids.length,28);assert(!Novel.data.imanotsurugi);
for(const id of Novel.ids){const scenes=Novel.data[id];assert.equal(scenes.length,id==='hizen_tadahiro'?26:24);assert.equal(new Set(scenes.map(s=>s.title)).size,scenes.length);
 for(let st=1;st<=4;st++){const list=scenes.filter(s=>s.stage===st);assert.equal(list.filter(s=>s.kind==='milestone').length,1);assert.equal(list.filter(s=>s.kind==='daily').length,5);assert.equal(list[0].kind,'milestone');}
 let prev=-1;for(const sc of scenes){assert(sc.stage>=prev);prev=sc.stage;assert(sc.intro&&sc.end&&sc.context&&sc.title&&sc.dialogue.length>=2,JSON.stringify([id,sc.title]));for(const d of sc.dialogue){assert(['k','s'].includes(d[0]));assert(d[1]);}assert(!JSON.stringify(sc).includes('成人審神者'));for(let i=0;i<3;i++){assert(Novel.focusText(sc,i));focus++}count++;if(sc.source==='authored109')newDaily++;if(sc.source==='expanded109')expanded++;if(sc.source==='milestone109')major++;}
 // Every previous scene's title and relative order remain; v108 positions and read history migrate.
 let last=-1;for(let i=0;i<old[id].length;i++){const ni=scenes.findIndex(s=>s.title===old[id][i]);assert(ni>last);last=ni;localStorage.setItem(key,JSON.stringify({[id]:{chapter:i,focus:1,completed:[i],modalVersion:2}}));let p=Novel.progress(id);assert.equal(p.chapter,ni);assert.deepEqual(p.completed,[ni]);assert.equal(p.focus,1);assert.equal(p.modalVersion,3);Novel.store(id,p);assert.deepEqual(Novel.progress(id),p);migrated++;}
}
assert.deepEqual([count,focus,migrated,newDaily,expanded,major],[674,2022,299,375,100,100]);
for(const [id,titles] of Object.entries(NOVEL_LEGACY107)){for(let i=0;i<titles.length;i++){localStorage.setItem(key,JSON.stringify({[id]:{chapter:i,focus:0,completed:[i],modalVersion:1}}));let p=Novel.progress(id);assert.equal(Novel.data[id][p.chapter].title,titles[i]);assert.deepEqual(p.completed,[p.chapter]);}}
const id='jikkyuu_mitsutada';localStorage.setItem(key,JSON.stringify({[id]:{chapter:2,page:3,focus:1,completed:[0,1]}}));assert.equal(Novel.progress(id).chapter,12);assert.deepEqual(Novel.progress(id).completed,[0,6]);
console.log('PASS: 28 characters, 674 scenes, 2022 focus texts, 375 new daily scenes, 100 outline expansions, 100 revised introductions, 299 v108 title migrations and v107/106 migration.');
