/* 調整値：追加ゲームシステムの数値をここで管理。 */
const REBUILD = Object.freeze({
 version:10, release:"10.4", aiTestEnabled:true, aiTestPrefix:"bousi0821", saveKey:"hanomanimani_v3", maxAge:120, initialTrust:45, ordinaryTrust:30,
 destroyBlack:15, coldChance:.018, coldHealthFactor:.00012, postAssaultColdBonus:.10, postAssaultColdSeasons:3, coldMaxLifetime:3, coldGapYears:5, coldLoss:6, coldRecovery:4, fatigueRecovery:10,
 // 自動イベント待ち・季節カットイン。aiEndpoint は開発・通常会話共通の公開URL。
 // 空欄の時だけ開発画面で保存したURLを使用。APIキーやトークンは書かない。
 eventDelayMs:500, seasonCutinMs:1800, aiEndpoint:"", eventChance:.27, eventCooldown:2, assaultChance:{S:.025,A:.018,B:.012,C:.009,D:.006},
 thresholds:[60,80,100], topicThresholds:[50,70,80]
});
const safeText = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const swordImage = '<img class="sword-placeholder" src="tbc_sord.png" alt="刀剣の仮画像">';
