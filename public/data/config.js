// 調整用。期間は月単位。すべて架空のゲーム内数値。
window.CFG = {
 version: 2, ranks: ['D','C','B','A','S','SS'], flowers:['梅','椿','菖蒲','藤','桜','月下美人'], capacities: [12,16,18,21,24,26], rankWeights:[33,35,22,8,2],
 tickMs: 2600, timeSteps:{child:60,school:36,teen:12,pre:12,new:1,adult:3,middle:12,elder:24},
 normalCost:100, ticketCost:3, startingResources:650, monthlyIncome:24, maintenance:2,
 appointmentMin:16, appointmentMax:25, anniversary:[1,3,5,10,20,30,50,70],
 eventInterval: {new:3,adult:6,middle:18,elder:24}, crisisChance:0.045,
 
 defaultSettings:{speed:2,auto:false,stats:false,peaceful:false,loss:true,detail:'normal',readingNotices:true},
 missionUnlockLevel:3, levelXP:5, holdMs:1400, modalDelay:500, actionInterval:3, saveKey:'yaiba-manimani-v61',
};
// v0.3: 霊力別の長押し時間・特命調査の解放段階
CFG.version=3;
CFG.holdByRank=[2000,1600,1200,850,500,300];
CFG.scoutIds=['jikkyuu_mitsutada','hizen_tadahiro','sasanuki','tsurumaru_kuninaga','tomoegata_naginata'];
CFG.investigationLevels=[3,6,10,15,21,28,36,45,55,70,85,100];
// 0.4 出陣頻度：月単位。危機時は間隔を短縮（架空の調査イベント）。
CFG.version=4;
CFG.journey={minMonths:6,maxMonths:12,urgentMin:3,urgentMax:6,urgentStability:50,teamMax:3};
// 0.5: 再出現間隔（月）、ミニゲームの初期調整値。
CFG.version=5;
CFG.scoutIds=['yamanbagiri_kunihiro','tsurumaru_kuninaga','kashuu_kiyomitsu','mutsunokami_yoshiyuki','ookurikara'];
CFG.eventCooldown=24;
CFG.letterCooldown=120;
// 出陣の影の規模を変化させる。通常・重要でターン数も異なる。
// 0.6：霊力・休養・得意分野の調整はここで。
CFG.version=6;
CFG.spiritMax=[60,75,90,105,120];
CFG.spiritCosts={forge:20,forgeFailure:5,light:5,normal:10,important:15,mission:20,crisis:15};
CFG.monthlySpirit=4; CFG.restSpirit=20; CFG.resonanceRecovery=20;
CFG.restThreshold=75; CFG.returnThreshold=40; CFG.monthlySwordRest=2;
CFG.traitBonuses={'交流・対話':{chat:1},'歴史研究':{missionXP:1},'生活環境の整備':{tidy:20},'教育・育成':{pair:2},'本丸運営':{income:4},'自然観察':{expedition:1}};
CFG.traitDescriptions={'交流・対話':'会話の好感度＋1','歴史研究':'特命調査成功の経験＋1','生活環境の整備':'畑仕事の資源＋20','教育・育成':'刀同士の交流の増加＋2','本丸運営':'毎月の資源＋4','自然観察':'遠征の発見物換算＋10（上限内）'};

CFG.specialRestSpirit=30;

// 0.7：月単位で日々の結界維持を集計。霊力回復4のうち維持1～5を消費。
CFG.version=7;
CFG.ward={base:1,perSwords:6,lowRatio:.5,healthLoss:1,stabilityLoss:1,veryLowRatio:.2,veryLowMultiplier:2,warningCooldown:3,raidCooldown:6,raidByRank:[.0025,.0045,.0075,.012,.018],raidMax:.05,raidSpiritRatio:.5,raidSpiritFactor:2,raidStability:70,restHealth:5,illnessBase:.35,illnessHealthFactor:.45};

// 0.9：関係性の分岐、月単位の進展条件。
CFG.version=8;
CFG.relationship={loyal:{names:['相棒','懐刀','我が忠臣'],affection:[30,50,70],trust:[45,70,90],months:[12,36,60]},cooldown:6,afterCooldown:12,discussionCooldown:12};

// 0.9.3：交流比率は自動物語イベントの目標値。自由時間メニュー等は除外。
CFG.life={relationTarget:.30,inviteCooldown:6,sceneCooldown:12,ageMilestones:[8,10,13,18,25,30,40,50,60,70,80,90]};

CFG.earlyInheritance={probability:.15,min:5,max:15};
CFG.autoDelay=1500;

CFG.activityReport={firstMonths:12,intervalMonths:60,questions:3};

// 0.10.0: one-life special forging budget, low-rank balance.
CFG.spiritMax=[70,85,95,110,120];
CFG.monthlySpirit=6; CFG.restSpirit=25; CFG.specialRestSpirit=35;
CFG.ward.lowRatio=.35; CFG.ward.warningCooldown=6; CFG.ward.raidCooldown=12;
CFG.specialForgeLimit=3;
CFG.relationship.loyal.affection=[25,45,65];
CFG.relationship.loyal.trust=[25,55,80];
CFG.relationship.loyal.months=[6,24,60];

// Ver.0.11.7: one-second event boundary, separate personal/operational conversation rewards.
CFG.modalDelay=1000;
CFG.chatGain={personalMin:3,managementMin:3};

// Ver.0.11.8: 歴史・文化への関心による顕現重み。重複所属を含め、一振りあたりの上限を設ける。
CFG.groupBond={perChoice:75,maxPerSword:225};

// 0.11.13: birth balance and fictional assignment.
CFG.rankWeights=[24,28,25,18,5];
CFG.spiritMax=[65,80,90,105,115,135];
CFG.provinces=["備前国", "相模国", "山城国", "大和国", "美濃国", "備中国", "豊後国", "薩摩国", "備後国", "陸奥国", "筑前国", "石見国", "伯耆国", "越中国", "肥後国", "加賀国", "周防国", "豊前国", "肥前国", "越前国", "武蔵国"];

// 0.11.21: 未経験の通常イベントに対する重み。
CFG.unseenEventWeight=3;
CFG.saveWarningBytes=3*1024*1024;


// 0.11.45: 架空の異変抽選と結界突破を別判定にする。
CFG.ward.raidByRank=[.0025,.0045,.009,.016,.028];
CFG.ward.raidIntactBreach=.10;

// 0.11.53: maintained barrier breaches on 10% of otherwise blocked attempts.
CFG.ward.raidByRank=[.0015,.0025,.0035,.005,.007,.007];
CFG.ward.raidMinMonths=12;
CFG.ward.raidCooldown=24;
// 0.11.55: 二振りが成立する場合は固有交流優先。候補なしは除外・再配分。
CFG.lightPairShare=.80;

// 0.11.57: 初回・達成後とも最低18か月の間隔を設ける。
CFG.investigationInterval=18;
// 0.11.85: 架空の結界維持と帰還時の顕現札。
CFG.ward.maintenanceSpirit=8; CFG.ward.maintenanceHealth=3;
CFG.ward.attackSpirit=22; CFG.ward.attackHealth=10;
CFG.ward.breachAfterSuccess=.10; CFG.ward.breachAfterPartial=.25; CFG.ward.breachAfterFailure=.55;
CFG.sortieDropChance=.375;

CFG.chatGain.personalMin=5;CFG.chatGain.managementMin=5;
