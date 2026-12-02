/* 刃のまにまに v8
   キャラクター追加: character-data.js の SWORDS 配列に追加。
   会話は talk.topics の配列に話題を追加。各 topic は choices を持ちます。
*/
const MAX_OWNED = 20;
const INIT_IDS = ["kashu", "kasen", "mutsuu", "kunihiro", "honey"];
const serverNames = [
  "備前国",
  "相模国",
  "山城国",
  "大和国",
  "武蔵国",
  "豊後国",
  "陸奥国",
  "加賀国",
];
const seasons = ["春", "夏", "秋", "冬"],
  seasonEmoji = { 春: "🌸", 夏: "🌿✨", 秋: "🍁", 冬: "❄️" };
const ranks = [
  { r: "S", flower: "牡丹", acts: 7 },
  { r: "A", flower: "藤", acts: 6 },
  { r: "B", flower: "桜", acts: 5 },
  { r: "C", flower: "椿", acts: 4 },
  { r: "D", flower: "菫", acts: 3 },
];
const $ = (id) => document.getElementById(id);
let G = null,
  view = "title",
  modal = null,
  folded = false;
function rand(a) {
  return a[Math.floor(Math.random() * a.length)];
}
function clamp(n, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}
function fresh() {
  let rank = rand(ranks);
  return {
    phase: "profile",
    server: rand(serverNames),
    rank,
    reason: rand([
      "政府からのスカウト",
      "家系の継承",
      "偶然の適性",
      "古い記録に導かれて",
      "現代遠征中の刀剣男士からのスカウト",
    ]),
    age: 5 + Math.floor(Math.random() * 21),
    year: 1,
    season: rand(seasons),
    actions: rank.acts,
    maxActions: rank.acts,
    level: 1,
    exp: 0,
    resources: { wood: 500, stone: 500, iron: 500, coal: 500, coins: 300 },
    black: 0,
    white: 50,
    owned: [],
    adjutant: null,
    logs: [],
    turns: 0,
    dayAction: 0,
    ending: null,
  };
}
function normalizeState(data) {
  if (!data || typeof data !== "object") return null;
  data.owned = Array.isArray(data.owned) ? data.owned : [];
  data.logs = Array.isArray(data.logs) ? data.logs : [];
  data.resources =
    data.resources && typeof data.resources === "object"
      ? data.resources
      : { wood: 500, stone: 500, iron: 500, coal: 500, coins: 300 };
  for (const k of ["wood", "stone", "iron", "coal", "coins"])
    if (!Number.isFinite(data.resources[k])) data.resources[k] = 500;
  data.rank =
    data.rank && typeof data.rank === "object"
      ? data.rank
      : { r: "B", flower: "桜", acts: 6 };
  data.rank.acts = Number.isFinite(data.rank.acts) ? data.rank.acts : 5;
  data.year = Number.isFinite(data.year) ? data.year : 1;
  data.age = Number.isFinite(data.age) ? data.age : 15;
  data.level = Number.isFinite(data.level) ? data.level : 1;
  data.exp = Number.isFinite(data.exp) ? data.exp : 0;
  data.actions = Number.isFinite(data.actions) ? data.actions : data.rank.acts;
  data.maxActions = Number.isFinite(data.maxActions)
    ? data.maxActions
    : data.rank.acts;
  data.turns = Number.isFinite(data.turns) ? data.turns : 0;
  data.dayAction = Number.isFinite(data.dayAction) ? data.dayAction : 0;
  data.black = Number.isFinite(data.black) ? data.black : 0;
  data.white = Number.isFinite(data.white) ? data.white : 50;
  data.season = seasons.includes(data.season) ? data.season : "春";
  data.owned = data.owned
    .filter((o) => o && typeof o.id === "string" && sword(o.id))
    .filter((o, i, arr) => arr.findIndex((x) => x.id === o.id) === i)
    .slice(0, MAX_OWNED)
    .map((o) => ({
      ...o,
      level: Number.isFinite(o.level) ? o.level : 1,
      aff: Number.isFinite(o.trust)
        ? o.trust
        : Number.isFinite(o.aff)
          ? o.aff
          : Number.isFinite(o.affinity)
            ? o.affinity
            : Number.isFinite(o.intimacy)
              ? o.intimacy
              : 30,
      fatigue: Number.isFinite(o.fatigue) ? o.fatigue : 0,
      milestones: Array.isArray(o.milestones) ? o.milestones : [],
      timedEvents: Array.isArray(o.timedEvents) ? o.timedEvents : [],
    }));
  data.owned.forEach((o) => {
    o.trust = o.aff;
    delete o.affinity;
    delete o.intimacy;
  });
  if (!data.adjutant || !data.owned.some((o) => o.id === data.adjutant))
    data.adjutant = data.owned[0]?.id || null;
  data.phase = data.phase || "home";
  return data;
}
function load() {
  try {
    return normalizeState(JSON.parse(localStorage.getItem("hanomanimani_v3")));
  } catch (e) {
    return null;
  }
}
function entry(s, txt) {
  G.logs.unshift({
    year: G.year,
    season: G.season,
    n: G.dayAction,
    text: txt,
    who: s || "本丸",
  });
  
}
function sword(id) {
  return SWORDS.find((x) => x.id === id);
}
function owned(id) {
  return G && Array.isArray(G.owned) ? G.owned.find((x) => x.id === id) : null;
}
function scrollTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}
function renderTitle() {
  view = "title";
  $("app").innerHTML =
    `<section class="paper hero"><h1>刃のまにまに(試作段階 v10.7)</h1><p>— 本丸歳時記 —</p><p class="muted">桜の便りと、刀の声が紡ぐ日々。</p></section><section class="paper choice"><button class="wide" onclick="newStart()">新しく本丸を開く</button><button class="wide" ${load() ? "" : "disabled"} onclick="continueGame()">前回の続きから</button></section><p class="muted">和紙の頁に、あなたの本丸の物語を。</p><section class="title-contact"><p>各刀剣のセリフは現在仮置きで調整中です。不自然な場合がありますがご了承ください。バグ等があれば製作者へ報告下さい。</p><a class="contact-link" href="https://x.com/kaburimono_cos?s=11" target="_blank" rel="noopener noreferrer">連絡先</a></section>`;
}
function renderActions() {
  $("app").innerHTML =
    `<h2>今日の行動</h2><section class="paper actions">${["出陣", "鍛刀", "内番", "遠征", "演練", "休息・万屋"].map((x, i) => `<button onclick="action('${x}')">${["⚔️ 出陣", "🔨 鍛刀", "🌱 内番", "🧭 遠征", "🥋 演練", "🍵 休息・万屋"][i]}</button>`).join("")}</section><button class="wide" onclick="setView('home')">本丸へ戻る</button>`;
}
function renderJournal() {
  $("app").innerHTML =
    `<h2>本丸日誌</h2>${G.logs.length ? G.logs.map((l) => `<section class="paper"><div class="muted">${l.year}年目 ${l.season} 行動${l.n}回目 / ${l.who}</div><div class="log">${l.text}</div></section>`).join("") : "<p>日誌はまだ白紙です。</p>"}<button class="wide" onclick="setView('home')">本丸へ戻る</button>`;
}
function renderInitial() {
  $("app").innerHTML =
    `<h2>初期刀を選ぶ</h2><p>五振りの中から、最初の近侍を選んでください。</p><section class="paper choice">${INIT_IDS.map((id) => `<button onclick="chooseInitial('${id}')">${sword(id).name}</button>`).join("")}</section>`;
}
function setView(v) {
  view = v;
  render();
  scrollTop();
}
function chooseInitial(id) {
  grant(id);
  G.adjutant = id;
  G.phase = "forgeintro";
  view = "forgeintro";
  entry(sword(id).name, `${sword(id).name}が初期刀として本丸に迎えられた。`);
  render();
  save();
}
function firstForge() {
  let pool = SWORDS.filter((s) => !owned(s.id));
  if (G.owned.length >= MAX_OWNED || !pool.length) {
    G.phase = "home";
    view = "home";
    save();
    render();
    return;
  }
  let id = rand(pool).id;
  grant(id);
  G.phase = "home";
  view = "home";
  entry(
    sword(id).name,
    `初鍛刀で${sword(id).name}が顕現した。新たな気配が本丸に満ちる。`,
  );
  save();
  showModal(
    `<div class="portrait">${characterImage(id)}</div><h2>${sword(id).name} 顕現</h2><p>${sword(id).lines.normal}</p><button class="wide" onclick="closeModal()">本丸へ</button>`,
  );
}
function modalOpen(html) {
  modal = html;
  $("modal-content").innerHTML = html;
  $("modal").hidden = false;
  setTimeout(() => {
    let card = document.querySelector(".modal-card");
    if (card) card.scrollTop = 0;
  }, 0);
}
function showModal(html) {
  modalOpen(html);
}
function closeModal() {
  $("modal").hidden = true;
  modal = null;
  render();
}
function changeAdjutant() {
  modalOpen(
    `<h2>近侍を選ぶ</h2><div class="choice">${G.owned.map((o) => `<button onclick="setAdjutant('${o.id}')">${sword(o.id).name}</button>`).join("")}</div><button class="wide" onclick="closeModal()">閉じる</button>`,
  );
}
function setAdjutant(id) {
  G.adjutant = id;
  entry(sword(id).name, `${sword(id).name}が近侍に任じられた。`);
  save();
  closeModal();
}

