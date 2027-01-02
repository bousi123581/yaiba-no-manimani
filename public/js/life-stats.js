window.LifeStats=(()=>{
 const url=String(window.YAIBA_STATS_URL||'').trim().replace(/\/+$/,'');
 const enabled=/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(url);
 const prefix=CFG.saveKey+'-stats194:'+url;
 const eligible=id=>id!=='reading:all'&&!id.startsWith('read:');
 const playerKey=prefix+':player',sent=prefix+':sent';
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
 function badge(id,byPlayer=false){
  if(!enabled||!eligible(id))return '';
  return '<span class="rate194" data-rate194="'+id+'">集計中</span>'
 }
 function footer(){return enabled?`<div data-lives102 aria-live="polite" style="display:block;position:static;width:auto;margin:1em 0 0;padding:1.35em .25em .65em;border:0;border-top:1px solid currentColor;color:inherit;background:transparent;text-align:center;font:inherit;line-height:1.8">審神者の人生を集計中…</div>`:''}
 function status(byPlayer=false){
  return enabled?'<small data-note194 aria-live="polite">'+(byPlayer?'解除率を確認中…':'達成率を確認中…')+'</small>':''
 }
 function entries(t){const unlocked=new Set(Array.isArray(t.earned194)?t.earned194:[]);return achievementCatalog().filter(a=>eligible(a.id)&&(unlocked.has(a.id)||a.test(t)))}
 const slot=prefix+':3:', row=slot+'life:', HALF=1800000, INTERVAL=6*HALF, RETRY_CAP=12*HALF;
 const redraw=new Map(),views=new WeakMap(),memory=new Map(),done=new Set();
 let flight=null,timer,adminSeq=0,storageIssue=false,plan=null,live=false;
 function put(k,v){
  try{localStorage.setItem(k,v);memory.delete(k)}catch{storageIssue=true;memory.set(k,v)}
 }
 const read=k=>memory.get(k)??get(k);
 function remove(k){memory.delete(k);try{localStorage.removeItem(k)}catch{storageIssue=true}}
 function load(k){try{return JSON.parse(read(k))}catch{return null}}
 function keys(){
  const q=new Set(memory.keys());
  try{for(let i=0;i<localStorage.length;i++)q.add(localStorage.key(i))}catch{}
  return [...q].filter(k=>k?.startsWith(row)).sort()
 }
 const fail=()=>load(slot+'fail'),now=()=>Date.now();
 const valid=d=>d&&Number.isSafeInteger(d.total)&&d.total>=0&&d.counts&&typeof d.counts==='object';
 const good=d=>Number.isFinite(d?.at)&&valid(d.players)&&valid(d.lives);
 const cached=()=>{const v=load(slot+'cache');return good(v)?v:null};
 const when=at=>new Date(at).toLocaleString('ja-JP',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
 function statusText(v){
  const issue=fail();
  return [issue?(issue.reason==='quota'?'上限到達のため集計更新停止中':issue.reason==='old'?'集計更新停止中（集計先の更新待ち）':'集計更新停止中（通信・集計エラー）'):'',v?'最終更新 '+when(v.at):issue?'保存済みの集計なし':'取得中…',storageIssue?'端末の空き容量不足などで記録を保存できません。画面を閉じる前に再確認してください。':''].filter(Boolean).join('　')
 }
 function previous(){
  const old=load(sent);
  return Array.isArray(old)&&old[0]===read(playerKey)&&Array.isArray(old[1])?old[1]:null
 }
 function delta(){
  if(!read(slot+'dirty'))return null;
  let id=read(playerKey);
  if(!id){id=globalThis.crypto?.randomUUID?.();if(!id){remove(slot+'dirty');storageIssue=true;return null}put(playerKey,id)}
  const prior=previous(),seen=new Set(prior||[]),got=Save.achievements();
  const badges=achievementCatalog().map(a=>a.id).filter(k=>got[k]&&!seen.has(k));
  if(prior&&!badges.length){remove(slot+'dirty');return null}
  return {id,badges}
 }
 function dirty(){if(!read(slot+'dirty'))put(slot+'dirty',String(now()+HALF))}
 function record(t){
  if(!t?.ending||!t.life194||t.statsSent194===url||done.has(t.life194))return;
  const key=row+t.life194;
  if(read(key))return;
  const badges=entries(t).map(a=>a.id);
  if(!badges.some(k=>k.startsWith('end:')))return;
  put(key,JSON.stringify({life:t.life194,badges}));dirty()
 }
 function noteSent(id){
  done.add(id);
  try{
   const saved=load(CFG.saveKey);
   if(saved?.life194===id&&saved.ending&&saved.statsSent194!==url){
    saved.statsSent194=url;localStorage.setItem(CFG.saveKey,JSON.stringify(saved))
   }
  }catch{}
  remove(row+id)
 }
 function error(reason){
  const tries=Math.min(5,(fail()?.tries||0)+1);
  const until=reason==='quota'?(Math.floor(now()/86400000)+1)*86400000:now()+Math.min(RETRY_CAP,HALF*2**(tries-1));
  put(slot+'fail',JSON.stringify({reason,tries,until:until+Math.floor(Math.random()*180000)}))
 }
 async function query(body,manual){
  const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),15000);
  try{
   const r=await fetch(url+'/v3'+(manual?'?fresh=1':''),{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',...(body?{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body)}:{})});
   if(r.status===404)throw Error('old');
   if(!r.ok){
    const msg=await r.text();
    throw Error(/"error"\s*:\s*"quota"|(?:error|code)\s*[: ]?\s*1027\b/i.test(msg)?'quota':'offline')
   }
   const v=await r.json();if(v?.api!==3)throw Error('old');return v
  }finally{clearTimeout(timeout)}
 }
 function nextRefresh(){
  const v=cached()
  if(!v)return 0
  const due=Number(read(slot+'due')||0)
  return due>v.at+INTERVAL+600000?v.at+INTERVAL:due
 }
 function watching(){return live||Array.from(redraw.keys()).some(el=>el.isConnected)}
 async function run({show=false,manual=false,flush=false,trial=false}){
  if(!enabled||(!manual&&now()<(fail()?.until||0)))return;
  const before=cached(),refresh=manual||!!fail()||(!before||now()>=nextRefresh())&&(show||flush);
  const pending=trial?[]:keys().slice(0,12).map(load).filter(Boolean);
  const due=Number(read(slot+'dirty'));
  const player=trial?null:due&&(flush||pending.length||now()>=due)?delta():null;
  const packet=pending.length||player?{player,lives:pending,refresh}:null;
  if(!refresh&&!packet)return;
  try{
   const data=await query(packet,manual);
   if(packet){
    if(player){
     if(data.player!==player.id)throw Error('receipt');
     put(sent,JSON.stringify([player.id,[...new Set([...(previous()||[]),...player.badges])].sort()]));
     if(delta())put(slot+'dirty',String(now()+HALF))
    }
    for(const v of pending){
     if(!data.accepted?.includes(v.life))throw Error('receipt');
     noteSent(v.life)
    }
   }
   if(refresh){
    if(!good(data.snapshot))throw Error(data.error||'data');
    const snap=data.snapshot;
    if(before&&(snap.at<before.at||snap.lives.total<before.lives.total||Object.entries(before.lives.counts).some(([id,n])=>n>0&&!(snap.lives.counts[id]>=n))))throw Error('stale');
    if(Object.values(snap.lives.counts).some(n=>!Number.isSafeInteger(n)||n<0||n>snap.lives.total))throw Error('invalid');
    put(slot+'cache',JSON.stringify(snap));
    put(slot+'due',String(now()+INTERVAL))
   }
   remove(slot+'fail')
  }catch(e){error(e.message==='quota'?'quota':e.message==='old'?'old':'offline')}
 }
 function schedule(){
  clearTimeout(timer);
  const queued=keys().length,deadline=Number(read(slot+'dirty')),retry=fail()?.until;
  const poll=watching()&&cached()?nextRefresh():Infinity
  const at=retry||Math.min(queued?now()+5000:Infinity,deadline||Infinity,poll)
  if(!Number.isFinite(at))return
  timer=setTimeout(resume,Math.max(1000,at-now()))
 }
 function sync(options={}){
  if(!enabled)return Promise.resolve();
  if(flight){
   if(!options.trial&&(options.flush||options.show))plan={...plan,...options,show:plan?.show||options.show,flush:plan?.flush||options.flush};
   return flight
  }
  flight=(async()=>{
   let next=options;
   do{plan=null;await run(next);next=plan}while(next)
  })().catch(()=>error('offline')).finally(()=>{flight=null;schedule();for(const [el,fn] of redraw){if(el.isConnected)fn();else redraw.delete(el)}});
  return flight
 }
 function played(changed){
  if(!enabled)return;
  if(!live||changed){live=true;dirty();schedule()}
 }
 function resume(){
  if(!enabled||document.hidden)return;
  const show=!!fail()||(live&&!cached()&&!!read(slot+'dirty'))||!!(watching()&&cached()&&now()>=nextRefresh())
  if(show||keys().length||read(slot+'dirty'))sync({show,trial:!live&&!keys().length&&!read(slot+'dirty')})
  else schedule()
 }
 if(enabled&&typeof document!=='undefined'&&document.addEventListener&&window.addEventListener){
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('online',resume);
  window.addEventListener('pageshow',resume);
  queueMicrotask(resume)
 }
 async function admin(root,manual=false){
  const el=root?.querySelector?.('[data-admin102]');if(!el)return;
  const n=++adminSeq;
  function draw(){
   if(n!==adminSeq||!el.isConnected)return;
   const v=cached(),p=delta();
   const lines=['累計プレイブラウザ数　'+(v?v.players.total.toLocaleString('ja-JP'):'—'),'終幕を迎えた人生　'+(v?v.lives.total.toLocaleString('ja-JP'):'—'),
   (!enabled?'集計先未設定':flight?'通信中':fail()?'':'前回の通信成功　')+statusText(v),
   '未送信　人生 '+keys().length+'件 ／ 実績 '+(p?.badges.length||0)+'件'+(p&&!previous()?'（ブラウザ登録待ち）':'')];
   if(fail())lines.push('次回の再試行　'+when(fail().until)+' 以降');
   el.style.whiteSpace='pre-line';el.textContent=lines.join('\n')
  }
  redraw.set(el,draw);const job=sync({show:true,manual,trial:true});draw();await job;draw()
 }
 async function fill(root,t,trial,byPlayer=false){
  if(!enabled||!root?.querySelector)return;
  const note=root.querySelector('[data-note194]');if(!note)return;
  const lives=root.querySelector('[data-lives102]'),token={};views.set(root,token);
  if(!trial&&!byPlayer)record(t);
  function draw(){
   if(views.get(root)!==token||!note.isConnected)return;
   const v=cached();
   note.textContent='終幕を迎えた全人生での達成率'+'　'+statusText(v);
   if(lives){
    if(!v)lives.textContent=fail()?'審神者の人生の累計は、現在取得できません。':'審神者の人生を集計中…';
    else{
     lives.innerHTML='<div>これまでに刻まれた審神者の人生</div><div style="font-size:1.15em;margin:.25em 0">累計 <strong style="font-size:1.32em;color:inherit;font-variant-numeric:tabular-nums">'+v.lives.total.toLocaleString('ja-JP')+'</strong> 回</div><small></small>';
     lives.querySelector('small').textContent=statusText(v)
    }
   }
   if(!v){if(fail())for(const e of root.querySelectorAll('[data-rate194]'))e.textContent='集計待ち';return}
   for(const el of root.querySelectorAll('[data-rate194]')){
    const browser=false,data=v.lives;
    const n=data.counts[el.dataset.rate194]??0;
    if(!data.total||!Number.isSafeInteger(n)||n<0||n>data.total){el.textContent='集計待ち';continue}
    const percent=(100*n/data.total).toFixed(1);
    el.textContent=n&&percent==='0.0'?'<0.1%':n<data.total&&percent==='100.0'?'>99.9%':percent+'%';
    el.title=browser?'ブラウザ別の解除率':n+' / '+data.total+' 人生'
   }
  }
  redraw.set(note,draw);draw();await sync({show:true,trial,flush:!!t?.ending&&!trial});
  if(!trial&&done.has(t?.life194))t.statsSent194=url;
  draw()
 }
 return {footer,admin,played,status,badge,entries,fill,eligible}
})();
