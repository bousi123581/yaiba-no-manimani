/* 本丸のセーブと独立した顕現記録。IDのみを保存し、未知の刀剣名は表示しない。 */
const DISCOVERY_KEY = "hanomanimani_discovered_v1";
let discoveryMemory = new Set();
function readDiscoveryStorage() {
  try {
    const ids = JSON.parse(localStorage.getItem(DISCOVERY_KEY) || "[]");
    if (Array.isArray(ids)) ids.filter(id => typeof id === "string").forEach(id => discoveryMemory.add(id));
  } catch (e) { console.warn("顕現記録の読込に失敗", e); }
  return discoveryMemory;
}
function rememberDiscoveries(state) {
  if (!state || typeof state !== "object" || state.globalFlags?.devSandbox) return;
  const ids = readDiscoveryStorage();
  const before = ids.size;
  // 初期刀・初鍛刀・所属・破壊履歴の確実な記録だけ移行する。
  for (const id of [...(Array.isArray(state.owned) ? state.owned.map(o => o?.id) : []), ...(Array.isArray(state.destroyed) ? state.destroyed.map(o => o?.id) : []), state.initialSword, state.initialForge]) {
    if (typeof id === "string" && sword(id)) ids.add(id);
  }
  if (ids.size !== before || ids.size > 0) {
    try { localStorage.setItem(DISCOVERY_KEY, JSON.stringify([...ids])); }
    catch (e) { console.warn("顕現記録の保存に失敗", e); }
  }
}
function discoveredIds() {
  for (const suffix of ["", "_backup_v104", "_backup_v10", "_backup_v9"]) {
    try { rememberDiscoveries(JSON.parse(localStorage.getItem(REBUILD.saveKey + suffix) || "null")); }
    catch (e) { console.warn("旧顕現記録の読込に失敗", e); }
  }
  return readDiscoveryStorage();
}
function discoveryCount() { const ids = discoveredIds(); return SWORDS.filter(c => ids.has(c.id)).length; }
function titleExtrasMarkup() {
  return `<button class="wide collection-launch" onclick="openDiscoveryBook()">刀剣顕現記録　${discoveryCount()} / ${SWORDS.length}</button><section class="paper update-history"><h3>更新履歴</h3><div class="update-history-scroll" tabindex="0" aria-label="過去の更新履歴">${UPDATE_HISTORY.map(u=>`<article><h4>v${safeText(u.version)}</h4><ul>${u.changes.map(c=>`<li>${safeText(c)}</li>`).join("")}</ul></article>`).join("")}</div><p class="muted">スクロールして過去の更新を確認</p></section>`;
}
function discoveryMarkup() {
  const ids = discoveredIds(), count = SWORDS.filter(c => ids.has(c.id)).length;
  return `<section class="collection-book"><h2>刀剣顕現記録</h2><p class="muted">これまでに出会った刀剣男士</p><p class="collection-count">顕現済み ${count} / ${SWORDS.length} 振り</p><progress class="collection-progress" max="${SWORDS.length || 1}" value="${count}" aria-label="顕現済み刀剣数"></progress><div class="collection-grid">${SWORDS.map((c,i)=>{const seen=ids.has(c.id);return `<div class="collection-tile ${seen?"discovered":"undiscovered"}"><small>No.${String(i+1).padStart(2,"0")}</small><div class="collection-icon">${seen?characterImage(c.id):'<span aria-hidden="true">?</span>'}</div><strong>${seen?safeText(c.name):"？？？"}</strong></div>`;}).join("")}</div><button class="wide modal-return" onclick="closeModal()">最初の画面へ戻る</button></section>`;
}
window.openDiscoveryBook = () => { if (G || view !== "title") return; modalOpen(discoveryMarkup()); };
