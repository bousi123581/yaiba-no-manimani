# v10.11 性格会話・贈り物の追加ガイド

刀剣固有の新規台詞は `src/character-data.js` の各 `SWORDS` 要素の `story` 内にあります。`v10.11 追加` で検索してください。従来のコンパクト版は追加部分を除き完全一致します。

## 性格値

| ゲーム表示 | データ上のキー | 値 |
|---|---|---|
| ユーモア | humor | 初期0、選択で+1 |
| 穏やか | care | 初期0、選択で+1 |
| 冷静 | order | 初期0、選択で+1 |

保存先は `G.globalFlags.personality`。刀剣別の `relationshipMemory` は独立して残ります。旧セーブの新しい性格値は0（過去の選択は推測しない）。通常会話は完了時に加算し、途中で閉じた場合は未加算。自発会話、節目、年齢、内番などは確定した選択で加算。二振りの交流でも本丸全体には1回だけ。性格値は選択による傾向であり、実際の人の性格診断ではありません。

`tag: "humor"` / `tag: "care"` / `tag: "order"` または `tags: ["care","order"]` を既存形式の新しい選択肢に指定できます。`tags: []` は無加算。未指定の選択肢では既存のキーワード分類を利用します。全既存台詞を手動分類したものではありません。

## 話題の追加

各刀剣の `story.personalityTopics` に次の形で追加します。全19振りについて各3傾向×2段階の計114話題を登録済みです。既存 `talk.topics` とは独立しています。

```js
{ "id": "unique_character_personality_care_3", "title": "縁側の話", "trait": "care", "minPersonality": 20, "minTrust": 60, "intro": "刀剣固有の導入",
  "choices": [
    { "text": "相手の話を聞く", "reply": "専用の返答", "aff": 2, "tag": "care", "rounds": [{"choices":[{"text":"続きを聞こう","reply":"追加の返答","aff":1,"tag":"care"},{"text":"日誌に残そう","reply":"別の返答","aff":1,"tag":"order"}]}] },
    { "text": "予定を確認する", "reply": "別の専用返答", "aff": 1, "tag": "order" }
  ] }
```

IDは全刀剣で重複させないでください。`trait` の値は3種類。現在は4点で初級、12点かつ信頼度50以上で深い話題を解放します。通常会話では何度でも選択可能。刀剣発生では同じデータを自動会話へ変換し、一度だけ抽選されます。追加された話題がない新規刀剣も通常機能は動作します。

## 幼年贈り物

`story.childGiftScene` に `intro` と `choices`（`label`, `reply`, `aff`, `tag`）を追加。15歳以下の従来の贈り物抽選で使用します。`childGift` と全年齢の `eventRules` は保持。古い未回答の贈り物だけ専用会話に移行し、回答済みの記録は変更しません。新規刀剣で未指定なら共通代替会話。

## 内番

`story.dutyEvents` の既存の専用誘い・承諾・見送り・作業・完了台詞を使用。`story.dutyFeedback.quality` と `.team` は作業選択への専用反応。共通作業説明は `duty-events.js`。既存の内番を追加する場合は同ファイルの `DUTY_EVENTS` へ追加。追加目標は仕上がり優先(5/2)、連携優先(2/5)、両立(4/4)。現在2段階・2択。目標達成で各資材+10、未達ペナルティなし。

## 背景・鍛刀

`src/backgrounds/office.svg` と4季節のSVGは独自のベクター背景。CSSは `rebuild-ui.css` の末尾。桜写真はタイトルのみ。`forgeHoldMs()` は `story-expansion.js`、S=800 / A=1000 / B=1250 / C=1500 / D=1900ms。初鍛刀は短く離しても成功、通常鍛刀は時間未達なら失敗。

## 検証

`node tests/state-tests.cjs`、`node tests/talk-data-tests.cjs --preserve-edited`、`node tests/story-data-tests.cjs --custom`。旧版の厳密な往復数基準に合わない3経路は原文のまま。
