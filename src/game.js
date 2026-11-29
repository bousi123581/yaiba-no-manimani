/* 刃のまにまに v8
   キャラクター追加: character_data.js の SWORDS 配列に追加。
   会話は talk.topics の配列に話題を追加。各 topic は choices を持ちます。
*/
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
  { r: "S", flower: "牡丹", acts: 6 },
  { r: "A", flower: "藤", acts: 5 },
  { r: "B", flower: "桜", acts: 4 },
  { r: "C", flower: "椿", acts: 3 },
  { r: "D", flower: "菫", acts: 2 },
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
    affEvents: {},
    ending: null,
  };
}
function save() {
  if (G) localStorage.setItem("hanomanimani_v3", JSON.stringify(G));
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
      : { r: "B", flower: "桜", acts: 5 };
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
    .slice(0, 12)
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
function grant(id) {
  if (owned(id)) return false;
  G.owned.push({
    id,
    level: 1,
    aff: 30,
    fatigue: 0,
    milestones: [],
    timedEvents: [],
  });
  return true;
}
function scrollTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}
function render() {
  if (!G) {
    $("status").innerHTML = "";
    $("nav").hidden = true;
    renderTitle();
    return;
  }
  $("nav").hidden = false;
  renderStatus();
  if (view === "home") renderHome();
  else if (view === "actions") renderActions();
  else if (view === "book") renderBook();
  else if (view === "journal") renderJournal();
  else if (view === "profile") renderProfile();
  else if (view === "initial") renderInitial();
  else if (view === "forgeintro") renderForgeIntro();
  scrollTop();
}
function renderTitle() {
  view = "title";
  $("app").innerHTML =
    `<section class="paper hero"><h1>刃のまにまに</h1><p>— 本丸歳時記 —</p><p class="muted">桜の便りと、刀の声が紡ぐ日々。</p></section><section class="paper choice"><button class="wide" onclick="newStart()">新しく本丸を開く</button><button class="wide" ${load() ? "" : "disabled"} onclick="continueGame()">前回の続きから</button></section><p class="muted">和紙の頁に、あなたの本丸の物語を。</p>`;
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
function renderHome() {
  let a = owned(G.adjutant),
    s = a ? sword(a.id) : null;
  $("app").innerHTML =
    `<section class="paper hero"><h2>本丸へようこそ</h2><p>${G.year}年目・${G.season}。 ${s ? s.lines.normal : "まだ静かな本丸です。"}</p><p class="muted">本丸の空気：${G.black < 20 ? "柔らかな空気が流れている。" : G.black < 55 ? "皆、少し疲れているようだ。" : "張り詰めた気配が漂っている。"}</p></section><section class="paper"><h3 class="section-title">近侍</h3>${s ? `<div class="portrait">${s.art}</div><h3>${s.name}</h3><p>${s.personality}</p>` : "近侍を選んでください"}<div class="row"><button onclick="changeAdjutant()">近侍を変更</button><button onclick="openTalk()">近侍と語らう</button></div></section><section class="paper"><h3 class="section-title">今日の営み</h3><button class="wide" onclick="setView('actions')">今日の行動を選ぶ</button><p class="muted">日々の行動が、刀たちとの縁と本丸の姿を形作ります。</p></section><section class="paper"><button class="wide" onclick="resetAsk()">新しく本丸を始める</button></section>`;
}
function renderActions() {
  $("app").innerHTML =
    `<h2>今日の行動</h2><section class="paper actions">${["出陣", "鍛刀", "内番", "遠征", "演練", "休息・万屋"].map((x, i) => `<button onclick="action('${x}')">${["⚔️ 出陣", "🔨 鍛刀", "🌱 内番", "🧭 遠征", "🥋 演練", "🍵 休息・万屋"][i]}</button>`).join("")}</section><button class="wide" onclick="setView('home')">本丸へ戻る</button><button class="wide" onclick="showEndings()">節目の記録</button>`;
}
function renderBook() {
  $("app").innerHTML = `<h2>刀帳</h2>${G.owned
    .map((o) => {
      let s = sword(o.id);
      return `<section class="paper"><div class="row"><div class="portrait" style="flex:0 0 80px;height:80px">${s.art}</div><div><h3>${s.name}</h3><p>${s.type} / ${s.personality}</p><p>Lv.${o.level}　信頼度 ${o.aff}/100　疲労 ${o.fatigue}</p></div></div></section>`;
    })
    .join(
      "",
    )}<button class="wide" onclick="setView('home')">本丸へ戻る</button>`;
}
function renderJournal() {
  $("app").innerHTML =
    `<h2>本丸日誌</h2>${G.logs.length ? G.logs.map((l) => `<section class="paper"><div class="muted">${l.year}年目 ${l.season} 行動${l.n}回目 / ${l.who}</div><div class="log">${l.text}</div></section>`).join("") : "<p>日誌はまだ白紙です。</p>"}<button class="wide" onclick="setView('home')">本丸へ戻る</button>`;
}
function renderProfile() {
  $("app").innerHTML =
    `<section class="paper hero"><div style="font-size:2.5rem">📜 ✨ 🏯</div><h2>審神者就任の儀</h2><p class="dialog-line">「時の政府より、正式に辞令を交付する。あなたの霊力と判断をもって、歴史を守る刀剣たちの居場所を築いてほしい。焦らず、周囲と協力し、健やかな本丸を育てることを期待する。」</p><p>政府より、あなたへ本丸の管理を委ねる辞令が届いた。</p><p>サーバー：${G.server}</p><p>霊力：${G.rank.flower}(${G.rank.r})</p><p>年齢：${G.age}歳</p><p>就任理由：${G.reason}</p><p>${G.rank.r === "S" ? "強い霊力は時空の歪みにも感知されやすい。" : "霊力は本丸を支える力となる。"}</p><button class="wide" onclick="goInitial()">辞令を受け取る</button></section>`;
}
function renderInitial() {
  $("app").innerHTML =
    `<h2>初期刀を選ぶ</h2><p>五振りの中から、最初の近侍を選んでください。</p><section class="paper choice">${INIT_IDS.map((id) => `<button onclick="chooseInitial('${id}')">${sword(id).name}</button>`).join("")}</section>`;
}
function renderForgeIntro() {
  $("app").innerHTML =
    `<section class="paper hero"><h2>初鍛刀</h2><p>政府から届いた資材と鍛刀道具。最初の刀を迎える時が来た。</p><button class="wide" onclick="firstForge()">初期刀と鍛刀を始める</button></section>`;
}
function setView(v) {
  view = v;
  render();
  scrollTop();
}
function newStart() {
  G = fresh();
  view = "profile";
  render();
  save();
  scrollTop();
}
function continueGame() {
  G = load();
  if (!G) {
    renderTitle();
    return;
  }
  save();
  view = G.phase === "home" ? "home" : G.phase;
  render();
  scrollTop();
}
function goInitial() {
  G.phase = "initial";
  view = "initial";
  render();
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
  if (G.owned.length >= 12 || !pool.length) {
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
    `<div class="portrait">${sword(id).art} ✨</div><h2>${sword(id).name} 顕現</h2><p>${sword(id).lines.normal}</p><button class="wide" onclick="closeModal()">本丸へ</button>`,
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
function ageIntro(base) {
  return G.age < 10
    ? "まだ幼い審神者にもわかるよう、ゆっくりと言葉を選ぶ。 " + base
    : G.age < 16
      ? "成長途中の審神者を気遣い、少し柔らかな言い回しで話す。 " + base
      : G.age < 25
        ? base
        : "経験を重ねた審神者へ、落ち着いた調子で話す。 " + base;
}
function openTalk() {
  let s = sword(G.adjutant);
  if (!s) return;
  let o = owned(s.id);
  if (o) {
    let m = milestoneFor(o);
    if (m !== null) {
      showAffinityEvent(s, o, m);
      return;
    }
  }
  let topics = s.talk.topics;
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name}との語らい</h2><p class="dialog-line">${ageIntro(s.talk.intro)}</p><h3>話題を選ぶ</h3><div class="choice">${topics.map((t, i) => `<button onclick="talkTopic(${i})">${t.title}</button>`).join("")}</div><button class="wide" onclick="closeModal()">今日はここまで</button>`,
  );
}
function talkTopic(i) {
  let s = sword(G.adjutant),
    topic = s.talk.topics[i];
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name} — ${topic.title}</h2><p>${ageIntro(s.talk.intro)}</p><div class="choice">${topic.choices.map((c, j) => `<button onclick="talkChoice(${i},${j})">${c.text}</button>`).join("")}</div><button class="wide" onclick="openTalk()">話題に戻る</button>`,
  );
}
function talkChoice(i, j) {
  let s = sword(G.adjutant),
    c = s.talk.topics[i].choices[j],
    o = owned(s.id),
    old = o.aff;
  o.aff = clamp(o.aff + c.aff);
  o.fatigue = clamp(o.fatigue - 10);
  G.white = clamp(G.white + 1);
  entry(
    s.name,
    `${s.name}と「${s.talk.topics[i].title}」について話した。${c.reply} (信頼度 +${c.aff})`,
  );
  save();
  let m = milestoneFor(o);
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name}</h2><p class="dialog-line">${ageIntro(c.reply)}</p><p>信頼度 +${c.aff}</p>${m !== null ? `<button class="wide" onclick="showAffinityEvent(sword('${s.id}'),owned('${s.id}'),${m})">信頼の節目イベントへ</button>` : ""}<button class="wide" onclick="closeModal()">本丸へ戻る</button>`,
  );
}

function personalizedAffinityEvent(s, o, t) {
  let data = PERSONAL_EVENTS[s.id] || [
    [
      "本丸でのひととき",
      "本丸で穏やかな時間を過ごした。",
      "これからも互いに支え合っていこう。",
    ],
  ];
  let idx = Math.min(t, data.length - 1);
  let ev = data[idx];
  let response = [
    "ありがとう。そう言ってもらえると励みになる。",
    "互いに無理のない形で続けよう。",
    "その考えも大切にしたい。",
  ];
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${["小さな信頼", "協力の実感", "絆の確認", "長い歩み"][t]}</h2><p>${ev[1]}</p><p class="dialog-line">${s.name}：「${ev[2]}」</p><div class="choice"><button onclick="personalAffinityChoice('${s.id}',${[40, 60, 80, 100][t]},0)">感謝を伝える</button><button onclick="personalAffinityChoice('${s.id}',${[40, 60, 80, 100][t]},1)">皆で続けていこうと提案する</button><button onclick="personalAffinityChoice('${s.id}',${[40, 60, 80, 100][t]},2)">日誌に記録する</button></div>`,
  );
}
function personalAffinityChoice(id, threshold, i) {
  let o = owned(id),
    s = sword(id);
  if (!o.milestones) o.milestones = [];
  if (!o.milestones.includes(threshold)) o.milestones.push(threshold);
  let replies = [
    "感謝の言葉を交わした。",
    "これからも協力することを確認した。",
    "今日の出来事を日誌に残した。",
  ];
  o.aff = clamp(o.aff + 2);
  entry(s.name, `信頼イベント「${threshold}」：${replies[i]}`);
  save();
  modalOpen(
    `<h2>${s.name}</h2><p>${replies[i]}</p><button class="wide" onclick="closeModal()">本丸へ戻る</button>`,
  );
}
function personalTimedEvent(o, s) {
  let list = PERSONAL_EVENTS[s.id] || [
    [
      "本丸でのひととき",
      "本丸で穏やかな時間を過ごした。",
      "これからも互いに支え合っていこう。",
    ],
  ];
  let idx = (o.timedEvents || []).length % list.length;
  let ev = list[idx];
  if (!o.timedEvents) o.timedEvents = [];
  o.timedEvents.push(idx);
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${ev[0]}</h2><p>${ev[1]}</p><p class="dialog-line">${s.name}：「${ev[2]}」</p><div class="choice"><button onclick="timedPersonalChoice('${o.id}',0,'${ev[0]}')">話を聞く</button><button onclick="timedPersonalChoice('${o.id}',1,'${ev[0]}')">一緒に取り組む</button><button onclick="timedPersonalChoice('${o.id}',2,'${ev[0]}')">日誌に残す</button></div>`,
  );
}
function timedPersonalChoice(id, i, title) {
  let o = owned(id),
    s = sword(id);
  let msgs = [
    "落ち着いて話す時間を持った。",
    "協力して小さな仕事を進めた。",
    "出来事を日誌に記録した。",
  ];
  o.aff = clamp(o.aff + [2, 4, 3][i]);
  o.fatigue = clamp(o.fatigue - 2);
  G.white = clamp(G.white + 1);
  entry(s.name, `${title}：${msgs[i]} (信頼度 +${[2, 4, 3][i]})`);
  save();
  modalOpen(
    `<h2>${s.name}</h2><p>${msgs[i]}</p><button class="wide" onclick="closeModal()">本丸へ戻る</button>`,
  );
}
function milestoneFor(o) {
  if (!o) return null;
  let thresholds = [40, 60, 80, 100];
  if (!o.milestones) o.milestones = [];
  return thresholds.findIndex(
    (t, i) => o.aff >= t && !o.milestones.includes(t),
  ) >= 0
    ? thresholds.findIndex((t, i) => o.aff >= t && !o.milestones.includes(t))
    : null;
}
function showAffinityEvent(s, o, t) {
  personalizedAffinityEvent(s, o, t);
  return;
  let threshold = [40, 60, 80, 100][t],
    title = ["信頼の芽生え", "支え合う仲", "確かな絆", "揺るがぬ信頼"][t],
    story = [
      `${s.name}は、あなたが日々の小さな約束を守ってきたことに気づいたようだ。\n「……以前より、安心して話せるようになった」`,
      ` ${s.name}は本丸の仕事を終え、協力することの意味を語る。\n「一人で抱えず、これからも相談し合おう」`,
      ` ${s.name}は本丸の仲間たちとあなたの連携を見て、静かに頷いた。\n「この場所を、皆で守っていきたい」`,
      ` ${s.name}は長い歩みを振り返る。\n「積み重ねた信頼は、簡単には揺らがないものだな」`,
    ][t];
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${title}</h2><p>${story}</p><div class="choice"><button onclick="affinityChoice('${s.id}',${threshold},0)">言葉を受け止め、感謝する</button><button onclick="affinityChoice('${s.id}',${threshold},1)">少し照れながら話題を変える</button><button onclick="affinityChoice('${s.id}',${threshold},2)">今は返事を保留して、仕事に戻る</button></div>`,
  );
}
function affinityChoice(id, threshold, choice) {
  let o = owned(id),
    s = sword(id);
  if (!o.milestones) o.milestones = [];
  if (!o.milestones.includes(threshold)) o.milestones.push(threshold);
  let replies = [
    "「こちらこそ、ありがとう。これからもよろしく頼む。」",
    "「はは、無理に言葉にしなくてもいいさ。」",
    "「了解。必要なときにまた話そう。」",
  ];
  entry(s.name, `信頼度${threshold}の節目：${replies[choice]}`);
  save();
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name}</h2><p>${replies[choice]}</p><button class="wide" onclick="closeModal()">本丸へ戻る</button>`,
  );
}
function timedHonmaruEvent() {
  if (!G || !Array.isArray(G.owned) || !G.owned.length) return;
  let o = rand(G.owned),
    s = sword(o.id);
  personalTimedEvent(o, s);
}
function timedChoice(id, i, title) {
  let o = owned(id),
    s = sword(id);
  let msg = [
    "皆で穏やかな時間を過ごした。",
    "相談を通して、互いの考えを知る機会になった。",
    "気遣いが本丸に広がった。",
  ][i];
  o.aff = clamp(o.aff + 2);
  G.white = clamp(G.white + 1);
  entry(s.name, `${title}：${msg} (信頼度 +2)`);
  save();
  modalOpen(
    `<h2>${s.name}</h2><p>${msg}</p><button class="wide" onclick="closeModal()">本丸へ戻る</button>`,
  );
}
function action(name) {
  if (G.actions <= 0) {
    modalOpen(
      `<h2>行動回数が尽きた</h2><p>季節を進めて休息を取ろう。</p><button class="wide" onclick="advanceSeason()">季節を進める</button>`,
    );
    return;
  }
  switch (name) {
    case "休息・万屋":
      rest();
      return;
    case "鍛刀":
      forge();
      return;
    case "内番":
      duty();
      break;
    case "遠征":
      expedition();
      break;
    case "演練":
      training();
      break;
    case "出陣":
      combat();
      return;
  }
  consume();
  setView("journal");
  randomEvent();
}
function consume() {
  G.actions--;
  G.dayAction++;
  G.turns++;
  if (G.turns % 3 === 0) randomEvent();
  if (G.turns > 0 && G.turns % 6 === 0 && G.actions > 0) timedHonmaruEvent();
  if (G.actions <= 0) {
    G.actions = 0;
    modalOpen(
      `<h2>季節の区切り</h2><p>今日の務めを終えました。次の季節へ進みますか？</p><button class="wide" onclick="advanceSeason()">季節を進める</button>`,
    );
  }
}
function rest() {
  let o = owned(G.adjutant);
  if (o) {
    o.fatigue = clamp(o.fatigue - 20);
    o.aff = clamp(o.aff + 5);
  }
  G.black = clamp(G.black - 3);
  entry(
    sword(G.adjutant).name,
    "休息を取り、近侍と語らう時間を持った。疲労が和らぎ、信頼度が上がった。",
  );
  G.actions--;
  G.dayAction++;
  G.turns++;
  save();
  setView("home");
  openTalk();
}
function forge() {
  if (G.owned.length >= 12) {
    modalOpen(
      `<h2>本丸の顕現枠がいっぱいです</h2><p>この本丸に迎えられる刀剣男士は最大12振りです。</p><button class="wide" onclick="closeModal()">戻る</button>`,
    );
    return;
  }
  if (G.resources.wood < 100 || G.resources.iron < 100) {
    modalOpen(
      `<h2>資材不足</h2><p>木材と鉄が各100必要です。</p><button class="wide" onclick="closeModal()">戻る</button>`,
    );
    return;
  }
  let pool = SWORDS.filter((s) => !owned(s.id));
  if (!pool.length) {
    modalOpen(
      `<h2>顕現できる刀剣男士はいません</h2><p>実装済みの刀剣男士は全員本丸にいます。</p><button class="wide" onclick="closeModal()">戻る</button>`,
    );
    return;
  }
  G.resources.wood -= 100;
  G.resources.iron -= 100;
  let id = rand(pool).id;
  if (!grant(id)) {
    modalOpen(
      `<h2>顕現できませんでした</h2><p>本丸の枠を確認してください。</p><button class="wide" onclick="closeModal()">戻る</button>`,
    );
    return;
  }
  entry(sword(id).name, `鍛刀を行い、${sword(id).name}が顕現した。`);
  consume();
  save();
  setView("journal");
  showModal(
    `<div class="portrait">${sword(id).art} ✨</div><h2>${sword(id).name} 顕現</h2><p>${sword(id).lines.normal}</p><button class="wide" onclick="closeModal()">日誌へ戻る</button>`,
  );
}
function duty() {
  let o = owned(G.adjutant);
  if (o) {
    o.aff = clamp(o.aff + 8);
    o.fatigue = clamp(o.fatigue + 4);
  }
  G.resources.coins += 15;
  entry(
    sword(G.adjutant).name,
    "畑・馬・手合せなどの内番を行った。小さな働きが本丸を支える。",
  );
}
function expedition() {
  G.resources.wood += 80;
  G.resources.stone += 60;
  G.resources.coins += 35;
  let o = owned(G.adjutant);
  if (o) o.aff = clamp(o.aff + 5);
  entry(sword(G.adjutant).name, "遠征隊が帰還。資材と小判を持ち帰った。");
}
function training() {
  G.level++;
  G.exp += 15;
  let o = owned(G.adjutant);
  if (o) o.aff = clamp(o.aff + 4);
  entry(
    sword(G.adjutant).name,
    "演練を行い、互いの技を磨いた。審神者レベルが上がった。",
  );
}
function combat() {
  let s = sword(G.adjutant),
    o = owned(G.adjutant);
  modalOpen(
    `<h2>出陣</h2><div class="portrait">${s.art}</div><p>${s.lines.expedition}</p><p>戦況を判断してください。</p><div class="choice"><button onclick="battleResolve(false)">慎重に進み、撤退も視野に入れる</button><button onclick="battleResolve(true)">さらに進軍する（危険）</button></div>`,
  );
}
function battleResolve(risky) {
  let o = owned(G.adjutant),
    s = sword(G.adjutant);
  if (risky && G.black > 35) {
    G.black = clamp(G.black + 8);
    entry(
      s.name,
      "危険な進軍は避けられず、部隊は消耗した。無理を重ねる前に立て直す必要がある。",
    );
  } else {
    G.resources.coins += 20;
    G.exp += 20;
    o.level++;
    o.aff = clamp(o.aff + 6);
    entry(s.name, "出陣を終え、部隊は無事帰還。経験を積み、連携が深まった。");
    if (Math.random() < 0.2) {
      let pool = SWORDS.filter((x) => !owned(x.id));
      if (pool.length) {
        let id = rand(pool).id;
        grant(id);
        entry(
          sword(id).name,
          `${sword(id).name}が戦場の縁から本丸に加わった。`,
        );
      }
    }
  }
  consume();
  save();
  setView("journal");
}
function randomEvent() {
  if (G.turns % 3 !== 0) return;
  let who = rand(G.owned),
    s = sword(who.id);
  if (!s) return;
  let msg = rand([
    "廊下で短い笑い声が聞こえた。皆の気持ちが少しほぐれた。",
    "庭の手入れについて、刀たちが自然と相談していた。",
    "食堂に小さな差し入れが置かれ、穏やかな空気が広がった。",
  ]);
  who.aff = clamp(who.aff + 2);
  entry(s.name, msg);
  G.black = clamp(G.black - 1);
}
function advanceSeason() {
  let prev = G.season;
  G.season = seasons[(seasons.indexOf(G.season) + 1) % 4];
  G.actions = G.maxActions;
  G.dayAction = 0;
  if (prev === "冬") {
    G.age += 2;
    G.year += 2;
    if (G.age > 30) {
      G.rank.acts = Math.max(2, G.rank.acts - 1);
      G.maxActions = Math.max(2, G.maxActions - 1);
    }
  }
  save();
  closeModal();
  render();
  let ov = document.createElement("div");
  ov.className = "season-overlay";
  ov.textContent = seasonEmoji[G.season] + " " + G.season;
  document.body.append(ov);
  setTimeout(() => ov.remove(), 1800);
}
function showEndings() {
  let ending =
    G.black >= 70
      ? "張り詰めた本丸"
      : G.white >= 70
        ? "穏やかな本丸"
        : G.year >= 20
          ? "長く続く本丸"
          : "これから築く本丸";
  modalOpen(
    `<h2>本丸の節目</h2><p>現在の歩みから見える姿：<strong>${ending}</strong></p><p>${G.year}年目、${G.age}歳。日々の選択は、本丸の空気や刀たちとの信頼に積み重なっていく。</p><button class="wide" onclick="closeModal()">閉じる</button>`,
  );
}
function resetAsk() {
  let s = G && sword(G.adjutant);
  modalOpen(
    `<h2>本丸を閉じる？</h2><p>${s ? s.lines.farewell : "これまでの記録が消えます。"}<br>保存データを初期化しますか？</p><div class="row"><button onclick="resetGame()">新しく始める</button><button onclick="closeModal()">やめる</button></div>`,
  );
}
function resetGame() {
  localStorage.removeItem("hanomanimani_v3");
  G = null;
  view = "title";
  $("modal").hidden = true;
  render();
  scrollTop();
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
renderTitle();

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
  if (owned(id) || G.owned.length >= 12 || !sword(id)) return false;
  G.owned.push({
    id,
    level: 1,
    aff: 30,
    trust: 30,
    fatigue: 0,
    condition: "健康",
    milestones: [],
    timedEvents: [],
  });
  return true;
}
function save() {
  if (G) {
    normalizeTrust();
    localStorage.setItem("hanomanimani_v3", JSON.stringify(G));
  }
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
    `<section class="paper hero"><h2>本丸へようこそ</h2><p>${G.year}年目・${G.season}。 ${s ? s.lines.normal : "まだ静かな本丸です。"}</p><p class="muted">本丸の空気：${G.black < 20 ? "柔らかな空気が流れている。" : G.black < 55 ? "皆、少し疲れているようだ。" : "張り詰めた気配が漂っている。"}</p></section><section class="paper"><h3 class="section-title">近侍</h3>${s ? `<div class="portrait">${s.art}</div><h3>${s.name}</h3><p>${s.personality}</p>` : "近侍を選んでください"}<div class="row"><button onclick="changeAdjutant()">近侍を変更</button><button onclick="startTalkSelect()">刀剣男士と語らう</button></div></section><section class="paper"><h3 class="section-title">本丸の皆</h3><div class="owned-grid">${G.owned
      .map((o) => {
        let x = sword(o.id);
        return `<button class="member-chip" onclick="startTalk('${o.id}')">${x.art} ${x.name}<small>信頼度 ${o.aff}/100</small></button>`;
      })
      .join(
        "",
      )}</div></section><section class="paper"><h3 class="section-title">今日の営み</h3><button class="wide" onclick="setView('actions')">今日の行動を選ぶ</button><p class="muted">日々の行動が、刀たちとの縁と本丸の姿を形作ります。</p></section><section class="paper"><button class="wide" onclick="resetAsk()">新しく本丸を始める</button></section>`;
}
function renderBook() {
  $("app").innerHTML = `<h2>刀帳</h2>${
    G.owned
      .map((o) => {
        let s = sword(o.id);
        return `<section class="paper"><div class="row"><div class="portrait book-portrait">${s.art}</div><div class="book-info"><h3>${s.name}</h3><p>${s.type} / ${s.personality}</p><p>Lv.${o.level}　信頼度 ${o.aff}/100　疲労 ${o.fatigue}</p><button onclick="startTalk('${o.id}')">この刀と話す</button><button onclick="setAdjutant('${o.id}')">近侍に任命</button></div></div></section>`;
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
function startTalk(id) {
  TALK_TARGET = id;
  openTalk();
}
function openTalk() {
  let id = TALK_TARGET || G.adjutant;
  let s = sword(id);
  if (!s || !owned(id)) return;
  TALK_TARGET = id;
  let o = owned(id);
  let m = milestoneFor(o);
  if (m !== null) {
    showAffinityEvent(s, o, m);
    return;
  }
  let topics = s.talk.topics;
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name}との語らい</h2><p class="dialog-line">${ageIntro(s.talk.intro)}</p><h3>話題を選ぶ</h3><div class="choice">${topics.map((t, i) => `<button onclick="talkTopic(${i})">${t.title}</button>`).join("")}</div><button class="wide" onclick="closeModal()">今日はここまで</button>`,
  );
}
function talkTopic(i) {
  let s = sword(TALK_TARGET || G.adjutant),
    topic = s.talk.topics[i];
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name} — ${topic.title}</h2><p>${ageIntro(s.talk.intro)}</p><div class="choice">${topic.choices.map((c, j) => `<button onclick="talkChoice(${i},${j})">${c.text}</button>`).join("")}</div><button class="wide" onclick="openTalk()">話題に戻る</button>`,
  );
}
function talkChoice(i, j) {
  let id = TALK_TARGET || G.adjutant,
    s = sword(id),
    c = s.talk.topics[i].choices[j],
    o = owned(id);
  o.aff = clamp(o.aff + c.aff);
  o.trust = o.aff;
  o.fatigue = clamp(o.fatigue - 5);
  G.white = clamp(G.white + 1);
  entry(
    s.name,
    `${s.name}と「${s.talk.topics[i].title}」について話した。${c.reply}（信頼度 +${c.aff}）`,
  );
  save();
  let m = milestoneFor(o);
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name}</h2><p class="dialog-line">${ageIntro(c.reply)}</p><p>信頼度 +${c.aff}　現在 ${o.aff}/100</p>${m !== null ? `<button class="wide" onclick="showAffinityEvent(sword('${id}'),owned('${id}'),${m})">信頼度の節目イベントへ</button>` : ""}<button class="wide" onclick="closeModal()">本丸へ戻る</button>`,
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
  let nodes = ["出陣", "第一地点", "第二地点", "第三地点", "ボス地点"];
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
      )}</div></details></section><section class="paper battle-history"><h3 class="section-title">戦闘・進軍ログ</h3><div id="battle-log-list" aria-live="polite">${b.logs.map((x, i) => `<div class="log ${i === b.logs.length - 1 ? "latest-log" : ""}">${x}</div>`).join("")}</div></section><div class="battle-fixed-controls"><button class="wide primary-action" onclick="${actionFn}">${actionLabel}</button>${canRetreat ? `<div class="row"><button onclick="inspectParty()">部隊詳細</button><button onclick="retreatBattle()">撤退する</button></div>` : ""}</div>`;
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
  let line = b.steps[b.step++];
  b.logs.push(line);
  if (b.step >= b.steps.length) {
    b.status = "戦闘後";
    b.exp += 12 + (b.boss ? 25 : 0);
    (b.party || G.owned.slice(0, 6).map((o) => o.id)).forEach((id) => {
      let o = owned(id);
      if (!o) return;
      o.level += b.boss ? 1 : 0;
      o.aff = clamp(o.aff + 2);
      o.trust = o.aff;
      o.fatigue = clamp(o.fatigue + 4);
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
    }
  }
  save();
  render();
}
function continueBattle() {
  if (!BATTLE) return;
  BATTLE.status = "進軍中";
  BATTLE.logs.push("部隊は次の地点へ進む準備を整えた。");
  save();
  render();
}
function inspectParty() {
  let ids = BATTLE?.party || G.owned.slice(0, 6).map((o) => o.id);
  let html = `<h2>部隊の状態</h2>${ids
    .map((id) => owned(id))
    .filter(Boolean)
    .map(
      (o) =>
        `<section class="paper"><b>${sword(o.id).name}</b><p>Lv.${o.level} / 信頼度 ${o.aff}/100 / 疲労 ${o.fatigue} / 状態 ${o.condition || "健康"}</p></section>`,
    )
    .join(
      "",
    )}<button class="wide" onclick="closeModal()">進軍画面へ戻る</button>`;
  modalOpen(html);
}
function retreatBattle() {
  if (!BATTLE) return;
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
  G.resources.coins += b.loot.coins;
  G.exp += b.exp;
  (b.party || G.owned.slice(0, 6).map((o) => o.id)).forEach((id) => {
    let o = owned(id);
    if (!o) return;
    o.fatigue = clamp(o.fatigue + 5);
    if (b.retreated && o.condition === "中傷") o.condition = "軽傷";
  });
  entry(
    "部隊",
    `出陣から帰還。経験値${b.exp}、木材${b.loot.wood}、砥石${b.loot.stone}、玉鋼${b.loot.iron}、小判${b.loot.coins}を獲得。${b.retreated ? "途中撤退した。" : b.won ? "ボス地点を制圧した。" : "巡回を終えた。"}`,
  );
  let report = `<h2>出陣結果</h2><p>${b.retreated ? "部隊は安全を優先して帰還した。" : b.won ? "ボス地点を制圧し、無事帰還した。" : "巡回を終えて帰還した。"}</p><section class="paper"><p>経験値：${b.exp}</p><p>木材：${b.loot.wood} / 砥石：${b.loot.stone} / 玉鋼：${b.loot.iron} / 小判：${b.loot.coins}</p><p>戦闘回数：${b.encounters}</p><p>疲労・状態は刀帳から確認できます。</p></section><h3>出陣中の出来事</h3>${b.logs.map((x) => `<div class="log">${x}</div>`).join("")}<button class="wide" onclick="finishBattle()">本丸へ戻る</button>`;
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
function battleResolve(risky) {
  beginBattle();
}
function affinityChoice(id, threshold, choice) {
  let o = owned(id),
    s = sword(id);
  if (!o.milestones) o.milestones = [];
  if (!o.milestones.includes(threshold)) o.milestones.push(threshold);
  let replies = [
    "「こちらこそ、ありがとう。これからもよろしく頼む。」",
    "「はは、無理に言葉にしなくてもいいさ。」",
    "「了解。必要なときにまた話そう。」",
  ];
  entry(s.name, `信頼度${threshold}の節目：${replies[choice]}`);
  save();
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name}</h2><p>${replies[choice]}</p><button class="wide" onclick="closeModal()">本丸へ戻る</button>`,
  );
}
function advanceSeason() {
  let prev = G.season;
  G.season = seasons[(seasons.indexOf(G.season) + 1) % 4];
  G.actions = G.maxActions;
  G.dayAction = 0;
  if (prev === "冬") {
    G.age += 2;
    G.year += 2;
    if (G.age > 30) {
      G.rank.acts = Math.max(2, G.rank.acts - 1);
      G.maxActions = Math.max(2, G.maxActions - 1);
    }
  }
  save();
  closeModal();
  render();
  let ov = document.createElement("div");
  ov.className = "season-overlay";
  ov.textContent = seasonEmoji[G.season] + " " + G.season;
  document.body.append(ov);
  setTimeout(() => ov.remove(), 1800);
}

// v8.1: 行動消費の重複防止、特殊会話、進軍中セーブ
function action(name) {
  if (G.actions <= 0) {
    modalOpen(
      `<h2>行動回数が尽きた</h2><p>季節を進めて休息を取りましょう。</p><button class="wide" onclick="advanceSeason()">季節を進める</button>`,
    );
    return;
  }
  if (name === "休息・万屋") {
    rest();
    return;
  }
  if (name === "鍛刀") {
    forge();
    return;
  }
  if (name === "内番") {
    duty();
    return;
  }
  if (name === "出陣") {
    combat();
    return;
  }
  if (name === "遠征") expedition();
  else if (name === "演練") training();
  consume();
  save();
  setView("journal");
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
const CROSS_TALKS = [

  {
    a: "mikazuki",
    b: "tsuru",
    title: "月夜の趣向",
    line: "三日月と鶴丸が、縁側で月見の席に小さな趣向を添えようと相談している。",
    reply:
      "三日月「さて、どのような席になるか楽しみだな」　鶴丸「驚きは控えめに、皆が喜ぶものにしよう」",
  },
  {
    a: "chougi",
    b: "kunihiro",
    title: "記録と稽古",
    line: "長義と山姥切が、稽古の記録を見ながら改善点を話し合っている。",
    reply:
      "長義「記録を見れば、次に何をすべきか分かる」　山姥切「……ああ。次の稽古に活かそう」",
  },
  {
    a: "yagen",
    b: "fudou",
    title: "休憩のすすめ",
    line: "薬研が不動に休憩を勧め、二振りで温かい茶を用意している。",
    reply: "薬研「無理は禁物だぜ」　不動「うん。今日は少しゆっくりしてみるよ」",
  },
  {
    a: "kasen",
    b: "jikkyu",
    title: "季節の献立",
    line: "歌仙と実休が、旬の食材を使った献立を考えている。",
    reply:
      "歌仙「季節を味わう献立にしよう」　実休「皆がほっとできる食卓にしたいね」",
  },
];
function openCrossTalk(id) {
  let pairs = CROSS_TALKS.filter(
    (x) => (x.a === id && owned(x.b)) || (x.b === id && owned(x.a)),
  );
  if (!pairs.length) {
    modalOpen(
      `<h2>特別な会話</h2><p>この刀と特別な会話をする相手は、まだ本丸にいないようです。</p><button class="wide" onclick="openTalk()">戻る</button>`,
    );
    return;
  }
  let p = rand(pairs);
  entry("本丸", `特殊会話「${p.title}」：${p.line}`);
  G.owned
    .filter((o) => o.id === p.a || o.id === p.b)
    .forEach((o) => {
      o.aff = clamp(o.aff + 2);
      o.trust = o.aff;
    });
  save();
  modalOpen(
    `<h2>${p.title}</h2><p>${p.line}</p><p class="dialog-line">${p.reply}</p><p>二振りの信頼度がそれぞれ2上がった。</p><button class="wide" onclick="closeModal()">本丸へ戻る</button>`,
  );
}
// 通常会話画面に、所持状況に応じた刀同士の特殊会話入口を追加
const _v8OpenTalk = openTalk;
function openTalk() {
  let id = TALK_TARGET || G.adjutant,
    s = sword(id);
  if (!s || !owned(id)) return;
  let o = owned(id),
    m = milestoneFor(o);
  if (m !== null) {
    showAffinityEvent(s, o, m);
    return;
  }
  let topics = s.talk.topics;
  modalOpen(
    `<div class="portrait">${s.art}</div><h2>${s.name}との語らい</h2><p class="dialog-line">${ageIntro(s.talk.intro)}</p><h3>話題を選ぶ</h3><div class="choice">${topics.map((t, i) => `<button onclick="talkTopic(${i})">${t.title}</button>`).join("")}</div><button class="wide" onclick="openCrossTalk('${id}')">刀剣男士同士の特別会話</button><button class="wide" onclick="closeModal()">今日はここまで</button>`,
  );
}

