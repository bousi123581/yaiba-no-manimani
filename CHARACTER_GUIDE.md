# 刀剣の追加・会話作成ガイド（v10.10）

## 1. 編集する場所

刀剣固有の設定は `src/character-data.js` だけを編集します。年齢差分・記憶・別れの言葉も各刀剣の `story` に集約しました。共通のシステム処理を変更する必要はありません。先頭の `const SWORDS = [` から始まる配列に刀剣1振りにつきオブジェクト1個を追加します。既存の19振りと同じ形式です。SWORDS 配列を閉じる最初の `];` より手前に追加し、前のオブジェクトとの間を半角カンマ `,` で区切ります。後ろの互換項目補完処理は変更不要です。保存済みの刀剣IDを変更・削除すると既存セーブの対応が失われる場合があります。

v10.5は `character-data.js`（ハイフン）を使用します。v10.2〜v10.3の旧名は `character_data.js`（アンダースコア）です。古いファイルを残しても読み込まれません。公開時には削除するか `bk/` に移してください。ファイル名は大文字・小文字まで一致させます。

## 2. そのままコピーできる1振り分のテンプレート

以下のオブジェクト全体をコピーし、`SWORDS` 配列の末尾へ追加します。名前、ID、刀種、性格、すべての台詞、画像、グループを自分の設定に変更してください。例は説明用の架空の刀剣で、製品版には追加していません。`id` は英数字・アンダースコアの一意の文字列、`name` は正式名。半角の引用符を使い、文字列の中の引用符や改行はJavaScriptの規則に従ってエスケープします。

