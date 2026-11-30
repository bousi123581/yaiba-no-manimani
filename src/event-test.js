/* 開発用イベントテスト。辞令の開発名でのみ起動。独立した一時本丸で既存の処理を実行。 */
(() => {
 let sandbox=null;
 const originalClose=window.closeModal, originalModal=window.modalOpen, originalBattleView=window.renderBattleView, originalRender=window.render;
 const backButton='<button class="wide modal-return dev-exit" onclick="exitEventTest()">テストメニューへ戻る（保存しない）</button>';
 window.startEventTest=kind=>{if(sandbox||!REBUILD.aiTestEnabled||G?.phase!=="profile"||view!=="profile"||!['assault','cold','sortie','dutyInvite'].includes(kind))return;const c=SWORDS.find(c=>$('san-name').value.trim()===REBUILD.aiTestPrefix+c.name);if(!c)return;
  sandbox={profile:G,id:c.id,name:$('san-name').value,kind};originalClose();G=fresh();G.globalFlags.devSandbox=true;G.phase="home";G.sanName="開発テスト";G.age=20;G.deathAge=120;G.health=100;G.actions=G.maxActions;G.pendingEvents=[];G.owned=[];BATTLE=null;view="home";grant(c.id);for(const other of SWORDS.filter(x=>x.id!==c.id).slice(0,3))grant(other.id);G.adjutant=c.id;
  if(kind==='sortie'){view='actions';combat();}else{G.globalFlags.currentEvent={kind,id:c.id,...(kind==='dutyInvite'?{taskId:DUTY_EVENTS.filter(validDutyEvent)[Math.floor(Math.random()*DUTY_EVENTS.filter(validDutyEvent).length)]?.id}:{})};resumePendingEvent();}
 };
 window.exitEventTest=()=>{if(!sandbox)return;const s=sandbox;sandbox=null;G=s.profile;BATTLE=null;TALK_TARGET=null;view="profile";$("modal").hidden=true;modal=null;render();$("san-name").value=s.name;openAIConversationTest(s.id);};
 window.modalOpen=(html,...args)=>originalModal(sandbox?`<p class="dev-label">開発テスト・記録には反映されません</p>${html}${backButton}`:html,...args);
 window.renderBattleView=(...args)=>{const r=originalBattleView(...args);if(sandbox)$("app").insertAdjacentHTML("beforeend",backButton);return r;};
 window.render=(...args)=>{const r=originalRender(...args);if(sandbox)$("nav").hidden=true;return r;};
 window.closeModal=(...args)=>{if(!sandbox)return originalClose(...args);if(sandbox.kind==='sortie'&&BATTLE)return originalClose(...args);if(G.globalFlags.currentEvent?.stage==='result'||sandbox.kind==='sortie'&&!BATTLE){exitEventTest();return;}return originalClose(...args);};
 // 結果からの帰還は元の finishBattle が setView を続けるため、テスト中だけ直接戻す。
 const originalFinish=window.finishBattle;window.finishBattle=(...args)=>sandbox?exitEventTest():originalFinish(...args);
})();
