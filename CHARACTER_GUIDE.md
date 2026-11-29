# 刀剣の追加・会話作成ガイド（v10.2）

## 1. 編集する場所

基本的には `src/character_data.js` だけを編集します。先頭の `const SWORDS = [` から始まる配列に刀剣1振りにつきオブジェクト1個を追加します。既存の12振りと同じ形式です。最後の `];` より手前に追加し、前のオブジェクトとの間を半角カンマ `,` で区切ります。後ろの互換項目補完処理は変更不要です。保存済みの刀剣IDを変更・削除すると既存セーブの対応が失われる場合があります。

`character-data.js`（ハイフン）はv10.1までの旧名です。v10.2は `character_data.js`（アンダースコア）を使用します。古いファイルを残しても読み込まれません。公開時には削除するか `bk/` に移してください。ファイル名は大文字・小文字まで一致させます。

## 2. そのままコピーできる1振り分のテンプレート

以下のオブジェクト全体をコピーし、`SWORDS` 配列の末尾へ追加します。名前、ID、刀種、性格、すべての台詞、画像、グループを自分の設定に変更してください。例は説明用の架空の刀剣で、製品版には追加していません。`id` は英数字・アンダースコアの一意の文字列、`name` は正式名。半角の引用符を使い、文字列の中の引用符や改行はJavaScriptの規則に従ってエスケープします。

```javascript
{
  "id": "sample_sword",
  "name": "試作刀",
  "type": "打刀",
  "personality": "穏やかで几帳面",
  "firstPerson": "俺",
  "saniwaCall": "主",
  "othersCall": "名で呼ぶ",
  "clan": "試作",
  "strength": "道具の整理",
  "weakness": "慌ただしい予定",
  "image": "tbc_sord.png",
  "groups": ["交流", "文化"],
  "lines": {
    "normal": "今日も本丸の様子を確かめておこう。",
    "expedition": "準備ができたよ。",
    "duty": "道具を整えておこう。",
    "dark": "少し落ち着いて考えよう。",
    "farewell": "日々の記録を大切にしてほしい。"
  },
  "lowTrust": "今は仕事に戻ってもいいかな。",
  "highTrust": "積み重ねた時間は大切だね。",
  "childGift": "折り紙",
  "expeditionFlavor": "試作刀が古い道標を見つけた。",
  "talk": {
    "intro": "少し話をするかい？",
    "topics": [
      {
        "title": "庭の景色",
        "minTrust": 0,
        "choices": [
          {
            "text": "庭の様子を教えて",
            "reply": "季節の花が咲いたよ。",
            "aff": 3,
            "rounds": [
              {"choices": [
                {"text": "どんな花？", "reply": "小さな花だよ。", "aff": 2},
                {"text": "日誌に書こう", "reply": "そうしよう。", "aff": 1}
              ]},
              {"choices": [
                {"text": "明日も見よう", "reply": "楽しみにしていよう。", "aff": 2}
              ]}
            ]
          },
          {"text": "また後で見よう", "reply": "わかった。", "aff": 1, "rounds": []}
        ]
      },
      {"title": "信頼の話", "minTrust": 70, "choices": [
        {"text": "最近どう？", "reply": "皆と穏やかに過ごせているよ。", "aff": 3}
      ]}
    ]
  },
  "eventRules": [
    {
      "id": "sample-garden",
      "title": "庭の見回り",
      "description": "試作刀が庭の様子を確認している。",
      "line": "花が咲いたようだ。",
      "repeat": "cooldown",
      "cooldown": 6,
      "choices": [
        {"label": "一緒に見る", "reply": "ここにも咲いているね。", "aff": 3,
          "rounds": [{"choices": [{"text": "日誌に記録する", "reply": "忘れずに記録しよう。", "aff": 2}]}]},
        {"label": "見守る", "reply": "また後で話そう。", "aff": 0}
      ]
    }
  ]
}
```

## 3. 各項目と使用される場面

