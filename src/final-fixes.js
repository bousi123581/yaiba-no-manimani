/* Final integration fixes layered after existing feature and compatibility scripts. */
(() => {
  const previousAction=window.action;
  let forge = null;

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const missionProgress = (id, count = 1) => {
    const mission = G?.missions?.find((entry) => entry.id === id);
    if (mission) mission.progress = Math.min(mission.target, mission.progress + count);
  };
  function ensureCanRest() {
    if (!G || G.actions > 0) return true;
    modalOpen('<h2>行動回数が尽きた</h2><p>季節を進めて休息を取りましょう。</p><button class="wide" onclick="advanceSeason()">季節を進める</button>');
    return false;
  }
  function startForge() {
    if (!G || forge) return;
    if (!ensureCanRest()) return;
    if (G.owned.length >= MAX_OWNED) return modalOpen(`<h2>本丸の顕現枠がいっぱいです</h2><p>最大${MAX_OWNED}振りまで迎えられます。</p><button class="wide" onclick="closeModal()">戻る</button>`);
    const materialKeys = ["wood", "stone", "coal", "iron"];
    if (materialKeys.some((key) => (G.resources[key] || 0) < 100)) return modalOpen('<h2>資材不足</h2><p>鍛刀には木・石・炭・鉄が各100必要です。</p><button class="wide" onclick="closeModal()">戻る</button>');
    const candidates = SWORDS.filter((character) => !owned(character.id));
    if (!candidates.length) return modalOpen('<h2>顕現できる刀剣男士はいません</h2><p>実装済みの刀剣男士は全員本丸にいます。</p><button class="wide" onclick="closeModal()">戻る</button>');
    materialKeys.forEach((key) => { G.resources[key] -= 100; });
    forge = { id: rand(candidates).id, phase: "materials", timer: null, holdTimer: null, holdStart: 0 };
    save();
    modalOpen('<div class="forge-scene"><div class="forge-spark">✦</div><h2>資源を投入しています</h2><p>木・石・炭・鉄を各100ずつ、鍛刀釜へ。</p><div class="forge-materials">🌲　🪨　⚫　⚙️</div><div class="forge-progress"><span></span></div></div>');
    forge.timer = setTimeout(() => {
      if (!forge) return;
      forge.phase = "power";
      const character = sword(forge.id);
      modalOpen(`<div class="forge-scene forge-reveal"><div class="forge-sword">${escapeHtml(character.art)}</div><h2>刀身が姿を現した</h2><p>霊力を込めてください。長押しの途中で手を離すと鍛刀失敗になります。</p><button id="forge-hold" class="forge-charge" onpointerdown="holdForgePower(event)" onpointerup="releaseForgePower()" onpointercancel="releaseForgePower()" onpointerleave="releaseForgePower()">長押しして霊力を込める</button><div class="charge-track"><span id="forge-power-progress"></span></div><p>${forgeHoldMs(G.rank.r)/1000}秒間押し続けてください</p></div>`);
    }, 700);
  }
  function failForge() {
    if (!forge) return;
    clearTimeout(forge.timer);
    clearInterval(forge.holdTimer);
    forge = null;
    save();
    modalOpen('<div class="forge-scene forge-failed"><h2>鍛刀失敗</h2><p>霊力が途切れ、刀は顕現しませんでした。投入した資源は戻りません。</p><button class="wide" onclick="closeModal()">戻る</button></div>');
  }
  function completeForge() {
    if (!forge || forge.phase !== "power") return;
    clearInterval(forge.holdTimer);
    const id = forge.id;
    const character = sword(id);
    forge = null;
    if (!grant(id)) {
      save();
      modalOpen('<div class="forge-scene forge-failed"><h2>鍛刀失敗</h2><p>顕現枠を確保できず、刀は顕現しませんでした。</p><button class="wide" onclick="closeModal()">戻る</button></div>');
      return;
    }
    missionProgress("forge");
    syncAnnualMissions(G);
    entry(character.name, `鍛刀を行い、${character.name}が顕現した。`);
    consume(); save();
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    modalOpen(`<div class="forge-scene forge-blossom ${reduced ? "reduced-motion" : ""}"><div class="petal-burst" aria-hidden="true">🌸　✿　🌸　✿　🌸</div><div class="forge-sword">${escapeHtml(character.art)}</div><h2>${escapeHtml(character.name)} 顕現</h2><p>${escapeHtml(character.lines.normal)}</p><button class="wide" onclick="closeModal()">本丸へ</button></div>`);
  }
  function holdForge(event) {
    if (!forge || forge.phase !== "power" || forge.holdTimer) return;
    event?.preventDefault?.();
    if(event?.pointerId!=null)event.currentTarget?.setPointerCapture?.(event.pointerId);
    forge.holdStart = Date.now();
    $("forge-hold")?.classList.add("charging");
    forge.holdTimer = setInterval(() => {
      if (!forge) return;
      const percent = Math.min(100, ((Date.now() - forge.holdStart) / forgeHoldMs(G.rank.r)) * 100);
      const bar = $("forge-power-progress");
      if (bar) bar.style.width = `${percent}%`;
      if (percent >= 100) completeForge();
    }, 25);
  }
  function releaseForge() {
    if (forge?.phase === "power" && forge.holdTimer) {if(Date.now()-forge.holdStart>=forgeHoldMs(G.rank.r))completeForge();else failForge();}
  }
  function trainingMenu() {
    if (!G?.owned?.length) return modalOpen('<h2>演練できません</h2><p>先に刀剣男士を迎えましょう。</p><button class="wide" onclick="closeModal()">戻る</button>');
    const selected = G.owned.slice(0, 6).map((member) => member.id);
    window.trainingSelection = selected.slice();
    const rows = G.owned.map((member) => `<label class="roster-choice"><input type="checkbox" value="${escapeHtml(member.id)}" ${selected.includes(member.id) ? "checked" : ""} onchange="toggleTrainingMember('${escapeHtml(member.id)}',this.checked)"><span>${escapeHtml(sword(member.id).art)} ${escapeHtml(sword(member.id).name)}</span><small>Lv.${member.level}</small></label>`).join("");
    modalOpen(`<h2>演練部隊を編成</h2><p>初期状態では先頭から最大6振りが選択済みです。選んだ刀剣は全員1レベル上がります。</p><div class="roster-select">${rows}</div><p id="training-warning" aria-live="polite">部隊員：${selected.length}/6</p><button class="wide primary-action" onclick="confirmTraining()">演練を行う</button><button class="wide" onclick="closeModal()">戻る</button>`);
  }
  // Keep the installed feature layer's action routing, replacing only the requested interactions.
  window.action = function (name) {
    if (name === "鍛刀") return startForge();
    if (name === "演練") return trainingMenu();
    return previousAction(name);
  };
  window.toggleTrainingMember = function (id, checked) {
    const selection = window.trainingSelection || [];
    if (checked && selection.length >= 6) {
      const box = [...document.querySelectorAll(".roster-choice input")].find((item) => item.value === id);
      if (box) box.checked = false;
      const warning = $("training-warning"); if (warning) warning.textContent = "部隊は最大6振りです。";
      return;
    }
    window.trainingSelection = checked ? [...new Set([...selection, id])] : selection.filter((item) => item !== id);
    const warning = $("training-warning"); if (warning) warning.textContent = `部隊員：${window.trainingSelection.length}/6`;
  };
  window.confirmTraining = function () {
    const selection = (window.trainingSelection || []).filter((id) => owned(id));
    if (!selection.length || selection.length > 6) { const warning = $("training-warning"); if (warning) warning.textContent = "1〜6振りを選択してください。"; return; }
    selection.forEach((id) => { const member = owned(id); member.level++; member.aff = clamp(member.aff + 2); member.trust = member.aff; });
    G.level = (G.level || 1) + 1; G.exp = (G.exp || 0) + 15;
    missionProgress("training");
    entry("部隊", `演練を行い、${selection.map((id) => sword(id).name).join("、")}がそれぞれ1レベル成長した。`);
    window.trainingSelection = [];
    consume(); save(); closeModal(); setView("journal");
  };
  window.holdForgePower = holdForge;
  window.releaseForgePower = releaseForge;
  document.addEventListener("click", (event) => {
    if (forge && event.target?.classList?.contains("modal-backdrop")) failForge();
  });
})();
