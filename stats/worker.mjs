import {allowed} from './badges.mjs';
const ids=new Set(allowed);
export default {
 async fetch(req,env){
  const origin=req.headers.get('Origin');
  if(origin!==env.GAME_ORIGIN)return new Response(null,{status:403});
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin','Cache-Control':'no-store'};
  const respond=(body,status=200)=>Response.json(body,{headers,status});
  if(new URL(req.url).pathname!=='/v1')return respond({},404);
  if(req.method==='OPTIONS')return new Response(null,{headers,status:204});
  try{
   if(req.method==='POST'){
    if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')||''))return respond({},415);
    if(Number(req.headers.get('Content-Length'))>16384)return respond({},413);
    const raw=await req.text();if(raw.length>16384)return respond({},413);
    let entry;try{entry=JSON.parse(raw)}catch{return respond({},400)}
    const {life,badges}=entry||{};
    if(typeof life!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(life)||!Array.isArray(badges)||!badges.length||badges.length>ids.size||badges.some(id=>!ids.has(id))||!badges.some(id=>id.startsWith('end:')))return respond({},400);
    await env.DB.prepare('INSERT OR IGNORE INTO receipts(life,payload) VALUES (?,?)').bind(life,JSON.stringify([...new Set(badges)])).run();
   }else if(req.method!=='GET')return respond({},405);
   const {results}=await env.DB.prepare('SELECT badge,hits FROM totals').all();
   const counts=Object.fromEntries(results.map(x=>[x.badge,x.hits]));
   const total=counts._total||0;delete counts._total;
   return respond({total,counts})
  }catch{return respond({error:'unavailable'},503)}
 }
};
