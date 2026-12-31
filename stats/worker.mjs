import {allowed,browserAllowed} from './badges.mjs';
const ids=new Set(allowed);
const playerIds=new Set(browserAllowed);
const game='https://yaiba-no-manimani.bousi123581.workers.dev';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
// Existing tables and counts are preserved. Initialize once per DB binding per isolate.
const prepared=new WeakMap();
async function initialize(db){
 if(!prepared.has(db)){
  const schema=[
  "CREATE TABLE IF NOT EXISTS receipts (life TEXT PRIMARY KEY, payload TEXT);",
  "CREATE TABLE IF NOT EXISTS totals (badge TEXT PRIMARY KEY, hits INTEGER NOT NULL);",
  "CREATE TRIGGER IF NOT EXISTS count_once AFTER INSERT ON receipts\nBEGIN\n INSERT INTO totals(badge,hits) VALUES ('_total',1) ON CONFLICT(badge) DO UPDATE SET hits=hits+1;\n INSERT INTO totals(badge,hits) SELECT value,1 FROM json_each(NEW.payload) WHERE 1 ON CONFLICT(badge) DO UPDATE SET hits=hits+1;\n UPDATE receipts SET payload=NULL WHERE life=NEW.life;\nEND;",
  "CREATE TABLE IF NOT EXISTS browser_players (id TEXT PRIMARY KEY);",
  "CREATE TABLE IF NOT EXISTS browser_unlocks (\n player TEXT NOT NULL, badge TEXT NOT NULL, PRIMARY KEY(player,badge)\n);",
  "CREATE TABLE IF NOT EXISTS browser_totals (badge TEXT PRIMARY KEY, hits INTEGER NOT NULL);",
  "CREATE TRIGGER IF NOT EXISTS browser_count_once AFTER INSERT ON browser_players\nBEGIN\n INSERT INTO browser_totals(badge,hits) VALUES ('_total',1) ON CONFLICT(badge) DO UPDATE SET hits=hits+1;\nEND;",
  "CREATE TRIGGER IF NOT EXISTS browser_badge_once AFTER INSERT ON browser_unlocks\nBEGIN\n INSERT INTO browser_totals(badge,hits) VALUES (NEW.badge,1) ON CONFLICT(badge) DO UPDATE SET hits=hits+1;\nEND;"
];
  const job=(async()=>{
   const found=await db.prepare("SELECT name FROM sqlite_master WHERE name IN ('receipts','totals','count_once','browser_players','browser_unlocks','browser_totals','browser_count_once','browser_badge_once')").all();
   if(found.results.length===schema.length)return;
   for(const kind of ["CREATE TABLE","CREATE TRIGGER"])await db.batch(schema.filter(s=>s.startsWith(kind)).map(s=>db.prepare(s)));
  })().catch(e=>{prepared.delete(db);throw e});
  prepared.set(db,job);
 }
 await prepared.get(db)
}
// Only aggregate data is cached. Receipts and acknowledgements never enter the cache.
function problem(e){
 const m=String(e?.message||e);
 if(/daily (?:free tier )?(?:limit|quota)|exceeded.*(?:rows|limit|quota)|(?:rows|limit|quota).*exceeded|1027/i.test(m))return 'quota';
 return 'database'
}
async function snapshot(db,key,fresh,ctx){
 const cache=globalThis.caches?.default;
 if(cache&&!fresh){
  try{const hit=await cache.match(key);if(hit)return await hit.json()}catch{}
 }
 await initialize(db);
 const rows=await db.batch(['totals','browser_totals'].map(name=>db.prepare('SELECT badge,hits FROM '+name)));
 function unpack(r){
  const counts=Object.fromEntries(r.results.map(x=>[x.badge,x.hits]));
  const total=counts._total||0;delete counts._total;return {total,counts}
 }
 const result={at:Date.now(),lives:unpack(rows[0]),players:unpack(rows[1])};
 if(cache){
  const job=cache.put(key,Response.json(result,{headers:{'Cache-Control':'public, max-age=300'}})).catch(()=>{});
  if(ctx?.waitUntil)ctx.waitUntil(job);else await job
 }
 return result
}
async function combined(req,env,ctx,respond){
 const u=new URL(req.url),key=u.origin+'/__aggregate102_v3';
 if(req.method==='GET')return respond({api:3,snapshot:await snapshot(env.DB,key,u.searchParams.get('fresh')==='1',ctx)});
 if(req.method!=='POST')return respond({},405);
 if(!/^(?:text\/plain|application\/json)(?:;|$)/i.test(req.headers.get('Content-Type')||''))return respond({},415);
 if(+req.headers.get('Content-Length')>262144)return respond({},413);
 const raw=await req.text();if(raw.length>262144)return respond({},413);
 let v;try{v=JSON.parse(raw)}catch{return respond({},400)}
 const good=(a,set)=>Array.isArray(a)&&a.length<=set.size&&a.every(k=>set.has(k));
 const valid=k=>typeof k==='string'&&uuid.test(k);
 if(!v||!Array.isArray(v.lives)||v.lives.length>12||(!v.player&&!v.lives.length))return respond({},400);
 if(v.player&&(!valid(v.player.id)||!good(v.player.badges,playerIds)))return respond({},400);
 if(v.lives.some(r=>!valid(r?.life)||!good(r.badges,ids)||!r.badges.some(id=>id.startsWith('end:'))))return respond({},400);
 await initialize(env.DB);
 const ops=[];
 if(v.player){
  ops.push(env.DB.prepare('INSERT OR IGNORE INTO browser_players(id) VALUES (?)').bind(v.player.id));
  if(v.player.badges.length)ops.push(env.DB.prepare('INSERT OR IGNORE INTO browser_unlocks(player,badge) SELECT ?,value FROM json_each(?)').bind(v.player.id,JSON.stringify([...new Set(v.player.badges)])))
 }
 if(v.lives.length)ops.push(env.DB.prepare("INSERT OR IGNORE INTO receipts(life,payload) SELECT json_extract(value,'$.life'),json_extract(value,'$.badges') FROM json_each(?)").bind(JSON.stringify(v.lives.map(r=>({life:r.life,badges:[...new Set(r.badges)]})))));
 await env.DB.batch(ops);
 const out={api:3,accepted:v.lives.map(r=>r.life),player:v.player?.id||null};
 // A failed refresh must not invalidate a committed upload.
 if(v.refresh){
  try{out.snapshot=await snapshot(env.DB,key,true,ctx)}catch(e){out.error=problem(e)}
 }
 return respond(out)
}

