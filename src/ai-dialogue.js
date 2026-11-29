/* AI自由会話（任意）。APIキーはサーバーのみ。接続未設定時は固定会話で遊べる。 */
(() => {
 const key="hanomanimani_ai_endpoint";
 const tokenKey="hanomanimani_ai_access";
 // テストセッションはメモリ内だけ。ゲーム状態・日誌・行動回数には書き込まない。
 let testSession=null;
 const normalClose=window.closeModal;
 window.closeModal=(...args)=>{
  if(testSession){testSession=null;$("modal").hidden=true;modal=null;return;}
  return normalClose(...args);
 };
 function returnFromSettings(){if(testSession)showTestConversation();else closeModal();}
 // 通常会話・テスト会話共通の通信経路。Worker側の認証、利用上限、検査を変更しない。
 async function requestAI(c,message,context,final,endpoint,token){
  const res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},body:JSON.stringify({character:{name:c.name,type:c.type,call:c.call,speech:c.speech,personality:c.personality,lines:c.lines},message,context,final:Boolean(final)}),signal:AbortSignal.timeout(25000)});
  if(!res.ok)throw Error("HTTP "+res.status);
  const data=await res.json(),reply=String(data.reply||"").trim().slice(0,1200);
  if(!reply)throw Error("応答なし");return {reply,filtered:Boolean(data.filtered)};
 }
 window.openAIConversationTest=id=>{
  if(!REBUILD.aiTestEnabled||!G||G.phase!=="profile"||view!=="profile"||!REBUILD_CHARACTERS[id])return;
  testSession={id,history:[],draft:"",notice:"",stage:"conversation",request:0};showTestConversation();
 };
 function showTestConversation(){
  const session=testSession;if(!session)return;
  session.stage="conversation";session.request++;
  const c=REBUILD_CHARACTERS[session.id];
  modalOpen(`<div class="portrait">${characterImage(c.id)}</div><h2>${safeText(c.name)}とのAI会話テスト</h2><p class="muted">開発用テスト・セーブや行動回数に影響しません。送信には接続設定が必要です。</p><p>入力と直近のテスト会話を外部AIへ送信します。個人情報は入力しないでください。</p>${session.history.map(x=>`<p>『${safeText(x.message)}』</p><p>${safeText(c.name)}「${safeText(x.reply)}」</p>`).join("")}${session.notice?`<p class="muted" role="status">${safeText(session.notice)}</p>`:""}<label for="ai-message">話したいこと</label><textarea id="ai-message" maxlength="1000" rows="4" placeholder="ゲーム内で話したいこと">${safeText(session.draft)}</textarea><button id="ai-send" onclick="sendAITestConversation()">同意して送信</button><button onclick="openAISettings()">接続設定</button><button onclick="closeModal()">テストを終了（辞令画面へ）</button>`);
 }
 window.sendAITestConversation=async()=>{
  const session=testSession;if(!session||session.stage!=="conversation"||session.busy)return;
  const c=REBUILD_CHARACTERS[session.id],message=$("ai-message")?.value.trim();if(!message)return;
  const endpoint=localStorage.getItem(key)||REBUILD.aiEndpoint,token=sessionStorage.getItem(tokenKey);session.draft=message;
  if(!endpoint||!token){session.notice="AI接続設定を入力してください。";showTestConversation();return;}
  session.busy=true;const request=++session.request,button=$("ai-send");button.disabled=true;button.textContent="通信中…";
  try{
   const context=session.history.slice(-3).flatMap(x=>["審神者："+x.message.slice(0,240),c.name+"："+x.reply.slice(0,240)]);
   const data=await requestAI(c,message,context,false,endpoint,token);
   if(testSession!==session||session.request!==request||session.stage!=="conversation")return;
   if(data.filtered){session.notice=data.reply;}else{session.history.push({message,reply:data.reply});session.history=session.history.slice(-20);session.notice="";}
   session.draft="";showTestConversation();
  }catch(e){if(testSession===session&&session.request===request&&session.stage==="conversation"){session.notice="AI通信に失敗しました。接続設定・利用制限を確認してください。";showTestConversation();}}
  finally{session.busy=false;}
 };

 window.openAISettings=()=>{if(!testSession)return;if(testSession){if(testSession.stage==="conversation")testSession.draft=$("ai-message")?.value||"";testSession.stage="settings";testSession.request++;}modalOpen(`<h2>AI会話の接続設定</h2><p>AIは任意です。外部サービスへ入力・人物設定・関連記録を送信します。個人情報を入力しないでください。</p><label>Worker URL</label><input class="ai-config" id="ai-endpoint" type="url" value="${safeText(REBUILD.aiEndpoint||localStorage.getItem(key)||"")}" placeholder="https://..."><label>接続用トークン（APIキーではありません）</label><input class="ai-config" id="ai-access" type="password" value="${safeText(sessionStorage.getItem(tokenKey)||"")}"><button onclick="saveAISettings()">設定を保存</button><button onclick="testAIConnection()">接続確認（AI応答なし）</button><button onclick="showAIDemo()">無料の表示サンプル</button><button onclick="clearAISettings()">設定を消去</button><button onclick="returnAISettings()">${testSession?"テスト会話に戻る":"戻る"}</button>`);};
 window.returnAISettings=returnFromSettings;
 window.saveAISettings=()=>{if(!testSession)return;try{const url=new URL($("ai-endpoint").value.trim());if(url.protocol!=="https:")throw Error();localStorage.setItem(key,url.href);sessionStorage.setItem(tokenKey,$("ai-access").value);returnFromSettings();}catch{alert("HTTPSのWorker URLを入力してください。");}};
 window.showAIDemo=()=>testSession&&modalOpen('<h2>AI会話の表示サンプル</h2><p>通信なし・固定例文（AI生成ではありません）</p><p>『季節の景色について教えて』</p><p>近侍「季節の移ろいを、日誌にも残しておこう。」</p><button onclick="openAISettings()">設定に戻る</button>');
 window.testAIConnection=async()=>{if(!testSession)return;const endpoint=$("ai-endpoint")?.value.trim(),token=$("ai-access")?.value;try{if(new URL(endpoint).protocol!=="https:"||!token)throw Error("設定が必要");const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},body:JSON.stringify({test:true}),signal:AbortSignal.timeout(15000)});const d=await r.json();alert(r.ok&&d.ready?"Workerの接続・設定確認に成功しました（実AI応答は未確認）。":"接続エラー：HTTP "+r.status);}catch{alert("接続できません。URL・トークン・Worker設定を確認してください。");}};
 window.clearAISettings=()=>{if(!testSession)return;localStorage.removeItem(key);sessionStorage.removeItem(tokenKey);returnFromSettings();};
 window.openAIConversation=(id,final=false)=>{const c=REBUILD_CHARACTERS[id],o=owned(id);if(!c||(!final&&(!o||o.aff<100||G.actions<=0)))return;
  modalOpen(`<h2>${safeText(c.name)}との${final?"最後の":"自由"}会話</h2><p>入力と関係する日誌を外部AIへ送信します。個人情報は含めないでください。</p><textarea id="ai-message" maxlength="1000" rows="4" placeholder="ゲーム内で話したいこと"></textarea><button id="ai-send" onclick="sendAIConversation('${id}',${final})">同意して送信</button><button onclick="closeModal()">戻る</button>`);};
 window.sendAIConversation=async(id,final)=>{const c=REBUILD_CHARACTERS[id],o=owned(id),message=$("ai-message")?.value.trim();if(!message||!c||(!final&&(!o||o.aff<100||G.actions<=0)))return;
  const endpoint=REBUILD.aiEndpoint||localStorage.getItem(key),token=sessionStorage.getItem(tokenKey);if(!endpoint||!token){alert("現在AI会話は利用できません。通常の会話をご利用ください。");return;}
  const game=G;const button=$("ai-send");button.disabled=true;button.textContent="通信中…";
  try{const context=G.logs.filter(x=>x.who===c.name).slice(0,6).map(x=>String(x.text).slice(0,240));
   const data=await requestAI(c,message,context,final,endpoint,token);const reply=data.reply;if(G!==game||button.isConnected===false||$("modal").hidden||G.globalFlags.currentEvent||(!final&&(!owned(id)||G.phase!=="home"||G.actions<=0)))return;
   if(data.filtered){modalOpen(`<h2>話題の変更</h2><p>${safeText(reply)}</p><button onclick="closeModal()">戻る</button>`);return;}if(final)G.ending.lastWords=message;else{G.globalFlags.actionCategory="会話";consume();}
   entry(c.name,`自由会話：『${message}』\n${c.name}「${reply}」`);save();modalOpen(`<h2>${safeText(c.name)}</h2><p>『${safeText(message)}』</p><p>${safeText(c.name)}「${safeText(reply)}」</p><button onclick="closeModal()">戻る</button>`);
  }catch(e){console.error("AI接続失敗",e);alert("AI会話を利用できませんでした。通常の会話をご利用ください。");if(button.isConnected){button.disabled=false;button.textContent="同意して送信";}}
 };
})();
