// 登録順は index.html の読み込み順。既存の順序を維持する。
window.CHARACTERS=[];
window.registerCharacter=function(c){if(!c?.id||CHARACTERS.some(x=>x.id===c.id))throw new Error("Duplicate or missing character ID: "+c?.id);CHARACTERS.push(c);};
