/* 旧UI・AIとの互換参照。編集は character_data.js の各刀剣へ。 */
const REBUILD_CHARACTERS = Object.fromEntries(SWORDS.map(c=>[c.id,{...c,call:c.saniwaCall,first:c.firstPerson,speech:c.talk.intro,topics:c.talk.topics}]));
function characterImage(id){const p=REBUILD_CHARACTERS[id]?.image||"tbc_sord.png";return `<img class="sword-placeholder" src="${safeText(p)}" alt="刀剣の画像">`;}
