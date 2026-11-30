# AI会話機能の設定（v10.6・管理者用）

## 0. まず確認：設定なしで遊べます
AI未設定でも普通の会話・ゲームは動作する設計です。開発用テスト → 接続設定 → 無料の表示サンプル は通信なしの固定例文です。AI生成ではありません。外部AIは初期状態で無効です。

**実AIを使う場合は、保護者・運用管理者がサービス利用条件、費用、未成年向け安全対策を確認し、管理者として設定してください。** APIキーや支払い情報をプレイヤーに配らないでください。一般公開のAIとして使うには本人認証・利用者別制限・監視や相談窓口等の追加対策が必要です。現状は管理者と限られた利用者による試験運用向けであり、十分な安全確認前には有効化しないでください。

## 1. 仕組み
スマホのゲーム（GitHub Pages） → HTTPSでCloudflare Worker → OpenAI API。応答はWorkerで検査後、ゲームへ戻ります。APIキーはWorkerだけが持ちます。開発者だけがテストモードでWorker URLと専用接続トークンを入力できます。通常画面には接続設定もAI自由会話も表示されません。

ChatGPTの契約とは別にAPIの請求管理が必要です。利用無料の保証はありません。現在の仮モデルは `gpt-6.2-sol`（日本語の短い台詞、現行モデルの安全性を考慮）。料金・モデル利用可否は管理者が確認してください。`MODEL` を変更するときは Responses API と `reasoning.effort: low` に対応するモデルを選びます。

## 2. あなたと管理者の作業分担
| 誰が | やること |
|---|---|
| プレイヤー | GitHub Pagesでゲームを開く。通常のゲームを遊ぶ。通常画面には接続設定なし。開発用テストは管理者が行う。 |
| 管理者（保護者等） | OpenAI API・Cloudflareのアカウント、プロジェクト、利用条件と請求、秘密値、上限設定、デプロイ、運用監視。 |
| 同梱済み | Workerコード、構成例、認証、Origin照合、入力/出力モデレーション、短期・日次・月次回数制限、接続確認機能。 |

## 3. 管理者：OpenAI API側
1. 管理者が https://platform.openai.com/ を開き、利用条件を確認したうえでログインします。AIの公開利用に関する未成年向けガイダンスも確認します。
2. Settings / Projects でゲーム専用のAPIプロジェクトを用意し、他の用途と分離します。請求設定（Billing）で利用可能な残高・料金・自動チャージ設定を確認します。ChatGPTのプランだけではAPI利用が保証されません。
3. プロジェクトの Limits で月間予算と通知を設定し、利用可能なら Enforce a hard limit を有効にします。課金停止には反映遅延があり、完全な金額保証ではありません。モデル制限も確認してください。例の金額はあえて指定していません。管理者が承認できる予算を決めてください。
4. プロジェクトの API Keys で専用キーを作成します。権限は必要なもの（Responses、Moderations）に絞ります。値は秘密として管理し、ChatGPTのチャット、GitHub、ゲーム画面には貼らないでください。紛失した場合は失効させて再発行します。
5. Modelsと料金表で `gpt-6.2-sol` が利用可能か確認します。最新のモデル・価格は変動します。

## 4. 管理者：Cloudflare Worker側（PC推奨）
以下はWrangler CLIによる構成例です。Cloudflareへの実デプロイは未検証です。画面やCLIの仕様は変わるため公式文書も確認してください。
1. 管理者のPCでZIPを展開。Node.js（サポート中のLTS版）を用意し、CloudflareのWorkers利用条件・プランを確認します。Wranglerは4.36.0以上が必要です。
2. ターミナルで展開したプロジェクトの `ai-worker` フォルダへ移動します。例：`cd ai-worker`（まずプロジェクトのルートを開いている場合）。
3. `wrangler.toml` をテキストエディタで開き、次の変数を編集します。秘密キーはこのファイルに書かないでください。

