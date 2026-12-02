/* 調整値：追加ゲームシステムの数値をここで管理。 */
const REBUILD = Object.freeze({
 version:10, release:"10.14", aiTestEnabled:true, aiTestPrefix:"bousi0821", saveKey:"hanomanimani_v3", maxAge:120, initialTrust:45, ordinaryTrust:30,
 destroyBlack:15, coldChance:.04, coldHealthFactor:.00012, postAssaultColdBonus:.10, postAssaultColdSeasons:3, coldMaxLifetime:4, coldGapYears:4, coldLoss:6, coldRecovery:4, fatigueRecovery:10,
 // 自動イベント待ち・季節カットイン。aiEndpoint は開発テスト用の公開URL。
 // 空欄の時だけ開発画面で保存したURLを使用。APIキーやトークンは書かない。
 playerCountEndpoint:"", // 公開用カウンターWorkerのHTTPS URL（未設定時は集計しない）
 dutyInviteChance:.30, expeditionReward:{wood:110,stone:110,coal:110,iron:150,coins:45}, sortieReward:{wood:90,stone:90,coal:90,iron:120,coins:45},
 eventDelayMs:500, seasonCutinMs:900, aiEndpoint:"", eventChance:.18, eventCooldown:3, assaultChance:{S:.025,A:.018,B:.012,C:.009,D:.006},
 thresholds:[60,80,100], topicThresholds:[50,70,80]
});
// 4季節ごとの経過年数。季節・任務の周期はそのまま。
function yearsPerCycle(age){return age<35?3:age<50?8:age<70?14:20;}
const safeText = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
