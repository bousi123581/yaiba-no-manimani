// 調整用。期間は月単位。すべて架空のゲーム内数値。
window.CFG = {
 version: 2, ranks: ['D','C','B','A','S'], flowers:['梅','椿','菖蒲','藤','桜'], capacities: [12,16,18,21,24], rankWeights:[33,35,22,8,2],
 tickMs: 2600, timeSteps:{child:60,school:36,teen:12,pre:12,new:1,adult:3,middle:12,elder:24},
 normalCost:100, ticketCost:3, startingResources:650, monthlyIncome:24, maintenance:2,
 appointmentMin:5, appointmentMax:25, anniversary:[1,3,5,10,20,30,50,70],
 eventInterval: {new:3,adult:6,middle:18,elder:24}, crisisChance:0.045,
 missionInterval:12, maxOffers:4, resonance:{months:120,trust:90,affection:80},
 defaultSettings:{speed:1,auto:false,stats:false,peaceful:false,loss:true,detail:'normal'},
 missionUnlockLevel:3, levelXP:5, holdMs:1400, modalDelay:500, actionInterval:3, memoryLimit:500, saveKey:'yaiba-manimani-v1',
};
// v0.3: 霊力別の長押し時間・特命調査の解放段階
CFG.version=3;
CFG.holdByRank=[2000,1600,1200,850,500];
CFG.scoutIds=['jikkyuu_mitsutada','hizen_tadahiro','sasanuki','tsurumaru_kuninaga','tomoegata_naginata'];
CFG.investigationLevels=[3,6,10,15,21,28,36,45,55,70,85,100];
// 0.4 出陣頻度：月単位。危機時は間隔を短縮（架空の調査イベント）。
CFG.version=4;
CFG.journey={minMonths:6,maxMonths:12,urgentMin:3,urgentMax:6,urgentStability:50,teamMax:3};