| 項目 | 入力例と意味 |
|---|---|
| `name` | `honmaru-ai`。既存Workerと重なる場合は別名。 |
| `ALLOWED_ORIGIN` | ゲーム公開URLが `https://example.github.io/honmaru/` なら `https://example.github.io`。パスと末尾スラッシュを含めない。 |
| `MODEL` | 初期値 `gpt-6.2-sol`。利用可否を管理者が確認。 |
| `ENABLE_AI` | 初期値 `false`。利用条件、安全対策、予算確認完了後に管理者が `true` に変更する。 |
| `RATE_LIMITER` | 同梱済みの毎分5回制限。 |
| `DAILY_QUOTA` | 同梱済みのDurable Object。UTC基準で1日30回・月300回の生成要求上限。生成失敗やフィルタ拒否でも消費する。 |

4. 管理者が `npx wrangler@latest login` でCloudflare認証を行い、`npx wrangler@latest deploy` でデプロイします。最初は無効のままにします。SQLite Durable ObjectとRate Limit bindingが作成されているか、Worker設定で確認してください。
5. 管理者が `npx wrangler@latest secret put OPENAI_API_KEY` を実行し、表示された秘密入力欄に専用APIキーを登録します。コマンド行の引数にキーを書かないでください。
6. 管理者がパスワードマネージャーなどで十分に長いランダムな接続用トークン（32文字以上推奨）を用意します。`npx wrangler@latest secret put ACCESS_TOKEN` で登録します。APIキーとは別の値です。
7. 管理者がWorkerのURL（`https://...workers.dev` など）を確認します。管理者が安全・予算・監視条件を確認できた場合のみ、`ENABLE_AI` を `true` にして再デプロイします。未確認なら無効のまま利用してください。
8. URLと専用トークンを、許可されたプレイヤーだけに安全に渡します。公開ページ・公開リポジトリ・SNSでトークンを共有しません。

## 5. 管理者：開発用画面で接続する手順
1. 管理者が `src/rebuild-config.js` の `aiEndpoint: ""` を実際のHTTPS Worker URLに書き換え、GitHub Pagesへ反映します。これは公開してよい接続先URLであり、秘密値ではありません。
2. タイトルから新しく本丸を開き、審神者名に `bousi0821実休光忠` 等を入力して辞令を受け取ります。テストモーダル内の「接続設定」を開きます。
3. Worker URL欄に表示されるコード内のHTTPS URLを確認します（設定済みなら読み取り専用）。コードの `aiEndpoint` が空欄の開発環境だけ、管理者が指定したHTTPS URLを入力できます。GitHubのゲームURLではありません。
4. 「接続用トークン」欄に管理者から渡された専用トークンを入力します。**OpenAI APIキーではありません。**
5. 「接続確認（AI応答なし）」を押します。これはWorkerの通信・設定確認だけで、OpenAIへの実通信は行いません。成功してもモデルや請求が正常とは限りません。
6. 「設定を保存」を押します。コード内URLが空欄の場合のみURLをLocalStorageに保存し、トークンは対象URLとともにSessionStorageに保存します。v10.2以前のトークンにはURLの対応情報がないため、v10.3更新時には再入力が必要です。ブラウザを閉じるとトークンの再入力が必要になる場合があります。
7. テスト会話で通信を確認します。v10.5では通常ゲーム（信頼度100・最終会話を含む）でAI会話は利用できません。通常は固定会話だけです。
8. 入力欄にゲーム内の一般的な話題を入力し、送信説明を確認して「同意して送信」を押します。個人情報、実名、連絡先、秘密情報を入力しないでください。応答は生成されるため誤りもあり、現実の人の代わりではありません。
9. テスト応答はメモリ内に保持するだけで日誌やセーブに保存しません。フィルタで扱えない話題には案内を出します。通信失敗時はテストを閉じるか設定を確認します。
10. 停止するときは「設定を消去」。管理者はWorkerの `ENABLE_AI` を `false` にして再デプロイし、必要ならAPIキー/トークンを失効させてください。

