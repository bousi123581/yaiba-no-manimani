/* v10.10 物語システム。刀剣固有台詞は character-data.js の各 SWORDS 要素の story に記載。
   共通の話題・代替台詞・イベント処理・記憶・称号はこのファイルで管理。 */
function storyReply(c,tag){return c?.story?.replies?.[["care","order","humor","rest"][tag]]||["皆の意見も聞いてみよう。","次の担当にも分かるようにしよう。","皆が楽しめる案を考えよう。","今日は景色を楽しもう。"][tag];}
const STORY_TAGS=["care","order","humor"];
const STORY_TAG_LABELS={care:"気配り・寄り添い",order:"段取り・責任",humor:"ユーモア"};
// 旧処理の添字は維持し、名前付きのデータ項目に対応させる。
function storyVoiceValue(c,index){
 const keys=[["age","20"],["age","35"],["age","50"],["age","70"],["memory","care"],["memory","order"],["memory","humor"],["farewell","life"],["farewell","health"],["farewell","assault"]];
 const pair=keys[index];return pair?c?.story?.[pair[0]]?.[pair[1]]:undefined;
}
function storyVoice(c,index){return storyVoiceValue(c,index)||["昔の記録を思い出す。","ここまでの歩みを振り返ろう。","歳月を重ねたね。今日は少し休もう。","仕事は皆にも任せてほしい。","皆の声を聞いてくれるね。","仕事の段取りが明確だね。","話すと場が和むね。","これまでの歩みを覚えておこう。","これからは自分の時間を大切に。","残された記録を大切にしよう。"][index];}
function storyInt(n){return Number.isFinite(n)?Math.max(0,Math.min(1000000,Math.trunc(n))):0;}
// 保存は本丸単位。再顕現時も過去の本丸内記録として残す。実際の人物の性格判定ではない。
function normalizeStoryMemory(g){if(!g?.globalFlags)return;const old=g.globalFlags.relationshipMemory;const clean={};for(const c of SWORDS){const r=old?.[c.id];if(!r||typeof r!=="object")continue;clean[c.id]={care:storyInt(r.care),order:storyInt(r.order),humor:storyInt(r.humor),talks:storyInt(r.talks),streak:storyInt(r.streak),maxStreak:storyInt(r.maxStreak),sorties:storyInt(r.sorties),expeditions:storyInt(r.expeditions)};}g.globalFlags.relationshipMemory=clean;}
function storyMemory(id){if(!G?.globalFlags||!sword(id))return null;const root=G.globalFlags.relationshipMemory??=(Object.create(null));return root[id]??={care:0,order:0,humor:0,talks:0,streak:0,maxStreak:0,sorties:0,expeditions:0};}
// 性格値は選択者の意図を表す。単語の部分一致では加算しない。
function storyChoiceTags(x){
 if(!x)return [];
 const s=String(x.text??x.label??"").trim(), reply=String(x.reply??x.result??"");
 const clean=v=>[...new Set((Array.isArray(v)?v:[v]).filter(t=>STORY_TAGS.includes(t)))];
 if(x.personalityTags!==undefined)return clean(x.personalityTags);
 if(Object.prototype.hasOwnProperty.call(PERSONALITY_CHOICE_REVIEW,s))return clean(PERSONALITY_CHOICE_REVIEW[s]);
 const explicit=x.tags??x.tag;
 if(explicit!==undefined)return clean(explicit);
 // 未タグの既存会話は、行為・相手の意思が明確な文だけ。普通の質問や感想は中立。
 if(!reply||!s)return [];
 if(/^(?:無理(?:は|を)?(?:しない|するな|せず)|話したくなったら|話せる時に|話したい時に|嫌なら|嫌だったら|急がなくていい|ゆっくり考えて|一人でいたい時は|困ったら(?:声を|教えて)|気持ちを尊重|皆の(?:意見|事情|気持ち)を(?:聞|確かめ)|休んで(?:いい|ほしい|ね)|安心して休)/.test(s))return ["care"];
 if(/^(?:まず(?:原因|理由|状況|必要な|期限|優先)|(?:次の担当|次の当番).*(?:記録|伝え|残)|(?:分担|当番表|計画|手順|優先順位).*(?:見直|決め|考え|整理|確認)|(?:記録|報告).*(?:照合|比較|確認)|(?:条件|理由|根拠).*(?:確認|整理|説明)|(?:必要な|足りない).*(?:先に|揃|補))/ .test(s))return ["order"];
 if(/^(?:冗談を(?:言|返)|洒落を(?:言|考)|面白い名前を(?:考|つけ)|(?:皆が|みんなが)笑える(?:企画|冗談|仕掛け|話)を考)/.test(s))return ["humor"];
 return [];
}
// 性格は本丸全体の値。既存の刀剣別記憶とは別に、同じ選択を一度だけ加算。
const PERSONALITY_LABELS={humor:"ユーモア",care:"穏やか",order:"冷静"};
function normalizePersonality(g){if(!g?.globalFlags)return {};const raw=g.globalFlags.personality||{};return g.globalFlags.personality=Object.fromEntries(STORY_TAGS.map(t=>[t,storyInt(raw[t])]));}
function personalityValues(g=G){return normalizePersonality(g);}
function personalityBadges(x){return storyChoiceTags(x).map(t=>`<small class="personality-tag trait-${t}">[+${PERSONALITY_LABELS[t]}]</small>`).join("");}
function personalityStarterTopic(c){return c?.story?.personalityStarter||PERSONALITY_STARTER_TOPICS[c?.id]||null;}
function personalityTopics(c,o){const p=personalityValues();return (c?.story?.personalityTopics||[]).filter(t=>STORY_TAGS.includes(t.trait)&&p[t.trait]>=t.minPersonality&&o.aff>=t.minTrust);}
function personalityRules(c,o){return personalityTopics(c,o).map(t=>({id:t.id,title:t.title,description:"",line:t.intro,repeat:"once",choices:t.choices.map(x=>({...x,label:x.text}))}));}
function recordPersonalityChoice(x){const p=personalityValues();for(const t of storyChoiceTags(x))p[t]=storyInt(p[t]+1);}
function recordStoryChoice(id,x,global=true){const r=storyMemory(id);if(!r)return;const tags=storyChoiceTags(x);const p=personalityValues();for(const t of tags){r[t]=storyInt(r[t]+1);if(global)p[t]=storyInt(p[t]+1);}}
function forgeHoldMs(rank){return ({S:800,A:1000,B:1250,C:1500,D:1900})[rank]||1250;}
function personalityStatusMarkup(){const p=personalityValues();return `<div class="personality-status"><span>審神者の性格（ゲーム内）</span><div>${["humor","care","order"].map(t=>`<b class="trait-${t}">${PERSONALITY_LABELS[t]} ${p[t]}</b>`).join("")}</div></div>`;}
function childGiftScene(c){return c?.story?.childGiftScene||{intro:`${c.saniwaCall||"主"}、小さな贈り物を用意した。`,choices:[{label:"ありがとう、受け取るね",reply:"使ってもらえれば嬉しい。",aff:4,tag:"care"},{label:"皆にも見せていい？",reply:"もちろん、皆にも見せてあげて。",aff:3,tag:"care"}]};}
function recordStoryTalk(id,group=false){const r=storyMemory(id);if(!r)return;if(group){r.talks=storyInt(r.talks+1);return;}const last=G.globalFlags.lastStoryTalk;if(last!==id){if(last&&G.globalFlags.relationshipMemory[last])G.globalFlags.relationshipMemory[last].streak=0;r.streak=0;}r.talks=storyInt(r.talks+1);r.streak=storyInt(r.streak+1);r.maxStreak=Math.max(r.maxStreak,r.streak);G.globalFlags.lastStoryTalk=id;}
function recordStoryTrip(id,kind){const r=storyMemory(id);if(r&&["sorties","expeditions"].includes(kind))r[kind]=storyInt(r[kind]+1);}
function dominantStory(id){const r=G?.globalFlags?.relationshipMemory?.[id];if(!r)return null;const sorted=STORY_TAGS.slice().sort((a,b)=>r[b]-r[a]);return r[sorted[0]]>=3&&r[sorted[0]]>r[sorted[1]]?sorted[0]:null;}
function storyMemoryRound(c,t,tag,record=G.globalFlags.relationshipMemory[c.id]){const lead=[storyVoice(c,4+STORY_TAGS.indexOf(tag)),c?.story?.milestoneLead?.[String(t)]].filter(Boolean).join(" ");const r=record;const detail=r.maxStreak>=3?"何度も話をしたことが、日誌に残っている。":r.sorties+r.expeditions>=3?"共に務めた記録も増えている。":"日々の選択が少しずつ積み重なった。";const variants={care:[{text:"これからも皆の話を聞きたい",reply:storyReply(c,0),aff:2,tag:"care"},{text:"気づいたことは教えてね",reply:storyVoice(c,4),aff:1,tag:"care"}],order:[{text:"皆が動きやすい仕組みにしよう",reply:storyReply(c,1),aff:2,tag:"order"},{text:"必要なら決め事を見直そう",reply:storyVoice(c,5),aff:1,tag:"order"}],humor:[{text:"次も皆が笑える企画を考えよう",reply:storyReply(c,2),aff:2,tag:"humor"},{text:"真面目な時との切り替えも大事だね",reply:storyReply(c,1),aff:1,tag:"order"}]};return {lead,detail,round:{choices:variants[tag]}};}
function storyAgeTopic(c,age){if(age<50)return null;const line=storyVoice(c,age>=70?3:2);return {title:age>=70?"重ねた季節の話":"歳月と本丸の暮らし",minTrust:50,intro:line,choices:[{text:c?.story?.ageAlternates?.[age>=70?"70":"50"]?"これからの過ごし方について聞かせて":"昔と変わらない景色もあるね",reply:c?.story?.ageAlternates?.[age>=70?"70":"50"]||line,aff:2,tag:"care",rounds:[{choices:[{text:"日誌を読み返そう",reply:storyReply(c,1),aff:2,tag:"order"},{text:"今日は庭を眺めよう",reply:storyReply(c,3),aff:2,tag:"care"}]}]},{text:"これからは皆にも仕事を任せたい",reply:c.lines.duty,aff:2,tag:"order",rounds:[{choices:[{text:"分担表を見直そう",reply:storyReply(c,0),aff:2,tag:"order"},{text:"まずは休憩にしよう",reply:line,aff:1,tag:"care"}]}]}]};}
// 専用年齢イベント用の会話。既存の年齢節目・成長イベントは残す。
function storyAgeCast(g,age){const ids=age<=35?[g.initialSword,g.initialForge]:[g.adjutant,g.initialSword,g.initialForge];const result=[...new Set(ids.filter(id=>g.owned.some(o=>o.id===id)&&sword(id)))];if(age>=50&&!result.length&&g.owned.length)result.push(g.owned[0].id);return result;}
function storyAgeScene(g,age){const cast=storyAgeCast(g,age),idx=[20,35,50,70].indexOf(age);if(idx<0||!cast.length)return null;const cs=cast.map(sword);const lines=cs.map(c=>({name:c.name,line:storyVoice(c,idx)}));const growth=age<=35;return {title:growth?`${age}歳、あの日から`: `${age}歳、季節を重ねて`,description:growth?"就任当初の帳面を広げると、昔から本丸にいる刀剣たちが集まってきた。":"縁側に昔の当番表と今の帳面が並ぶ。変わらない姿の刀剣たちが、審神者の歩みに思いを馳せる。",lines,cast,rounds:[{choices:[{text:cs[0]?.story?.ageAlternates?.[String(age)]?"今の私をどう思う？":growth?"初めの頃の話を聞きたい":"昔の本丸はどんなだった？",reply:cs[0]?.story?.ageAlternates?.[String(age)]||storyVoice(cs[0],idx),aff:2,tag:"care"},{text:growth?"皆が教えてくれたおかげだよ":"今の仕事の分担を考えよう",reply:storyReply(cs[0],1),aff:2,tag:"order"}]},{choices:[{text:"今日のことも日誌に残そう",reply:storyReply(cs[1%cs.length],1),aff:2,tag:"order"},{text:"お茶にして、昔話の続きをしよう",reply:storyReply(cs[1%cs.length],3),aff:2,tag:"care"}]}]};}
// ゲーム上の架空の休養ゲージ。現実の医療判断を扱わない。
const COLD_GAME_STEPS=[
 {title:"第一刻・予定の整理",scene:"執務机には未整理の書類と当番表。近侍がやって来た。",choices:[{label:"近侍に仕事を任せる",hint:"休養 +3・連携 +1",rest:3,team:1,line:"当番を分担し、静かに過ごす時間ができた。"},{label:"急ぎの書類だけ確認する",hint:"休養 +1・連携 +2",rest:1,team:2,line:"必要な確認を終え、残りは皆に任せた。"}]},
 {title:"第二刻・本丸の気遣い",scene:"厨と縁側から、手伝いの申し出が届いた。",choices:[{label:"静かな部屋で過ごす",hint:"休養 +3・連携 +0",rest:3,team:0,line:"廊下の声が遠くなり、穏やかな時間が流れた。"},{label:"短い報告を聞く",hint:"休養 +1・連携 +3",rest:1,team:3,line:"近侍が皆の働きを簡潔に伝えてくれた。"}]},
 {title:"第三刻・次の季節へ",scene:"少しずつ日常が戻ってきた。これからの分担を考えよう。",choices:[{label:"休息の時間を予定に入れる",hint:"休養 +2・連携 +2",rest:2,team:2,line:"当番表に休息の時間を設けた。"},{label:"皆に相談しながら予定を決める",hint:"休養 +1・連携 +3",rest:1,team:3,line:"本丸の皆と無理のない予定を考えた。"}]}
];
function storyEndingKind(g,reason){if(/襲撃/.test(reason))return "assault";if(g.age>=g.deathAge)return "life";if(g.health<=0||/体調/.test(reason))return "health";return "other";}
function storyTitle(g){const a=g.actionCounts||{},turns=Math.max(1,g.turns||0),m=g.globalFlags?.relationshipMemory||{},initial=m[g.initialSword],talks=Object.values(m).reduce((n,r)=>n+storyInt(r.talks),0);if(initial?.talks>=8&&initial.talks>=talks*.6)return "初期刀と歩み続けた主";if((a["出陣"]||0)>=12&&(a["出陣"]||0)/turns>=.2)return "百戦錬磨の審神者";if((a["鍛刀"]||0)>=8&&(a["鍛刀"]||0)>=Math.max(a["出陣"]||0,a["演練"]||0))return "鍛刀の縁を結ぶ審神者";if((a["休憩"]||0)>=8&&(a["休憩"]||0)/turns>=.2)return "縁側でお茶を愛した審神者";if((a["会話"]||0)>=12&&(a["会話"]||0)/turns>=.25)return "言葉で本丸を結んだ主";if(g.black>=55)return "静かな本丸を歩んだ主";if(g.owned.length>=15)return "多くの縁を迎えた審神者";if((a["遠征"]||0)>=10)return "本丸の暮らしを支えた主";return "四季を紡いだ審神者";}
function storyEndingDetails(g){const e=g.ending;if(!e)return;if(!e.kind)e.kind=storyEndingKind(g,e.reason||"");if(!e.title)e.title=storyTitle(g);if(!Array.isArray(e.farewells)){const roles=[["最後の近侍",e.adjutant],["初期刀",g.initialSword],["初鍛刀",g.initialForge]];const rows=[];for(const [role,id] of roles){if(!id||!sword(id)||!g.owned.some(o=>o.id===id))continue;const same=rows.find(r=>r.id===id);if(same){same.role+="・"+role;continue;}const c=sword(id);rows.push({id,role,name:c.name,line:storyVoice(c,e.kind==="assault"?9:e.kind==="health"?8:7)});}e.farewells=rows;}}
function storyVibrate(ms){try{navigator.vibrate?.(ms);}catch{}}

