window.Save={
 read(){try{let raw=localStorage.getItem(CFG.saveKey);if(!raw)return null;let s=Game.migrate(JSON.parse(raw));return s}catch(e){return null}},
 write(s){try{localStorage.setItem(CFG.saveKey,JSON.stringify(s));this.rememberEncounters(s);return true}catch(e){return false}},
 encounters(s){let ids=new Set();try{for(let id of JSON.parse(localStorage.getItem(CFG.saveKey+'-encounters')||'[]'))ids.add(id)}catch(e){}for(let a of this.archive()){for(let x of a.ending?.swords||[])ids.add(x.id);for(let id of Object.keys(a.legacy||{}))ids.add(id)}for(let x of s?.swords||[])ids.add(x.id);for(let id of Object.keys(s?.legacy||{}))ids.add(id);return [...ids].filter(id=>Game.get(id))},
 rememberEncounters(s,extra=[]){try{let ids=[...new Set([...this.encounters(s),...extra.filter(id=>Game.get(id))])];localStorage.setItem(CFG.saveKey+'-encounters',JSON.stringify(ids));return true}catch(e){return false}},
 archive(){try{return JSON.parse(localStorage.getItem(CFG.saveKey+'-archive')||'[]')}catch(e){return []}},
 remember(s){try{let a=this.archive(),key=s.name+'|'+s.seed+'|'+s.month;if(!a.some(x=>x.key===key)){a.unshift({key,name:s.name,month:s.month,appointed:s.appointed,ending:s.ending,rank:s.rank,birthRank:s.birthRank,origin:s.origin,legacy:Game.nextLegacy(s)});localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(a.slice(0,40)))}return true}catch(e){return false}},
 download(name,blob){let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)},
 export(s){this.download('yaiba-save.json',new Blob([JSON.stringify({save:s,archive:this.archive(),encounters:this.encounters(s)},null,2)],{type:'application/json'}))},
 async import(file){if(file.size>8e6)throw Error('ファイルが大きすぎます');let x=JSON.parse(await file.text()),s=Game.migrate(x.save||x);this.rememberEncounters(this.read());if(Array.isArray(x.archive))try{localStorage.setItem(CFG.saveKey+'-archive',JSON.stringify(x.archive.slice(0,40)))}catch(e){}this.rememberEncounters(s,Array.isArray(x.encounters)?x.encounters:[]);this.write(s);return s}
};