## 6. 送信する情報・制限
キャラクター設定（名前・刀種・呼称・口調・性格・一人称・他者呼称・刀派・得意不得意・設定台詞）、入力（最大1000文字）、直近のテスト会話3往復（各発言240文字まで）を送ります。ゲーム日誌・審神者名・セーブ内容は送信しません。自由入力に個人情報を書かないでください。`store:false` はゼロデータ保持を保証しません。API事業者のデータ取り扱い規約を管理者が確認してください。全年齢対象の指示と入力・出力モデレーションを実装していますが、完璧なフィルタではありません。一般公開向けの監視・報告機能・個別認証・年齢確認等は別途必要です。

## 7. エラー時
| 結果 | 確認するところ |
|---|---|
| 403 | `ALLOWED_ORIGIN` とゲームの実Origin。 |
| 401 | 専用トークンの不一致。管理者へ確認。 |
| 429 | 短期または日/月の回数制限。予算を確認し、制限は回避しない。 |
| 503 | 有効化、Secret、MODEL、Rate Limiter、DailyQuotaの設定。 |
| 502 | モデル・API利用権・請求・通信の失敗。管理者が確認。 |
| URL入力エラー | HTTPSのWorker URLであるか。 |

## 8. 公式文書（前版の参照先。今回再確認していません）
- OpenAI モデル: https://developers.openai.com/api/docs/models/gpt-6.2-sol
- API料金: https://developers.openai.com/api/docs/pricing
- API請求とChatGPT: https://help.openai.com/ja-jp/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform
- プロジェクトと予算: https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform
- 未成年向けガイド: https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance
- モデレーション: https://developers.openai.com/api/docs/guides/moderation
- Cloudflare Rate limiting: https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- Durable Objects: https://developers.cloudflare.com/durable-objects/get-started/

## 9. 実施範囲
このZIPではアカウント登録、請求設定、実キー取得、実デプロイ、実AI通信を行っていません。ローカルの模擬テストと構文確認のみです。結果は TEST_REPORT.md に記録します。

## v10.1：辞令画面からAI会話の開発テスト
AI接続設定のために信頼度100まで遊ぶ必要はありません。「新しく本丸を開く」→審神者名に `bousi0821実休光忠` →「辞令を受け取る」でテストモーダルが表示されます。未設定の場合はモーダル内の「接続設定」を利用してください。管理者によるWorkerの認証・利用制限・安全検査は従来通りです。実AIを使わない表示サンプルも従来通り利用可能です。テスト名は認証ではなく、実際の接続用トークンとは別物です。不要時は `src/rebuild-config.js` の `aiTestEnabled` を `false` にします。

## v10.3：コード側の設定と通常画面の非表示
- `src/rebuild-config.js`：`aiEndpoint`（公開してよいURL、空なら未設定）、`aiTestEnabled`、`aiTestPrefix`。テスト会話・接続確認で共通のURL判定を使用します。コード指定が最優先で、コードのURLが空欄の場合に限り開発画面の保存先を使用します。トークンは対象URLと一緒に保存し、別のURLへ流用しません。
- `ai-worker/wrangler.toml`：`ALLOWED_ORIGIN`、`MODEL`、`ENABLE_AI`、短期・日次制限等。
- **秘密値をコードに入れないこと。** `OPENAI_API_KEY` と `ACCESS_TOKEN` はWorkerのSecretです。公開JavaScriptに含めると閲覧・取得できます。
- 通常ゲームには接続設定ボタンを表示しません。許可された開発者のみテスト画面でトークンを入力します。テスト名は公開される合図で認証ではありません。
- 一般公開する場合、設定画面を隠すだけではAPI認証になりません。個別認証・利用者別制限・監視等が必要で、未認証ユーザーへのAI提供はこの版では実装していません。基本ゲームは遊べます。

## v10.5：テストのみ
本丸・刀帳・信頼度100の会話・最終会話からAIの入口と通常通信関数を削除しました。現行19振りの正式名すべてに対応。開発用の名前はパスワードではないため、認証や利用制限の代わりにはなりません。既存Workerの設定は変更していません。
