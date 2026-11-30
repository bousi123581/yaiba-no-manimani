/* 会話と節目の形式検証。--custom は追加・編集後の固定件数チェックを省略。 */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=file=>JSON.parse(JSON.stringify(vm.runInNewContext(fs.readFileSync(file,'utf8')+'\n({SWORDS,PAIR_TALKS,GENERIC_PAIR_TALKS})')));
const current=read(path.join(__dirname,'../src/character-data.js')),preserve=process.argv.includes('--preserve-edited'),custom=process.argv.includes('--custom')||preserve;
let depthWarnings=0;
const nonempty=x=>assert.ok(typeof x==='string'&&x.trim().length>0);
const unique=a=>assert.equal(new Set(a).size,a.length);
let topics=0,milestones=0,paths=0,milestonePaths=0;
function choice(x,nested=false){nonempty(x.text);nonempty(x.reply);assert.ok(Number.isInteger(x.aff)&&x.aff>=1&&x.aff<=4);if(nested)assert.equal(x.rounds,undefined);}
function validate(t,min,max){nonempty(t.title);assert.equal(t.choices.length,2);unique(t.choices.map(x=>x.text));let paths=0;for(const x of t.choices){choice(x);const rounds=x.rounds||[];if(preserve && rounds.length<min && rounds.length>=0){depthWarnings++;console.log(`WARN 既存の編集済み会話を保持: ${t.title}: ${rounds.length+1}往復`);}else assert.ok(rounds.length>=min&&rounds.length<=max,`${t.title}: ${rounds.length+1}往復`);let p=1;for(const r of rounds){assert.equal(r.choices.length,2);unique(r.choices.map(x=>x.text));for(const y of r.choices)choice(y,true);p*=r.choices.length;}paths+=p;}return paths;}
unique(current.SWORDS.map(c=>c.id));unique(current.SWORDS.map(c=>c.name));
for(const c of current.SWORDS){nonempty(c.talk.intro);assert.ok(Array.isArray(c.talk.topics)&&c.talk.topics.length>0);for(const t of c.talk.topics){assert.ok(Number.isInteger(t.minTrust)&&t.minTrust>=0&&t.minTrust<=100);paths+=validate(t,t.minTrust>=80?2:t.minTrust>=50?1:0,t.minTrust>=80?2:1);topics++;}for(const t of [60,80,100]){const m=c.milestones?.[t];if(custom&&!m)continue;assert.ok(m);nonempty(m.intro);milestonePaths+=validate(m,t>=80?2:1,t>=80?2:1);milestones++;}console.log('PASS',c.name,c.talk.topics.length+'話題');}
unique(current.PAIR_TALKS.map(p=>p.id));unique(current.GENERIC_PAIR_TALKS.map(p=>p.id));for(const c of current.SWORDS)unique(c.eventRules.map(r=>r.id));
for(const p of current.PAIR_TALKS){assert.equal(p.pair.length,2);assert.ok(p.pair.every(id=>current.SWORDS.some(c=>c.id===id)));assert.ok(p.choices.length>=1);}
if(!custom){assert.equal(current.SWORDS.length,18);assert.equal(topics,168);assert.equal(milestones,54);const old=read(path.join(__dirname,'../bk/v10.4/character-data.js'));for(const b of old.SWORDS){const c=current.SWORDS.find(c=>c.id===b.id);assert.ok(c);assert.equal(c.talk.intro,b.talk.intro);assert.deepEqual(c.talk.topics.map(t=>[t.title,t.minTrust]),b.talk.topics.map(t=>[t.title,t.minTrust]));for(const k of Object.keys(b)){if(['talk','events','gift','initialStats','eventRules','groups'].includes(k))continue;assert.deepEqual(c[k],b[k],`${c.id}:${k}`);}assert.ok(!('events' in c)&&!('gift' in c)&&!('initialStats' in c));}console.log('PASS 既存12振り・話題名・解放条件・導入・主要設定の保持');}
console.log(`PASS 計 ${current.SWORDS.length}振り / ${topics}話題 / ${paths}通常経路 / ${milestones}節目 / ${milestonePaths}節目経路`);

if(preserve)console.log(`往復数の警告: ${depthWarnings}経路（原文維持）`);
