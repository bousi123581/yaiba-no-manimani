# 累計プレイ端末数の有効化 v10.7

GitHub Pages は静的ホスティングのため、全利用者共通の累計値を自身で保存できません。別の Cloudflare Workers + Durable Object を用意しました。AI用Workerとは別です。アカウント設定・費用・公開データの扱いは保護者またはサイト管理者と確認してから有効化してください。

## 集計の意味・プライバシー
- 初鍛刀を終えた時、または既存の本丸から続きから開始した時に、そのブラウザのランダムUUIDを送信。タイトル閲覧・開発用テストは加算しません。
- 同じUUIDは一度だけカウントします。別端末・別ブラウザ・ストレージ削除は別IDとなるため、厳密な人数ではなく累計プレイブラウザ数の目安です。
- 名前・セーブ・日誌・AI入力は送信しません。WorkerはIDと総数のみ保存します。レート制限用に接続元IPを一時的なキーとして利用します（独自の永続ログには保存しません）。Cloudflare側のログ・データ保持設定は管理者が確認してください。
- 公開前にゲーム画面の告知と利用規約・プライバシー表示を確認してください。カウンターに認証はないため、悪意あるID生成を完全には防げません。過去のプレイ人数の遡及集計はできません。
- 未設定の場合は外部通信しません。「累計プレイ端末数：集計未設定」と表示します。通信に失敗してもゲーム本体は動作します。

## 手順（管理者向け）
1. ZIPを展開します。`player-counter/` が独立したWorkerのソースです。`ai-worker/` は変更しません。
2. `player-counter/wrangler.toml` の `ALLOWED_ORIGIN` を実際のゲームURLのオリジンに置き換えます。たとえばゲームURLが `https://example.github.io/game/` なら `https://example.github.io`。パスや末尾のスラッシュは付けません。
3. 管理者のPCでNode.jsとCloudflareアカウントを準備し、`player-counter` フォルダをターミナルで開きます。Wranglerを利用します。
   ```sh
   npx wrangler login
   npx wrangler deploy
   ```
   Cloudflareから提示されるログイン手順・権限を確認します。`wrangler.toml` にDurable Objectとレート制限のバインディングを記載済みです。デプロイ時にエラーが出たら、利用プラン・バインディング・Wranglerのバージョンを確認します。費用が生じる可能性があるのでプランの上限を確認してください。
4. デプロイで表示されたHTTPSのWorker URLをコピーします。`src/rebuild-config.js` の `playerCountEndpoint:""` を、そのWorkerのルートURLへ変更します（例：`playerCountEndpoint:"https://honmaru-player-counter.example.workers.dev/"`）。この例のURLは実在の接続先ではありません。APIキーは不要です。
5. ゲームをGitHub Pagesへ反映します。`src/` のみ公開対象。タイトル画面で数値が表示されることを確認します。初回は0、通常の初鍛刀完了後に1、同じブラウザで新しい本丸を始めても1のままであることを確認します。別ブラウザでプレイすると2になります。開発用テストでは加算されません。
6. 接続エラーが表示される場合、URL・許可Origin・Workerのデプロイ状態・バインディングを確認します。機能を停止したい場合は `playerCountEndpoint:""` に戻します。停止してもWorkerに蓄積済みのデータは自動削除されません。

## 参照（Cloudflare公式）
- https://developers.cloudflare.com/durable-objects/get-started/
- https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/
- https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/

このZIPでWorker・クライアントの模擬テストを実行しましたが、Cloudflareアカウントへの実デプロイ・課金・本番接続は未実施です。スマホだけで設定する場合も、管理者がPC等でデプロイしてURLを用意すると確実です。
