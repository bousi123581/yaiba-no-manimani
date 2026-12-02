/* 旧UI・AIとの互換参照。編集は character-data.js の各刀剣へ。 */
const REBUILD_CHARACTERS = Object.fromEntries(SWORDS.map(c=>[c.id,{...c,call:c.saniwaCall,speech:c.talk.intro,topics:c.talk.topics}]));
function characterImage(id){const c=REBUILD_CHARACTERS[id], p=c?.image||"tbc_sord.png";return `<img class="sword-placeholder" src="${safeText(p)}" alt="${safeText(c?.name||"刀剣の画像")}"${p!=="tbc_sord.png"?` onerror="this.onerror=null;this.src='tbc_sord.png'"`:""}>`;}
