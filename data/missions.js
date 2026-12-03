// skills の順：出陣（架空パズル）、調査、調整。
window.MISSIONS=[
 {id:'report',name:'新任本丸の活動報告',rank:0,kind:'match',reward:1,resources:120,desc:'本丸の活動を報告する。'},
 {id:'history',name:'歴史資料の調査',rank:0,kind:'sort',reward:1,resources:150,desc:'年号の書かれた資料を古い順に並べる。'},
 {id:'sortie',name:'出陣・時空の紋様調査',rank:0,kind:'sortie',reward:1,resources:180,desc:'部隊を選び、架空の紋様パズルを解いて任務を完了する。'},
 {id:'expedition',name:'遠征成果の提出',rank:0,kind:'pattern',reward:1,resources:150,desc:'架空の紋様を照合し、遠征記録を完成させる。'},
 {id:'exchange',name:'本丸間の交流',rank:1,kind:'match',reward:1,resources:180,desc:'担当の得意分野を考えて交流を準備する。'},
 {id:'audit',name:'政府の監査',rank:2,kind:'match',reward:2,resources:220,desc:'書類と確認項目を照合する。'},
 {id:'sort',name:'特殊な歴史調査',rank:3,kind:'sort',reward:2,resources:250,desc:'複数の歴史資料を年代順に整理する。'},
 {id:'distortion',name:'時空異常の調査',rank:3,kind:'pattern',reward:3,resources:300,desc:'架空の時空紋様を照合する。'},
 {id:'support',name:'他本丸への支援',rank:4,kind:'match',reward:3,resources:350,desc:'支援物資と依頼内容を整理する。'}
];
window.PUZZLES={symbols:['桜','月','星','雲','雪','風'],sort:[{label:'平城京への遷都',year:710},{label:'平安京への遷都',year:794},{label:'鎌倉幕府の成立（1192年の征夷大将軍任命）',year:1192},{label:'江戸幕府の成立',year:1603},{label:'大政奉還',year:1867},{label:'日本国憲法施行',year:1947}],match:[{q:'資源の数量を確認する',a:'会計記録'},{q:'当番の担当者を確認する',a:'当番表'},{q:'本丸の設備の状態を確認する',a:'設備点検票'},{q:'調査した年月を確認する',a:'活動日誌'}]};

for(const m of MISSIONS){m.level=CFG.missionUnlockLevel+(m.rank*2);}
// 出陣は架空の時空紋様を揃える抽象パズル。
window.PUZZLES.sortieGlyphs=['桜','月','星','風','雲','雪'];
