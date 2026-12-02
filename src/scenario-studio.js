/* v10.13 裏コマンド：閲覧専用の刀剣別会話・イベント台帳。
 * キャラクター・セーブ・下書き・外部サービスには書き込まない。
 * v10.12 の公開済み STUDIO_EVENTS 実行機能とは独立。 */
const CharacterArchive=(()=>{
 const h=safeText;
 const groups=[['profile','基本設定・日常台詞'],['talk','審神者発の通常会話'],['auto','刀剣発・自主イベント'],['milestone','信頼度の節目'],['personality','性格別会話'],['age','年齢・成長'],['memory','個別記憶・追加応答'],['gift','幼年期の贈り物'],['cold','風邪・休養'],['duty','審神者参加型内番'],['ending','任期終了・別れ'],['pair','刀剣同士の固有交流'],['generic','汎用刀剣交流'],['custom','追加シナリオ'],['common','その他の共通イベント・仕様']];
 const labels={...StudioData.labels,id:'ID',name:'名前',detail:'地の文',lead:'導入',round:'追加の会話',cast:'登場刀剣',title:'話題名',intro:'導入台詞',line:'刀剣の台詞',text:'選択肢／台詞',label:'選択肢',reply:'返答',result:'結果・地の文',description:'状況',scene:'場面',choices:'選択肢',rounds:'続きの会話',lines:'台詞',minTrust:'必要信頼度',maxTrust:'最大信頼度',minAge:'最低年齢',maxAge:'最高年齢',trait:'性格',minPersonality:'必要性格値',tag:'性格タグ',tags:'性格タグ',aff:'信頼度変動',blackDelta:'本丸の状態変動',repeat:'発生回数',cooldown:'再発生までの間隔',group:'交流グループ',pair:'登場刀剣',actors:'登場刀剣',trigger:'発生方法',conditions:'発生条件',mode:'条件の組み合わせ',chance:'抽選率（%）',nodes:'会話場面',start:'開始場面',next:'次の会話',speaker:'発言者',replies:'返答',effects:'数値変動',flag:'選択記録',normal:'顕現・本丸',expedition:'遠征',duty:'内番',dark:'本丸の状態悪化時',farewell:'別れ',care:'穏やか',order:'冷静',humor:'ユーモア',rest:'休息',life:'寿命',health:'体調',assault:'襲撃',notice:'気づいた時',work:'仕事・作業中',recover:'回復時',invite:'誘い',accept:'承諾',decline:'辞退',finish:'終了',quality:'仕上がり',team:'連携',horse:'馬当番',field:'畑当番',practice:'手合わせの見守り',kitchen:'厨当番',clean:'掃除当番',prompt:'作業内容',stages:'作業段階',score:'成果点',category:'分類',key:'項目',op:'比較',value:'値',actionComment:'行動時コメント',childGift:'贈り物の品',expeditionFlavor:'出陣道中の描写',choiceResponses:'自主イベントの予備返答',lowTrust:'低信頼台詞',highTrust:'高信頼台詞'};
 const names=id=>SWORDS.find(c=>c.id===id)?.name|| (id==='iwatoushi'?'岩融（未登録）':id);
 const values={care:'穏やか',order:'冷静',humor:'ユーモア',once:'一度だけ',repeat:'繰り返し',free:'何度でも',year:'年に一度',season:'季節に一度',manual:'審神者発',auto:'刀剣発',action:'行動後',all:'すべて',any:'いずれか'};
 const isObj=v=>v!==null&&typeof v==='object';
 const label=k=>labels[k]||k;
 function build(id){const c=SWORDS.find(x=>x.id===id);if(!c)return [];const s=c.story||{}, out=[];const add=(group,title,data,info='',pair=null)=>{if(data!==undefined&&data!==null)out.push({group,title,data,info,pair});};
  add('profile','基本設定・口調・呼称',Object.fromEntries(Object.entries(c).filter(([k])=>!['story','talk','eventRules','milestones','choiceResponses','lines','childGift','lowTrust','highTrust','actionComment','expeditionFlavor'].includes(k))));
  add('profile','顕現・日常・近侍・出陣等',Object.fromEntries(['lines','lowTrust','highTrust','actionComment','expeditionFlavor','choiceResponses'].filter(k=>c[k]!==undefined).map(k=>[k,c[k]])));
  add('talk','通常会話の共通導入',{intro:c.talk?.intro});
  const shared=characterArchiveCommonTopics(c);for(const t of shared.common)add('talk',t.title,{intro:c.talk.intro,...t},'全刀剣共通話題');for(const t of shared.adjutant)add('talk',t.title,{intro:c.talk.intro,...t},'近侍専用の共通話題');
  for(const t of c.talk?.topics||[])add('talk',t.title,t,`信頼度 ${t.minTrust??'従来の話題順に応じる'}`);const starter=personalityStarterTopic(c);if(starter)add('talk',starter.title,starter,'信頼度0・性格値による制限なし');
  for(const t of c.eventRules||[])add('auto',t.title,t,`${values[t.repeat]||t.repeat||'条件指定なし'}${t.cooldown!=null?'／間隔 '+t.cooldown:''}`);
  for(const [n,t] of Object.entries(c.milestones||{}))add('milestone',`信頼度 ${n}：${t.title||'節目'}`,t);
  if(s.milestoneLead)add('milestone','個別記憶が優勢な時の追加台詞',s.milestoneLead,'共通の記憶会話に追加される');
  for(const t of s.personalityTopics||[])add('personality',t.title,t,`${values[t.trait]||t.trait} ${t.minPersonality}以上・信頼度 ${t.minTrust}以上／審神者発・刀剣発`);
  add('age','20・35・50・70歳の専用台詞',s.age,'20・35歳は幼年就任者、50・70歳は成人就任者の節目など');add('age','年齢の節目・追加返答',s.ageAlternates);
  for(const age of [20,35,50,70]){const scene=storyAgeScene({initialSword:id,initialForge:id,adjutant:id,owned:[{id}]},age);add('age',`${age}歳の節目（この刀剣が登場する例）`,scene,'実際には初期刀・初鍛刀・近侍の組み合わせで話者が変わる');}
  for(const age of [50,70])add('age',`${age}歳以降の通常会話（共通分岐＋個別台詞）`,storyAgeTopic(c,age),'信頼度50以上');
  add('memory','接し方の傾向への反応',s.memory,'個別記憶が3以上かつ他より多い場合など');add('memory','個別記憶・年齢会話などの追加返答',s.replies);
  for(const tag of STORY_TAGS){const record={maxStreak:0,sorties:0,expeditions:0};const topic=storyMemoryTopic(c,{aff:50},tag,record);add('memory',topic.title,topic,`${values[tag]}の記憶優勢・信頼度50以上`);for(const n of [60,80,100])add('memory',`信頼度${n}：${values[tag]}の記憶による追加往復`,storyMemoryRound(c,n,tag,record),'地の文は交流履歴で変化');}
  add('gift','小さな贈り物',{childGift:c.childGift,...childGiftScene(c)},'15歳以下の贈り物イベント');
  add('cold','専用台詞',Object.fromEntries(['notice','work','recover'].map((k,i)=>[k,storyColdLine(c,i)||'共通台詞を使用'])));for(const t of COLD_GAME_STEPS)add('cold',t.title,t,'共通選択肢・休養と連携');
  for(const t of DUTY_EVENTS){const v=s.dutyEvents?.[t.id]||{};add('duty',t.title,{...t,invite:v.invite||t.invite,accept:v.accept,decline:v.decline,work:v.work,finish:v.finish,quality:s.dutyFeedback?.quality,team:s.dutyFeedback?.team},'共通の作業選択肢＋刀剣固有の台詞');}
  add('ending','終了理由別の別れの言葉',s.farewell,'最後の近侍・初期刀・初鍛刀など');
  for(const p of PAIR_TALKS.filter(p=>p.pair.includes(id)))add('pair',p.title,p,p.pair.map(names).join(' × '),p.pair);
  for(const p of PENDING_PAIR_TALKS.filter(p=>p.pair.includes(id)&&!PAIR_TALKS.some(q=>q.id===p.id)))add('pair',p.title,p,'未発生：相手の刀剣が未登録 ／ '+p.pair.map(names).join(' × '),p.pair);
  for(const p of GENERIC_PAIR_TALKS)add('generic',p.title,p,'相手は本丸所属の別の刀剣から抽選',[id,'相手の刀剣']);
  for(const e of STUDIO_EVENTS.filter(e=>e.actors.includes(id)))add('custom',e.title,e,e.actors.map(names).join(' × '));
  for(const [age,t] of Object.entries(LIFE_STAGE_SCENES))add('common',`${age}歳・人生の節目（共通）`,t);
  add('common','就任記念・成長の共通台詞',{就任記念:'（就任年数）周年、おめでとう。これまでの日々を大切にしよう。',成長:'就任した頃はまだ小さかったのに。立派に成長したね。'});
  add('common','就任記念・成長・襲撃・年間任務など',{説明:'共通システムが状況に合わせて台詞・地の文を生成します。刀剣固有の登録台詞は「基本設定・日常台詞」「年齢・成長」「任期終了」などで確認できます。',勧誘:RECRUITMENT_LINES},'全刀剣向け共通処理。実際の抽選・発生履歴の再現ではありません。');
  const handled=new Set(['age','ageAlternates','memory','replies','farewell','milestoneLead','childGiftScene','coldEvents','dutyEvents','dutyFeedback','personalityTopics']);for(const [k,v] of Object.entries(s))if(!handled.has(k))add('common',`追加設定：${label(k)}`,v);
  return out;
 }
 function scalar(v,k){if(v===undefined||v===null)return '';if(['trait','tag','repeat','trigger','mode'].includes(k))return h(values[v]||v);if(k==='speaker')return h(names(v));return h(v);}
 function pairName(k,p){return k==='A'?names(p[0]):k==='B'?names(p[1]):names(k);}
 function subst(v,p){return p&&typeof v==='string'?v.replaceAll('{A}',names(p[0])).replaceAll('{B}',names(p[1])):v;}
 function tree(v,k='',pair=null){if(v==null)return '';if(!isObj(v))return `<div class="archive-field"><small>${h(label(k))}</small><span>${scalar(subst(v,pair),k)}</span></div>`;
  if(Array.isArray(v)){if(!v.length)return '';if(pair&&k==='lines'&&v.every(x=>Array.isArray(x)&&x.length===2))return v.map(([who,line])=>`<div class="dialog-bubble ${who==='B'?'pair-b':'pair-a'}"><span class="speaker">${h(pairName(who,pair))}</span><p>「${h(subst(line,pair))}」</p></div>`).join('');
   if(v.every(x=>!isObj(x)))return `<div class="archive-field"><small>${h(label(k))}</small><span>${v.map(x=>['pair','actors','cast'].includes(k)?h(names(x)):k==='tags'?h(values[x]||x):h(subst(x,pair))).join(' ／ ')}</span></div>`;
   return `<div class="archive-list"><small>${h(label(k))}</small>${v.map((x,i)=>`<section class="archive-branch"><b>${k==='choices'?'選択肢':k==='rounds'?'続きの会話':k==='stages'?'作業':'項目'} ${i+1}</b>${tree(x,'',pair)}</section>`).join('')}</div>`;
  }const isChoice=(typeof v.text==="string"||typeof v.label==="string")&&(typeof v.reply==="string"||typeof v.result==="string"||Array.isArray(v.replies));const actual=isChoice?`<div class="archive-field"><small>性格加算（現在）</small><span>${storyChoiceTags(v).map(t=>h(PERSONALITY_LABELS[t])).join(" ／ ")||"なし"}</span></div>`:"";return actual+Object.entries(v).filter(([key,x])=>x!=null&&(!isChoice||!["tag","tags","personalityTags"].includes(key))).map(([key,x])=>{if(isObj(x)&&!Array.isArray(x))return `<section class="archive-sub"><b>${h(label(key))}</b>${tree(x,key,pair)}</section>`;return tree(x,key,pair);}).join('');
 }
 function content(id,cat='all',q=''){const all=build(id),term=q.trim().toLocaleLowerCase();const list=all.filter(x=>(cat==='all'||x.group===cat)&&(!term||`${x.title} ${x.info} ${JSON.stringify(x.data)}`.toLocaleLowerCase().includes(term)));return `<p class="archive-count">${list.length}件表示／登録・共通資料 ${all.length}件</p>${groups.map(([key,title])=>{const rows=list.filter(x=>x.group===key);return rows.length?`<section class="archive-category"><h3>${h(title)} <small>${rows.length}件</small></h3>${rows.map(x=>`<details class="archive-entry"><summary><strong>${h(x.title)}</strong>${x.info?`<small>${h(x.info)}</small>`:''}</summary><div class="archive-body">${tree(x.data,'',x.pair)}</div></details>`).join('')}</section>`:'';}).join('')||'<p>該当する項目はありません。</p>'}`;}
 return {groups,build,content};
})();
(()=>{let state=null;const active=()=>state&&state.game===G&&G?.phase==='profile'&&view==='profile'&&!$('modal').hidden;
 function render(){const {id,cat,q}=state;const c=SWORDS.find(x=>x.id===id);const rows=CharacterArchive.build(id);modalOpen(`<section class="scenario-studio character-archive"><p class="event-kicker">裏コマンド画面・閲覧専用</p><h2>刀剣別 会話・イベント台帳</h2><p class="muted">全${SWORDS.length}振りの登録台詞と会話分岐を閲覧できます。編集・追加・保存は行いません。</p><label for="archive-char">刀剣男士</label><select id="archive-char" onchange="archiveChangeCharacter(this.value)">${SWORDS.map(c=>`<option value="${safeText(c.id)}" ${c.id===id?'selected':''}>${safeText(c.name)}（${safeText(c.type)}）</option>`).join('')}</select><label for="archive-category">分類</label><select id="archive-category" onchange="archiveChangeCategory(this.value)"><option value="all">すべて（${rows.length}件）</option>${CharacterArchive.groups.map(([k,l])=>`<option value="${k}" ${k===cat?'selected':''}>${safeText(l)}（${rows.filter(x=>x.group===k).length}件）</option>`).join('')}</select><label for="archive-query">台詞・イベント名で検索</label><div class="studio-inline"><input type="search" id="archive-query" value="${safeText(q)}" placeholder="例：当番、主、贈り物" oninput="archiveSearch(this.value)"><button onclick="archiveSearch('');$('archive-query').value=''">解除</button></div><p class="archive-name">${safeText(c.name)}の台帳</p><button class="wide" onclick="archiveExpand(true)">表示中の項目をすべて開く</button><button class="wide" onclick="archiveExpand(false)">すべて閉じる</button><div id="archive-results">${CharacterArchive.content(id,cat,q)}</div><button class="wide modal-return" onclick="archiveExit()">裏コマンド画面へ戻る</button></section>`);}
 function results(){if(active())$('archive-results').innerHTML=CharacterArchive.content(state.id,state.cat,state.q);}
 window.openCharacterArchive=id=>{if(G?.phase!=='profile'||view!=='profile'||!SWORDS.some(c=>c.id===id))return;state={game:G,id,cat:'all',q:''};render();};
 window.archiveChangeCharacter=id=>{if(!active()||!SWORDS.some(c=>c.id===id))return;state.id=id;render();};window.archiveChangeCategory=cat=>{if(!active()||cat!=='all'&&!CharacterArchive.groups.some(([k])=>k===cat))return;state.cat=cat;results();};window.archiveSearch=q=>{if(!active())return;state.q=String(q).slice(0,200);results();};window.archiveExpand=open=>{if(active())$('archive-results').querySelectorAll('details').forEach(x=>x.open=!!open);};window.archiveExit=()=>{if(!active())return;state=null;window.returnStudioAI?.();};
})();