```javascript
{
  "id": "sample_sword",
  "story": {
    "age": {
      "20": "小さかった主も立派になったね。",
      "35": "昔の当番表を見返そうか。",
      "50": "歳月を重ねたね。仕事は皆に任せよう。",
      "70": "今日は庭を眺めて過ごそう。"
    },
    "memory": {
      "care": "主は皆の声を聞いてくれるね。",
      "order": "主の段取りなら迷わず進める。",
      "humor": "主の冗談で場が和むよ。"
    },
    "farewell": {
      "life": "重ねた季節を覚えておくよ。",
      "health": "これからは自分の時間を大切に。",
      "assault": "残された記録を皆で大切にしよう。"
    },
    "replies": {
      "care": "俺も皆に声をかけてみる。",
      "order": "次の担当に伝えておこう。",
      "humor": "面白い案を考えよう。",
      "rest": "今はお茶にしよう。"
    }
  },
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
  "groups": [
    "交流",
    "文化"
  ],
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
              {
                "choices": [
                  {
                    "text": "どんな花？",
                    "reply": "小さな花だよ。",
                    "aff": 2
                  },
                  {
                    "text": "日誌に書こう",
                    "reply": "そうしよう。",
                    "aff": 1
                  }
                ]
              }
            ]
          },
          {
            "text": "また後で見よう",
            "reply": "わかった。",
            "aff": 1,
            "rounds": []
          }
        ]
      },
      {
        "title": "信頼の話",
        "minTrust": 70,
        "choices": [
          {
            "text": "最近どう？",
            "reply": "皆と穏やかに過ごせているよ。",
            "aff": 3,
            "rounds": [
              {
                "choices": [
                  {
                    "text": "続けていこう",
                    "reply": "うん。明日の予定も考えよう。",
                    "aff": 2
                  },
                  {
                    "text": "困ったら教えて",
                    "reply": "わかった。気づいたら伝えるよ。",
                    "aff": 1
                  }
                ]
              }
            ]
          },
          {
            "text": "当番の負担はどう？",
            "reply": "今は問題ないよ。皆にも確認するね。",
            "aff": 2,
            "rounds": [
              {
                "choices": [
                  {
                    "text": "予定を見直そう",
                    "reply": "無理のない形にしよう。",
                    "aff": 2
                  },
                  {
                    "text": "記録しておいて",
                    "reply": "次の担当にも伝えておくよ。",
                    "aff": 1
                  }
                ]
              }
            ]
          }
        ]
      }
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
        {
          "label": "一緒に見る",
          "reply": "ここにも咲いているね。",
          "aff": 3,
          "rounds": [
            {
              "choices": [
                {
                  "text": "日誌に記録する",
                  "reply": "忘れずに記録しよう。",
                  "aff": 2
                }
              ]
            }
          ]
        },
        {
          "label": "見守る",
          "reply": "また後で話そう。",
          "aff": 0
        }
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
| `choices[].text / reply / aff` | 審神者の選択肢、刀剣の返答、信頼度増加。通常会話・節目は回答ごとに+1〜4。信頼度自体は0〜100に収まる。 |
| `choices[].rounds` | 選択後に続く往復の配列。各段階に `choices`、各選択肢に `text/reply/aff`。 |
| `groups` | 刀剣同士の交流相手。1つでも一致すると同グループ候補、時々別グループとも交流。 |
| `lowTrust` | 信頼度15未満時、確率で会話を断る際の台詞。 |
| `highTrust` | 節目データ未指定時の代替導入台詞。通常は `milestones` を使用。 |
| `childGift` | 審神者10歳以下の自発イベントで贈る小物。 |
| `eventRules` | 刀剣発会話・自主行動の候補。既存の特定イベント（鶴丸の仕掛け等）はコード側で追加の分岐あり。 |
| `eventRules[].id` | セーブに残すイベントID。同じ刀剣内で重複不可。変更すると既読履歴の対応が失われる。 |
| `eventRules[].title / description / line` | 自主イベントの見出し・状況説明・最初の台詞。 |
| `repeat` | `once`（一度きり）、`repeat`（繰り返し可）、`cooldown`（行動回数の間隔を空ける）。 |
| `cooldown` | `repeat:"cooldown"` の場合のみ必要。消費行動何回で再抽選可能か。 |
| `eventRules[].choices[].label / reply / aff` | 自主イベントの選択肢、返答、信頼度変動。`rounds` も追加可。 |
| `milestones` | 60・80・100の節目会話。後述のテンプレート参照。 |
| `choiceResponses` | 旧イベント互換用の共通返答。個別replyを優先。省略可。 |
| `actionComment` | 行動画面の近侍コメント。省略時は `lines.duty`。 |
| `expeditionFlavor` | 出陣中、刀剣が選ばれた際の個別道中ログ。 |

## 4. 会話の往復数を変更する

上の「庭の景色」の1番目を選択すると、初回の返答に続き `rounds` が順番に表示されます。合計は1＋rounds.length往復です。往復を増やしたければ `rounds` に要素を追加するだけです。審神者の選択肢によって最初の `rounds` を変えられます。途中の選択肢からさらに分岐する入れ子の `rounds` は現状サポートしていません（同じ順番で次の段階へ進みます）。

- `rounds` 省略：通常会話は従来の2往復（最後の共通応答）、自発イベントは1往復。
- `rounds: []`：1往復で終了。
- 追加往復の `text` と `reply` を埋め、`aff` を設定する。
- 通常会話は最後まで進めた時点で1行動を消費。自発イベントは全段階で行動消費なし。自発イベントの途中選択・信頼度はセーブ対象。
- 同じ話題を追加したいときは `talk.topics` の中に新しい `{title,minTrust,choices}` を追加。既存の話題番号を直接編集する必要はない。

## 5. 追加後に確認する

1. `node --check src/character-data.js` で構文を確認（Node.jsが使えるPC）。
2. `node tests/state-tests.cjs` を実行。
3. GitHub Pagesで更新し、新しい刀剣が通常の鍛刀抽選に含まれることを確認。所持上限は20振り。初期刀の5振りを変更する場合のみ `src/game.js` の `INIT_IDS` も編集する。
4. 開発用AIテストなら審神者名に `bousi0821` と新しい正式名をつなげて入力。新規刀剣のデータを選べる。
5. 話題、解放条件、会話結果、日誌、刀帳を確認する。AI設定なしでも通常の会話を試せる。

## 6. 数値・イベントの全体設定

`src/rebuild-config.js` の `eventDelayMs` は自動イベントの最短待機時間（500ミリ秒）、`seasonCutinMs` は季節演出（1800ミリ秒）。`coldChance` は季節ごとの基礎確率（0.018=1.8%）、`coldHealthFactor` は体調低下に伴う確率加算、`coldMaxLifetime` は新規発生の上限（3回）、`coldGapYears` は最短間隔（5年）。風邪は寿命が短い場合など0回で終了することもあります。`coldLoss`, `coldRecovery` はゲーム内体調数値。`eventCooldown` は通常自発イベントの消費行動数の間隔。

## 7. v10.4：添付会話データ（旧版の履歴）
v10.4では添付版の全12振り・120話題をそのまま使用していました。各話題に2つの初期選択肢、各経路に2段階のrounds（合計3往復）があります。元の信頼度設定は変更していません。

## 8. 近侍の行動コメント
刀剣データ本体の `actionComment` に台詞を指定します。未指定の追加刀剣は `lines.duty` を使用します。旧 `ACTION_COMMENTS` 別表は廃止しました。

## 9. 刀剣同士の会話イベントを増やす
同じファイルの `PAIR_TALKS`（指定2振り用）と `GENERIC_PAIR_TALKS`（指定のない組合せ用）の配列を編集します。既存の要素とカンマで区切り、各配列の `];` の手前に追加してください。IDは重複させないでください。

### 個別の2振りの会話
```javascript
{
  id:"tea_example",
  pair:["kashu","yagen"],
  group:"本丸の仲間",
  title:"お茶の時間",
  scene:"縁側で{A}と{B}が話している。",
  lines:[
    ["A","お茶、まだ残ってる？"],
    ["B","ああ、ちょうど淹れたところだ。"],
    ["A","じゃあ一杯もらおうかな。"]
  ],
  choices:[
    {label:"話に混ざる",result:"三人で休憩することにした。",lines:[["B","大将も飲んでけよ。"],["A","主の分もあるよ。"]],aff:2},
    {label:"見守る",result:"穏やかな休憩時間を邪魔せずに通り過ぎた。",lines:[],aff:0}
  ]
}
```
- `pair` は必須。正式名ではなく `SWORDS` 内のIDを2つ、発言者A・Bの順に記載。どちらが抽選の起点でも話者の順番は変わりません。2振りとも所属している時だけ個別場面が候補になります。
- `group` は表示用見出し（任意）。省略時は共通所属グループまたは本丸の仲間。所属グループ自体は人物の `groups` で編集できます。
- `scene` は地の文。`{A}`・`{B}` を正式名に自動置換。`lines` は `["A", "台詞"]` または `["B", "台詞"]` の配列。順番に表示します。
- `choices` は最低1つ、通常は「話に混ざる」「見守る」の2つ。`result` は選択後の地の文、`lines` は選択後の会話。`aff` は抽選起点の刀剣の信頼度変動、正の値ならもう一振りにも+2。行動回数は消費しません。
- 指定ペアの場面があれば優先し、直前と異なる場面があればそちらを抽選。イベント内容と選択結果は保存されます。

### どの組合せでも使える固定文
```javascript
{
  id:"garden_example",title:"花壇の相談",
  scene:"庭で{A}と{B}が花壇の手入れについて相談している。",
  lines:[],
  choices:[
    {label:"話に混ざる",result:"三人で花壇の様子を確かめた。",aff:2},
    {label:"見守る",result:"二振りに任せて執務室に戻った。",aff:0}
  ]
}
```
固定文では特定の口調や関係を仮定せず、地の文を中心に設定してください。個別場面がない場合に使用されます。選択肢のないデータは抽選から除外します。

## 10. 検証
`node --check src/character-data.js`、`node tests/talk-data-tests.cjs`、`node tests/state-tests.cjs` を実行します。今回の固定回帰テストは `bk/v10.4/character-data.js` と比較します。独自編集後は `node tests/talk-data-tests.cjs --custom` を使用してください。

## v10.5 最重要：上書き手順（この節を優先）
1. `src/character-data.js` をコピーしてバックアップを取り、編集はコピー上で行う。古いv10.4のファイルをそのまま上書きすると新規6振りと節目・追加会話を失います。今回のv10.6をベースに編集してください。
2. `const SWORDS = [...]` の各オブジェクトを編集。`id` は既存セーブと紐付くため変更しない。新規IDは英数字・アンダースコアの一意な文字列。`name` は開発用AIテストで使う正式名。`type` は刀種。`personality` は性格。`firstPerson`・`saniwaCall`・`othersCall`・`clan`・`strength`・`weakness` は作成用設定・開発用AIの参考情報。これらを書き換えても既に書かれた固定台詞が自動変換されるわけではありません。
3. `lines.normal` は本丸・顕現・一般の台詞、`lines.duty` は当番・共通話題の台詞、`lines.expedition` は襲撃等の報告、`lines.dark` は暗い本丸の最終会話、`lines.farewell` は最後の会話・リセット確認。`actionComment` は行動画面、`lowTrust` は低信頼時の会話拒否、`highTrust` は節目設定が欠けている場合の代替導入。`image` は仮画像パス。`art` は旧表示用。`groups` は刀同士の抽選優先グループ、`childGift` は幼年期イベント、`expeditionFlavor` は道中の個別ログ。`eventRules` は自発会話・自主イベント。`choiceResponses` は自発イベントのreplyがない時だけ使う補完台詞（任意）。
4. `talk.intro` は話題一覧・導入、`talk.topics` は個別話題。`minTrust` は解放の下限。0〜40は1〜2往復、50〜70は2、80以上は3。`choices` は通常2つ。初回の選択肢の `rounds` へ追加往復を書く。往復数は初回1＋rounds.length。`aff` は各回答+1〜4、合計で信頼度100を超えない。イベントの見守り等は従来どおり0変動も可。
5. `milestones` は60・80・100の達成イベント。`title`、`intro`、`choices` を書く。`choices` は通常会話と同じ形式。60は2往復、80と100は3往復を推奨。全部答えると達成記録が付き、途中保存・再開が可能。行動回数消費なし。設定がなくても固定の安全な代替会話を生成する。達成済みフラグは旧セーブから引き継ぐので再発しない。
6. 末尾の `PAIR_TALKS` と `GENERIC_PAIR_TALKS` は従来形式のまま追加できる。各ペアをIDで指定し、両方の刀が所属する場合のみ抽選。
7. `events`（eventRulesと重複した旧配列）、`gift`（旧贈り物テーブル）、`initialStats`（実際には共通設定を使用）はv10.5で除去。旧データは `bk/v10.4/character-data.js` に退避。`PERSONAL_EVENTS` と `ACTION_COMMENTS` の旧別表も不要。従来の追加用データに余分な項目があっても読込は可能。
8. 保存後、PCで `node --check src/character-data.js`、`node tests/talk-data-tests.cjs` を実行。変更があると前者は構文、後者は会話形式を検証する。後者の固定件数は今回の版の基準であり、新規追加した場合は `--custom` を付けて形式のみ検証する。`node tests/state-tests.cjs` は版固定の回帰テストなので、内容・件数が変わった場合は期待値も見直す。

### 節目会話の追加例（刀剣オブジェクト内、talkと同じ階層）
```javascript
"milestones": {
  "60": {
    "title": "当番の相談",
    "intro": "主、当番表を見やすくしてくれたんだな。",
    "choices": [
      {"text": "皆が困らないように", "reply": "助かる。次の当番にも伝えておく。", "aff": 2, "rounds": [
        {"choices": [
          {"text": "気づいたことがあれば教えて", "reply": "分かった。記録しておく。", "aff": 2},
          {"text": "今日は休もう", "reply": "ああ、明日に備えよう。", "aff": 1}
        ]}
      ]},
      {"text": "もっと工夫できるかな？", "reply": "皆の意見を聞けば、いい案が出るかもしれない。", "aff": 1, "rounds": [
        {"choices": [
          {"text": "次の当番にも聞こう", "reply": "そうしよう。", "aff": 2},
          {"text": "まず試してみよう", "reply": "ああ、結果を見て決めよう。", "aff": 1}
        ]}
      ]}
    ]
  }
}
```
80と100にも同じ形式でキーを足し、各初期選択肢の `rounds` を2要素にする。60だけを設定しても他段階は代替会話になる。

### v10.5で追加された刀剣のID
宗三左文字 `souza`、燭台切光忠 `shokudai`、大倶利伽羅 `ookurikara`、太鼓鐘貞宗 `taikogane`、肥前忠弘 `hizen`、今剣 `imanotsurugi`。新規刀は通常鍛刀候補。初期刀5振りは変更なし。v10.6では同時所持上限20。大包平は `ookanehira`。

## v10.6での追加・検証
この版はユーザー調整後の節目補完済みファイルを無変更で使用しています。顕現記録は刀剣の `id` をキーとするため、既存IDを変えないこと。新規刀剣を SWORDS に追加するだけでタイトルの一覧の枠数も増えます。新しい刀剣は未顕現の灰色枠から始まります。`image` は既存の画像パスを参照します。
通常の確認コマンド：`node --check src/character-data.js`、`node tests/talk-data-tests.cjs --preserve-edited`、`node tests/state-tests.cjs`。`--preserve-edited` は会話の旧往復数基準を下回る経路だけ警告として扱い、その他の構造・ID重複等は検査します。現状、宗三左文字・今剣・大包平の各1経路が2往復のままです。厳密な旧基準を要求するなら `--custom` を使います。

## v10.10 追加台詞の編集

`story.age`（20・35・50・70歳）、`story.memory`（care/order/humor）、`story.farewell`（life/health/assault）、`story.replies`（care/order/humor/rest）は上記テンプレート内で編集します。詳しい発生条件・タグは `STORY_GUIDE.md` 参照。省略は可能で、未設定の項目だけ共通台詞になります。従来の `lines.farewell` や `milestones` は別の場面でも使われるので削除しないでください。刀剣交流は従来通り同じファイル末尾の `PAIR_TALKS` / `GENERIC_PAIR_TALKS` に追記します。


## v10.11 の追加項目
`story.personalityTopics`、`story.childGiftScene`、`story.dutyFeedback` を各刀剣の `story` に追記する。詳細は PERSONALITY_GUIDE.md。既存の話題・台詞は削除不要。
