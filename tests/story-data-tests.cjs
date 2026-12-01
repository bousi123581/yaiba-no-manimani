/* v10.9 -> v10.10 の台詞移行比較。編集後は --custom で旧版一致検証を省略。 */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const source=(dir,file)=>fs.readFileSync(path.join(root,dir,file),'utf8');
const read=(dir)=>vm.createContext({});
function load(dir){const ctx=read(dir);vm.runInContext(source(dir,'character-data.js'),ctx);vm.runInContext(source(dir,'story-expansion.js'),ctx);return ctx;}
const cur=load('src');const custom=process.argv.includes('--custom');
const run=(c,s)=>JSON.parse(JSON.stringify(vm.runInContext(s,c)));
const data=run(cur,'({SWORDS,PAIR_TALKS,GENERIC_PAIR_TALKS})');
for(const c of data.SWORDS){for(const [group,keys] of Object.entries({age:['20','35','50','70'],memory:['care','order','humor'],farewell:['life','health','assault'],replies:['care','order','humor','rest']})){if(c.story?.[group]!==undefined){assert.ok(c.story[group]&&typeof c.story[group]==='object'&&!Array.isArray(c.story[group]));for(const [k,v] of Object.entries(c.story[group])){assert.ok(keys.includes(k),`${c.id}.${group}.${k}`);assert.ok(typeof v==='string'&&v.trim(),`${c.id}.${group}.${k}`);}}}}
console.log('PASS story のデータ構造');
if(!custom){const old=load('bk/v10.9');const before=run(old,'({SWORDS,PAIR_TALKS,GENERIC_PAIR_TALKS})');const base=JSON.parse(JSON.stringify(data));for(const c of base.SWORDS)delete c.story;assert.deepEqual(base,before);console.log('PASS 旧人物設定・通常会話・節目・交流データ完全一致');let count=0;for(const c of data.SWORDS){const id=JSON.stringify(c.id);for(let i=0;i<10;i++){assert.equal(run(cur,`storyVoice(SWORDS.find(c=>c.id===${id}),${i})`),run(old,`storyVoice(SWORDS.find(c=>c.id===${id}),${i})`));count++;}for(let i=0;i<4;i++){assert.equal(run(cur,`storyReply(SWORDS.find(c=>c.id===${id}),${i})`),run(old,`storyReply(SWORDS.find(c=>c.id===${id}),${i})`));count++;}}assert.equal(count,266);console.log('PASS 全19振り266項目の実際の取得結果が旧版と完全一致');}
assert.equal(run(cur,'storyVoice({id:"new"},0)'), '昔の記録を思い出す。');assert.equal(run(cur,'storyReply({id:"new"},3)'), '今日は景色を楽しもう。');assert.equal(run(cur,'storyVoice({id:"new",story:{age:{20:"独自台詞"}}},0)'), '独自台詞');assert.equal(run(cur,'storyVoice({id:"new",story:{age:{20:"独自台詞"}}},1)'), 'ここまでの歩みを振り返ろう。');assert.equal(run(cur,'storyReply({id:"new",story:{replies:{care:"独自返答"}}},0)'), '独自返答');console.log('PASS story 未設定・部分設定時の代替台詞と新規刀剣の専用台詞');
