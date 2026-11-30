# v10.5 未使用コード・設定の調査

調査範囲：v10.4の `src/index.html` に列挙された実行ファイル、そこから参照されるJSの関数・グローバル・HTML onclick、character-dataの各キー、セーブ互換、テスト。`bk/` は公開対象外。参照文字列検索と実際の読み込み順・後勝ちのwindow代入の確認、状態遷移テストを組み合わせた。静的解析のみで全ての動的経路を証明できるわけではない。

| 旧項目 | v10.5での対応・理由 |
|---|---|
| `events` / `PERSONAL_EVENTS` | 旧個別イベント用の重複配列と旧参照を削除。現在は `eventRules`。 |
| `gift` | 旧ギフトテーブルの参照なし。削除。幼年期イベントの `childGift` は保持。 |
| `initialStats` | grantの実際の初期値は共通設定。未参照の個別値を削除。 |
| `ACTION_COMMENTS` | 全員にactionCommentが既に設定済み。重複別表を削除、未指定時はlines.duty。 |
| `choiceResponses` | eventRulesのreplyが欠けたときの代替。使用される可能性があるため残す。 |
| `highTrust` | 節目設定未記載の代替会話として残す。 |
| `clan`・`firstPerson`・`saniwaCall`・`othersCall`・`strength`・`weakness` | 編集資料・AIテストのキャラクター情報として保持。固定台詞の自動置換には使わない。 |
| `art` | 既存の表示・画像置換処理で参照。保持。 |
| `lines` / `talk` / `eventRules` / `groups` / `image` / `expeditionFlavor` / `actionComment` / `childGift` / `lowTrust` | 現行画面・イベント・抽選の入力。保持。 |
| `follow-up.js` | 旧鍛刀、演練、休憩、会話を再定義し、さらに出陣任務を二重加算していた。退避。 |
| `runtime-fixes.js` | 旧会話・日誌の上書きが現在のrebuild-coreで不要になっていた。退避。 |
| `follow-up.css` | 鍛刀失敗の同じ指定はfinal-fixes.cssに存在。他は旧演出。退避。 |
| `game.js` | 重複関数、旧節目・旧会話・個別イベント・旧ペア会話・旧鍛刀/演練/休憩など、後段に置き換わっている経路を削除。旧部隊詳細ボタンも生成しなくした。 |
| `game-features.js` / `final-fixes.js` / `final-event-fixes.js` | 上書き済みの旧会話・旧鍛刀・単刀演練・旧休憩ラッパーを除去。任務・手入れ・戦闘・現行鍛刀/演練は維持。 |
| `ai-dialogue.js` | 通常ゲームと最終会話の通信関数・ボタンを削除。辞令画面のテストだけ残す。 |

旧ソースは `bk/v10.4/` に退避。保存済みの古いフィールド（例：timedEvents, affEvents）は将来の互換性を考慮し強制削除しない。`resumePendingEvent`、`resolveAssault`、`memorialPageCount` はテストにも使用する補助関数として保持。互換表示の一部やCSSの全セレクタは実ブラウザでの確認なしに削除すると危険なため、完全な未使用判定までは実施していない。
