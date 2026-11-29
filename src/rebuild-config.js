/* 調整値：追加ゲームシステムの数値をここで管理。 */
const REBUILD = Object.freeze({
 version:10, aiTestEnabled:true, aiTestPrefix:"bousi0821", saveKey:"hanomanimani_v3", maxAge:120, initialTrust:45, ordinaryTrust:30,
 destroyBlack:15, coldChance:.12, coldLoss:6, coldRecovery:4, fatigueRecovery:10,
 eventChance:.27, eventCooldown:2, assaultChance:{S:.025,A:.018,B:.012,C:.009,D:.006},
 thresholds:[60,80,100], topicThresholds:[50,70,80]
});
const safeText = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const swordImage = '<img class="sword-placeholder" src="tbc_sord.png" alt="刀剣の仮画像">';
