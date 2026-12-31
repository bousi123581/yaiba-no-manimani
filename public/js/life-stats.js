window.LifeStats=(()=>{
 const url=String(window.YAIBA_STATS_URL||'').trim().replace(/\/+$/,'');
 const enabled=/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(url);
 const consent=CFG.saveKey+'-stats194:'+url;
 const active=()=>{try{return localStorage.getItem(consent)==='yes'}catch{return false}};
 const eligible=id=>id!=='reading:all'&&!id.startsWith('read:');
 let sending=null,last=null,cache=null,stamp=0,views=new WeakMap();
 const playerKey=consent+':player',opt=consent+':participate',sent=consent+':sent';
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const joined=()=>get(opt)==='yes';
 let hasPlay=false,inflight=null,nextTry=0,adminSeq=0;
 const badge=(id,byPlayer=false)=>enabled&&(eligible(id)||byPlayer)?'<span class="rate194" style="display:block;margin:0" data-rate194="'+id+'">—</span>':'';
 function status(byPlayer=false){
  if(!enabled)return '';
  const summary=byPlayer?'全体の解除率　集計参加ブラウザのうち、一度でも解除した割合です。':'全体の達成率　集計に参加し、終幕を迎えた人生のうち、今回の実績を達成した割合です。';
  return '<section class="stats194"><strong data-note194 aria-live="polite">集計を確認中…</strong><p>'+summary+'</p><details><summary>集計のしくみ・参加設定（'+(joined()?'参加中':active()?'人生のみ参加中':'未参加')+'）</summary><p>参加は任意です。プレイ開始後にブラウザごとのランダムなIDと保存済みの解除実績IDを送り、新しい解除を反映します。終幕では人生ごとの別のIDとその人生の実績IDも送ります。審神者名や日誌は送りません。</p><p>ブラウザの変更や保存データの消去で別に数えられることがあります。停止後も集計済みの記録は残ります。集計先には通信時の接続情報が伝わります。</p>'+
   (joined()?'':'<button class="wide" data-act="optStats194" data-arg="yes">このブラウザで集計に参加する</button>')+
   (joined()||active()?'<button class="wide" data-act="optStats194" data-arg="no">今後の送信を停止する</button>':'')+'</details></section>'
 }
 function toggle(value){
  if(!['yes','no'].includes(value))return false;
  try{localStorage.setItem(opt,value);localStorage.setItem(consent,value);nextTry=0;cache=null;if(value==='yes')syncPlayer();return true}catch{return false}
 }
 function invite(){
  if(!enabled||get(opt)||get(consent))return '';
  return '<label class="check"><input type="checkbox" id="invite102">実績の集計に参加する（任意）</label><small class="hint">参加すると、ブラウザごとのランダムなIDと過去を含む解除実績ID、終幕では人生ごとのIDと達成実績IDを送信します。実績一覧から停止できます。集計済みの記録は残ります。</small>'
 }
 function played(changed){
  const first=!hasPlay;hasPlay=true;
  if(enabled&&joined()&&(first||changed||nextTry))syncPlayer()
 }
 function syncPlayer(){
  if(!enabled||!joined()||Date.now()<nextTry)return null;
  if(inflight)return inflight;
  try{
   if(!hasPlay&&!get(CFG.saveKey)&&!get(playerKey))return null;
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
  el.textContent='累計参加ブラウザ数　'+fmt(0)+'　／　終幕を迎えた人生　'+fmt(1)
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
  const lives=byPlayer?null:root.querySelector('[data-lives102]');
  function displayTotal(n){
   if(!lives)return;
   const total=n.toLocaleString('ja-JP');
   lives.innerHTML='<div>これまでに刻まれた審神者の人生</div><div style="font-size:1.15em;margin:.25em 0">累計 <strong style="font-size:1.32em;color:inherit;font-variant-numeric:tabular-nums">'+total+'</strong> 回</div><small style="color:inherit">集計に参加し、終幕を迎えたすべての人生</small>';
  }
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
   const data=byPlayer?((!trial&&await syncPlayer())||await query(null,true)):await (sending||(cache&&Date.now()-stamp<60000?cache:query(null)));
   if(current!==views.get(root)||!note.isConnected)return;
   if(!byPlayer){if(cache!==data)stamp=Date.now();cache=data}
   note.textContent=(byPlayer?'ブラウザ別':'人生別')+(data.total?'　集計結果':'　集計開始を待っています')+(trial?'（試遊は集計外）':t&&!t.life194?'（旧版の人生は集計外）':joined()&&Date.now()<nextTry?'（送信は次回再試行）':'');
   displayTotal(data.total);if(!data.total)return;
   for(const el of root.querySelectorAll('[data-rate194]')){
    const n=data.counts[el.dataset.rate194]??0;
    if(!Number.isSafeInteger(n)||n<0||n>data.total)continue;
    let v=(100*n/data.total).toFixed(1);
    el.textContent=n&&v==='0.0'?'<0.1%':n<data.total&&v==='100.0'?'>99.9%':v+'%';
    el.title=byPlayer?'参加ブラウザの解除率':n+' / '+data.total+' 人生'
   }
  }catch{if(current===views.get(root)){
    note.textContent='集計を取得できませんでした。ゲームはそのまま遊べます。';
    if(lives)lives.textContent='審神者の人生の累計は、現在取得できません。'
   }}
 }
 return {invite,admin,played,status,badge,toggle,entries,fill,eligible}
})();
