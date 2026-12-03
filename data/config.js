// 調整用。期間は月単位。すべて架空のゲーム内数値。
window.CFG = {
 version: 1, ranks: ['E','D','C','B','A','S'], capacities: [12,14,16,18,21,24], rankWeights:[8,25,35,22,8,2],
 tickMs: 2600, timeSteps:{child:60,school:36,teen:12,pre:12,new:1,adult:3,middle:12,elder:24},
 normalCost:100, ticketCost:3, startingResources:650, monthlyIncome:24, maintenance:2,
 appointmentMin:18, appointmentMax:32, anniversary:[1,3,5,10,20,30,50,70],
 eventInterval: {new:3,adult:6,middle:18,elder:24}, crisisChance:0.045,
 missionInterval:12, maxOffers:4, resonance:{months:120,trust:90,affection:80},
 defaultSettings:{speed:1,auto:true,stats:false,peaceful:false,loss:true,detail:'normal'},
 logLimit:350, memoryLimit:500, saveKey:'yaiba-manimani-v1',
};
