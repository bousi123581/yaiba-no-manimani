# v10.10 キャラクターデータ再集約・検証報告書

## 変更内容
- v10.9の `STORY_VOICES`（各10項目）と `STORY_REPLIES`（各4項目）を全19振りの `SWORDS[].story` に移動。年齢・記憶・終了理由・返答のキーを明示。合計266項目。
- `storyVoice()` / `storyReply()` は刀剣オブジェクトから直接取得し、未設定の場合の共通台詞は従来通り。旧配列の添字と新キーの対応を維持。
- 元の人物データ・台詞・選択肢・信頼度・イベント・交流は変更せず、既存の台詞も移行前と一致。
- 追加刀剣テンプレート、STORY_GUIDE、README、更新履歴、タイトルのバージョン表示を更新。セーブバージョン10を維持。
- 変更前のデータ・処理・ガイド・検証報告は `bk/v10.9/` に退避。

## 実行結果
| 検証 | 結果 |
|---|---|
| node --check（src/tests/ai-worker/player-counter） | 27/27 成功 |
| node tests/story-data-tests.cjs | 4項目成功（全266項目の実際の取得結果・旧人物データ比較・データ型・部分未設定時の代替） |
| node tests/talk-data-tests.cjs --preserve-edited | 19振り・178話題・798通常経路・57節目・380節目経路のデータ構造検証成功。既知の往復数警告3件は原文維持 |
| node tests/state-tests.cjs | 79/79 成功 |
| TEST_NEW_CHARACTER=1 node tests/state-tests.cjs | 81/81 成功（テンプレート追加、追加刀剣の年齢・記憶・最終記録反映を含む） |
| TEST_FIXED_AI=1 node tests/state-tests.cjs | 79/79 成功 |
| node tests/worker-tests.mjs | 12/12 成功 |
| node tests/counter-tests.mjs | 8/8 成功 |
| node tests/counter-client-tests.cjs | 5/5 成功 |
| HTML内のJS/CSS参照 | 24/24 存在 |
| セーブ・ゲーム進行・年齢進行・桜画像・公開workflow・両Worker | v10.9とバイト単位で一致確認 |

状態テストの件数には集計確認を含む。代替DOMおよび模擬通信を用いた検証。新しい刀剣はテンプレート検証時のみ追加し、納品版は19振りのまま。

## 未検証・注意
- 今回はデータ再集約が目的であり、実機・ブラウザ表示、実際の外部通信、公開デプロイ、長期プレイの再計測は実施していない。
- 既存の会話往復数警告3経路は原文保持。新規刀剣の `story` は省略可能だが、設定しない項目には共通台詞が使用される。
- `story-expansion.js` には共通の選択肢・代替台詞・イベント処理・称号・風邪のシステム設定を残す。刀剣ごとの設定を追加するために編集する必要はない。
- 初回更新時は `character-data.js` と `story-expansion.js` をセットで更新すること。以後は刀剣固有データだけの編集なら `character-data.js` のみでよい。