// 記憶が一定数蓄積した刀剣に追加の2往復話題。元の話題は隠さない。
function storyMemoryTopic(c,o,tag=dominantStory(c.id),record=undefined){if(!tag||o.aff<50)return null;const n=STORY_TAGS.indexOf(tag),lead=storyVoice(c,4+n),extra=storyMemoryRound(c,0,tag,record);const heads=["皆の気持ちについて","本丸の段取りについて","本丸で笑ったこと"];const questions=[["皆の様子、これからも教えてね","気づいたことは一緒に考えよう"],["当番の工夫を聞きたい","皆で決め事を見直そう"],["今度はどんな企画がいい？","皆が楽しめることを探そう"]];return {title:heads[n],minTrust:50,intro:lead,choices:questions[n].map((q,i)=>({text:q,reply:i===0?storyReply(c,n):storyVoice(c,4+n),aff:2,tag,rounds:[extra.round]}))};}
function storyBlackDelta(x){return Math.min(20,storyInt(x?.blackDelta));}
function storyRisk(x){return Number(x?.aff)<0||storyBlackDelta(x)>0;}
function confirmStoryChoice(x){return !storyRisk(x)||confirm("この選択は信頼度低下またはブラック本丸ゲージ上昇につながります。続けますか？");}
function storyEndingLabel(e){return ({life:"寿命による任期終了",health:"体調による引退",assault:"襲撃による任期終了",other:"任期終了"})[e?.kind]||"任期終了";}

/* 新規追加：風邪専用台詞。現行 rebuild-core.js の renderCold から呼び出す改修が別途必要。 */
function storyColdLine(c,step){const key=["notice","work","recover"][step];return c?.story?.coldEvents?.[key]||null;}
