/* 休憩メニューの互換処理。自動イベントは rebuild-core.js に集約。 */
(() => {
  const canonicalAction = window.action;
  window.action = function (name) {
    if (name === "休憩" || name === "休息・万屋") {
      modalOpen('<h2>休憩</h2><p>どちらも行動回数を1回消費します。</p><div class="choice"><button onclick="restTalk()">近侍と話す</button><button onclick="restAll()">本丸みんなで休憩（疲労回復）</button></div><button class="wide" onclick="closeModal()">戻る</button>');
      return;
    }
    return canonicalAction(name);
  };

  window.restTalk = function () {
    if (!G || G.actions <= 0) return canonicalAction("休憩");
    if (G.penaltySeasonsRemaining > 0) {
      modalOpen('<h2>休憩は選べません</h2><p>任務未達ペナルティ中です。次の季節が終わるまで休憩できません。</p><button class="wide" onclick="closeModal()">確認</button>');
      return;
    }
    const member = owned(G.adjutant);
    if (member) { member.fatigue = clamp(member.fatigue - 20); member.aff = clamp(member.aff + 5); member.trust = member.aff; }
    G.black = clamp((G.black || 0) - 3);
    entry(sword(G.adjutant)?.name || "本丸", "近侍と休憩を取り、疲労が和らいだ。");
    consume(); save(); closeModal(); TALK_TARGET = G.adjutant; window.openTalk();
  };
  window.restAll = function () {
    if (!G || G.actions <= 0) return canonicalAction("休憩");
    if (G.penaltySeasonsRemaining > 0) {
      modalOpen('<h2>休憩は選べません</h2><p>任務未達ペナルティ中です。次の季節が終わるまで休憩できません。</p><button class="wide" onclick="closeModal()">確認</button>');
      return;
    }
    G.owned.forEach((member) => { member.fatigue = clamp(member.fatigue - 20); });
    G.black = clamp((G.black || 0) - 3);
    entry("本丸", "本丸のみんなで休憩を取り、全員の疲労が和らいだ。");
    consume(); save(); closeModal(); setView("journal");
  };
})();