| 項目 | 場面・意味 |
|---|---|
| `id`, `name`, `type` | 鍛刀候補、刀帳、近侍選択、日誌、セーブ、開発用AIテスト。IDは変更しないこと。 |
| `personality` | 刀帳・近侍情報とAIへ送る人物設定。 |
| `firstPerson`, `saniwaCall`, `othersCall`, `clan`, `strength`, `weakness` | 人物情報・互換データ。AIに送る呼称は `saniwaCall`。一人称等は固定台詞に自動置換されないため台詞自体に反映する。 |
| `image` | 初期刀・顕現・刀帳・会話などの画像。`src` からの相対パス（例：`images/sample.png`）。旧UIの一部では共通画像になる場合あり。 |
| `art` | 旧UI互換用の文字・絵文字。省略可。 |
| `lines.normal` | 顕現、近侍の基本コメント、汎用会話・交流・追加入力なしの既定2往復目。 |
| `lines.expedition` | 旧出陣・遠征の個別台詞。新しい進軍ログは `expeditionFlavor`。 |
| `lines.duty` | 内番・近侍専用話題・グループ交流の返答。 |
| `lines.dark`, `lines.farewell` | 不穏な本丸・通常の最終会話の台詞。 |
| `talk.intro` | 審神者が話しかける際の導入、話題選択後の導入、AI向け口調の参考。 |
| `talk.topics` | 審神者発の個別話題。共通2話題、近侍専用2話題はゲーム側が追加。 |
| `minTrust` | その話題を表示する最低信頼度（0〜100）。省略時は既存の順番で0/50/70/80の解放。新規話題には明記推奨。 |
| `choices[].text / reply / aff` | 審神者の選択肢、刀剣の返答、信頼度増減。マイナスも可。信頼度自体は0〜100に収まる。 |
| `choices[].rounds` | 選択後に続く往復の配列。各段階に `choices`、各選択肢に `text/reply/aff`。 |
| `groups` | 刀剣同士の交流相手。1つでも一致すると同グループ候補、時々別グループとも交流。 |
| `lowTrust` | 信頼度15未満時、確率で会話を断る際の台詞。 |
| `highTrust` | 信頼度60/80/100の節目イベントの台詞。 |
| `childGift` | 審神者10歳以下の自発イベントで贈る小物。 |
| `eventRules` | 刀剣発会話・自主行動の候補。既存の特定イベント（鶴丸の仕掛け等）はコード側で追加の分岐あり。 |
| `eventRules[].id` | セーブに残すイベントID。同じ刀剣内で重複不可。変更すると既読履歴の対応が失われる。 |
| `eventRules[].title / description / line` | 自主イベントの見出し・状況説明・最初の台詞。 |
| `repeat` | `once`（一度きり）、`repeat`（繰り返し可）、`cooldown`（行動回数の間隔を空ける）。 |
| `cooldown` | `repeat:"cooldown"` の場合のみ必要。消費行動何回で再抽選可能か。 |
| `eventRules[].choices[].label / reply / aff` | 自主イベントの選択肢、返答、信頼度変動。`rounds` も追加可。 |
| `events` | 旧互換の `[タイトル,説明,台詞]` リスト。省略するとeventRulesから自動生成。 |
| `choiceResponses` | 旧イベント互換用の共通返答。個別replyを優先。省略可。 |
| `initialStats` | 旧互換の初期設定。現在の付与処理は `rebuild-config.js` の通常30/初期45、Lv.1を優先。 |
| `expeditionFlavor` | 出陣中、刀剣が選ばれた際の個別道中ログ。 |

## 4. 会話の往復数を変更する

上の「庭の景色」の1番目を選択すると、初回の返答に続き `rounds` の2要素が表示され、合計3往復になります。往復を増やしたければ `rounds` に要素を追加するだけです。審神者の選択肢によって最初の `rounds` を変えられます。途中の選択肢からさらに分岐する入れ子の `rounds` は現状サポートしていません（同じ順番で次の段階へ進みます）。

- `rounds` 省略：通常会話は従来の2往復（最後の共通応答）、自発イベントは1往復。
- `rounds: []`：1往復で終了。
- 追加往復の `text` と `reply` を埋め、`aff` を設定する。
- 通常会話は最後まで進めた時点で1行動を消費。自発イベントは全段階で行動消費なし。自発イベントの途中選択・信頼度はセーブ対象。
- 同じ話題を追加したいときは `talk.topics` の中に新しい `{title,minTrust,choices}` を追加。既存の話題番号を直接編集する必要はない。

## 5. 追加後に確認する

1. `node --check src/character_data.js` で構文を確認（Node.jsが使えるPC）。
2. `node tests/state-tests.cjs` を実行。
3. GitHub Pagesで更新し、新しい刀剣が通常の鍛刀抽選に含まれることを確認。所持上限は従来の12振りのまま。初期刀の5振りを変更する場合のみ `src/game.js` の `INIT_IDS` も編集する。
4. 開発用AIテストなら審神者名に `bousi0821` と新しい正式名をつなげて入力。新規刀剣のデータを選べる。
5. 話題、解放条件、会話結果、日誌、刀帳を確認する。AI設定なしでも通常の会話を試せる。

## 6. 数値・イベントの全体設定

`src/rebuild-config.js` の `eventDelayMs` は自動イベントの最短待機時間（500ミリ秒）、`seasonCutinMs` は季節演出（1800ミリ秒）。`coldChance` は季節ごとの基礎確率（0.018=1.8%）、`coldHealthFactor` は体調低下に伴う確率加算、`coldMaxLifetime` は新規発生の上限（3回）、`coldGapYears` は最短間隔（5年）。風邪は寿命が短い場合など0回で終了することもあります。`coldLoss`, `coldRecovery` はゲーム内体調数値。`eventCooldown` は通常自発イベントの消費行動数の間隔。
