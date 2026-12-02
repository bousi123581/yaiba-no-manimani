/* ゲーム進行・イベント・戦闘の統合。既存UIを保ちながら、後からロードして置き換える。 */
(() => {
 const old={render:render,renderTitle:renderTitle,renderHome:renderHome,renderBook:renderBook,renderActions:renderActions,renderBattleView:renderBattleView,renderInitial:renderInitial,chooseInitial:chooseInitial,firstForge:firstForge,grant:grant,battleStep:battleStep,advanceBattle:advanceBattle,returnBattle:returnBattle,closeModal:closeModal,modalOpen:modalOpen,action:action};
 let timer=null, eventAfter=0, seasonUntil=0,talkMenuNonce=0;
 const missionKinds=["mission","missionSwitch"];
 const hasMissionNotice=()=>!!G&&(G.pendingEvents.some(e=>missionKinds.includes(e.kind))||missionKinds.includes(G.globalFlags.currentEvent?.kind)||!!G.globalFlags.missionNotices?.length);
 const ready=()=>G&&G.phase==="home"&&!BATTLE&&$("modal").hidden&&(["home","actions","journal","book"].includes(view)||hasMissionNotice());
 function restoreMissionNotices(){for(const e of G.globalFlags.missionNotices||[]){if(!G.pendingEvents.some(x=>x.noticeId===e.noticeId)&&G.globalFlags.currentEvent?.noticeId!==e.noticeId)G.pendingEvents.unshift({...e});}}
 // 自動イベントの唯一のタイマー。行動終了・モーダル終了の遅い方を基準にする。
 function deferEvents(delay=REBUILD.eventDelayMs){eventAfter=Math.max(eventAfter,Date.now()+delay);scheduleDrain();}
 function scheduleDrain(){if(timer!==null)clearTimeout(timer);if(!ready())return;const game=G;timer=setTimeout(()=>{timer=null;if(G===game)drain();},Math.max(0,eventAfter-Date.now(),seasonUntil-Date.now()));}
 function locked(){return !!(G?.globalFlags?.currentEvent)||Date.now()<seasonUntil;}
 const text=safeText;
 const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
 function count(id){G.eventCounts[id]=(G.eventCounts[id]||0)+1;}
 function log(who,txt,category="日常"){entry(who,txt);G.logs[0].category=category;}
 function mood(delta){G.white=clamp(100-(G.black||0)+delta);G.black=100-G.white;}
 function adj(){return sword(G.adjutant);}
 function queue(event){if(missionKinds.includes(event.kind)){event.noticeId??=`${event.kind}:${event.cycle??G.missionCycle}`;const notices=G.globalFlags.missionNotices??=[];if(!notices.some(e=>e.noticeId===event.noticeId))notices.push({...event});}G.pendingEvents.push(event);}
 function queueMilestones(){for(const o of G.owned){for(const threshold of REBUILD.thresholds){const key="milestone:"+o.id+":"+threshold;if(o.aff>=threshold&&!o.milestones.includes(threshold)&&!(G.globalFlags.currentEvent?.kind==="milestone"&&G.globalFlags.currentEvent.id===o.id&&G.globalFlags.currentEvent.threshold===threshold)&&!G.pendingEvents.some(e=>e.key===key)){queue({kind:"milestone",key,id:o.id,threshold});}}}}
 // 発生できる選択肢を持つルールだけを抽選。クールダウンは保存済みの行動数で判定。
 function validChoices(choices){return Array.isArray(choices)?choices.filter(x=>x&&typeof x.label==="string"&&x.label.trim()):[];}
 function eligibleRules(o){const d=REBUILD_CHARACTERS[o.id];return [...(Array.isArray(d?.eventRules)?d.eventRules:[]),...personalityRules(sword(o.id),o)].filter(r=>{if(!r||!validChoices(r.choices).length)return false;const n=o.flags?.[r.id];return r.repeat==="once"?!n:r.repeat==="cooldown"?!n||G.turns-n.turn>=r.cooldown:true;});}
 function eventKinds(o){const result=[];if(eligibleRules(o).length||G.age<=15)result.push("talk","autonomous");if(G.owned.length>=2)result.push("group");return result;}
 function unreadKinds(o){const kinds=[];if(eligibleRules(o).some(r=>!o.flags?.[r.id]))kinds.push("talk","autonomous");const seen=Array.isArray(G.globalFlags.seenPairScenes)?G.globalFlags.seenPairScenes:[];if(G.owned.length>=2&&(PAIR_TALKS.some(r=>r.pair?.includes(o.id)&&r.pair.every(id=>owned(id))&&validChoices(r.choices).length&&!seen.includes(r.id))||(!PAIR_TALKS.some(r=>r.pair?.includes(o.id)&&r.pair.every(id=>owned(id))&&validChoices(r.choices).length)&&GENERIC_PAIR_TALKS.some(r=>validChoices(r.choices).length&&!seen.includes(r.id)))))kinds.push("group");return kinds;}
 function chooseMember(all){const weights=all.map(o=>1+o.aff/30+(o.id===G.adjutant?1:0)+(o.id===G.initialSword||o.id===G.initialForge?2:0)-(o.fatigue/100)-(G.globalFlags.lastEventMember===o.id?0.8:0));let n=Math.random()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<all.length;i++){n-=weights[i];if(n<=0)return all[i];}return all[0];}
 function scheduleAction(){
  if(!G||G.phase!=="home"||G.globalFlags.devSandbox)return;
  queueMilestones();
  if(G.owned.length && G.globalFlags.lastDutyInviteCycle!==G.missionCycle && (Math.random()<REBUILD.dutyInviteChance || (G.season==="冬" && G.actions===0))){
   const task=pick(DUTY_EVENTS.filter(validDutyEvent));if(task){G.globalFlags.lastDutyInviteCycle=G.missionCycle;queue({kind:"dutyInvite",id:pick(G.owned).id,taskId:task.id});}
  }
  const elapsed=G.turns-(G.globalFlags.lastFreeTurn??-3);
  if(G.owned.length&&elapsed>=REBUILD.eventCooldown){
   const due=G.globalFlags.lastFreeYear!==G.year;
   if(due||Math.random()<REBUILD.eventChance){
    const candidates=G.owned.filter(o=>eventKinds(o).length);
    if(candidates.length){const unread=candidates.filter(o=>unreadKinds(o).length);const o=chooseMember(unread.length?unread:candidates),kind=pick(unread.length?unreadKinds(o):eventKinds(o));queue({kind,id:o.id});G.globalFlags.lastEventMember=o.id;G.globalFlags.lastFreeYear=G.year;G.globalFlags.lastFreeTurn=G.turns;}
   }
  }
  const chance=(REBUILD.assaultChance[G.rank?.r]||.01)*(1+Math.min(G.year,80)/50)*(1+G.black/100);
  if(G.turns>2&&Math.random()<chance&&!G.pendingEvents.some(e=>e.kind==="assault"))queue({kind:"assault"});
 }
 // 行動を一度だけ消費。季節進行とイベントは操作完了後に処理する。
 window.consume=()=>{
  if(!G||G.phase!=="home"||G.actions<=0||locked())return;
  G.actions--;G.dayAction++;G.turns++;const category=G.globalFlags.actionCategory||"会話";G.actionCounts[category]=(G.actionCounts[category]||0)+1;delete G.globalFlags.actionCategory;
  let neglected=false;for(const o of G.owned){if(o.hp<50||o.fatigue>=70){o.aff=clamp(o.aff-1);o.trust=o.aff;neglected=true;}}if(neglected)mood(-1);
  scheduleAction();StudioRuntime.schedule("action",category);save();deferEvents();
 };
 // 自動イベントの入口は consume / advanceSeason / drain のみ。
 function drain(){
  if(!ready())return;
  if(Date.now()<Math.max(eventAfter,seasonUntil)){scheduleDrain();return;}
  if(G.globalFlags.currentEvent){displayEvent(G.globalFlags.currentEvent);return;}
  if(G.health<=0||G.age>=G.deathAge){finishLife("本丸での務めを終えた。");return;}
  restoreMissionNotices();
  if(G.pendingEvents.length){
   const order={assault:0,mission:-1,missionSwitch:-1,milestone:2,cold:2,anniversary:2,growth:2,lifeStage:2,ageMemory:2,dutyInvite:3,talk:3,autonomous:3,group:3};
   G.pendingEvents.sort((a,b)=>(order[a.kind]??5)-(order[b.kind]??5));
   const event=G.pendingEvents.shift();G.globalFlags.currentEvent=event;save();displayEvent(event);return;
  }
  if(G.actions<=0)advanceSeason();
 }
 window.closeModal=function(...args){
  const e=G?.globalFlags?.currentEvent;
  // 複数段階イベントは結果画面まで閉じない。背景タップでも進行を飛ばさない。
  if(e&&((["assault","cold","mission","missionSwitch","milestone","dutyInvite","lifeStage","ageMemory","studio"].includes(e.kind)&&e.stage!=="result")||e.stage==="followup"))return;
  if(G){if(e?.noticeId&&missionKinds.includes(e.kind))G.globalFlags.missionNotices=(G.globalFlags.missionNotices||[]).filter(x=>x.noticeId!==e.noticeId);delete G.globalFlags.currentEvent;delete G.globalFlags.activeEvent;delete G.globalFlags.dialogue;delete G.globalFlags.restTalkCredit;if(! ["profile","recruitment"].includes(G.phase))save();}
  eventAfter=Math.max(eventAfter,Date.now()+REBUILD.eventDelayMs);
  talkMenuNonce++;const result=old.closeModal(...args);scheduleDrain();return result;
 };
 window.render=function(...args){
  document.body.classList.toggle("title-screen",!G);document.body.classList.toggle("actions-screen",!!G&&G.phase==="home"&&view==="actions");
  if(G&&G.phase==="ending"){renderMemorial();return;}
  const r=old.render(...args);
  if(!G){const title=$("app").querySelector("h1");if(title)title.textContent=`刃のまにまに(試作段階 v${REBUILD.release})`;}
  if(!G||["recruitment","profile","initial","forgeintro"].includes(G.phase)){$("nav").hidden=true;$("status").hidden=true;$("fold").hidden=true;}
  else{$("status").hidden=false;$("fold").hidden=false;}
  if(G&&G.phase==="home"&&G.black!==undefined){const black=clamp(G.black);document.body.classList.toggle("black-dim",black>=25&&black<55);document.body.classList.toggle("black-dark",black>=55&&black<80);document.body.classList.toggle("black-severe",black>=80);}
  if(ready())scheduleDrain();
  return r;
 };
 window.renderTitle=()=>{old.renderTitle();const app=$("app");app.querySelector("h1").textContent=`刃のまにまに(試作段階 v${REBUILD.release})`;
  const p=document.createElement("p");p.className="fan-disclaimer";p.textContent="当ゲーム『刃のまにまに』はファンが制作した非公式の二次創作ゲームであり、ニトロプラスなど公式の権利者とは関係ありません。";app.insertAdjacentHTML("beforeend",'<button class="wide" onclick="restoreOriginalSave()">旧セーブの復元</button>');app.insertAdjacentHTML("beforeend", titleExtrasMarkup());app.append(p);app.insertAdjacentHTML("beforeend",'<p id="player-count" class="player-count" aria-live="polite">累計プレイ端末数：集計未設定</p>');refreshPlayerCount();if(countEndpoint())app.insertAdjacentHTML("beforeend",'<p class="player-count muted">初回プレイ時に匿名のブラウザIDを集計します。名前や日誌は送信しません。</p>');$("nav").hidden=true;
 };
 window.restoreOriginalSave=()=>{const raw=localStorage.getItem(REBUILD.saveKey+"_backup_v104")||localStorage.getItem(REBUILD.saveKey+"_backup_v10")||localStorage.getItem(REBUILD.saveKey+"_backup_v9");if(!raw)return alert("退避された旧セーブはありません。");if(!confirm("現在のセーブを置き換えますか？"))return;localStorage.setItem(REBUILD.saveKey,raw);continueGame();};
 // 辞令を受け取るまでは新規ゲームを下書き扱いにする。AIテストで旧セーブを上書きしない。
 window.returnToTitle=()=>{if(!G||G.phase!=="home"||BATTLE||locked()||!$("modal").hidden)return;if(save())cancelAppointment();};
 window.newStart=()=>{if(timer!==null)clearTimeout(timer);timer=null;eventAfter=seasonUntil=0;$("modal").hidden=true;modal=null;G=fresh();BATTLE=null;TALK_TARGET=null;G.phase="recruitment";view="recruitment";G.recruitment=chooseRecruitment(G.reason);render();scrollTop();};
 window.cancelAppointment=()=>{if(timer!==null)clearTimeout(timer);timer=null;eventAfter=seasonUntil=0;G=null;BATTLE=null;TALK_TARGET=null;view="title";$("modal").hidden=true;modal=null;render();scrollTop();};
 window.acceptRecruitment=()=>{if(G?.phase!=="recruitment"||view!=="recruitment")return;G.phase="profile";view="profile";render();};
 window.renderRecruitment=()=>{$("app").innerHTML=recruitmentMarkup(G);};
 window.renderProfile=()=>{$("app").innerHTML=`<section class="paper hero profile-card"><h2>審神者就任の儀</h2><p>時の政府から辞令が届いた。</p><p>サーバー：${text(G.server)}／霊力：${text(G.rank.flower)}(${text(G.rank.r)})</p><p>年齢：${G.age}歳／就任理由：${text(G.reason)}</p><label for="san-name">審神者名</label><input id="san-name" maxlength="24" value="${text(G.sanName)}" placeholder="名前を入力"><button class="wide" onclick="acceptAppointment()">辞令を受け取る</button><button class="wide" onclick="cancelAppointment()">タイトルに戻る</button></section>`;};
 window.acceptAppointment=()=>{if(!G||G.phase!=="profile"||view!=="profile")return;const name=$("san-name").value.trim();if(!name)return alert("審神者名を入力してください。");
  // テスト名は公開コード上の合図であり、認証ではない。Workerの認証・制限は通常通り。
  if(REBUILD.aiTestEnabled&&name.startsWith(REBUILD.aiTestPrefix)){
   const target=name.slice(REBUILD.aiTestPrefix.length);
   const c=SWORDS.find(s=>s.name===target);
   if(!c)return alert("テスト対象が見つかりません。"+REBUILD.aiTestPrefix+" に実装済みの刀剣の正式名を続けて入力してください。");
   openAIConversationTest(c.id);return;
  }
  G.sanName=name;G.phase="initial";view="initial";save();render();};
 window.renderInitial=()=>{old.renderInitial();$("app").querySelectorAll("button").forEach((b,i)=>b.insertAdjacentHTML("afterbegin",characterImage(INIT_IDS[i])));};
 window.grant=id=>{const ok=old.grant(id);if(ok){const o=owned(id);o.hp=100;o.flags={};o.aff=G.phase==="initial"||G.phase==="forgeintro"?REBUILD.initialTrust:REBUILD.ordinaryTrust;o.trust=o.aff;rememberDiscoveries(G);}return ok;};
 window.chooseInitial=id=>{G.initialSword=id;old.chooseInitial(id);};
 window.renderForgeIntro=()=>{$("app").innerHTML='<section class="paper hero"><h2>初鍛刀</h2><p>政府から届いた資材で鍛刀する。霊力を込めてください。</p><div class="initial-charge" id="initial-charge"><span class="charge-orb" aria-hidden="true">✦</span><progress id="initial-power" max="100" value="0"></progress><output id="initial-percent" aria-live="off">0%</output></div><button id="initial-forge" class="wide forge-hold">長押しして霊力を込める</button><p class="muted">途中で離しても初鍛刀は成功します。</p></section>';
  $("app").insertAdjacentHTML("beforeend",`<p class="muted charge-duration">霊力 ${text(G.rank.r)}：最大 ${forgeHoldMs(G.rank.r)/1000}秒</p>`);const b=$("initial-forge");let timer=null,start,done=false,lastPulse=0;const game=G;
  const finish=()=>{if(done||G!==game||G.phase!=="forgeintro")return;done=true;clearInterval(timer);storyVibrate(35);firstForge();};
  b.addEventListener("pointerdown",e=>{if(done||timer!==null||e.isPrimary===false||e.button>0)return;e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch{}start=Date.now();b.classList.add("charging");storyVibrate(12);timer=setInterval(()=>{if(G!==game||!$("initial-power")){clearInterval(timer);return;}const n=Math.min(100,Math.floor((Date.now()-start)*100/forgeHoldMs(game.rank.r)));$("initial-power").value=n;$("initial-percent").textContent=n+"%";$("initial-charge").style.setProperty("--charge",String(n/100));if(n>=lastPulse+25){lastPulse=n;storyVibrate(12);}if(n>=100)finish();},30);});
  b.addEventListener("pointerup",finish);b.addEventListener("pointercancel",()=>{if(timer!==null)finish();});b.addEventListener("click",finish);};
 window.firstForge=()=>{if(G.phase!=="forgeintro")return;const before=new Set(G.owned.map(o=>o.id));G.globalFlags.firstPartialCycle=G.season!=="春";old.firstForge();registerPlayer();const first=G.owned.find(o=>!before.has(o.id));if(first){G.initialForge=first.id;first.aff=REBUILD.initialTrust;first.trust=first.aff;}save();};
 function petals(){const e=document.createElement("div");e.className="rebuild-petals";e.textContent="✿　❀　✿　❀　✿";document.body.append(e);setTimeout(()=>e.remove(),1200);}
 function images(scope){scope?.querySelectorAll(".portrait,.forge-sword").forEach(el=>{if(!el.querySelector("img")){const host=el.closest("section")||scope;const c=SWORDS.find(c=>host?.textContent?.includes(c.name)||scope?.textContent?.includes(c.name));el.innerHTML=characterImage(c?.id||TALK_TARGET||G?.adjutant);}});}
 window.modalOpen=(html,...args)=>{if(/季節の区切り|行動回数が尽きた/.test(html)&&/advanceSeason\(/.test(html)){deferEvents();return;}const result=old.modalOpen(html,...args);images($("modal-content"));const content=$("modal-content");for(const b of content.querySelectorAll("button")){if(/(?:戻る|もどる|閉じる)$/.test(b.textContent.trim())){b.classList.add("modal-return","wide");const parent=b.parentElement;if(parent)parent.append(b);}}const failed=/鍛刀失敗/.test(html);document.querySelector(".modal-card")?.classList.toggle("forge-failure-card",failed);if(failed){document.querySelectorAll(".rebuild-petals,.petal-burst").forEach(el=>el.remove());}else if(/<h2>[^<]+ 顕現<\/h2>/.test(html))petals();return result;};
 window.renderStatus=()=>{if(!G)return;const r=G.resources||{},calm=100-clamp(G.black||0);const status=$("status");status.className="status"+(folded?" folded":"");
  status.innerHTML=`<div class="statgrid"><div class="stat"><span>審神者</span><b>${text(G.sanName||"未設定")}</b></div><div class="stat"><span>年齢・就任</span><b>${G.age}歳／${G.year}年目</b></div><div class="stat"><span>霊力・レベル</span><b>${text(G.rank?.flower||"不明")}(${text(G.rank?.r||"-")})／審神者Lv.${G.level}</b></div><div class="stat"><span>行動回数（今季）</span><b>${G.actions} / ${G.maxActions}</b></div><div class="stat"><span>体調</span><b>${G.health} / 100</b></div><div class="stat"><span>近侍</span><b>${text(adj()?.name||"未設定")}</b></div><div class="stat resource-stat"><span>資源</span><div class="status-resources">${[["木","wood"],["石","stone"],["炭","coal"],["鉄","iron"],["小判","coins"]].map(([label,k])=>`<b>${label} ${r[k]??0}</b>`).join("")}</div></div><div class="stat calm-stat"><div class="calm-caption"><span>穏やかさ</span><b>${calm}%</b></div><div class="calm-track"><span style="width:${calm}%"></span></div><small>ブラック本丸 ${100-calm}%</small></div></div>`;
 };
 $("fold").onclick=()=>{folded=!folded;renderStatus();$("fold").setAttribute("aria-expanded",String(!folded));};
 window.renderHome=()=>{old.renderHome();images($("app"));const hero=$("app").querySelector(".hero h2");if(hero){hero.textContent=`${G.year}年目・${G.season}`;hero.classList.add("honmaru-season");hero.dataset.season=G.season;const panel=hero.closest(".hero");if(panel){panel.classList.add("honmaru-season-panel");panel.dataset.season=G.season;}}
  $("app").insertAdjacentHTML("beforeend",`<section class="paper"><button class="wide" onclick="openPlayGuide()">遊び方</button><p class="muted">${text(lifeStageInfo(G.age).title)}：${text(lifeStageInfo(G.age).hint)}</p></section>${personalityStatusMarkup()}<section class="paper home-exit"><button onclick="resetAsk()">新しく本丸を始める</button><button onclick="returnToTitle()">最初の画面へ</button></section>`);
  $("app").insertAdjacentHTML("beforeend",G.sanName?'':'<button class="wide" onclick="setMigratedName()">審神者名を登録</button>');};
 window.setMigratedName=()=>{modalOpen('<h2>審神者名</h2><input id="migrated-name" maxlength="24"><button onclick="saveMigratedName()">登録</button><button class="modal-return wide" onclick="closeModal()">戻る</button>');};
 window.saveMigratedName=()=>{const n=$("migrated-name").value.trim();if(!n)return;G.sanName=n;save();closeModal();};
 window.renderActions=()=>{old.renderActions();const app=$("app");app.querySelectorAll("button").forEach(b=>{if(/記録・節目|節目・記録|節目の記録|本丸の記録/.test(b.textContent))b.remove();});app.insertAdjacentHTML("beforeend",`<section class="paper batch-panel"><button class="wide" onclick="openBatchMenu(false)">まとめて行動（1〜3回）</button>${G.age>=50&&owned(G.adjutant)?'<button class="wide" onclick="openBatchMenu(true)">近侍に運営を任せる</button>':''}</section>`);const h=app.querySelector("h2");if(h&&adj())h.insertAdjacentHTML("afterend",`<div class="action-comment"><span>${text(adj().name)}・近侍</span><p>「${text(adj().actionComment||adj().lines.duty)}」</p></div>`);};
 window.renderJournal=()=>{$("app").innerHTML=`<h2>本丸日誌</h2>${G.logs.map(l=>`<section class="paper"><div class="muted">${l.year}年目 ${text(l.season)} ${l.n==null?"":`行動${l.n}回目 / `}${text(l.who)} ${text(l.category||"")}</div><div class="log">${text(l.text)}</div></section>`).join("")||"<p>日誌はまだ白紙です。</p>"}<button class="wide" onclick="setView('home')">本丸へ戻る</button>`;};
 window.renderBook=()=>{old.renderBook();images($("app"));if(G.destroyed.length)$("app").insertAdjacentHTML("beforeend",`<section class="paper"><h3>破壊記録</h3>${G.destroyed.map(o=>`<p>${text(o.name)}：${o.year}年目 ${text(o.season)}／${text(o.cause)}</p>`).join("")}</section>`);};
 window.advanceSeason=()=>{
  if(!G||G.phase!=="home"||BATTLE||G.actions>0||G.globalFlags.currentEvent||!$("modal").hidden||Date.now()<Math.max(eventAfter,seasonUntil))return;
  if(G.pendingEvents.length){scheduleDrain();return;}
  const previous=G.season;G.season=seasons[(seasons.indexOf(previous)+1)%4];G.seasonSteps++;
  G.actions=G.maxActions;G.dayAction=0;
  for(const o of G.owned){o.fatigue=clamp(o.fatigue-REBUILD.fatigueRecovery);if(o.hp>0)o.hp=clamp(o.hp+8);}
  if(previous==="冬"&&Array.isArray(G.missions)){
   const completed=G.missions.every(m=>m.progress>=m.target);const grace=!!G.globalFlags.firstPartialCycle;delete G.globalFlags.firstPartialCycle;const previousMissions=G.missions.map(m=>({label:m.label,progress:m.progress,target:m.target}));
   Object.keys(G.resources).forEach(k=>G.resources[k]=Math.max(0,G.resources[k]+(completed?50:grace?0:-30)));
   if(!completed&&!grace){mood(-10);G.penaltySeasonsRemaining=1;}else G.penaltySeasonsRemaining=0;
   G.missionCycle=(G.missionCycle||0)+1;syncAnnualMissions(G,true);
   log("本丸",completed?"年間任務達成。各資源+50。":grace?"初年度の短縮期間：未達ペナルティなし。":"年間任務未達。各資源-30、次季は会話制限。","季節");
   queue({kind:"mission",cycle:G.missionCycle,completed,grace,previous:previousMissions,next:G.missions.map(m=>({label:m.label,target:m.target}))});log("本丸",`年間任務更新（第${G.missionCycle+1}期）。期限は冬の終わり。`,"任務");
  }else G.penaltySeasonsRemaining=Math.max(0,(G.penaltySeasonsRemaining||0)-1);
  G.penaltyActive=G.penaltySeasonsRemaining>0;
  const span=4;
  if(G.seasonSteps>=span){const before=G.year, age=G.age, delta=yearsPerCycle(age);G.seasonSteps=0;
   const actual=Math.min(delta,G.deathAge-G.age);G.age+=actual;G.year+=actual;
   G.health=clamp(G.health+(age<35?2:age<50?-3:-7));
   const period=age<35?5:20;for(let y=before+1;y<=G.year;y++)if((y-1)%period===0)queue({kind:"anniversary",year:y-1});
   for(const boundary of [20,35,50,70])if(age<boundary&&G.age>=boundary&&!(boundary===20&&G.startAge<=15))queue({kind:"lifeStage",age:boundary});
   for(const boundary of [20,35,50,70])if(age<boundary&&G.age>=boundary&&((G.startAge>=5&&G.startAge<=10&&boundary<=35)||(G.startAge>=20&&G.startAge<=29&&boundary>=50))&&!G.eventCounts["ageMemory:"+boundary]&&!G.pendingEvents.some(e=>e.kind==="ageMemory"&&e.age===boundary))queue({kind:"ageMemory",age:boundary});
   if(G.startAge<=15&&G.age>=20&&!G.globalFlags.growth){G.globalFlags.growth=true;queue({kind:"growth"});}
  }
  if(G.age<40)G.health=clamp(G.health+1);
  // 生涯最大3回、新規発生間隔は5暦年。初回強制発生は廃止。
  const last=G.globalFlags.lastColdYear??-100;const extraCold=(G.globalFlags.postAssaultColdSeasons||0)>0?REBUILD.postAssaultColdBonus:0;G.globalFlags.postAssaultColdSeasons=Math.max(0,(G.globalFlags.postAssaultColdSeasons||0)-1);
  if((G.eventCounts.cold||0)<REBUILD.coldMaxLifetime&&G.year-last>=REBUILD.coldGapYears&&!G.pendingEvents.some(e=>e.kind==="cold")&&Math.random()<REBUILD.coldChance+(100-G.health)*REBUILD.coldHealthFactor+extraCold){queue({kind:"cold"});G.globalFlags.lastColdYear=G.year;G.globalFlags.cold=true;}
  StudioRuntime.schedule("season");
  log("本丸",`${G.year}年目、${G.season}を迎えた。`,"季節");save();$("modal").hidden=true;modal=null;
  if(G.age>=G.deathAge||G.health<=0){finishLife("任期を終え、本丸の歩みを記録することとなった。");return;}
  seasonUntil=Date.now()+REBUILD.seasonCutinMs;eventAfter=seasonUntil+REBUILD.eventDelayMs;
  const overlay=document.createElement("div");overlay.className="season-overlay rebuild-season-overlay";overlay.dataset.season=G.season;overlay.innerHTML=`<div class="season-card"><span>${text(seasonEmoji[G.season]||"")}</span><strong>${text(G.season)}</strong><small>${G.year}年目</small></div>`;document.body.append(overlay);render();setTimeout(()=>{overlay.remove();scheduleDrain();},REBUILD.seasonCutinMs);
 };
 // イベント開始時に選択内容・表示段階を保存。再読み込み時の二重加算を防ぐ。
 function prepare(e){
  if(e.prepared){
   // v10.10以前の未選択の幼年贈り物だけ、新しい専用導入・返答に移行。回答済みの記録は保持。
   if(!e.gift&&!e.stage&&["talk","autonomous"].includes(e.kind)&&e.choices?.[0]?.label==="お礼を言って受け取る"&&e.choices?.[1]?.label==="皆と分ける"&&sword(e.id)){const g=childGiftScene(sword(e.id));e.title="小さな贈り物";e.description=`${sword(e.id).name}が小さな包みを持ってやって来た。`;e.line=g.intro;e.choices=g.choices.map(x=>({...x}));e.gift=true;save();}
   return true;
  }
  const o=owned(e.id), c=sword(e.id)||adj(), name=c?.name||"本丸";e.prepared=true;e.name=name;
  if(e.kind==="cold"){
   G.health=clamp(G.health-REBUILD.coldLoss);count("cold");G.globalFlags.lastColdYear=G.year;log("本丸","審神者が風邪をひいた。","風邪");e.stage="intro";e.care=0;
  }else if(e.kind==="anniversary"||e.kind==="growth"){
   count(e.kind);e.line=e.kind==="growth"?"就任した頃はまだ小さかったのに。立派に成長したね。":`${e.year}周年、おめでとう。これまでの日々を大切にしよう。`;log(name,e.line,"周年");
  }else if(e.kind==="assault"){
   e.stage="intro";e.round=0;e.history=[];e.party=G.owned.map(o=>o.id);e.healthStart=G.health;e.healthLoss=0;e.ward=50;e.harmony=50;e.reserve=3;count("assault");
  }else if(["talk","autonomous","group"].includes(e.kind)&&o){
   const d=REBUILD_CHARACTERS[o.id];e.title="本丸でのひととき";e.description="";e.line=c.lines.normal;
   if(e.kind==="group"){
    const all=G.owned.filter(x=>x.id!==o.id),same=all.filter(x=>REBUILD_CHARACTERS[x.id].groups.some(g=>d.groups.includes(g)));
    const specific=PAIR_TALKS.filter(r=>r.pair?.length===2&&r.pair.includes(o.id)&&r.pair.every(id=>owned(id))&&validChoices(r.choices).length);
    const seen=Array.isArray(G.globalFlags.seenPairScenes)?G.globalFlags.seenPairScenes:[];const candidates=specific.filter(r=>!seen.includes(r.id));
    const chosen=pick(candidates.length?candidates:specific.filter(r=>r.id!==G.globalFlags.lastPairScene).length?specific.filter(r=>r.id!==G.globalFlags.lastPairScene):specific);
    let scene=chosen,ids=chosen?.pair;
    if(!scene){const other=pick(same.length&&Math.random()<.85?same:all);if(!other)return false;ids=[o.id,other.id];const generic=GENERIC_PAIR_TALKS.filter(r=>validChoices(r.choices).length);const fresh=generic.filter(r=>!seen.includes(r.id));const others=generic.filter(r=>r.id!==G.globalFlags.lastPairScene);scene=pick(fresh.length?fresh:others.length?others:generic);}
    if(!scene||!ids)return false;
    const names=ids.map(id=>sword(id)?.name||"刀剣"),sub=x=>String(x??"").replaceAll("{A}",names[0]).replaceAll("{B}",names[1]);
    const lines=xs=>(Array.isArray(xs)?xs:[]).filter(x=>Array.isArray(x)&&["A","B"].includes(x[0])&&typeof x[1]==="string").map(x=>({name:names[x[0]==="A"?0:1],line:sub(x[1])}));
    e.other=ids.find(id=>id!==o.id);e.group=scene.group||REBUILD_CHARACTERS[ids[0]].groups.find(g=>REBUILD_CHARACTERS[ids[1]].groups.includes(g))||"本丸の仲間";e.title=scene.title;e.description=sub(scene.scene);e.pairLines=lines(scene.lines);e.line="";e.name=names.join("・");
    e.choices=validChoices(scene.choices).map(x=>({label:x.label,reply:sub(x.result),pairLines:lines(x.lines),aff:Number.isFinite(x.aff)?x.aff:0,tag:x.tag,tags:x.tags,personalityTags:x.personalityTags,blackDelta:x.blackDelta}));G.globalFlags.lastPairScene=scene.id;G.globalFlags.seenPairScenes=[...new Set([...seen,scene.id])];

   }else{
    const rules=eligibleRules(o),unseen=rules.filter(r=>!o.flags?.[r.id]);const r=pick(unseen.length?unseen:rules);if(!r&&G.age>15)return false;
    const gift=G.age<=15&&(!r||Math.random()<.35);const prank=e.kind==="autonomous"&&o.id==="tsuru"&&G.age>15&&!unseen.length&&Math.random()<.3;
    if(r&&!gift&&!prank){e.rule=r.id;e.title=r.title;e.description=r.description;e.line=r.line;e.choices=validChoices(r.choices).map((x,i)=>({...x,aff:Number.isFinite(x.aff)?x.aff:0,reply:x.reply||d.choiceResponses?.[i]||c.lines.normal}));const old=o.flags[r.id];o.flags[r.id]={turn:G.turns,count:(old?.count||0)+1};}
    if(gift){const g=childGiftScene(c);e.title="小さな贈り物";e.description=`${name}が小さな包みを持ってやって来た。`;e.line=g.intro;e.choices=g.choices.map(x=>({...x}));e.gift=true;}
    if(prank){e.title="庭の小さな仕掛け";e.description="鶴丸が庭で驚きの仕掛けを準備している。";e.choices=[{label:"声をかける",reply:"おっと、気づいたか。",aff:5},{label:"初期刀に相談する",reply:"次は皆が楽しめる形にしよう。",aff:0}];}
   }
   count(e.kind+":"+o.id);log(e.kind==="group"?e.name:name,(e.description||e.line)+(e.pairLines||[]).map(l=>` ${l.name}「${l.line}」`).join(""),e.kind==="group"?"刀剣交流":e.kind==="autonomous"?"自主アクション":"会話");
  }save();return true;
 }
 function skipEvent(){delete G.globalFlags.currentEvent;save();scheduleDrain();}
 function displayEvent(e){
  if(e.kind==="studio"){if(!StudioRuntime.prepare(e)){skipEvent();return;}save();renderStudioEvent(e);return;}
  const o=owned(e.id),c=sword(e.id)||adj();
  if(!["assault","cold","mission","missionSwitch","anniversary","growth","lifeStage","milestone","talk","autonomous","group","dutyInvite","ageMemory"].includes(e.kind)){skipEvent();return;}
  if(["talk","autonomous","group","milestone"].includes(e.kind)&&!o){delete G.globalFlags.currentEvent;save();scheduleDrain();return;}
  if(e.kind==="ageMemory"){renderAgeMemory(e);return;}
  if(e.kind==="lifeStage"){renderLifeStage(e);return;}
  if(e.kind==="dutyInvite"){if(!owned(e.id)||!prepareDutyInvite(e)){skipEvent();return;}renderDutyInvite(e);return;}
  if(!prepare(e)){skipEvent();return;}const name=e.name||"本丸";
  if(e.kind==="assault"){renderAssault(e);return;}
  if(e.kind==="missionSwitch"){e.stage="result";save();modalOpen(`<section class="mission-notice"><h2>年間任務が変更されました</h2><p>本丸が顕現可能な上限（${Math.min(MAX_OWNED,SWORDS.length)}振り）に達したため、鍛刀の目標を遠征に変更しました。</p><p>遠征を${Number(e.target)||1}回行う：${Number(e.progress)||0}/${Number(e.target)||1}</p><p>達成済みの鍛刀目標は引き継がれます。次の年度更新までは遠征が目標になります。</p><button class="wide" onclick="closeModal()">確認して本丸へ</button></section>`);return;}
  if(e.kind==="mission"){e.stage="result";save();modalOpen(`<section class="mission-notice"><h2>年間任務が更新されました</h2><p>第${Number(e.cycle||0)+1}期の任務を開始します。期限：今季から次の冬の終わりまで。</p><h3>前期の結果</h3><p>${e.completed?"全達成：各資源 +50":e.grace?"初年度の短縮期間：未達ペナルティなし":"未達：各資源 -30、ブラック本丸 +10、今季の会話制限"}</p><ul>${(e.previous||[]).map(m=>`<li>${text(m.label)}：${m.progress}/${m.target}</li>`).join("")}</ul><h3>新しい年間目標</h3><ul>${(e.next||[]).map(m=>`<li>${text(m.label)}：0/${m.target}</li>`).join("")}</ul><button class="wide" onclick="closeModal()">確認して本丸へ</button></section>`);return;}
  if(e.kind==="group"&&Array.isArray(e.pairLines)){renderPair(e);return;}
  if(e.kind==="cold"){
   if(G.health<=0){finishLife("体調の変化により任期を終えた。");return;}
   renderCold(e);return;
  }
  if(e.kind==="anniversary"||e.kind==="growth"){modalOpen(conversationMarkup({title:"就任の記念",speaker:name,intro:e.line,result:'<button class="wide modal-return" onclick="closeModal()">確認</button>'}));return;}
  if(e.kind==="milestone"){if(!REBUILD.thresholds.includes(e.threshold)||(o.milestones.includes(e.threshold)&&e.stage!=="result")){skipEvent();return;}renderMilestone(e,c,o);return;}
  if(e.stage==="followup"){
   const round=e.rounds?.[e.roundIndex||0];
   if(round&&Array.isArray(round.choices))round.choices=round.choices.filter(x=>x&&typeof x.text==="string"&&x.text.trim());
   if(!round?.choices?.length){e.stage="result";save();}
  }
  if(e.stage==="result"||e.stage==="followup"){
   const history=e.historyChoices||[{text:e.selected,reply:e.reply}];const round=e.rounds?.[e.roundIndex||0];
   modalOpen(conversationMarkup({title:e.title,scene:e.description,speaker:name,intro:e.line,history:talkHistory({name},history),choices:e.stage==="followup"?round?.choices:[],handler:i=>`nextFreeDialogue(${i},${e.roundIndex||0})`,result:e.stage==="result"?`<p>信頼度 ${o?.aff??0}/100</p><button class="modal-return wide" onclick="closeModal()">本丸へ戻る</button>`:""}));return;}

  if(!validChoices(e.choices).length){skipEvent();return;}e.choices=validChoices(e.choices);
  modalOpen(conversationMarkup({title:e.title,scene:e.description,speaker:name,intro:e.line,choices:e.choices,handler:i=>`answerFreeEvent(${i})`}));
 }
 function renderStudioEvent(e){const choices=e.stage==="result"?[]:e.studio.nodes[e.node].choices;modalOpen(conversationMarkup({title:e.studio.title,scene:e.studio.category,history:StudioRuntime.bubbles(e),choices,handler:i=>`answerStudioEvent(${i},${e.step})`,result:e.stage==="result"?'<button class="wide modal-return" onclick="closeModal()">本丸へ戻る</button>':""}));}
 window.answerStudioEvent=(i,step)=>{const e=G?.globalFlags?.currentEvent;if(e?.kind!=="studio"||e.stage==="result"||e.step!==step)return;const c=e.studio.nodes[e.node]?.choices[i];if(!c)return;if(Object.values(c.effects||{}).some(v=>v<0)&&!confirm("数値が減少する選択です。続けますか？"))return;if(!StudioRuntime.choose(e,i,step))return;if(e.stage==="result"){StudioRuntime.finish(e);if(e.manual){delete G.globalFlags.currentEvent;if(G.globalFlags.restTalkCredit)delete G.globalFlags.restTalkCredit;else{G.globalFlags.actionCategory="会話";consume();}G.globalFlags.currentEvent=e;}queueMilestones();}save();renderStudioEvent(e);};
 window.startStudioManual=(i,nonce)=>{if(nonce!==talkMenuNonce||!G||locked()||G.phase!=="home"||G.penaltySeasonsRemaining>0||(!G.actions&&!G.globalFlags.restTalkCredit))return;const e=StudioRuntime.manual(TALK_TARGET)[i];if(!e)return;talkMenuNonce++;G.globalFlags.currentEvent={kind:"studio",id:e.actors[0],studio:StudioData.clone(e),manual:true};displayEvent(G.globalFlags.currentEvent);};
 function pairLines(lines,first=lines?.[0]?.name){return (lines||[]).map(x=>`<div class="dialog-bubble ${x.name===first?"pair-a":"pair-b"}"><span class="speaker">${text(x.name)}</span><p>「${text(x.line)}」</p></div>`).join("");}
 function renderPair(e){const result=e.stage==="result",choice=e.choices?.[e.selectedIndex];if(!result&&!validChoices(e.choices).length){skipEvent();return;}const lead=`<p class="event-kicker">刀剣交流｜${text(e.group)}</p>${pairLines(e.pairLines,e.pairLines[0]?.name||sword(e.id)?.name)}`;modalOpen(conversationMarkup({title:e.title,scene:e.description,history:lead+(result?`<div class="dialog-bubble player"><span class="speaker">審神者</span><p>『${text(choice?.label||e.selected)}』</p></div><p class="scene-narration">${text(choice?.reply||e.reply)}</p>${pairLines(choice?.pairLines,e.pairLines[0]?.name||sword(e.id)?.name)}`:""),choices:e.choices,handler:i=>`answerFreeEvent(${i})`,result:result?'<button class="wide modal-return" onclick="closeModal()">本丸へ戻る</button>':""}));}
 window.answerFreeEvent=i=>{const e=G.globalFlags.currentEvent,x=e?.choices?.[i];if(!x||!(["talk","autonomous","group"].includes(e.kind))||e.stage==="result"||e.stage==="followup")return;if(!confirmStoryChoice(x))return;const o=owned(e.id);if(o){o.aff=clamp(o.aff+x.aff);o.trust=o.aff;recordStoryChoice(o.id,x);}if(storyBlackDelta(x))mood(-storyBlackDelta(x));if(e.other&&x.aff>0){const other=owned(e.other);if(other){other.aff=clamp(other.aff+2);other.trust=other.aff;recordStoryChoice(other.id,x,false);}}e.selectedIndex=i;e.selected=x.label;e.reply=x.reply;e.historyChoices=[{text:x.label,reply:x.reply}];e.rounds=Array.isArray(x.rounds)?x.rounds:[];e.roundIndex=0;e.stage=e.rounds[0]?.choices?.length?"followup":"result";if(e.stage==="result"){recordStoryTalk(e.id,!!e.other);if(e.other)recordStoryTalk(e.other,true);}log(e.name,`『${x.label}』 ${x.reply}${(x.pairLines||[]).map(l=>` ${l.name}「${l.line}」`).join("")}`,e.kind==="group"?"刀剣交流":"会話");queueMilestones();save();displayEvent(e);};
 window.nextFreeDialogue=(i,step)=>{const e=G?.globalFlags.currentEvent;if(step!==undefined&&e?.roundIndex!==step)return;if(e?.stage!=="followup"||!(["talk","autonomous","group"].includes(e.kind)))return;const x=e.rounds?.[e.roundIndex]?.choices?.[i];if(!x)return;if(!confirmStoryChoice(x))return;const o=owned(e.id);if(o){o.aff=clamp(o.aff+(x.aff||0));o.trust=o.aff;recordStoryChoice(o.id,x);}if(storyBlackDelta(x))mood(-storyBlackDelta(x));e.historyChoices.push({text:x.text,reply:x.reply});e.roundIndex++;e.stage=e.rounds[e.roundIndex]?.choices?.length?"followup":"result";if(e.stage==="result")recordStoryTalk(e.id);log(e.name,`『${x.text}』 ${x.reply}`,"会話");queueMilestones();save();displayEvent(e);};
 // 風邪：休養と連携を積み重ねる3刻のミニゲーム。旧版の途中セーブも受け入れる。
 function coldState(e){if(e.coldVersion===2)return;e.coldVersion=2;e.coldStep=e.stage==="choice"?1:e.stage==="result"?3:0;e.restScore=e.stage==="choice"?(e.care||0):0;e.teamScore=0;e.coldHistory=[];e.healthStart=G.health;if(e.stage!=="result")e.stage=e.coldStep===0?"intro":"choice";save();}
 function renderCold(e){coldState(e);const name=adj()?.name||"本丸",done=e.stage==="result",step=COLD_GAME_STEPS[e.coldStep];const meter=(label,n,max)=>`<div class="cold-meter"><span>${label}</span><progress max="${max}" value="${n}"></progress><b>${n}/${max}</b></div>`;
  modalOpen(`<section class="cold-event cold-v109"><p class="event-kicker">本丸の休養・行動消費なし</p><h2>風邪と休養</h2><p class="muted">${done?"休養の記録":`${e.coldStep+1} / 3　${text(step.title)}`}</p>${meter("体調",G.health,100)}${meter("休養",e.restScore,8)}${meter("連携",e.teamScore,8)}${done?`<p>${text(e.summary||"休養を終えた。")}</p>`:`<p>${text(step.scene)}</p><div class="dialog-bubble"><span class="speaker">${text(name)}</span><p>「${text(adj()?(storyColdLine(adj(),e.coldStep)||storyVoice(adj(),G.age>=70?3:G.age>=50?2:4)):"皆で本丸の務めを分担しよう。")}」</p></div>`}<div class="cold-history">${(e.coldHistory||[]).map(x=>`<p>${text(x)}</p>`).join("")}</div>${done?'<button class="wide modal-return" onclick="closeModal()">本丸へ戻る</button>':`<div class="dialog-options">${step.choices.map((x,i)=>`<button onclick="chooseColdStep(${i},${e.coldStep})"><strong>${text(x.label)}</strong><small>${text(x.hint)}</small>${personalityBadges(x)}</button>`).join("")}</div>`}</section>`);}
 window.chooseColdStep=(i,step)=>{const e=G?.globalFlags.currentEvent;if(e?.kind!=="cold"||e.stage==="result")return;coldState(e);if(e.coldStep!==step)return;const x=COLD_GAME_STEPS[step]?.choices[i];if(!x)return;e.restScore+=x.rest;e.teamScore+=x.team;if(owned(G.adjutant))recordStoryChoice(G.adjutant,x);else recordPersonalityChoice(x);e.coldHistory.push(x.line);e.coldStep++;e.stage=e.coldStep===3?"result":e.coldStep===1?"choice":"plan";log("本丸",x.line,"風邪");if(e.stage==="result"){const before=G.health;const gain=Math.min(10,Math.floor(e.restScore*1.2)+Math.floor(e.teamScore/3));G.health=clamp(G.health+gain);const near=owned(G.adjutant);if(near){near.aff=clamp(near.aff+Math.min(3,Math.floor(e.teamScore/2)));near.trust=near.aff;recordStoryChoice(near.id,{tag:"care"},false);}mood(e.teamScore>=5?2:1);e.summary=`休養を終えた。体調 +${G.health-before}。皆との連携 ${e.teamScore}点。`;log("本丸",e.summary,"風邪");queueMilestones();}save();renderCold(e);};
 // 旧版の呼び出し・途中状態との互換入口。新UIは段階番号を渡す。
 window.coldRest=rest=>chooseColdStep(rest?0:1,0);
 window.recoverCold=care=>{const e=G?.globalFlags.currentEvent;if(e?.kind!=="cold")return;if(e.coldStep===1)chooseColdStep(care?0:1,1);else if(e.coldStep===2)chooseColdStep(care?0:1,2);};
 // 架空のゲーム上の数値処理。破壊は記録だけを残し、部隊から外す。
 function destroyZero(cause){for(const o of [...G.owned])if(o.hp<=0){const name=sword(o.id)?.name||o.id;G.destroyed.push({id:o.id,name,year:G.year,season:G.season,cause});G.owned=G.owned.filter(x=>x.id!==o.id);if(BATTLE)BATTLE.party=BATTLE.party.filter(id=>id!==o.id);if(G.adjutant===o.id)G.adjutant=G.owned[0]?.id||null;if(TALK_TARGET===o.id)TALK_TARGET=null;mood(-REBUILD.destroyBlack);log(name,"刀剣破壊が記録された。","特殊");if(BATTLE)BATTLE.logs.push(`${name}：破壊記録`);}}
 // 襲撃の専用画面。現実の戦闘手順ではなく、抽象的なゲーム数値のみで進行。
 // 架空の結界・連携ゲージを使う3幕ミニゲーム。数値と選択のみで描写は非グラフィック。
 const ASSAULT_STEPS=[
  {title:"第一幕　不意の異変",story:"鐘の音が響き、庭先の結界が揺らいだ。近侍が駆け寄る。",choices:[{label:"霊力を結界に注ぐ",hint:"結界 +24／余力 -1",ward:24,harmony:0,reserve:-1,risk:1},{label:"皆の声に耳を傾ける",hint:"連携 +20／余力維持",ward:0,harmony:20,reserve:0,risk:3},{label:"霊力を温存する",hint:"余力 +1／結界 -8",ward:-8,harmony:0,reserve:1,risk:4}]},
  {title:"第二幕　揺らぐ時の境",story:"本丸を覆う光が明滅する。遠くで刀剣たちの声が重なり、結界の色が変わる。",choices:[{label:"結界の光を整える",hint:"結界 +20／余力 -1",ward:20,harmony:0,reserve:-1,risk:2},{label:"刀剣たちと心を合わせる",hint:"連携 +24／余力維持",ward:0,harmony:24,reserve:0,risk:3},{label:"本丸の記録を支える",hint:"結界 +8・連携 +8／余力維持",ward:8,harmony:8,reserve:0,risk:4}]},
  {title:"第三幕　夜明けの兆し",story:"結界の光が戻り始めた。最後のひと押しを選ぼう。",choices:[{label:"残った霊力を託す",hint:"結界 +25／余力 -1",ward:25,harmony:0,reserve:-1,risk:2},{label:"皆の声に応える",hint:"連携 +25／余力維持",ward:0,harmony:25,reserve:0,risk:3},{label:"静かに終息を待つ",hint:"余力 +1／結界 -5",ward:-5,harmony:0,reserve:1,risk:4}]}
 ];
 function assaultState(e){e.round=Math.max(0,Math.min(3,e.round||0));e.party=Array.isArray(e.party)?e.party:G.owned.map(o=>o.id);e.history=Array.isArray(e.history)?e.history:[];e.ward=Number.isFinite(e.ward)?e.ward:50;e.harmony=Number.isFinite(e.harmony)?e.harmony:50;e.reserve=Number.isFinite(e.reserve)?e.reserve:3;e.healthLoss=Number.isFinite(e.healthLoss)?e.healthLoss:Math.min(15,e.round*3);e.healthStart=Number.isFinite(e.healthStart)?e.healthStart:Math.min(100,G.health+e.healthLoss);}
 function renderAssault(e){assaultState(e);const party=e.party.map(id=>owned(id)).filter(Boolean),done=e.stage==="result",step=ASSAULT_STEPS[Math.min(e.round,2)],near=adj();
  const meter=(label,v)=>`<div class="assault-meter"><span>${label}</span><progress max="100" value="${v}"></progress><b>${v}/100</b></div>`;
  modalOpen(`<section class="assault-cut assault-v104"><p class="event-kicker">緊急事態・行動回数の消費なし</p><h2>${done?"襲撃の記録":"本丸への襲撃"}</h2><div class="assault-chapter"><b>${done?text(e.outcome||"本丸は静けさを取り戻した"):text(step.title)}</b><span>${done?"完了":`${e.round+1} / 3`}</span></div><p>${done?`審神者体調：${e.healthStart} → ${G.health}（-${e.healthLoss}）<br>次の${REBUILD.postAssaultColdSeasons}季節は風邪に注意。`:text(step.story)}</p>${!done&&near?`<p class="assault-voice">${text(near.name)}「${text(near.lines.expedition||near.lines.normal)}」</p>`:""}${meter("結界",e.ward)}${meter("連携",e.harmony)}${meter("審神者体調",G.health)}<p>霊力の余力：${e.reserve}/4</p><div class="assault-party">${party.length?party.map(o=>`<p>${text(sword(o.id).name)}　HP ${o.hp}/100</p>`).join(""):"所属刀剣なし"}</div><div class="assault-history">${e.history.map(x=>`<p>${text(x)}</p>`).join("")||"異変の知らせが届いた。"}</div>${done?'<button class="wide modal-return" onclick="closeModal()">本丸へ戻る</button>':`<div class="dialog-options assault-options">${step.choices.map((x,i)=>`<button ${e.reserve+x.reserve<0?"disabled":""} ${x.risk>=4?'class="risky-choice"':""} onclick="advanceAssault(${i},${e.round})"><strong>${text(x.label)}</strong><small>${text(x.hint)}${x.risk>=4?"／体調・本丸状態に注意":""}</small></button>`).join("")}</div>`}</section>`);
 }
 window.advanceAssault=(i=0,stepIndex)=>{const e=G?.globalFlags.currentEvent;if(e?.kind!=="assault"||e.stage==="result")return;assaultState(e);if(stepIndex!==undefined&&e.round!==stepIndex)return;const step=ASSAULT_STEPS[e.round],x=step?.choices[i];if(!x||e.reserve+x.reserve<0)return;if(x.risk>=4&&!confirm("体調や本丸の状態に影響する選択です。続けますか？"))return;
  e.stage="active";e.round++;e.ward=clamp(e.ward+x.ward);e.harmony=clamp(e.harmony+x.harmony);e.reserve=clamp(e.reserve+x.reserve,0,4);
  const uncertainty=Math.floor(Math.random()*3);const cost=Math.min(20-e.healthLoss,x.risk+uncertainty+(e.ward<=50?1:0));const loss=e.round===3?Math.max(cost,5-e.healthLoss):cost;const actualLoss=Math.min(G.health,loss);G.health=clamp(G.health-actualLoss);e.healthLoss+=actualLoss;
  const member=pick(e.party.map(id=>owned(id)).filter(Boolean));if(member){const damage=Math.max(3,Math.min(20,10+Math.floor(Math.random()*8)-Math.floor(e.harmony/20)));member.hp=clamp(member.hp-damage);e.history.push(`${sword(member.id).name}：HP ${member.hp}/100`);}
  e.history.push(`${x.label}。結界 ${e.ward}／連携 ${e.harmony}／体調 -${loss}`);mood(-2);destroyZero("襲撃");
  if(G.health<=0){log("本丸","襲撃により任期を終えた。","襲撃");finishLife("襲撃により任期を終えた。");return;}
  if(e.round>=3){e.stage="result";e.outcome=e.ward+e.harmony>=155?"結界は安定し、本丸に朝が戻った":e.ward+e.harmony>=115?"本丸は静けさを取り戻した":"結界は不安定だが、異変は収束した";G.globalFlags.postAssaultColdSeasons=REBUILD.postAssaultColdSeasons;if(e.ward+e.harmony>=155)mood(2);else if(e.ward+e.harmony<115)mood(-3);log("本丸",`襲撃への対応を終えた。${e.outcome}。体調 -${e.healthLoss}。`,"襲撃");}save();renderAssault(e);
 };
 // 自動テスト・開発用フック。通常のイベント再開は drain が担当。
 window.resumePendingEvent=()=>{if(G?.globalFlags.currentEvent)displayEvent(G.globalFlags.currentEvent);};
 window.resolveAssault=()=>{if(G.globalFlags.currentEvent?.kind!=="assault"){G.globalFlags.currentEvent={kind:"assault"};prepare(G.globalFlags.currentEvent);}advanceAssault();};
 window.battleStep=(...args)=>{const scroll=window.scrollY,b=BATTLE,was=b?.status;if(was==="戦闘中"&&b.party.some(id=>(owned(id)?.hp??100)<=26)&&!confirm("HP26以下の刀剣がいます。戦況を進めますか？"))return;const result=old.battleStep(...args);if(b&&was==="戦闘中"&&b.status!=="戦闘中"){destroyZero("出陣");if(!b.party.length){b.retreated=true;b.status="帰還待ち";}save();renderBattleView();}window.scrollTo(0,scroll);return result;};
 window.advanceBattle=(...args)=>{const scroll=window.scrollY;if(BATTLE&&BATTLE.status==="進軍中"&&BATTLE.party.some(id=>(owned(id)?.hp??100)<=26)&&!confirm("HP26以下の刀剣がいます。進軍すると刀剣破壊の可能性があります。進みますか？"))return;if(BATTLE&&!BATTLE.party.length){BATTLE.retreated=true;BATTLE.status="帰還待ち";renderBattleView();return;}const result=old.advanceBattle(...args);window.scrollTo(0,scroll);return result;};
 window.returnBattle=(...args)=>{if(G)G.globalFlags.actionCategory="出陣";if(BATTLE?.retreated)Object.keys(BATTLE.loot).forEach(k=>BATTLE.loot[k]=0);const r=old.returnBattle(...args);$("modal-content")?.querySelectorAll("p").forEach(p=>{if(/^戦闘回数/.test(p.textContent))p.remove();});return r;};
 window.renderBattleView=(...args)=>{const r=old.renderBattleView(...args);const app=$("app");if(BATTLE&&BATTLE.status!=="帰還待ち"&&![...app.querySelectorAll("button")].some(b=>/撤退/.test(b.textContent)))app.insertAdjacentHTML("beforeend",'<button class="wide" onclick="retreatBattle()">撤退</button>');return r;};
 // 信頼の節目：データをイベントにスナップショットし、途中再開・二重加算を防ぐ。無料イベント。
 function cleanDialogueChoices(xs){return Array.isArray(xs)?xs.filter(x=>x&&typeof x.text==="string"&&x.text.trim()&&typeof x.reply==="string"&&x.reply.trim()).map(x=>({...x,aff:clamp(Number.isFinite(x.aff)?Math.trunc(x.aff):1,-4,4)})):[];}
 function cleanRounds(xs){return (Array.isArray(xs)?xs:[]).map(r=>({choices:cleanDialogueChoices(r?.choices)})).filter(r=>r.choices.length);}
 function milestoneData(c,t){const m=c.milestones?.[t];if(m&&cleanDialogueChoices(m.choices).length)return m;return {title:"信頼の節目",intro:c.highTrust||c.lines.normal,choices:[{text:"これまでの働きに感謝する",reply:c.lines.duty,aff:2,rounds:[{choices:[{text:"これからも協力しよう",reply:c.lines.normal,aff:1},{text:"皆にも感謝を伝えよう",reply:c.lines.duty,aff:1}]}]},{text:"本丸の務めを振り返る",reply:c.lines.normal,aff:1,rounds:[{choices:[{text:"次の予定を考えよう",reply:c.lines.duty,aff:1},{text:"今日は休もう",reply:c.lines.normal,aff:1}]}]}]};}
 function renderMilestone(e,c,o){
  if(!e.milestoneStarted){const m=milestoneData(c,e.threshold);e.title=m.title||"信頼の節目";e.intro=m.intro||c.lines.normal;e.choices=cleanDialogueChoices(m.choices);const tag=dominantStory(c.id);if(tag){const extra=storyMemoryRound(c,e.threshold,tag);e.memoryLead=extra.lead;e.memoryDetail=extra.detail;e.memoryTag=tag;e.choices=e.choices.map(x=>({...x,rounds:[...cleanRounds(x.rounds),extra.round]}));}e.historyChoices=[];e.rounds=[];e.roundIndex=0;e.milestoneStarted=true;e.stage="intro";e.step=0;e.affTotal=0;save();}
  const done=e.stage==="result",choices=e.stage==="intro"?e.choices:e.rounds?.[e.roundIndex]?.choices;
  if(!done&&!choices?.length){completeMilestone(e,o,c);return;}
  modalOpen(`<section class="conversation-scene milestone-scene"><p class="event-kicker">信頼度 ${e.threshold} の節目</p><h2>${text(e.title)}</h2><div class="dialog-bubble"><span class="speaker">${text(c.name)}</span><p>「${text(e.intro)}」</p></div>${e.memoryLead?`<p class="scene-narration">${text(e.memoryDetail)}</p><div class="dialog-bubble"><span class="speaker">${text(c.name)}</span><p>「${text(e.memoryLead)}」</p></div>`:""}${talkHistory(c,e.historyChoices||[])}${done?`<p>信頼の節目を迎えた。現在 ${o.aff}/100</p><button class="modal-return wide" onclick="closeModal()">本丸へ戻る</button>`:`<p class="dialog-prompt">返す言葉を選ぶ</p><div class="dialog-options">${choices.map((x,i)=>`<button ${storyRisk(x)?'class="risky-choice"':""} onclick="chooseMilestone(${i},${e.step})">${text(x.text)}${personalityBadges(x)}${storyRisk(x)?'<small>本丸状態に影響</small>':""}</button>`).join("")}</div>`}</section>`);
 }
 function completeMilestone(e,o,c){if(e.stage==="result")return;if(!o.milestones.includes(e.threshold)){o.milestones.push(e.threshold);log(c.name,`信頼度${e.threshold}の節目「${e.title}」：${(e.historyChoices||[]).map(x=>`『${x.text}』 ${x.reply}`).join(" / ")}`,"信頼突破");}e.stage="result";G.pendingEvents=G.pendingEvents.filter(p=>!(p.kind==="milestone"&&p.id===e.id&&p.threshold===e.threshold));queueMilestones();save();renderMilestone(e,c,o);}
 window.chooseMilestone=(i,step)=>{const e=G?.globalFlags.currentEvent;if(e?.kind!=="milestone"||e.stage==="result"||e.step!==step)return;const o=owned(e.id),c=sword(e.id);if(!o||!c)return;const x=e.stage==="intro"?e.choices?.[i]:e.rounds?.[e.roundIndex]?.choices?.[i];if(!x||!confirmStoryChoice(x))return;if(storyBlackDelta(x))mood(-storyBlackDelta(x));const before=o.aff;o.aff=clamp(o.aff+clamp(Number.isFinite(x.aff)?Math.trunc(x.aff):1,-4,4));o.trust=o.aff;e.affTotal+=o.aff-before;recordStoryChoice(o.id,x);e.historyChoices.push({text:x.text,reply:x.reply});e.step++;if(e.stage==="intro"){e.rounds=cleanRounds(x.rounds);e.roundIndex=0;}else e.roundIndex++;if(e.rounds[e.roundIndex]?.choices?.length){e.stage="followup";save();renderMilestone(e,c,o);}else completeMilestone(e,o,c);};
 function commonTopics(c){return [{title:"今日の本丸",minTrust:0,choices:[{text:"今日の仕事はどう？",reply:c.lines.duty,aff:2,rounds:[]},{text:"少し休んでいこう",reply:c.lines.normal,aff:1,rounds:[]}]},{title:"季節の話",minTrust:0,choices:[{text:"庭の様子を見に行こう",reply:c.lines.normal,aff:2,rounds:[]},{text:"季節の記録をつけよう",reply:c.lines.duty,aff:1,rounds:[]}]}];}
 function adjutantTopics(c){return [{title:"今日の務め",choices:[{text:"予定を確認する",reply:c.lines.duty,aff:2,rounds:[]},{text:"無理のない予定にしよう",reply:c.actionComment||c.lines.normal,aff:1,rounds:[]}]},{title:"皆の様子",choices:[{text:"報告を聞く",reply:c.lines.normal,aff:2,rounds:[]},{text:"皆の都合を聞いておこう",reply:c.lines.duty,aff:1,rounds:[]}]}];}
 window.characterArchiveCommonTopics=c=>({common:commonTopics(c),adjutant:adjutantTopics(c)});
 function topics(c,o){const own=REBUILD_CHARACTERS[c.id].topics.filter((t,i)=>t&&cleanDialogueChoices(t.choices).length&&o.aff>=(t.minTrust??(i<3?0:REBUILD.topicThresholds[Math.min(2,Math.floor((i-3)/3))])));const duty=c.id===G.adjutant?adjutantTopics(c):[];const ageTopic=storyAgeTopic(c,G.age),memoryTopic=storyMemoryTopic(c,o);return [...commonTopics(c),...own,...duty,...personalityTopics(c,o),...(ageTopic&&o.aff>=ageTopic.minTrust?[ageTopic]:[]),...(memoryTopic?[memoryTopic]:[]),...(personalityStarterTopic(c)?[personalityStarterTopic(c)]:[])];}
 function conversationMarkup({title,scene,speaker,intro,history="",choices=[],handler,result="",footer=""}){return `<section class="conversation-scene"><h2>${text(title)}</h2>${scene?`<p class="scene-narration">${text(scene)}</p>`:""}${intro?`<div class="dialog-bubble"><span class="speaker">${text(speaker)}</span><p>「${text(intro)}」</p></div>`:""}${history}${result||(!choices?.length?'<button class="modal-return wide" onclick="closeModal()">本丸へ戻る</button>':`<p class="dialog-prompt">返す言葉を選ぶ</p><div class="dialog-options">${choices.map((x,i)=>`<button ${storyRisk(x)?'class="risky-choice"':""} onclick="${handler(i)}">${text(x.text??x.label)}${personalityBadges(x)}${storyRisk(x)?'<small>信頼度・本丸状態に影響</small>':""}</button>`).join("")}</div>`)}${footer}</section>`;}
 function talkHistory(c,history){return history.map(x=>`<div class="dialog-bubble player"><span class="speaker">審神者</span><p>『${text(x.text)}』</p></div><div class="dialog-bubble"><span class="speaker">${text(c.name)}</span><p>「${text(x.reply)}」</p></div>`).join("");}
 window.startTalk=id=>{if(!G||locked()||!owned(id))return;if(hasMissionNotice()){scheduleDrain();return;}TALK_TARGET=id;openTalk();};
 window.openTalk=()=>{if(!G||locked())return;const id=TALK_TARGET||G.adjutant,c=sword(id),o=owned(id);if(!c||!o)return;
  if((G.actions<=0&&!G.globalFlags.restTalkCredit)||G.penaltySeasonsRemaining>0){modalOpen('<h2>今は話せません</h2><button class="modal-return wide" onclick="closeModal()">戻る</button>');return;}
  TALK_TARGET=id;const list=topics(c,o),studioNonce=++talkMenuNonce;modalOpen(`<div class="portrait">${characterImage(c.id)}</div><h2>${text(c.name)}との会話</h2><div class="dialog-bubble"><span class="speaker">${text(c.name)}</span><p>「${text(c.talk.intro)}」</p></div><div class="dialog-options topic-options">${list.map((t,i)=>`<button onclick="talkTopic(${i})">${text(t.title)}${t.trait?`<small class="personality-tag trait-${t.trait}">${PERSONALITY_LABELS[t.trait]} ${t.minPersonality}+</small>`:""}</button>`).join("")}${StudioRuntime.manual(id).map((t,i)=>`<button onclick="startStudioManual(${i},${studioNonce})">${text(t.title)} <small>追加会話</small></button>`).join("")}</div><button class="modal-return wide" onclick="closeModal()">戻る</button>`);};
 window.talkTopic=i=>{const c=sword(TALK_TARGET),o=owned(TALK_TARGET),t=c&&o?topics(c,o)[i]:null;if(!t)return;
  if(o.aff<15&&Math.random()<(.15+G.black/500)){modalOpen(`<h2>${text(c.name)}</h2><p>${text(c.name)}「${text(REBUILD_CHARACTERS[c.id].lowTrust)}」</p><button class="modal-return wide" onclick="closeModal()">戻る</button>`);return;}
  const nonce=++talkMenuNonce;modalOpen(conversationMarkup({title:t.title,speaker:c.name,intro:t.intro||c.talk.intro,choices:t.choices,handler:j=>`talkChoice(${i},${j},${nonce})`,footer:'<button class="modal-return wide" onclick="openTalk()">話題に戻る</button>'}));};
 // 会話の追加往復は各選択肢の rounds 配列。未指定なら従来の2往復。
 window.talkChoice=(i,j,nonce)=>{if(nonce!==undefined&&nonce!==talkMenuNonce)return;const c=sword(TALK_TARGET),o=owned(TALK_TARGET),t=c&&o?topics(c,o)[i]:null,x=t?.choices[j];if(!x||locked()||(G.actions<=0&&!G.globalFlags.restTalkCredit)||G.globalFlags.dialogue||!confirmStoryChoice(x))return;
  talkMenuNonce++;const rounds=cleanRounds(x.rounds);
  G.globalFlags.dialogue={id:c.id,title:t.title,history:[{text:x.text,reply:x.reply}],intro:t.intro||c.talk.intro,tags:storyChoiceTags(x),blackDelta:storyBlackDelta(x),aff:clamp(Number.isFinite(x.aff)?Math.trunc(x.aff):1,-4,4),rounds,index:0};showDialogue();};
 function showDialogue(){const d=G.globalFlags.dialogue,c=sword(d.id),round=d.rounds[d.index];if(!round?.choices?.length){finishDialogue();return;}
  modalOpen(conversationMarkup({title:d.title,speaker:c.name,intro:d.intro,history:talkHistory(c,d.history),choices:round.choices,handler:j=>`nextDialogue(${j},${d.index})`}));}
 window.nextDialogue=(j,step)=>{const d=G?.globalFlags.dialogue,x=d?.rounds[d.index]?.choices?.[j];if(!x||(step!==undefined&&step!==d.index)||!confirmStoryChoice(x))return;d.blackDelta=(d.blackDelta||0)+storyBlackDelta(x);d.tags.push(...storyChoiceTags(x));d.history.push({text:x.text,reply:x.reply});d.aff+=x.aff||0;d.index++;showDialogue();};
 window.finishDialogue=()=>{const d=G.globalFlags.dialogue;if(!d||(G.actions<=0&&!G.globalFlags.restTalkCredit))return closeModal();delete G.globalFlags.dialogue;const c=sword(d.id),o=owned(d.id);if(!o)return closeModal();o.aff=clamp(o.aff+d.aff);o.trust=o.aff;o.fatigue=clamp(o.fatigue-3);for(const tag of d.tags||[])recordStoryChoice(o.id,{tag});recordStoryTalk(o.id);mood(1-(d.blackDelta||0));G.globalFlags.actionCategory="会話";log(c.name,`${d.title}：${d.history.map(x=>`『${x.text}』 ${x.reply}`).join(" / ")}`,"会話");if(G.globalFlags.restTalkCredit){delete G.globalFlags.restTalkCredit;}else consume();save();modalOpen(conversationMarkup({title:d.title,speaker:c.name,intro:d.intro,history:talkHistory(c,d.history),result:`<p>信頼度 ${o.aff}/100</p><button class="modal-return wide" onclick="closeModal()">本丸へ戻る</button>`}));};
 window.talkToAdjutant=()=>{if(owned(G?.adjutant))startTalk(G.adjutant);else modalOpen('<h2>近侍がいません</h2><button onclick="closeModal()">戻る</button>');};
 window.restTalk=()=>{if(!G||G.actions<=0||G.penaltySeasonsRemaining>0||locked())return closeModal();modalOpen(`<h2>誰と休憩しますか？</h2><p>選んだ刀剣と話します。行動は1回消費します。</p><div class="choice">${G.owned.map(o=>`<button onclick="restTalkWith('${text(o.id)}')">${characterImage(o.id)}${text(sword(o.id).name)}</button>`).join("")}</div><button class="wide" onclick="closeModal()">戻る</button>`);};
 window.restTalkWith=id=>{if(!G||G.actions<=0||G.penaltySeasonsRemaining>0||locked()||G.globalFlags.restTalkCredit)return;const o=owned(id);if(!o)return;o.fatigue=clamp(o.fatigue-20);o.aff=clamp(o.aff+5);o.trust=o.aff;mood(3);G.globalFlags.actionCategory="休憩";consume();G.globalFlags.restTalkCredit=true;TALK_TARGET=id;save();openTalk();};
 const oldContinue=continueGame;
 window.continueGame=()=>{eventAfter=Date.now()+REBUILD.eventDelayMs;seasonUntil=0;oldContinue();if(G&&G.phase==="home"){registerPlayer();delete G.globalFlags.dialogue;queueMilestones();save();scheduleDrain();}};
 const oldSetView=setView;window.setView=v=>{if(locked()&&G?.phase==="home")return;return oldSetView(v);};
 window.action=name=>{if(!G||G.phase!=="home"||BATTLE||locked())return;if(G.pendingEvents.length||hasMissionNotice()){scheduleDrain();return;}if(G.actions<=0){scheduleDrain();return;}G.globalFlags.actionCategory=name;return old.action(name);};
 // 同じ行動を最大3回。毎回既存の消費・任務・資源処理を使用し、イベント待機で中断。
 window.executeBatch=(kind,amount,target,delegate=false)=>{
  if(!G||G.phase!=="home"||BATTLE||locked()||G.pendingEvents.length||G.actions<=0||G.globalFlags.devSandbox)return;
  if(delegate&&(G.age<50||!owned(G.adjutant)))return;
  if(!["遠征","内番","演練","手入れ","休憩"].includes(kind))return;
  const game=G,limit=Math.min(G.actions,3,Math.max(1,Math.trunc(Number(amount)||1)));let done=0;
  for(let i=0;i<limit;i++){
   if(G!==game||locked()||G.pendingEvents.length||G.actions<=0||G.health<=0)break;
   let id=target;
   if(delegate||!id)id=kind==="手入れ"?G.owned.filter(o=>o.hp<100).sort((a,b)=>a.hp-b.hp)[0]?.id:G.owned.slice().sort((a,b)=>a.fatigue-b.fatigue)[0]?.id;
   if(kind==="内番"&&!owned(id)||kind==="演練"&&!G.owned.length||kind==="手入れ"&&(!owned(id)||owned(id).hp>=100||G.resources.iron<50||G.resources.stone<50)||kind==="休憩"&&G.penaltySeasonsRemaining>0)break;
   G.globalFlags.actionCategory=kind;const before=G.turns;
   if(kind==="遠征"){expedition();consume();save();}
   else if(kind==="内番")doDuty(id);
   else if(kind==="演練"){window.trainingSelection=(delegate?G.owned.slice().sort((a,b)=>a.level-b.level):G.owned).slice(0,6).map(o=>o.id);confirmTraining();}
   else if(kind==="手入れ")treatSword(id);
   else restAll();
   if(G.turns!==before+1)break;done++;
  }
  if(delegate&&done)log(adj()?.name||"本丸",`運営を任され、${kind}を${done}回行った。`,"日常");
  save();modalOpen(`<h2>${delegate?"委任":"一括行動"}の結果</h2><p>${text(kind)}：${done}/${limit}回 実行しました。</p><p>${done<limit?"資材・対象の不足、またはイベント待機により中断しました。未実行分の行動は消費していません。":"行動を完了しました。"}</p><button class="wide modal-return" onclick="closeModal()">確認</button>`);
 };
 window.finishLifeStage=()=>{const e=G?.globalFlags.currentEvent;if(e?.kind!=="lifeStage"||e.stage!=="result")return;closeModal();};
 window.chooseLifeStage=i=>{const e=G?.globalFlags.currentEvent,data=LIFE_STAGE_SCENES[e?.age];if(e?.kind!=="lifeStage"||e.stage!=="intro"||!data?.choices[i])return;e.stage="result";e.choice=i;const x=data.choices[i];if(owned(G.adjutant))recordStoryChoice(G.adjutant,x);else recordPersonalityChoice(x);log("本丸",x.result,"特殊");save();renderLifeStage(e);};
 function renderLifeStage(e){const info=lifeStageInfo(e.age),data=LIFE_STAGE_SCENES[e.age];if(!data){skipEvent();return;}if(!e.prepared){e.prepared=true;e.stage="intro";count("lifeStage:"+e.age);log("本丸",info.title+"："+info.hint,"特殊");save();}const done=e.stage==="result";modalOpen(conversationMarkup({title:info.title,scene:data.scene,speaker:adj()?.name||"本丸",intro:adj()?.lines.normal||"これからも日々を重ねよう。",choices:data.choices,handler:i=>`chooseLifeStage(${i})`,result:done?`<div class="dialog-bubble player"><span class="speaker">審神者</span><p>『${text(data.choices[e.choice]?.label||"")}』</p></div><p class="scene-narration">${text(data.choices[e.choice]?.result||info.hint)}</p><button class="wide modal-return" onclick="finishLifeStage()">これからの本丸へ</button>`:""}));}
 function renderAgeMemory(e){if(!e.prepared){const scene=storyAgeScene(G,e.age);if(!scene){skipEvent();return;}Object.assign(e,scene,{prepared:true,step:0,stage:"intro",history:[]});count("ageMemory:"+e.age);log("本丸",e.title+"："+e.description,"年齢");save();}const done=e.stage==="result",round=e.rounds?.[e.step],speaker=e.cast[e.step%e.cast.length];if(!done&&!round?.choices?.length){e.stage="result";save();renderAgeMemory(e);return;}modalOpen(conversationMarkup({title:e.title,scene:e.description,history:pairLines(e.lines)+e.history.map(h=>talkHistory({name:h.name},[h])).join(""),choices:round?.choices,handler:i=>`chooseAgeMemory(${i},${e.step})`,result:done?'<button class="wide modal-return" onclick="closeModal()">本丸へ戻る</button>':""}));}
 window.chooseAgeMemory=(i,step)=>{const e=G?.globalFlags.currentEvent;if(e?.kind!=="ageMemory"||e.stage==="result"||step!==e.step)return;const x=e.rounds[e.step]?.choices[i];if(!x)return;const id=e.cast[e.step%e.cast.length],c=sword(id),o=owned(id);if(o){o.aff=clamp(o.aff+x.aff);o.trust=o.aff;recordStoryChoice(id,x);}e.history.push({name:c?.name||"本丸",text:x.text,reply:x.reply});log(c?.name||"本丸",`『${x.text}』 ${x.reply}`,"年齢");e.step++;if(e.step>=e.rounds.length){e.stage="result";queueMilestones();}save();renderAgeMemory(e);};
 function finishLife(reason){if(G.phase==="ending")return;const mean=G.owned.length?G.owned.reduce((n,o)=>n+o.aff,0)/G.owned.length:0;const tone=G.black>=55?"静かな本丸":mean>=70?"信頼の歩み":"日々の記録";G.ending={reason,tone,age:G.age,year:G.year,lastWords:"",adjutant:G.adjutant};storyEndingDetails(G);delete G.globalFlags.currentEvent;G.phase="ending";view="ending";G.pendingEvents=[];BATTLE=null;modal=null;$("modal").hidden=true;save();renderMemorial();}
 window.finishLife=finishLife;
 function memorialText(){storyEndingDetails(G);return [`刃のまにまに — 本丸の記録`,`称号：${G.ending?.title||"四季を紡いだ審神者"}`,`審神者：${G.sanName||"審神者"}`,`就任：${G.year}年目／${G.age}歳`,G.ending?.reason||"",`終了区分：${storyEndingLabel(G.ending)}`,`結び：${G.ending?.tone||"日々の記録"}`,`本丸の穏やかさ：${100-G.black}/100`,`霊力：${G.rank?.r||"不明"}／審神者Lv.${G.level}`,`初期刀：${sword(G.initialSword)?.name||G.initialSword||"不明"}`,`初鍛刀：${sword(G.initialForge)?.name||"不明"}`,`最後の近侍：${sword(G.ending?.adjutant)?.name||"なし"}`,`最後の言葉：${G.ending?.lastWords||"未記録"}`,...(G.ending?.farewells||[]).map(x=>`${x.role} ${x.name}：${x.line}`),`行動：${G.turns}回`,...Object.entries(G.actionCounts).map(([k,v])=>`${k}：${v}回`),...G.owned.map(o=>`${sword(o.id).name}　信頼度 ${o.aff}/100`),...G.destroyed.map(o=>`${o.name}　${o.year}年目 ${o.season} ${o.cause}`),...G.logs.slice().reverse().map(x=>`${x.year}年目 ${x.season} ${x.who}：${x.text}`)].join("\n");}
 function renderMemorial(){storyEndingDetails(G);$("nav").hidden=true;$("status").hidden=true;$("fold").hidden=true;$("app").innerHTML=`<section class="paper memorial-cover"><p class="event-kicker">本丸歳時記・結び</p><h2>${text(G.ending?.title)}</h2><p>${G.age}歳／就任${G.year}年目</p><p>${text(storyEndingLabel(G.ending))}：${text(G.ending?.reason)}</p><div class="memorial-farewells">${(G.ending?.farewells||[]).map(x=>`<div class="dialog-bubble"><span class="speaker">${text(x.role)}・${text(x.name)}</span><p>「${text(x.line)}」</p></div>`).join("")||'<p>日誌に残る皆の歩みを振り返る。</p>'}</div>${G.ending?.lastWords?`<p>審神者：${text(G.ending.lastWords)}</p>`:'<button class="wide" onclick="finalDialogue()">最後の言葉を記す</button>'}<div class="dialog-options"><button onclick="openShareMemorial()">SNS用の記録カード</button><button onclick="copyMemorial()">全内容をコピー</button><button onclick="saveMemorialImage()">記録を画像保存</button></div><details><summary>すべての本丸の記録を読む</summary><pre class="memorial">${text(memorialText())}</pre></details><button class="wide modal-return" onclick="resetAsk()">最初から</button><p class="fan-disclaimer">刃のまにまに</p></section>`;}
 window.finalDialogue=()=>{if(G?.phase!=="ending"||G.ending.lastWords)return;storyEndingDetails(G);const c=G.owned.some(o=>o.id===G.ending.adjutant)?sword(G.ending.adjutant):null;modalOpen(conversationMarkup({title:"最後の言葉",scene:G.ending.kind==="assault"?"日誌に残された言葉として記す。":"これまでの本丸の歩みを振り返る。",speaker:c?.name||"本丸",intro:G.ending.kind==="assault"?"":G.ending.tone==="静かな本丸"?(c?.lines.dark||"静かに記録を残そう。"): (c?.lines.farewell||"これまでの日々を記録に残そう。"),choices:farewellChoices(),handler:i=>`recordFarewell(${i})`}));};
 function farewellChoices(){const kind=G.ending.kind;return (kind==="assault"?["本丸の皆が穏やかに過ごせますように。","これまでありがとう。日々の記録を大切に。"]:kind==="health"?["これまでありがとう。これからは皆に任せるね。","また季節の便りを聞かせてね。"]:["これまでありがとう。","皆と過ごした季節を大切に。","これからの本丸も穏やかでありますように。"]).map(text=>({text}));}
 window.recordFarewell=(i=0)=>{if(G?.phase!=="ending"||G.ending.lastWords)return;const x=farewellChoices()[i];if(!x)return;G.ending.lastWords=x.text;recordPersonalityChoice(x);save();closeModal();};
 window.copyMemorial=async()=>{try{await navigator.clipboard.writeText(memorialText());alert("コピーしました。");}catch{const el=document.createElement("textarea");el.value=memorialText();document.body.append(el);el.select();document.execCommand("copy");el.remove();}};
 // 記録全体をページ分割し、スマホで保存しやすいPNGを生成する。
 function memorialPages(){const lines=memorialText().split("\n").flatMap(l=>Array.from(l).length?Array.from({length:Math.ceil(Array.from(l).length/32)},(_,i)=>Array.from(l).slice(i*32,(i+1)*32).join("")):[""]);return Array.from({length:Math.ceil(lines.length/40)},(_,i)=>lines.slice(i*40,(i+1)*40));}
 window.saveMemorialImage=()=>{const pages=memorialPages();modalOpen(`<h2>記録画像を保存</h2><p>全${pages.length}ページ。記録を順番に保存できます。</p>${pages.map((_,i)=>`<button class="wide" onclick="downloadMemorialPage(${i})">${i+1} / ${pages.length} ページを保存</button>`).join("")}<button class="modal-return wide" onclick="closeModal()">戻る</button>`);};
 window.downloadMemorialPage=i=>{const pages=memorialPages(),lines=pages[i];if(!lines)return;const canvas=document.createElement("canvas"),width=900,height=180+lines.length*39;canvas.width=width;canvas.height=height;const ctx=canvas.getContext("2d");if(!ctx)return alert("画像生成が利用できません。全文コピーをお試しください。");ctx.fillStyle="#eee5d6";ctx.fillRect(0,0,width,height);ctx.fillStyle="#fcf8ef";ctx.fillRect(22,22,width-44,height-44);ctx.strokeStyle="#a3947f";ctx.lineWidth=2;ctx.strokeRect(22,22,width-44,height-44);ctx.fillStyle="#47382e";ctx.font="bold 32px sans-serif";ctx.fillText("本丸の記録",50,70);ctx.font="24px sans-serif";lines.forEach((line,j)=>ctx.fillText(line,50,118+j*39));ctx.font="18px sans-serif";ctx.fillText(`刃のまにまに   ${i+1}/${pages.length}`,50,height-44);canvas.toBlob(blob=>{if(!blob)return alert("画像を作れませんでした。");const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`honmaru-memorial-${i+1}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);},"image/png");};
 window.memorialPageCount=()=>memorialPages().length;
 let shareCard=null,shareGeneration=0;
 function shareSummary(){storyEndingDetails(G);return ["刃のまにまに — 本丸歳時記",G.ending.title,`${G.age}歳／就任${G.year}年目`, `最後の所属 ${G.owned.length}振り・行動 ${G.turns}回`, `穏やかさ ${100-G.black}/100`, `近侍：${sword(G.ending.adjutant)?.name||"なし"}`].join("\n");}
 window.openShareMemorial=()=>{if(G?.phase!=="ending")return;const serial=++shareGeneration;shareCard=null;modalOpen(`<h2>SNS用の記録カード</h2><p class="muted">審神者名・日誌・最後の言葉は含めません。公開する内容はご自身で確認してください。</p><div class="share-preview"><pre>${text(shareSummary())}</pre></div><img id="share-card-preview" alt="記録カード" hidden><button class="wide" onclick="downloadShareMemorial()">PNGを保存</button><button class="wide" onclick="shareMemorial()">共有する（対応端末のみ）</button><button class="wide modal-return" onclick="closeModal()">戻る</button>`);const canvas=document.createElement("canvas");if(!canvas.getContext)return;canvas.width=900;canvas.height=620;const ctx=canvas.getContext("2d");if(!ctx)return;ctx.fillStyle="#e8dcc9";ctx.fillRect(0,0,900,620);ctx.fillStyle="#fffaf0";ctx.fillRect(24,24,852,572);ctx.strokeStyle="#aa9574";ctx.lineWidth=2;ctx.strokeRect(40,40,820,540);ctx.textAlign="center";ctx.fillStyle="#534232";shareSummary().split("\n").forEach((l,i)=>{ctx.font=i===1?"bold 38px sans-serif":"26px sans-serif";ctx.fillText(l,450,[108,195,280,345,405,465][i],780);});ctx.font="20px sans-serif";ctx.fillText("非公式ファンゲーム　v"+REBUILD.release,450,548);canvas.toBlob(blob=>{if(!blob||serial!==shareGeneration)return;shareCard=blob;const img=$("share-card-preview");if(img){img.src=canvas.toDataURL("image/png");img.hidden=false;}},"image/png");};
 window.downloadShareMemorial=()=>{if(!shareCard)return alert("画像を生成できていません。記録を画像保存、または全文コピーをお試しください。");const url=URL.createObjectURL(shareCard),a=document.createElement("a");a.href=url;a.download="honmaru-share.png";a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);};
 window.shareMemorial=async()=>{if(G?.phase!=="ending")return;try{if(shareCard&&typeof File!=="undefined"&&navigator.share){const file=new File([shareCard],"honmaru-share.png",{type:"image/png"});if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:"本丸の記録"});return;}}if(navigator.share){await navigator.share({text:shareSummary()});return;}if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(shareSummary());alert("共有用の文章をコピーしました。");return;}alert("この端末では共有機能が使えません。PNG保存をご利用ください。");}catch(e){if(e?.name!=="AbortError")alert("共有できませんでした。PNG保存をご利用ください。");}};


 render();
})();
/* 鍛刀中の長押しによるブラウザ選択・コンテキストメニューを抑止。 */
for(const type of ["contextmenu","selectstart","dragstart"]){document.addEventListener(type,e=>{if(e.target?.closest?.("#initial-forge,#forge-hold,.forge-scene"))e.preventDefault();},true);}