function expedition() {
  for(const [key,value] of Object.entries(REBUILD.expeditionReward)) G.resources[key] += value;
  let o = owned(G.adjutant);
  if (o) {o.aff = clamp(o.aff + 5);recordStoryTrip(o.id,"expeditions");}
  entry(sword(G.adjutant)?.name || "本丸", `遠征隊が帰還。木${REBUILD.expeditionReward.wood}・石${REBUILD.expeditionReward.stone}・炭${REBUILD.expeditionReward.coal}・鉄${REBUILD.expeditionReward.iron}・小判${REBUILD.expeditionReward.coins}を持ち帰った。`);
  progressExpeditionMission();
}
function resetAsk() {
  let s = G && sword(G.adjutant);
  modalOpen(
    `<h2>本丸を閉じる？</h2><p>${s ? s.lines.farewell : "これまでの記録が消えます。"}<br>保存データを初期化しますか？</p><div class="row"><button onclick="resetGame()">新しく始める</button><button onclick="closeModal()">やめる</button></div>`,
  );
}
$("fold").onclick = () => {
  folded = !folded;
  renderStatus();
};
$("nav").addEventListener("click", (e) => {
  let b = e.target.closest("button[data-view]");
  if (b) setView(b.dataset.view);
});
$("modal").addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-backdrop")) closeModal();
});
//
let TALK_TARGET = null;
let BATTLE = null;
let BATTLE_PARTY_SELECTION = [];
function normalizeTrust() {
  if (!G || !Array.isArray(G.owned)) return;
  G.owned.forEach((o) => {
    if (!Number.isFinite(o.aff))
      o.aff = Number.isFinite(o.trust) ? o.trust : 30;
    o.trust = o.aff;
  });
}
function grant(id) {
  if (!G.owned) G.owned = [];
  if (owned(id) || G.owned.length >= MAX_OWNED || !sword(id)) return false;
  G.owned.push({
    id,
    level: 1,
    aff: 30,
    trust: 30,
    fatigue: 0,
    condition: "健康",
    milestones: [],
  });
  return true;
}
function render() {
  if (!G) {
    $("status").innerHTML = "";
    $("nav").hidden = true;
    renderTitle();
    return;
  }
  normalizeTrust();
  $("nav").hidden = false;
  renderStatus();
  if (view === "home") renderHome();
  else if (view === "actions") renderActions();
  else if (view === "book") renderBook();
  else if (view === "journal") renderJournal();
  else if (view === "recruitment") renderRecruitment();
  else if (view === "profile") renderProfile();
  else if (view === "initial") renderInitial();
  else if (view === "forgeintro") renderForgeIntro();
  else if (view === "expedition") renderBattleView();
  scrollTop();
}
function renderHome() {
  let a = owned(G.adjutant),
    s = a ? sword(a.id) : null;
  $("app").innerHTML =
    `<section class="paper hero honmaru-season-panel" data-season="${safeText(G.season)}"><h2 class="honmaru-season" data-season="${safeText(G.season)}">${G.year}年目・${safeText(G.season)}</h2><p class="muted">本丸の空気：${G.black < 20 ? "柔らかな空気が流れている。" : G.black < 55 ? "皆、少し疲れているようだ。" : "張り詰めた気配が漂っている。"}</p></section><section class="paper"><h3 class="section-title">近侍</h3>${s ? `<div class="portrait">${characterImage(s.id)}</div><h3>${s.name}</h3><p>${s.personality}</p><div class="adjutant-comment"><span>近侍の言葉</span><p>「${s.lines.normal}」</p>${G.age>=50&&["春","冬"].includes(G.season)&&a.aff>=50?`<p>「${safeText(storyVoice(s,G.age>=70?3:2))}」</p>`:""}</div>` : "近侍を選んでください"}<div class="row"><button onclick="changeAdjutant()">近侍を変更</button><button onclick="talkToAdjutant()">近侍と話す</button></div></section><section class="paper"><h3 class="section-title">本丸の皆</h3><div class="owned-grid">${G.owned
      .map((o) => {
        let x = sword(o.id);
        return `<button class="member-chip" onclick="startTalk('${o.id}')">${x.art} ${x.name}<small>信頼度 ${o.aff}/100</small></button>`;
      })
      .join(
        "",
      )}</div></section><section class="paper"><h3 class="section-title">今日の営み</h3><button class="wide" onclick="setView('actions')">今日の行動を選ぶ</button><p class="muted">日々の行動が、刀たちとの縁と本丸の姿を形作ります。</p></section>`;
}
function renderBook() {
  $("app").innerHTML = `<h2>刀帳</h2>${
    G.owned
      .map((o) => {
        let s = sword(o.id);
        return `<section class="paper"><div class="row"><div class="portrait book-portrait">${characterImage(s.id)}</div><div class="book-info"><h3>${s.name}</h3><p>${s.type} / ${s.personality}</p><p>Lv.${o.level}　信頼度 ${o.aff}/100　疲労 ${o.fatigue}</p><button onclick="startTalk('${o.id}')">この刀と話す</button><button onclick="setAdjutant('${o.id}')">近侍に任命</button></div></div></section>`;
      })
      .join("") || "<p>まだ刀剣男士はいません。</p>"
  }<button class="wide" onclick="setView('home')">本丸へ戻る</button>`;
}
function startTalkSelect() {
  if (!G.owned.length) {
    modalOpen(
      `<h2>まだ誰もいません</h2><p>先に初期刀を迎えましょう。</p><button class="wide" onclick="closeModal()">閉じる</button>`,
    );
    return;
  }
  modalOpen(
    `<h2>誰と語らいますか？</h2><div class="choice">${G.owned
      .map((o) => {
        let s = sword(o.id);
        return `<button onclick="startTalk('${o.id}')">${s.art} ${s.name}　信頼度 ${o.aff}/100</button>`;
      })
      .join(
        "",
      )}</div><button class="wide" onclick="closeModal()">閉じる</button>`,
  );
}
function duty() {
  let candidates = G.owned.slice();
  if (!candidates.length) return;
  let html = `<h2>内番の担当を選ぶ</h2><p>誰に内番をお願いする？</p><div class="choice">${candidates.map((o) => `<button onclick="doDuty('${o.id}')">${sword(o.id).name}</button>`).join("")}</div>`;
  modalOpen(html);
}
function doDuty(id) {
  let o = owned(id),
    s = sword(id);
  o.aff = clamp(o.aff + 8);
  o.trust = o.aff;
  o.fatigue = clamp(o.fatigue + 4);
  G.resources.coins += 15;
  entry(
    s.name,
    "畑・馬・手合せなどの内番を行った。小さな働きが本丸を支える。信頼度 +8。",
  );
  consume();
  save();
  closeModal();
  setView("journal");
}
function combat() {
  if (!G.owned.length) {
    modalOpen(
      `<h2>部隊を編成できません</h2><p>刀剣男士を迎えてから出陣しましょう。</p><button class="wide" onclick="closeModal()">戻る</button>`,
    );
    return;
  }
  BATTLE_PARTY_SELECTION = G.owned.slice(0, 6).map((o) => o.id);
  const rows = G.owned
    .map((o) => {
      let sw = sword(o.id),
        checked = BATTLE_PARTY_SELECTION.includes(o.id) ? "checked" : "";
      return `<label class="roster-choice"><input type="checkbox" value="${o.id}" ${checked} onchange="toggleBattleMember('${o.id}',this.checked)"><span>${sw.art} ${sw.name}</span><small>Lv.${o.level || 1} / ${o.condition || "健康"}</small></label>`;
    })
    .join("");
  modalOpen(
    `<h2>出陣準備</h2><section class="paper"><p>出陣先：時の歪み・第一巡回路</p><p>時代・地域：歴史の狭間</p><p>部隊編成：最大6振り（現在 <b id="roster-count">${BATTLE_PARTY_SELECTION.length}</b>/6）</p><div class="roster-select">${rows}</div><p id="roster-warning" class="muted">出陣する刀剣男士を選択してください。</p><p id="roster-strength">合計戦力：${BATTLE_PARTY_SELECTION.reduce((n, id) => n + (owned(id)?.level || 1), 0)}</p></section><button class="wide primary-action" onclick="beginBattle()">出陣する</button><button class="wide" onclick="closeModal()">準備に戻る</button>`,
  );
}
function toggleBattleMember(id, checked) {
  if (checked) {
    if (BATTLE_PARTY_SELECTION.length >= 6) {
      let box = [...document.querySelectorAll(".roster-choice input")].find(
        (x) => x.value === id,
      );
      if (box) box.checked = false;
      let w = $("roster-warning");
      if (w) w.textContent = "部隊に編成できるのは最大6振りです。";
      return;
    }
    if (!BATTLE_PARTY_SELECTION.includes(id)) BATTLE_PARTY_SELECTION.push(id);
  } else
    BATTLE_PARTY_SELECTION = BATTLE_PARTY_SELECTION.filter((x) => x !== id);
  let count = $("roster-count"),
    strength = $("roster-strength"),
    warn = $("roster-warning");
  if (count) count.textContent = BATTLE_PARTY_SELECTION.length;
  if (strength)
    strength.textContent =
      "合計戦力：" +
      BATTLE_PARTY_SELECTION.reduce((n, x) => n + (owned(x)?.level || 1), 0);
  if (warn)
    warn.textContent = BATTLE_PARTY_SELECTION.length
      ? "出陣部隊を確認してください。"
      : "少なくとも1振り選択してください。";
}
function beginBattle() {
  if (!BATTLE_PARTY_SELECTION.length || BATTLE_PARTY_SELECTION.length > 6) {
    let w = $("roster-warning");
    if (w) w.textContent = "1振り以上、6振り以内で編成してください。";
    return;
  }
  let nodes = ["出陣", "道中", "ボス地点"];
  BATTLE = {
    nodes,
    index: 0,
    party: BATTLE_PARTY_SELECTION.slice(),
    encounters: 0,
    logs: ["部隊は出陣し、第一巡回路へ向かった。"],
    status: "進軍中",
    loot: { wood: 0, stone: 0, iron: 0, coins: 0 },
    exp: 0,
    injury: 0,
    retreated: false,
    won: false,
  };
  for(const id of BATTLE.party)recordStoryTrip(id,"sorties");
  entry(
    "部隊",
    `時の歪み・第一巡回路へ${BATTLE.party.map((id) => sword(id).name).join("、")}の${BATTLE.party.length}振りで出陣した。`,
  );
  save();
  closeModal();
  view = "expedition";
  render();
}
function renderBattleView() {
  if (!BATTLE) {
    view = "actions";
    renderActions();
    return;
  }
  let b = BATTLE,
    partyIds = Array.isArray(b.party)
      ? b.party
      : G.owned.slice(0, 6).map((o) => o.id);
  let map = b.nodes
    .map(
      (n, i) =>
        `<div class="map-node ${i < b.index ? "done" : i === b.index ? "current" : "future"}"><span>${i < b.index ? "✓" : i + 1}</span><small>${n}</small></div>`,
    )
    .join("");
  let party = partyIds
    .map((id) => {
      let o = owned(id);
      return o
        ? `<span class="party-tag">${sword(id).name} Lv.${o.level}</span>`
        : "";
    })
    .join("");
  let actionLabel =
    b.status === "進軍中"
      ? "次の地点へ進軍する"
      : b.status === "戦闘中"
        ? "戦況を進める"
        : b.status === "戦闘後"
          ? "次の地点へ進軍する"
          : "本丸へ帰還する";
  let actionFn =
    b.status === "進軍中"
      ? "advanceBattle()"
      : b.status === "戦闘中"
        ? "battleStep()"
        : b.status === "戦闘後"
          ? "continueBattle()"
          : "returnBattle()";
  let canRetreat = ["進軍中", "戦闘後"].includes(b.status);
  $("app").innerHTML =
    `<h2>進軍記録</h2><section class="paper battle-summary"><p><b>時の歪み・第一巡回路</b>　${b.status}</p><p>地点 ${Math.min(b.index + 1, b.nodes.length)}/${b.nodes.length}　戦闘 ${b.encounters}回　編成 ${partyIds.length}/6振り</p><div class="route-map">${map}</div><div class="party-tags">${party}</div><details class="battle-details"><summary>部隊の健康状態・疲労を確認</summary><div class="details-body">${partyIds
      .map((id) => {
        let o = owned(id);
        return o
          ? `<div class="listitem"><b>${sword(id).name}</b>　Lv.${o.level}<br>状態：${o.condition || "健康"} / 疲労：${o.fatigue}</div>`
          : "";
      })
      .join(
        "",
      )}</div></details></section><section class="paper battle-history"><h3 class="section-title">戦闘・進軍ログ</h3><div id="battle-log-list" aria-live="polite">${b.logs.map((x, i) => `<div class="log ${i === b.logs.length - 1 ? "latest-log" : ""}">${x}</div>`).join("")}</div></section><div class="battle-fixed-controls"><button class="wide primary-action" onclick="${actionFn}">${actionLabel}</button>${canRetreat ? `<div class="row"><button onclick="retreatBattle()">撤退する</button></div>` : ""}</div>`;
  let logbox = $("battle-log-list");
  if (logbox) {
    let latest = logbox.querySelector?.(".latest-log");
    if (latest && latest.scrollIntoView)
      latest.scrollIntoView({ block: "nearest" });
    logbox.scrollTop = logbox.scrollHeight;
  }
}