export default {
 async fetch(req,env,ctx){
  if(req.method==='GET'&&new URL(req.url).pathname==='/health'){
   try{
    await initialize(env.DB);
    await env.DB.prepare('SELECT hits FROM browser_totals LIMIT 1').all();
    return Response.json({version:'1.0.2',api:3,database:'OK'},{headers:{'Cache-Control':'no-store'}})
   }catch(e){return Response.json({version:'1.0.2',api:3,database:!env.DB?'Missing DB binding':problem(e)},{status:503})}
  }
  const origin=req.headers.get('Origin');
  if(!origin||![env.GAME_ORIGIN,game,'https://bousi123581.github.io'].includes(origin))return new Response(null,{status:403});
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400','Vary':'Origin','Cache-Control':'no-store'};
  const respond=(body,status=200)=>Response.json(body,{headers,status});
  const path=new URL(req.url).pathname;
  if(!['/v1','/v2','/v3'].includes(path))return respond({},404);
  if(req.method==='OPTIONS')return new Response(null,{headers,status:204});
  try{
   if(path==='/v3')return await combined(req,env,ctx,respond);
   await initialize(env.DB);
   const ops=[];
   if(req.method==='POST'){
    if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')||''))return respond({},415);
    if(Number(req.headers.get('Content-Length'))>16384)return respond({},413);
    const raw=await req.text();if(raw.length>16384)return respond({},413);
    let entry;try{entry=JSON.parse(raw)}catch{return respond({},400)}
    const {life,badges,player}=entry||{};
    if(path==='/v2'){
     if(typeof player!=='string'||!uuid.test(player)||!Array.isArray(badges)||badges.length>playerIds.size||badges.some(id=>!playerIds.has(id)))return respond({},400);
     ops.push(env.DB.prepare('INSERT OR IGNORE INTO browser_players(id) VALUES (?)').bind(player),
       env.DB.prepare('INSERT OR IGNORE INTO browser_unlocks(player,badge) SELECT ?,value FROM json_each(?)').bind(player,JSON.stringify([...new Set(badges)])));
    }else{
    if(typeof life!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(life)||!Array.isArray(badges)||!badges.length||badges.length>ids.size||badges.some(id=>!ids.has(id))||!badges.some(id=>id.startsWith('end:')))return respond({},400);
    await env.DB.prepare('INSERT OR IGNORE INTO receipts(life,payload) VALUES (?,?)').bind(life,JSON.stringify([...new Set(badges)])).run();
    }
   }else if(req.method!=='GET')return respond({},405);
   if(path==='/v2'){
    const rows=await env.DB.batch([...ops,env.DB.prepare('SELECT badge,hits FROM browser_totals')]);
    const counts=Object.fromEntries(rows[ops.length].results.map(x=>[x.badge,x.hits]));
    const total=counts._total||0;delete counts._total;
    return respond({total,counts})
   }
   const {results}=await env.DB.prepare('SELECT badge,hits FROM totals').all();
   const counts=Object.fromEntries(results.map(x=>[x.badge,x.hits]));
   const total=counts._total||0;delete counts._total;
   return respond({total,counts})
  }catch(e){return respond({error:problem(e)},503)}
 }
};
