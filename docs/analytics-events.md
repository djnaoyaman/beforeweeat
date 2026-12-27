# Before We Eat の計測

2026-12-28。MINA 共通の計測先を使います。サイト内でアクセス解析の許可を選んだ場合に限り、公開 URL で共通コンテナを一度だけ読み込みます。初回表示は手動で1件送信します。制作環境、プレビュー、拒否設定、404 と旧転送 URL は対象外です。旧設定で拒否した利用者の選択も尊重します。

| イベント | 発火条件 | 主なパラメーター |
| --- | --- | --- |
| bwe_core_view | 対象本文が50%以上、表示中のタブで連続5秒見えた時。1ページ表示につき1回 | bwe_block=main |
| bwe_detail_view | トップの補足ダイアログが showModal で実際に開いた後 | bwe_detail_id=welfare/space/rest/care/cooking |
| bwe_animal_reveal | 動物の図解が閉じた状態から実際に開いた後。閉じる操作や動物選択ボタンだけでは送らない | bwe_animal=pig/cow/hen、bwe_interaction=pointer/keyboard/control |
| bwe_novel_promo_view | トップの小説紹介が50%以上、表示中のタブで連続1秒見えた時。1ページ表示につき1回 | bwe_work_id=ninzuubun、bwe_placement=homepage |
| select_content | 同サイトの別のHTML記事・小説・索引への選択。PDF・ダウンロード・外部リンクは除外 | content_id、content_type、bwe_placement |
| bwe_novel_read | 既設。小説本文が10%以上、表示中のタブで連続10秒見えた時。1場面表示につき1回 | bwe_work_id、bwe_scene_id、bwe_chapter |
| bwe_novel_scene_end | 既設。場面末尾が10%以上、表示中のタブで連続5秒見えた時 | 上記に加え is_final_scene |
| bwe_novel_resume | 既設の「続きから」リンク選択 | bwe_work_id |
| bwe_case_open | 既設の現場記録詳細が開いた時 | bwe_case_id |
| bwe_search_results | 既設検索の更新1秒後。検索語は送らない | bwe_search_location、bwe_result_count=zero/one/two_to_ten/eleven_plus |
| bwe_print_request | 既設の印刷操作。印刷完了を意味しない | bwe_page_path |

## 計測の範囲

- 共通設定と送信項目の制限は `mina-measure.js`、表示時間と操作の判定は `ga4-events.js` にまとめています。表示時間は許可された後から測ります。非表示・対象外の状態が続いた時間は数えません。
- `site_id` は `beforeweeat`、`site_category` は `culture` です。従来の記事分類を `content_group` に保ちます。ページの `content_id` は公開パス由来です。記事を選択したときの `select_content` では選択先の公開 ID を使います。
- 検索語、入力内容、本文、画像、操作座標、クエリ、フラグメント、参照元 URL は送りません。検索件数は上記4区分に限定します。仕入れゲームの数値も対象外です。
- `bwe_novel_view` はサイトから送信しません。旧 GA4 側にあった派生イベントと `bwe_novel_read` のキーイベント設定は、移行先で別途確認します。

## 変更の確認

- 記事や固定の公開 URL を追加・変更したときは、`mina-measure.js` の公開パス一覧を `sitemap.xml` と照合します。現場記録の ID 範囲を変えたときはイベントの許可範囲も確認します。
- `node build.mjs`、`node verify.mjs`、`node --test tests/measurement.test.mjs` の順に実行します。公開物だけを確認する場合は、生成用の `dist/` を含まないコピーで `node verify.mjs .` を使います。
- ニュースは従来の `node sync-news.mjs` と公開手順を使い、最新のトップページを維持します。解析用スクリプトを個別に追加する必要はありません。
