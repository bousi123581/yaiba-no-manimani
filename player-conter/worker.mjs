/* 匿名の累計プレイブラウザ数。IDはランダムUUID。名前・日誌・セーブは受信しない。 */
const json=(body,status=200,headers={})=>new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...headers}});
export default {async fetch(request,env){
 const origin=request.headers.get("Origin"),allowed=env.ALLOWED_ORIGIN;
 if(!allowed||allowed.includes("YOUR-USER")||origin!==allowed)return json({error:"origin"},403);
 const headers={"Access-Control-Allow-Origin":allowed,"Vary":"Origin","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(new URL(request.url).pathname!=="/"||!['GET','POST'].includes(request.method))return json({error:"method/path"},405,headers);
 if(!env.PLAYER_COUNTER||!env.COUNTER_LIMITER)return json({error:"not configured"},503,headers);
 try{
  const key=request.headers.get("CF-Connecting-IP")||"unknown";
  if(!(await env.COUNTER_LIMITER.limit({key})).success)return json({error:"rate limit"},429,headers);
  let id=null;
  if(request.method==="POST"){
   if(!request.headers.get("Content-Type")?.startsWith("application/json"))return json({error:"content type"},415,headers);
   const length=Number(request.headers.get("Content-Length")||0);if(length>128)return json({error:"too large"},413,headers);
   // 上限を超える本文を読み続けない。
   const reader=request.body?.getReader();if(!reader)return json({error:"body"},400,headers);let size=0,parts=[];
   while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>128){await reader.cancel();return json({error:"too large"},413,headers);}parts.push(value);}
   const bytes=new Uint8Array(size);let offset=0;for(const part of parts){bytes.set(part,offset);offset+=part.byteLength;}
   const body=JSON.parse(new TextDecoder().decode(bytes));id=body?.id;
   if(typeof id!=="string"||!(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id))||Object.keys(body).length!==1)return json({error:"id"},400,headers);
   id=id.toLowerCase();
  }
  const stub=env.PLAYER_COUNTER.get(env.PLAYER_COUNTER.idFromName("global-v1"));
  const r=await stub.fetch("https://internal/count",{method:request.method,...(id?{body:id}:{})});return new Response(r.body,{status:r.status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...headers}});
 }catch{return json({error:"invalid request or unavailable"},400,headers);}
}};
export class PlayerCounter {
 constructor(ctx){this.storage=ctx.storage;}
 async fetch(request){
  if(request.method==="GET")return json({count:(await this.storage.get("count"))||0});
  if(request.method!=="POST")return json({error:"method"},405);
  const id=await request.text();const count=await this.storage.transaction(async tx=>{let n=(await tx.get("count"))||0;const key="id:"+id;if(!await tx.get(key)){n++;await tx.put(key,true);await tx.put("count",n);}return n;});
  return json({count});
 }
}