function advanceBattle() {
  if (!BATTLE || BATTLE.status !== "進軍中") return;
  let b = BATTLE;
  if (b.index < b.nodes.length - 1) b.index++;
  let event =
    b.index === b.nodes.length - 1
      ? "boss"
      : rand(["enemy", "enemy", "resource", "coins", "safe", "special"]);
  if (event === "enemy" || event === "boss") {
    b.encounters++;
    b.status = "戦闘中";
    b.boss = event === "boss";
    b.steps = [
      `敵部隊と遭遇。味方は隊列を整え、状況を確認する。`,
      `${sword(rand((b.party || G.owned.slice(0, 6).map((o) => o.id)).map((id) => ({ id }))).id).name}が連携し、戦況を優位に導いた。`,
      b.boss
        ? "ボス地点の守りを突破し、巡回路の安定を確認した。"
        : "敵部隊は退き、道が開けた。",
    ];
    b.step = 0;
    b.logs.push(
      `${b.nodes[b.index]}：${b.boss ? "ボス部隊" : "敵部隊"}と遭遇した。`,
    );
  } else {
    let msg = "";
    if (event === "resource") {
      b.loot.wood += 40;
      b.loot.stone += 25;
      msg = "資材の入った保管箱を発見。木材40・砥石25を確保した。";
    } else if (event === "coins") {
      b.loot.coins += 30;
      msg = "道中で小判30枚を発見した。";
    } else if (event === "safe") {
      msg = "穏やかな道が続く。部隊は周囲を確認しながら進んだ。";
    } else {
      b.loot.iron += 20;
      msg = "古い記録片を発見。調査の結果、玉鋼20を確保した。";
    }
    b.logs.push(`${b.nodes[b.index]}：${msg}`);
    if (b.index === b.nodes.length - 1) b.status = "帰還待ち";
  }
  save();
  render();
}
function battleStep() {
  let b = BATTLE;
  if (!b || b.status !== "戦闘中") return;
  b.logs.push(...b.steps.slice(b.step));
  b.step = b.steps.length;
  if (b.step >= b.steps.length) {
    b.status = "戦闘後";
    b.exp += 12 + (b.boss ? 25 : 0);
    (b.party || G.owned.slice(0, 6).map((o) => o.id)).forEach((id) => {
      let o = owned(id);
      if (!o) return;
      o.level += b.boss ? 1 : 0;
      o.aff = clamp(o.aff + 2);
      o.trust = o.aff;
      o.fatigue = clamp(o.fatigue + 2);
      if (Math.random() < 0.12) o.condition = "軽傷";
    });
    b.logs.push(
      `戦闘終了。経験値を${b.boss ? 37 : 12}獲得。部隊の連携が深まった。`,
    );
    if (b.boss) {
      b.won = true;
      b.status = "帰還待ち";
      b.logs.push("ボス地点を制圧。特別報酬を確保した。");
      b.loot.coins += 80;
      b.loot.wood += 50;
      for(const [key,value] of Object.entries(REBUILD.sortieReward)) b.loot[key]=(b.loot[key]||0)+value;
      b.logs.push(`巡回完了報酬：木${REBUILD.sortieReward.wood}・石${REBUILD.sortieReward.stone}・炭${REBUILD.sortieReward.coal}・鉄${REBUILD.sortieReward.iron}・小判${REBUILD.sortieReward.coins}。`);
    }
  }
  save();
  render();
}
function continueBattle() {
  if (!BATTLE) return;
  if(BATTLE.status!=="戦闘後")return;
  const b=BATTLE,previousIndex=b.index;
  b.status = "進軍中";
  advanceBattle();
  if(BATTLE===b&&b.index===previousIndex&&b.status==="進軍中")b.status="戦闘後";
}
function retreatBattle() {
  if (!BATTLE || BATTLE.status === "帰還待ち") return;
  if(!confirm("撤退すると今回の出陣で得た資源は失われます。撤退しますか？"))return;
  BATTLE.retreated = true;
  BATTLE.logs.push("部隊の状態を考慮し、無理をせず撤退を決定した。");
  BATTLE.status = "帰還待ち";
  save();
  render();
}
function returnBattle() {
  if (!BATTLE) return;
  let b = BATTLE;
  G.resources.wood += b.loot.wood;
  G.resources.stone += b.loot.stone;
  G.resources.iron += b.loot.iron;
  G.resources.coal += b.loot.coal || 0;
  G.resources.coins += b.loot.coins;
  G.exp += b.exp;
  (b.party || G.owned.slice(0, 6).map((o) => o.id)).forEach((id) => {
    let o = owned(id);
    if (!o) return;
    o.fatigue = clamp(o.fatigue + 3);
    if (b.retreated && o.condition === "中傷") o.condition = "軽傷";
  });
  entry(
    "部隊",
    `出陣から帰還。経験値${b.exp}、木材${b.loot.wood}、砥石${b.loot.stone}、玉鋼${b.loot.iron}、木炭${b.loot.coal||0}、小判${b.loot.coins}を獲得。${b.retreated ? "途中撤退した。" : b.won ? "ボス地点を制圧した。" : "巡回を終えた。"}`,
  );
  let report = `<h2>出陣結果</h2><p>${b.retreated ? "部隊は安全を優先して帰還した。" : b.won ? "ボス地点を制圧し、無事帰還した。" : "巡回を終えて帰還した。"}</p><section class="paper"><p>経験値：${b.exp}</p><p>木材：${b.loot.wood} / 砥石：${b.loot.stone} / 玉鋼：${b.loot.iron} / 木炭：${b.loot.coal||0} / 小判：${b.loot.coins}</p><p>戦闘回数：${b.encounters}</p><p>疲労・状態は刀帳から確認できます。</p></section><h3>出陣中の出来事</h3>${b.logs.map((x) => `<div class="log">${x}</div>`).join("")}<button class="wide" onclick="finishBattle()">本丸へ戻る</button>`;
  BATTLE = null;
  consume();
  save();
  modalOpen(report);
  view = "home";
}
function finishBattle() {
  closeModal();
  setView("home");
}
// v8.1: 行動消費の重複防止、特殊会話、進軍中セーブ
function action(name) {
  if (!G || G.actions<=0) return;
  if (name==="内番") return duty();
  if (name==="出陣") return combat();
  if (name==="遠征") { expedition(); consume(); save(); setView("journal"); }
}
function save() {
  if (G) {
    normalizeTrust();
    G.battle = BATTLE || null;
    localStorage.setItem("hanomanimani_v3", JSON.stringify(G));
  }
}
function continueGame() {
  G = load();
  if (!G) {
    renderTitle();
    return;
  }
  BATTLE = G.battle || null;
  save();
  view = BATTLE ? "expedition" : G.phase === "home" ? "home" : G.phase;
  render();
  scrollTop();
}
function resetGame() {
  rememberDiscoveries(G);
  localStorage.removeItem("hanomanimani_v3");
  G = null;
  BATTLE = null;
  TALK_TARGET = null;
  view = "title";
  $("modal").hidden = true;
  render();
  scrollTop();
}
function renderStatus() {
  G.owned = Array.isArray(G.owned) ? G.owned : [];
  G.resources = G.resources || {
    wood: 0,
    stone: 0,
    iron: 0,
    coal: 0,
    coins: 0,
  };
  G.rank = G.rank || { flower: "桜", r: "B" };
  let a = G.owned.find((x) => x.id === G.adjutant),
    s = a ? sword(a.id) : null;
  $("status").className = "status" + (folded ? " folded" : "");
  $("status").innerHTML =
    `<div class="statgrid"><div class="stat">就任 ${G.year}年目 / ${G.age}歳</div><div class="stat">${seasonEmoji[G.season]} ${G.season}</div><div class="stat">審神者Lv.${G.level}</div><div class="stat">霊力 ${G.rank.flower}(${G.rank.r})</div><div class="stat">本丸 ${G.black > 60 ? "黒寄り" : G.black < 15 ? "穏やか" : "中立"} ${G.black}</div><div class="stat">木 ${G.resources.wood} 石 ${G.resources.stone}</div><div class="stat">鉄 ${G.resources.iron} 炭 ${G.resources.coal} 小判 ${G.resources.coins}</div><div class="stat">近侍 ${s ? s.name : "未設定"} / 行動 ${G.actions}/${G.maxActions}</div></div>`;
}

renderTitle();
