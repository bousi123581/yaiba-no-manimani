window.LifeStats=(()=>{
 const url=String(window.YAIBA_STATS_URL||'').trim().replace(/\/+$/,'');
 const enabled=/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(url);
 const prefix=CFG.saveKey+'-stats194:'+url;
 const eligible=id=>id!=='reading:all'&&!id.startsWith('read:');
 let sending=null,last=null,views=new WeakMap();
 const playerKey=prefix+':player',sent=prefix+':sent';
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
 let hasPlay=false,inflight=null,nextTry=0,adminSeq=0;
 const badge=(id,byPlayer=false)=>enabled&&(eligible(id)||byPlayer)?'<span class="rate194" style="display:block;margin:0" data-rate194="'+id+'">—</span>':'';
 function footer(){return enabled?`<div data-lives102 aria-live="polite" style="display:block;position:static;width:auto;margin:1em 0 0;padding:1.35em .25em .65em;border:0;border-top:1px solid currentColor;color:inherit;background:transparent;text-align:center;font:inherit;line-height:1.8">審神者の人生を集計中…</div>`:''}
 function status(byPlayer=false){
  return enabled?'<small data-note194 aria-live="polite">'+(byPlayer?'解除率を確認中…':'達成率を確認中…')+'</small>':''
 }
 function played(changed){
  const first=!hasPlay;hasPlay=true;
  if(enabled&&(first||changed||nextTry))syncPlayer()
 }
 function syncPlayer(){
  if(!enabled||Date.now()<nextTry)return null;
  if(inflight)return inflight;
  try{
   if(!hasPlay)return null;
   let player=get(playerKey);
   if(!player){player=crypto.randomUUID();localStorage.setItem(playerKey,player)}
   const got=Save.achievements(),badges=Object.keys(got).filter(id=>got[id]).sort();
   const signature=JSON.stringify([player,badges]);
   if(get(sent)===signature)return null;
   const safe=new Set(achievementCatalog().map(a=>a.id));
   inflight=query({player,badges:badges.filter(id=>safe.has(id))},true).then(data=>{
    localStorage.setItem(sent,signature);return data
   }).catch(()=>{nextTry=Date.now()+30000;return null}).finally(()=>{inflight=null;if(!nextTry||Date.now()>=nextTry)syncPlayer()});
   return inflight
  }catch{return null}
 }
 async function admin(root){
  const el=root?.querySelector?.('[data-admin102]');if(!el)return;
  const n=++adminSeq;el.textContent='確認中…';
  if(!enabled){el.textContent='集計先が未設定です';return}
  const values=await Promise.allSettled([query(null,true),query(null)]);
  if(n!==adminSeq||!el.isConnected)return;
  const fmt=i=>values[i].status==='fulfilled'?values[i].value.total.toLocaleString('ja-JP'):'取得不可';
  el.textContent='累計プレイブラウザ数　'+fmt(0)+'　／　終幕を迎えた人生　'+fmt(1)
 }
 function entries(t){const unlocked=new Set(Array.isArray(t.earned194)?t.earned194:[]);return achievementCatalog().filter(a=>eligible(a.id)&&(unlocked.has(a.id)||a.test(t)))}
 async function query(packet,byPlayer=false){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),8000);
  try{
   const r=await fetch(url+(byPlayer?'/v2':'/v1'),{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',...(packet?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(packet)}:{})});
   if(!r.ok)throw Error('stats');
   const v=await r.json();if(!Number.isSafeInteger(v.total)||v.total<0||!v.counts)throw Error('data');return v
  }finally{clearTimeout(timer)}
 }
 async function fill(root,t,trial,byPlayer=false){
  if(!root||!root.querySelector)return;
  if(!enabled){const end=root.querySelector('[data-lives102]');if(end)end.hidden=true;return}
  const note=root.querySelector('[data-note194]');if(!note)return;
  const current={};views.set(root,current);
  const lives=root.querySelector('[data-lives102]');
  const currentView=()=>current===views.get(root)&&note.isConnected;
  function displayTotal(n){
   if(!lives||!currentView())return;
   if(n==null){lives.textContent='審神者の人生の累計は、現在取得できません。';return}
   lives.innerHTML='<div>これまでに刻まれた審神者の人生</div><div style="font-size:1.15em;margin:.25em 0">累計 <strong style="font-size:1.32em;color:inherit;font-variant-numeric:tabular-nums">'+n.toLocaleString('ja-JP')+'</strong> 回</div><small style="color:inherit">終幕を迎えた全プレイヤーの人生の合計</small>';
  }
  const lifeRequest=async()=>{
   if(t?.ending&&t.life194&&!trial&&t.statsSent194!==url){
    const key=t.life194;
    if(!sending||last!==key){
     last=key;
     sending=query({life:key,badges:entries(t).map(a=>a.id)}).then(data=>{
      t.statsSent194=url;
      try{const raw=JSON.parse(localStorage.getItem(CFG.saveKey));if(raw?.life194===key&&raw.ending){raw.statsSent194=url;localStorage.setItem(CFG.saveKey,JSON.stringify(raw))}}catch{}
      return data
     }).finally(()=>{if(last===key)sending=null})
    }
   }
   return sending||query(null)
  };
  const totals=lifeRequest();
  const draw=totals.then(v=>displayTotal(v.total),()=>displayTotal(null));
  async function rates(){
   try{
    const data=byPlayer?((!trial&&await syncPlayer())||await query(null,true)):await totals;
    if(!currentView())return;
    note.textContent=(byPlayer?'全体の解除率（ブラウザ別）':'全体の達成率（人生別）')+(data.total?'':'　集計待ち');
if(!data.total)return;
   for(const el of root.querySelectorAll('[data-rate194]')){
    const n=data.counts[el.dataset.rate194]??0;
    if(!Number.isSafeInteger(n)||n<0||n>data.total)continue;
    let v=(100*n/data.total).toFixed(1);
    el.textContent=n&&v==='0.0'?'<0.1%':n<data.total&&v==='100.0'?'>99.9%':v+'%';
    el.title=byPlayer?'ブラウザ別の解除率':n+' / '+data.total+' 人生'
   }
   }catch{if(currentView())note.textContent='割合を取得できませんでした。'}
  }
  await Promise.all([draw,rates()])
 }
 return {footer,admin,played,status,badge,entries,fill,eligible}
})();
