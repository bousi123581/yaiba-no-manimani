/* 全刀剣の talk 形式検証。任意で旧 character_data.js と比較。 */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=file=>JSON.parse(JSON.stringify(vm.runInNewContext(fs.readFileSync(file,'utf8')+'\nSWORDS')));
const src=path.join(__dirname,'../src/character_data.js'),current=read(src),old=process.argv[2]?read(process.argv[2]):null;
let topics=0,paths=0,rounds=0;
const keys=(o,required,optional=[])=>{assert.ok(o&&typeof o==='object'&&!Array.isArray(o));for(const key of required)assert.ok(Object.hasOwn(o,key));for(const key of Object.keys(o))assert.ok([...required,...optional].includes(key),key);};
const nonempty=x=>assert.ok(typeof x==='string'&&x.trim().length>0);
const choice=(x,nested=false)=>{keys(x,['text','reply','aff'],nested?[]:['rounds']);nonempty(x.text);nonempty(x.reply);assert.ok(Number.isInteger(x.aff)&&x.aff>=1&&x.aff<=5);};
for(const c of current){
 keys(c.talk,['intro','topics']);nonempty(c.talk.intro);assert.ok(c.talk.topics.length>=1);const b=old?.find(x=>x.id===c.id);
 if(old){assert.ok(b);const {talk:a,...rest}=c,{talk:bt,...before}=b;assert.deepEqual(rest,before,`${c.id}: non-talk data`);assert.equal(a.intro,bt.intro);assert.deepEqual(a.topics.map(t=>t.title),bt.topics.map(t=>t.title));}
 for(const [i,t] of c.talk.topics.entries()){
  keys(t,['title','choices'],['minTrust']);nonempty(t.title);assert.ok(Number.isInteger(t.minTrust)&&t.minTrust>=0&&t.minTrust<=100);if(b)assert.equal(t.minTrust,b.talk.topics[i].minTrust??(i<3?0:i<6?50:i<9?70:80));
  assert.ok(t.choices.length>=2);topics++;
  for(const x of t.choices){choice(x);assert.ok(Array.isArray(x.rounds)&&x.rounds.length>=1&&x.rounds.length<=2);paths++;let total=x.aff;
   for(const r of x.rounds){keys(r,['choices']);assert.ok(Array.isArray(r.choices)&&r.choices.length>=1);for(const y of r.choices){choice(y,true);assert.ok(x.aff+y.aff<=5);rounds++;}total+=r.choices[0].aff;}
   assert.ok(total>=1&&total<=5);
  }
 }
 console.log('PASS',c.name,c.talk.topics.length+'話題');
}
if(old){assert.deepEqual(current.map(x=>x.id),old.map(x=>x.id));console.log('PASS 旧版と全非talk項目・intro・話題名・解放条件が一致');}
console.log(`PASS 計 ${current.length}振り / ${topics}話題 / ${paths}経路 / ${rounds}追加応答`);
