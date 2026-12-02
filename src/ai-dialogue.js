/* 辞令画面の開発用AIテスト専用。通常ゲームでは接続・生成しない。 */
(() => {
 const key="hanomanimani_ai_endpoint";
 const tokenKey="hanomanimani_ai_access";
 const tokenEndpointKey="hanomanimani_ai_access_endpoint";
 // 一元化：開発テスト・接続確認とも、コード指定が優先。空欄の時のみ開発者の保存先を使用。
 // トークンは発行先URLに結び付ける。別のURLへ古い秘密値を送信しない。
 function httpsEndpoint(value){try{const u=new URL(String(value||"").trim());return u.protocol==="https:"&&!u.username&&!u.password&&!u.hash?u.href:"";}catch{return "";}}
 function resolveEndpoint(candidate){const fixed=String(REBUILD.aiEndpoint||"").trim();return httpsEndpoint(fixed|| (candidate===undefined?localStorage.getItem(key):candidate));}
 function connection(){const endpoint=resolveEndpoint();return {endpoint,token:endpoint&&sessionStorage.getItem(tokenEndpointKey)===endpoint?sessionStorage.getItem(tokenKey)||"":""};}
 function formConnection(){return {endpoint:resolveEndpoint($("ai-endpoint")?.value),token:$("ai-access")?.value.trim()||""};}

 // テストセッションはメモリ内だけ。ゲーム状態・日誌・行動回数には書き込まない。
 let testSession=null;
 function activeTest(){return !!testSession&&G===testSession.game&&G?.phase==="profile"&&view==="profile";}
 const normalClose=window.closeModal;
 window.closeModal=(...args)=>{
  if(activeTest()){testSession=null;$("modal").hidden=true;modal=null;return;}
  testSession=null;
  return normalClose(...args);
 };
 function returnFromSettings(){if(activeTest())showTestConversation();else closeModal();}
 // 開発テスト専用の通信経路。Worker側の認証、利用上限、検査を変更しない。
 async function requestAI(c,message,context,endpoint,token){
  const res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},body:JSON.stringify({character:{name:c.name,type:c.type,call:c.call,speech:c.speech,personality:c.personality,firstPerson:c.firstPerson,othersCall:c.othersCall,clan:c.clan,strength:c.strength,weakness:c.weakness,lines:c.lines},message,context,final:false}),signal:AbortSignal.timeout(25000)});
  if(!res.ok)throw Error("HTTP "+res.status);
  const data=await res.json(),reply=String(data.reply||"").trim().slice(0,1200);
  if(!reply)throw Error("応答なし");return {reply,filtered:Boolean(data.filtered)};
 }
 window.openAIConversationTest=id=>{
  if(!REBUILD.aiTestEnabled||!G||G.phase!=="profile"||view!=="profile"||!REBUILD_CHARACTERS[id]||$("san-name")?.value.trim()!==REBUILD.aiTestPrefix+REBUILD_CHARACTERS[id].name)return;
  testSession={id,game:G,history:[],draft:"",notice:"",stage:"conversation",request:0};showTestConversation();
 };
 window.openCharacterArchiveFromAI=()=>{if(!activeTest())return;testSession.draft=$("ai-message")?.value||"";testSession.stage="studio";testSession.request++;openCharacterArchive(testSession.id);};
 window.returnStudioAI=()=>{if(activeTest())showTestConversation();};
 function showTestConversation(){
  const session=testSession;if(!activeTest())return;
  session.stage="conversation";session.request++;
  const c=REBUILD_CHARACTERS[session.id];
  modalOpen(`<div class="portrait">${characterImage(c.id)}</div><h2>${safeText(c.name)}とのAI会話テスト</h2><p class="muted">開発用テスト・セーブや行動回数に影響しません。送信には接続設定が必要です。</p><p>入力と直近のテスト会話を外部AIへ送信します。個人情報は入力しないでください。</p>${session.history.map(x=>`<p>『${safeText(x.message)}』</p><p>${safeText(c.name)}「${safeText(x.reply)}」</p>`).join("")}${session.notice?`<p class="muted" role="status">${safeText(session.notice)}</p>`:""}<label for="ai-message">話したいこと</label><textarea id="ai-message" maxlength="1000" rows="4" placeholder="ゲーム内で話したいこと">${safeText(session.draft)}</textarea><button id="ai-send" onclick="sendAITestConversation()">同意して送信</button><button onclick="openAISettings()">接続設定</button><button class="wide" onclick="openCharacterArchiveFromAI()">刀剣別 会話・イベント台帳（閲覧専用）</button><details class="dev-event-menu"><summary>イベントテスト</summary>${[["assault","襲撃"],["cold","風邪"],["sortie","出陣"],["dutyInvite","審神者参加型内番"]].map(([k,l])=>`<button class="wide" onclick="startEventTest('${k}')">${l}</button>`).join("")}</details><button onclick="closeModal()">テストを終了（辞令画面へ）</button>`);
 }
 window.sendAITestConversation=async()=>{
  const session=testSession;if(!session||G?.phase!=="profile"||view!=="profile"||session.stage!=="conversation"||session.busy)return;
  const c=REBUILD_CHARACTERS[session.id],message=$("ai-message")?.value.trim();if(!message)return;
  const {endpoint,token}=connection();session.draft=message;
  if(!endpoint||!token){session.notice="AI接続設定を入力してください。";showTestConversation();return;}
  session.busy=true;const request=++session.request,button=$("ai-send");button.disabled=true;button.textContent="通信中…";
  try{
   const context=session.history.slice(-3).flatMap(x=>["審神者："+x.message.slice(0,240),c.name+"："+x.reply.slice(0,240)]);
   const data=await requestAI(c,message,context,endpoint,token);
   if(testSession!==session||session.request!==request||session.stage!=="conversation")return;
   if(data.filtered){session.notice=data.reply;}else{session.history.push({message,reply:data.reply});session.history=session.history.slice(-20);session.notice="";}
   session.draft="";showTestConversation();
  }catch(e){if(testSession===session&&session.request===request&&session.stage==="conversation"){session.notice="AI通信に失敗しました。接続設定・利用制限を確認してください。";showTestConversation();}}
  finally{session.busy=false;}
 };

 window.openAISettings=()=>{if(!activeTest())return;if(testSession){if(testSession.stage==="conversation")testSession.draft=$("ai-message")?.value||"";testSession.stage="settings";testSession.request++;}modalOpen(`<h2>AI会話の接続設定</h2><p>AIは任意です。外部サービスへ入力・人物設定・関連記録を送信します。個人情報を入力しないでください。</p><label>Worker URL（コード指定時は固定）</label><input class="ai-config" id="ai-endpoint" type="url" value="${safeText(resolveEndpoint())}" ${REBUILD.aiEndpoint?"readonly":""} placeholder="https://..."><label>接続用トークン（APIキーではありません）</label><input class="ai-config" id="ai-access" type="password" value="${safeText(connection().token)}"><button onclick="saveAISettings()">設定を保存</button><button onclick="testAIConnection()">接続確認（AI応答なし）</button><button onclick="showAIDemo()">無料の表示サンプル</button><button onclick="clearAISettings()">設定を消去</button><button onclick="returnAISettings()">${testSession?"テスト会話に戻る":"戻る"}</button>`);};
 window.returnAISettings=returnFromSettings;
 window.saveAISettings=()=>{if(!activeTest())return;try{const {endpoint,token}=formConnection();if(!endpoint)throw Error();if(!REBUILD.aiEndpoint)localStorage.setItem(key,endpoint);sessionStorage.setItem(tokenKey,token);sessionStorage.setItem(tokenEndpointKey,endpoint);returnFromSettings();}catch{alert("HTTPSのWorker URLを設定してください。コード内のURLがある場合はその値を確認してください。");}};
 window.showAIDemo=()=>activeTest()&&modalOpen('<h2>AI会話の表示サンプル</h2><p>通信なし・固定例文（AI生成ではありません）</p><p>『季節の景色について教えて』</p><p>近侍「季節の移ろいを、日誌にも残しておこう。」</p><button onclick="openAISettings()">設定に戻る</button>');
 window.testAIConnection=async()=>{if(!activeTest())return;const {endpoint,token}=formConnection();try{if(!endpoint||!token)throw Error("設定が必要");const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},body:JSON.stringify({test:true}),signal:AbortSignal.timeout(15000)});const d=await r.json();alert(r.ok&&d.ready?"Workerの接続・設定確認に成功しました（実AI応答は未確認）。":"接続エラー：HTTP "+r.status);}catch{alert("接続できません。URL・トークン・Worker設定を確認してください。");}};
 window.clearAISettings=()=>{if(!activeTest())return;localStorage.removeItem(key);sessionStorage.removeItem(tokenKey);sessionStorage.removeItem(tokenEndpointKey);returnFromSettings();};
})();
