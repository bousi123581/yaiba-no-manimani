window.LifeStats=(()=>{
 const url=String(window.YAIBA_STATS_URL||'').trim().replace(/\/+$/,'');
 const enabled=/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(url);
 const consent=CFG.saveKey+'-stats194:'+url;
 const active=()=>{try{return localStorage.getItem(consent)==='yes'}catch{return false}};
 const eligible=id=>id!=='reading:all'&&!id.startsWith('read:');
 let sending=null,last=null,cache=null,stamp=0,view=0;
 const badge=id=>enabled&&eligible(id)?'<span class="rate194" data-rate194="'+id+'"></span>':'';
 function status(){return enabled?'<section class="stats194"><div data-note194 aria-live="polite">全体の実績を確認中…</div><details><summary>集計のしくみ・参加設定</summary>参加した人生のうち終幕に達した回数を母数に、各実績を達成した割合を表示します。参加すると、この人生と今後の終幕で、人生ごとのランダムな番号と実績IDのみを送信します。名前や日誌は送りません。表示のための取得を含め、通信は集計先を経由します。参加停止後も集計済みの件数は残ります。<br><button data-act="optStats194">'+(active()?'今後の送信を停止する':'この端末で集計に参加する')+'</button></details></section>':''}
 function toggle(){try{localStorage.setItem(consent,active()?'no':'yes');return true}catch{return false}}
 function entries(t){const unlocked=new Set(Array.isArray(t.earned194)?t.earned194:[]);return achievementCatalog().filter(a=>eligible(a.id)&&(unlocked.has(a.id)||a.test(t)))}
 async function query(packet){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),8000);
  try{
   const r=await fetch(url+'/v1',{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store',...(packet?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(packet)}:{})});
   if(!r.ok)throw Error('stats');
   const v=await r.json();if(!Number.isSafeInteger(v.total)||v.total<0||!v.counts)throw Error('data');return v
  }finally{clearTimeout(timer)}
 }
 async function fill(root,t,trial){
  if(!enabled||!root)return;
  const note=root.querySelector('[data-note194]');if(!note)return;
  const current=++view;
  const submit=!!(t?.ending&&t.life194&&active()&&!trial&&t.statsSent194!==url);
  try{
   if(submit){
    const key=t.life194;
    if(!sending||last!==key){
     last=key;
     const p=query({life:key,badges:entries(t).map(a=>a.id)}).then(data=>{
      t.statsSent194=url;
      try{const raw=JSON.parse(localStorage.getItem(CFG.saveKey));if(raw?.life194===key&&raw.ending){raw.statsSent194=url;localStorage.setItem(CFG.saveKey,JSON.stringify(raw))}}catch{}
      return data
     }).finally(()=>{if(last===key)sending=null});
     sending=p
    }
   }
   const data=await (sending||(cache&&Date.now()-stamp<60000?cache:query(null)));
   if(current!==view||!note.isConnected)return;
   if(cache!==data)stamp=Date.now();cache=data;
   note.textContent='全体の達成率　集計対象 '+data.total.toLocaleString('ja-JP')+' 人生'+(trial?'（試遊は集計外）':t&&!t.life194?'（旧版の人生は集計外）':'');
   if(!data.total)return;
   for(const el of root.querySelectorAll('[data-rate194]')){
    const n=data.counts[el.dataset.rate194]??0;
    if(!Number.isSafeInteger(n)||n<0||n>data.total)continue;
    let v=(100*n/data.total).toFixed(1);
    el.textContent=n&&v==='0.0'?'<0.1%':n<data.total&&v==='100.0'?'>99.9%':v+'%';
    el.title=n+' / '+data.total+' 人生'
   }
  }catch{if(current===view)note.textContent='全体の達成率を取得できませんでした。ゲームはそのまま遊べます。'}
 }
 return {status,badge,toggle,entries,fill,eligible}
})();
