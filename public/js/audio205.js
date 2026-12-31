/* Settings are per browser, independent of a life or trial save. */
window.Sound205=(()=>{
 const music={sakura:'タイトル · 桜のまにまに',hajimari:'就任前 · はじまりの窓',engawa_v2:'本丸 · 縁側の日だまり',tabiji:'出陣・遠征 · いざ、遠き日へ',raid:'本丸襲撃 · 門を守れ',shadow:'監査・謀反 · 襖の向こう',koi:'恋刀 · 花のほころび',chugi_v2:'忠臣 · 傍らに立つ',tsuki:'霊力供給 · 月のしずく',kakure:'神隠し · 帰らずの宵',hanabira:'人生の記録 · 花びらを数えて'};
 const effects={suzu:'決定',washi:'和紙をめくる',brush:'日誌に記す',forge:'鍛刀',appear:'顕現',battou:'抜刀',clash:'戦闘',message:'入電',bond:'絆の深まり',vanish:'神隠しの鈴',slash_v2:'運命の札'};
 const key='yaiba.sound.1', cache=new Map(),playing=new Set(),seen=new WeakMap();
 let lastBrush=-2000,lastCue=-2000;
 let prefs={on:null,bgm:32,se:45},ctx,bg,fx,track,desired='',seq=0,stamp=0,read,queued=false,view='',mail=false,trial=false,preview='',lastLife,prev='',lastLog,blocked=false;
 try{const a=JSON.parse(localStorage.getItem(key));if(typeof a?.on==='boolean'&&[a.bgm,a.se].every(v=>Number.isFinite(v)&&v>=0&&v<=100))prefs=a}catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}};
 function notice(msg){const out=document.getElementById('audioStatus');if(out)out.textContent=msg;else if(!blocked){blocked=true;let t=document.getElementById('toast');if(t){t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3000)}}}
 const url=id=>'assets/audio/'+id+'.mp3';
 let direct=false,started=false;
 const fallback=new Set();
 function levels(){
  if(track?.audio)track.audio.volume=prefs.bgm/100;
  for(const a of playing)if(a.pause)a.volume=prefs.se/100;
  if(ctx&&bg&&fx)for(const [node,k] of [[bg,'bgm'],[fx,'se']])node.gain.setTargetAtTime(prefs.on?prefs[k]/100:0,ctx.currentTime,.015)
 }
 function playFile(id,isMusic){
  const a=new Audio(url(id));
  a.loop=isMusic&&!preview;a.volume=prefs[isMusic?'bgm':'se']/100;
  if(isMusic)track={id,audio:a};else playing.add(a);
  const done=failed=>{
   if(isMusic){if(track?.audio!==a)return;track=null}
   else if(!playing.delete(a))return;
   if(preview===id)sample('');
   if(failed)notice('再生できませんでした。設定の「音を確認する」をお試しください。')
  };
  a.onended=()=>done(false);a.onerror=()=>done(true);
  a.play()?.catch(()=>done(true))
 }
 function unlock(){
  if(!prefs.on||document.hidden)return;
  started=true;
  if(ctx?.state==='closed'){stopMusic();stopFx();ctx=null;cache.clear()}
  if(location.protocol==='file:'||!(window.AudioContext||window.webkitAudioContext))direct=true;
  if(!direct){
   try{
    if(!ctx){
     ctx=new (window.AudioContext||window.webkitAudioContext)();
     bg=ctx.createGain();fx=ctx.createGain();bg.connect(ctx.destination);fx.connect(ctx.destination);levels();
    }
    if(ctx.state!=='running'){
     const current=ctx;
     current.resume().then(()=>{if(current===ctx&&current.state==='running')change(desired)}).catch(()=>notice('画面をタップすると音声が再開します。'))
    }
   }catch{direct=true}
  }
  if(desired&&!track)change(desired)
 }
 function pauseAudio(){
  stopFx();stopMusic();
  if(ctx&&ctx.state!=='closed')ctx.suspend().catch(()=>{})
 }
 function resumeAudio(){if(started)unlock();queue()}
 async function buffer(id){
  if(!cache.has(id)){
   if(music[id]){const old=[...cache.keys()].filter(k=>music[k]);while(old.length>=2)cache.delete(old.shift())}
   let promise=fetch(url(id)).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(b=>new Promise((ok,fail)=>ctx.decodeAudioData(b,ok,fail))).catch(()=>{cache.delete(id);fallback.add(id);return null});
   cache.set(id,promise)
  }return cache.get(id)
 }
 function stopMusic(seconds=0){
  seq++;if(!track)return;
  if(track.audio){track.audio.pause();track=null;return}
  let {source,gain}=track;track=null;const t=ctx.currentTime;
  gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(gain.gain.value,t);gain.gain.linearRampToValueAtTime(0,t+seconds);if(source.buffer)source.stop(t+seconds+.01)
 }
 function stopFx(){stamp++;for(let s of playing)s.pause?s.pause():s.stop();playing.clear()}
 async function change(id){
  desired=id;
  if(!started||!prefs.on||document.hidden||!prefs.bgm||!id){stopMusic();return}
  if(track?.id===id)return;
  stopMusic(.55);if(direct||fallback.has(id))return playFile(id,true);const ticket=seq;track={id,source:ctx.createBufferSource(),gain:ctx.createGain()};
  const {source,gain}=track;
  const data=await buffer(id);
  if(ticket!==seq)return;
  if(!data){track=null;return playFile(id,true)}
  source.buffer=data;source.loop=!preview;source.connect(gain);gain.connect(bg);
  gain.gain.value=0;gain.gain.linearRampToValueAtTime(1,ctx.currentTime+.42);
  source.onended=()=>{source.disconnect();gain.disconnect();if(ticket===seq){track=null;if(preview===id)sample('')}};
  source.start()
 }
 async function effect(id,solo=false){
  if(!started||!prefs.on||!prefs.se||document.hidden||(!solo&&(trial||!desired)))return;
  if(!solo&&id==='brush'&&performance.now()-lastBrush<1800)return;
  if(id==='brush')lastBrush=performance.now();
  if(id!=='suzu')lastCue=performance.now();
  if(direct||fallback.has(id))return playFile(id,false);
  const token=stamp,time=performance.now(),data=await buffer(id);
  if(token!==stamp||document.hidden||((!solo||id==='slash_v2'&&!trial)&&performance.now()-time>650))return;
  if(!data)return playFile(id,false);
  let src=ctx.createBufferSource();src.buffer=data;src.connect(fx);playing.add(src);src.onended=()=>{playing.delete(src);src.disconnect();if(solo&&preview===id&&token===stamp)sample('')};src.start()
 }
 function once(p,key){
  if(!p)return false;
  let set=seen.get(p);if(!set)seen.set(p,set=new Set());if(set.has(key))return false;set.add(key);return true
 }
 function scene(s,title,p){
  if(view)return view;
  if(title||!s)return 'sakura';
  if(s.ending)return ({kamikakushi:'kakure',hundred:'koi',audit:'shadow',distrust:'shadow',crisis:'',escape:'shadow'})[s.ending.key]??'hanabira';
  if(s.pending?.type==='farewell')return '';
  if(p?.attack||p?.raidRecovered)return 'raid';
  if(p?.supply)return 'tsuki';
  if(p?.loyal174||p?.loyal169)return 'chugi_v2';
  if(p?.type==='result'&&s===lastLife&&prev!=='sakura')return prev;
  if(p?.type==='mission'&&p.id!=='report')return 'tabiji';
  if(p?.type==='appeal190'&&p.stage===2)return 'engawa_v2';
  return ({revolt190:'shadow',appeal190:'shadow',audit191:'shadow',last191:'hanabira',relationship:'chugi_v2',romanceStory:'koi',spring:'koi',veil:'kakure',trueName:'koi',resonance:'tsuki',journey:'tabiji',sortieOffer:'tabiji'})[p?.type]||(s.appointed==null||s.phase==='exile'?'hajimari':'engawa_v2')
 }
 function refresh(){
  queued=false;if(!read||trial)return;
  const [s,title,visible]=read(),p=visible&&!title?s?.pending:null, id=scene(s,title,p);
  if(lastLife!==s||title){lastLog=s?.logs?.length;lastLife=s}
  const newLog=(s?.logs?.length||0)>lastLog;lastLog=s?.logs?.length||0;
  prev=id;change(id);
  if(p?.type==='farewell'){if(p.answer==null&&once(p,'slash')){stopFx();effect('slash_v2',true)}return}
  if(!id||title)return;
  if(ctx&&!direct&&prefs.on&&prefs.se&&id==='raid')buffer('slash_v2');
  let sound='';
  if(mail&&once(p,'mail'+p.stage))sound='message';
  else if((p?.summonedId||p?.stage==='dropReveal')&&once(p,'appear'))sound='appear';
  else if(p?.type==='journey'){
   if(p.stage==='before'&&once(p,'go'))sound='battou';
   if(p.stage==='during'&&p.game?.deck?.[p.game.index]?.battle&&once(p,'hit'+p.game.index))sound='clash'
  }else if(p?.attack&&p.puzzle?.drawn?.length&&once(p,'raid'+p.puzzle.drawn.length))sound='clash';
  else if(p?.type==='veil'&&p.part===2&&once(p,'veil'))sound='vanish';
  else if(p?.type==='relationship'&&once(p,'story'))sound='bond';
  else if(p?.type==='result'&&once(p,'result'))sound='brush';
  else if(p&&once(p,'page'))sound='washi';
  else if(!p&&newLog&&!s?.ending)sound='brush';
  if(sound)effect(sound)
 }
 function queue(){if(!queued){queued=true;queueMicrotask(refresh)}}
 function modal(kind='',html=''){
  if(trial&&kind!=='audio205'){trial=false;preview='';stopFx();stopMusic()}
  view=kind==='novel'?'koi':html.includes('忠臣ルート（試し読み')?'chugi_v2':'';
  mail=html.includes('missive194')||html.includes('dispatch200 lvl')&&!html.includes('lvl18');queue()
 }
 function controls(){
  const slider=(k,l)=>'<label>'+l+' <input type="range" min="0" max="100" data-vol="'+k+'" value="'+prefs[k]+'"><output>'+prefs[k]+'%</output></label>';
  return '<section class="sound205"><label><input id="soundEnabled" type="checkbox" '+(prefs.on?'checked':'')+'> 音声を再生する</label>'+slider('bgm','BGM')+slider('se','効果音')+(trial?'':'<button type="button" class="wide" id="soundTest205">音を確認する</button>')+'<small id="audioStatus" role="status"></small></section>'
 }
 function sample(id){
  stopFx();stopMusic();desired='';preview=id;
  const out=document.getElementById('audioStatus');
  if(out)out.textContent=id?'試聴中　'+(music[id]||effects[id]):'停止中';
  if(!id){desired='';return}
  if(!prefs.on||!prefs[music[id]?'bgm':'se']){preview='';notice('音声をオンにして音量を上げてください。');return}
  if(music[id])change(id);else effect(id,true)
 }
 function library(){
  trial=true;sample('');
  const list=obj=>Object.entries(obj).map(([id,t])=>'<button data-sample="'+id+'">▶　'+t+'</button>').join('');
  return controls()+'<button class="wide" data-sample="">■　停止</button><div class="listen205"><h3>BGM</h3>'+list(music)+'<h3>効果音</h3>'+list(effects)+'</div>'
 }
 function set(on){prefs.on=on;save();if(!on){stopMusic();stopFx();desired='';levels();return}unlock();levels();queue()}
 function init(get){
  read=get;
  for(const k of ['pointerdown','touchend','keydown','click'])document.addEventListener(k,unlock,true);
  document.addEventListener('input',e=>{
   let el=e.target,k=el.dataset.vol;
   if(el.id==='soundEnabled'){set(el.checked);if(trial)sample('');else if(el.checked)effect('suzu',true);return}
   if(k!=='se'&&k!=='bgm')return;
   prefs[k]=Number(el.value);el.nextElementSibling.textContent=el.value+'%';save();levels();if(k==='bgm')change(desired)
  });
  document.addEventListener('change',e=>{if(e.target.dataset.vol==='se')effect('suzu',true)});
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   if(b.id==='soundTest205'){
    if(!prefs.on)return notice('「音声を再生する」にチェックを入れてください。');
    if(!prefs.bgm&&!prefs.se)return notice('BGMか効果音の音量を上げてください。');
    stopMusic();stopFx();
    if(ctx&&ctx.state!=='running'){const old=ctx;ctx=null;cache.clear();direct=true;if(old.state!=='closed')old.close().catch(()=>{})}
    unlock();queue();
    notice(prefs.se?'鈴の音を鳴らします。':'BGMを再開します。');
    if(prefs.se)effect('suzu',true);else if(!desired)notice('この場面ではBGMが流れません。効果音の音量を上げてお試しください。');return
   }
   if(b.dataset.sample!=null){sample(b.dataset.sample);return}
   if(trial||!prefs.on||!desired||['lastReply','raidDefense','audio205'].includes(b.dataset.act))return;
   if(b.dataset.act==='novelFocus')effect('bond');else if(b.dataset.act&&b.id!=='holdForge'){const mark=performance.now();setTimeout(()=>{if(lastCue<mark)effect('suzu')},28)}
  },true);
  document.addEventListener('visibilitychange',()=>document.hidden?pauseAudio():resumeAudio());
  window.addEventListener('pagehide',pauseAudio);
  window.addEventListener('pageshow',resumeAudio);
  window.addEventListener('focus',resumeAudio);
  queue();
  if(prefs.on!==null)return;
  const ask=document.createElement('dialog');ask.id='ask205';ask.setAttribute('aria-labelledby','askTitle205');
  ask.innerHTML='<small>刃のまにまに</small><h2 id="askTitle205">音声を再生しますか？</h2><p>音楽と効果音の音量は、あとから設定で調整できます。</p><button class="primary wide">音ありで始める</button><button class="wide">音なしで始める</button>';
  document.body.append(ask);
  function choose(on){ask.close();ask.remove();set(on)}
  ask.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>choose(i===0));ask.oncancel=e=>{e.preventDefault();choose(false)};ask.showModal()
 }
 return {init,controls,library,modal,queue,effect}
})();
