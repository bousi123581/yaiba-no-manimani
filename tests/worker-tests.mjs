import assert from 'node:assert/strict';
import worker,{DailyQuota} from '../ai-worker/worker.mjs';
const origin='https://example.github.io', env={ALLOWED_ORIGIN:origin,ENABLE_AI:'true',ACCESS_TOKEN:'test-token',OPENAI_API_KEY:'mock-key',MODEL:'gpt-6.2-sol',RATE_LIMITER:{limit:async()=>({success:true})},DAILY_QUOTA:{idFromName:x=>x,get:()=>({fetch:async()=>new Response('{}',{status:200})})}};
function req(body={message:'テスト'},method='POST',from=origin,token='test-token'){return new Request('https://test.invalid',{method,headers:{Origin:from,Authorization:'Bearer '+token,'Content-Type':'application/json'},...(method==='POST'?{body:JSON.stringify(body)}:{})});}
let calls=0,flagAt=-1;globalThis.fetch=async(url,opts)=>{calls++;assert.equal(opts.headers.Authorization,'Bearer mock-key');if(url.endsWith('/moderations'))return new Response(JSON.stringify({results:[{flagged:calls===flagAt}]}));const p=JSON.parse(opts.body);assert.equal(p.store,false);return new Response(JSON.stringify({output:[{content:[{type:'output_text',text:'テスト応答'}]}]}));};
async function test(name,f){await f();console.log('PASS',name);}
await test('CORS',async()=>assert.equal((await worker.fetch(req({},'OPTIONS'),env)).status,204));
await test('別Origin拒否',async()=>assert.equal((await worker.fetch(req({},'POST','https://bad.invalid'),env)).status,403));
await test('認証拒否',async()=>assert.equal((await worker.fetch(req({},'POST',origin,'bad'),env)).status,401));
await test('初期無効・未設定拒否',async()=>assert.equal((await worker.fetch(req(),{...env,ENABLE_AI:'false'})).status,503));
await test('短期制限',async()=>assert.equal((await worker.fetch(req(),{...env,RATE_LIMITER:{limit:async()=>({success:false})}})).status,429));
await test('日次制限',async()=>assert.equal((await worker.fetch(req(),{...env,DAILY_QUOTA:{idFromName:x=>x,get:()=>({fetch:async()=>new Response('{}',{status:429})})}})).status,429));
await test('文字数制限',async()=>assert.equal((await worker.fetch(req({message:'x'.repeat(1001)}),env)).status,400));
await test('接続確認・外部通信なし',async()=>{const n=calls;assert.equal((await worker.fetch(req({test:true}),env)).status,200);assert.equal(calls,n)});
await test('入力フィルタ',async()=>{flagAt=calls+1;const r=await worker.fetch(req(),env);assert.equal((await r.json()).filtered,true);});
await test('出力フィルタ',async()=>{flagAt=calls+3;const r=await worker.fetch(req(),env);assert.equal((await r.json()).filtered,true);});
await test('模擬応答',async()=>{flagAt=-1;const r=await worker.fetch(req(),env);assert.equal((await r.json()).reply,'テスト応答');});
await test('永続カウンタの30回制限（模擬ストレージ）',async()=>{const m=new Map(),q=new DailyQuota({storage:{transaction:async fn=>fn({get:async k=>m.get(k),put:async(k,v)=>m.set(k,v)})}});for(let i=0;i<30;i++)assert.equal((await q.fetch()).status,200);assert.equal((await q.fetch()).status,429);});
