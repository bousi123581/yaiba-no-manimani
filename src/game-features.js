/* Annual objectives and UI/gameplay extensions layered over the base game. */
(() => {
  // 新年度のみ抽選。旧セーブと年度途中は目標・進捗を維持する。
  const MISSION_NAMES={sortie:"出陣",training:"演練",forge:"鍛刀",duty:"内番",expedition:"遠征"};
  const MISSION_PLANS=[{sortie:1,training:1,forge:1,duty:1},{sortie:1,expedition:2,duty:1},{sortie:1,training:2,duty:1},{sortie:1,expedition:1,duty:2}];
  function normalizeMissions(state,newCycle=false){
    const prior=Array.isArray(state.missions)?state.missions:[];
    const full=(state.owned||[]).length>=Math.min(MAX_OWNED,SWORDS.length);
    if(newCycle){const low=["wood","stone","coal","iron"].some(k=>(state.resources?.[k]??500)<150);state.missionPlan={...(low?MISSION_PLANS[1]:MISSION_PLANS[Math.floor(Math.random()*MISSION_PLANS.length)])};}
    else if(!state.missionPlan){state.missionPlan=prior.length?Object.fromEntries(prior.filter(m=>MISSION_NAMES[m?.id]).map(m=>[m.id,m.id==="sortie"?1:Math.max(1,Math.min(2,Number(m.target)||1))])):{...MISSION_PLANS[0]};}
    let plan=state.missionPlan;
    if(!plan||typeof plan!=="object"||!Object.keys(plan).some(k=>MISSION_NAMES[k]))plan=state.missionPlan={...MISSION_PLANS[0]};
    const switched=full&&!!plan.forge;
    if(switched){plan.expedition=(plan.expedition||0)+plan.forge;delete plan.forge;}
    state.missions=Object.entries(plan).filter(([id])=>MISSION_NAMES[id]).map(([id,raw])=>{const target=Math.max(1,Math.min(4,Number(raw)||1));const saved=prior.find(m=>m.id===id);const carry=switched&&id==="expedition"?(prior.find(m=>m.id==="forge")?.progress||0):0;return {id,label:`${MISSION_NAMES[id]}を${target}回行う`,target,progress:newCycle?0:Math.max(0,Math.min(target,(Number(saved?.progress)||0)+carry))};});
    if(switched&&!newCycle&&prior.some(m=>m.id==="forge")){state.pendingEvents=Array.isArray(state.pendingEvents)?state.pendingEvents:[];const goal=state.missions.find(m=>m.id==="expedition");const event={kind:"missionSwitch",cycle:state.missionCycle||0,noticeId:`missionSwitch:${state.missionCycle||0}`,progress:goal.progress,target:goal.target};state.globalFlags??={};const notices=state.globalFlags.missionNotices??=[];if(!notices.some(e=>e.noticeId===event.noticeId))notices.push({...event});if(!state.pendingEvents.some(e=>e.noticeId===event.noticeId))state.pendingEvents.push(event);}
  }
  window.syncAnnualMissions = (state, newCycle = false) => normalizeMissions(state, newCycle);
  window.progressExpeditionMission = () => { if (G) progress("expedition"); };
  // Capture originals before replacing globals; the previous wrapper accidentally recursed into itself.
  const base = {
    fresh, load, save, render, renderTitle, renderHome, renderActions, renderBook,
    renderJournal, renderBattleView, renderStatus, action,
    doDuty, battleStep, advanceBattle, returnBattle,
    entry, resetGame,
  };

  function conditionFor(hp) {
    if (hp <= 20) return "重症";
    if (hp <= 49) return "中傷";
    if (hp <= 74) return "軽傷";
    return "健康";
  }
  function normalize(state) {
    if (!state) return state;
    normalizeMissions(state);
    state.missionCycle = Number.isFinite(state.missionCycle) ? state.missionCycle : 0;
    state.penaltySeasonsRemaining = Math.max(0, Number.isFinite(state.penaltySeasonsRemaining) ? state.penaltySeasonsRemaining : 0);
    state.penaltyActive = state.penaltySeasonsRemaining > 0;
    (state.owned || []).forEach((member) => {
      if (!Number.isFinite(member.hp)) member.hp = ({ 健康: 100, 軽傷: 70, 中傷: 45, 重傷: 20, 重症: 20 })[member.condition] ?? 100;
      member.hp = clamp(member.hp, 0, 100);
      member.condition = conditionFor(member.hp);
      member.fatigue = Number.isFinite(member.fatigue) ? clamp(member.fatigue) : 0;
    });
    if (Array.isArray(state.logs)) state.logs.forEach((log) => {
      if (log.n === null || log.n === undefined) log.n = null;
    });
    return state;
  }
  function progress(id, amount = 1) {
    normalize(G);
    const mission = G?.missions.find((item) => item.id === id);
    if (mission) mission.progress = Math.min(mission.target, mission.progress + amount);
  }
  function hpMarkup(member) {
    const hp = clamp(Number.isFinite(member.hp) ? member.hp : 100);
    const tone = hp <= 20 ? "hp-critical" : hp <= 49 ? "hp-moderate" : hp <= 74 ? "hp-light" : "hp-healthy";
    return `<div class="hp-card ${tone}"><div class="hp-label"><span>HP ${hp}/100</span><strong>${conditionFor(hp)}</strong></div><div class="hp-track"><span style="width:${hp}%"></span></div></div>`;
  }
  function missionMarkup() {
    normalize(G);
    const done = G.missions.filter((mission) => mission.progress >= mission.target).length;
    return `<section class="paper annual-missions"><h3>年間任務目標</h3><p class="mission-limit">第${(G.missionCycle||0)+1}期　期限：冬の終わり（残り ${4-seasons.indexOf(G.season)} 季節）</p><p class="muted">全目標達成で各資源+50。期限内に達成できない場合、資源減少と次季の会話制限が発生します。</p><ul>${G.missions.map((mission) => `<li class="${mission.progress >= mission.target ? "is-complete" : ""}"><span>${mission.progress >= mission.target ? "✓" : "□"} ${mission.label}</span><b>${mission.progress}/${mission.target}</b></li>`).join("")}</ul><p class="mission-total">達成 ${done}/${G.missions.length}</p>${G.penaltyActive ? '<p class="danger">任務未達ペナルティ中：刀剣との会話はできません。</p>' : ""}</section>`;
  }
  function addMissionToHome() {
    const app = $("app");
    if (!app || app.querySelector(".annual-missions")) return;
    const hero = app.querySelector(".hero");
    if (hero) hero.insertAdjacentHTML("afterend", missionMarkup());
  }
  function addHealthToBook() {
    const app = $("app");
    if (!app) return;
    const cards = [...app.querySelectorAll(":scope > section.paper")];
    G.owned.forEach((member, index) => {
      const card = cards[index];
      if (!card || card.querySelector(".hp-card")) return;
      (card.querySelector(".book-info") || card).insertAdjacentHTML("beforeend", hpMarkup(member));
    });
  }
  function renderCompactStatus() {
    if (!G) return;
    const r = G.resources || {};
    const calm = 100 - clamp(Number(G.black) || 0);
    $("status").className = "status" + (folded ? " folded" : "");
    $("status").innerHTML = `<div class="statgrid"><div class="stat">就任 ${G.year}年目 / ${G.age}歳</div><div class="stat">${seasonEmoji[G.season] || ""} ${G.season}</div><div class="stat">審神者Lv.${G.level} / 行動 ${G.actions}/${G.maxActions}</div><div class="stat">近侍：${sword(G.adjutant)?.name || "未設定"}</div><div class="stat resource-stat">資源　木 ${r.wood ?? 0} / 石 ${r.stone ?? 0} / 炭 ${r.coal ?? 0} / 鉄 ${r.iron ?? 0} / 小判 ${r.coins ?? 0}</div><div class="stat calm-stat"><div class="calm-caption"><span>本丸の穏やかさ</span><b>${calm}%</b></div><div class="calm-track"><span style="width:${calm}%"></span></div><small>ブラック本丸 ${100 - calm}%</small></div></div>`;
  }
  function appendLatestBattleLog() {
    if (!BATTLE) return;
    const app = $("app");
    if (!app) return;
    const title = app.querySelector(":scope > h2");
    if (title) { title.textContent = "進軍"; title.classList.add("expedition-title"); }
    let latest = app.querySelector(".expedition-latest");
    if (!latest) {
      latest = document.createElement("section");
      latest.className = "paper expedition-latest";
      latest.setAttribute("aria-live", "polite");
      if (title) title.insertAdjacentElement("afterend", latest);
      else app.prepend(latest);
    }
    latest.innerHTML = `<span>最新の進軍記録</span><p>${(BATTLE.logs || []).at(-1) || "進軍中"}</p>`;
    const history = app.querySelector(".battle-history");
    if (history) history.hidden = true;
    const details = app.querySelector(".battle-details");
    if (details) {
      details.open = true;
      details.classList.add("expedition-lower-details");
      details.querySelectorAll(".listitem").forEach((item) => {
        const name = item.querySelector("b")?.textContent;
        const member = G.owned.find((o) => sword(o.id)?.name === name);
        if (member && !item.querySelector(".hp-card")) item.insertAdjacentHTML("beforeend", hpMarkup(member));
      });
      const controls = app.querySelector(".battle-fixed-controls");
      if (controls) controls.insertAdjacentElement("beforebegin", details);
      else app.append(details);
    }
  }
  function addBattleDamage() {
    if (!BATTLE || BATTLE.damageApplied) return;
    const party = (BATTLE.party || []).map((id) => owned(id)).filter(Boolean);
    if (!party.length) return;
    const target = rand(party);
    const baseDamage = BATTLE.boss ? 16 : 10;
    const difficulty = Math.max(0, (G.level || 1) - (target.level || 1));
    const damage = Math.max(6, Math.min(26, baseDamage + Math.floor(difficulty/3) + (target.fatigue >= 70 ? 5 : 0) - Math.floor((target.level || 1)/5)));
    target.hp = clamp((Number.isFinite(target.hp) ? target.hp : 100) - damage);
    target.condition = conditionFor(target.hp);
    BATTLE.damageApplied = true;
    BATTLE.logs.push(`${sword(target.id).name}が負傷（HP -${damage}）。状態：${target.condition}。`);
  }
  function cleanJournal() {
    const app = $("app");
    if (!app) return;
    app.querySelectorAll("section.paper .muted").forEach((node) => {
      node.textContent = node.textContent.replace(/\s*行動(?:null|undefined)回目/, "");
    });
  }
  function refreshTitleSuffix() {
    const heading = $("app")?.querySelector(".hero h1");
    if (heading) heading.textContent = "刃のまにまに(試作段階 v10.10)";
  }
  window.fresh = () => normalize(base.fresh());
  window.load = () => normalize(base.load());
  window.save = () => { normalize(G); return base.save(); };
  window.renderStatus = renderCompactStatus;
  window.renderTitle = () => { base.renderTitle(); refreshTitleSuffix(); };
  window.renderHome = () => { base.renderHome(); addMissionToHome(); };
  window.renderActions = () => {
    base.renderActions();
    const panel = $("app")?.querySelector(".actions");
    if (!panel) return;
    const restButton = [...panel.querySelectorAll("button")].find((button) => /休息|万屋/.test(button.textContent));
    if (restButton) { restButton.textContent = "休憩"; restButton.setAttribute("onclick", "action('休憩')"); }
    if (!panel.querySelector("[data-treatment-action]")) panel.insertAdjacentHTML("beforeend", '<button data-treatment-action onclick="action(\'手入れ\')">🩹 手入れ</button>');
  };
  window.renderBook = () => { base.renderBook(); addHealthToBook(); };
  window.renderJournal = () => { base.renderJournal(); cleanJournal(); };
  window.renderBattleView = () => { base.renderBattleView(); appendLatestBattleLog(); };
  window.render = () => {
    normalize(G);
    base.render();
    refreshTitleSuffix();
    if (view === "home") addMissionToHome();
    if (view === "actions") {
      const panel = $("app")?.querySelector(".actions");
      if (panel) {
        const restButton = [...panel.querySelectorAll("button")].find((button) => /休息|万屋/.test(button.textContent));
        if (restButton) { restButton.textContent = "休憩"; restButton.setAttribute("onclick", "action('休憩')"); }
        if (!panel.querySelector("[data-treatment-action]")) panel.insertAdjacentHTML("beforeend", '<button data-treatment-action onclick="action(\'手入れ\')">🩹 手入れ</button>');
      }
    }
    if (view === "book") addHealthToBook();
    if (view === "journal") cleanJournal();
    if (view === "expedition") appendLatestBattleLog();
  };
  window.action = (name) => {
    if (!G) return;
    normalize(G);
    if (name === "手入れ") {
      const injured = G.owned.filter((member) => member.hp < 100);
      if (!injured.length) return modalOpen('<h2>手入れは不要です</h2><p>負傷している刀剣はいません。</p><button class="wide" onclick="closeModal()">戻る</button>');
      const canTreat = G.resources.iron >= 50 && G.resources.stone >= 50;
      modalOpen(`<h2>手入れ</h2><p>玉鋼50・砥石50を使い、刀剣のHPを50回復します。</p>${canTreat ? "" : '<p class="danger">資材が不足しています。</p>'}<div class="choice">${injured.map((member) => `<button ${canTreat ? "" : "disabled"} onclick="treatSword('${member.id}')">${sword(member.id).name}　${conditionFor(member.hp)}　HP ${member.hp}/100</button>`).join("")}</div><button class="wide" onclick="closeModal()">戻る</button>`);
      return;
    }
    return base.action(name);
  };
  window.doDuty = (id) => { base.doDuty(id); progress("duty"); save(); };
  window.treatSword = (id) => {
    const member = owned(id);
    if (!member || member.hp >= 100 || G.resources.iron < 50 || G.resources.stone < 50) return;
    G.resources.iron -= 50; G.resources.stone -= 50;
    member.hp = clamp(member.hp + 50); member.condition = conditionFor(member.hp);
    base.entry(sword(id).name, `手入れを行い、HPが${member.hp}/100に回復した。状態：${member.condition}。`);
    consume(); save(); closeModal(); setView("journal");
  };
  window.advanceBattle = (...args) => {
    const result = base.advanceBattle(...args);
    if (BATTLE?.status === "戦闘中") BATTLE.damageApplied = false;
    save(); return result;
  };
  window.battleStep = (...args) => {
    const result = base.battleStep(...args);
    if (BATTLE && BATTLE.status !== "戦闘中" && !BATTLE.damageApplied) addBattleDamage();
    if (BATTLE) { save(); appendLatestBattleLog(); }
    return result;
  };
  window.returnBattle = (...args) => {
    if (BATTLE && !BATTLE.retreated) progress("sortie");
    if (BATTLE) (BATTLE.party || []).forEach((id) => { const member = owned(id); if (member && member.hp <= 20) member.fatigue = clamp(member.fatigue + 5); });
    return base.returnBattle(...args);
  };
  // Sticky header holds the collapsible status block at all scroll positions.
  const header = document.querySelector(".top");
  const status = $("status");
  if (header && status && status.parentElement !== header) header.append(status);
  const foldButton = $("fold");
  if (foldButton) foldButton.onclick = () => { folded = !folded; renderCompactStatus(); foldButton.setAttribute("aria-expanded", String(!folded)); };
  window.resetGame = () => { base.resetGame(); folded = false; };
  normalize(G);
})();
