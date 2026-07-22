# 要件確認質問

AWS BuilderCards v2 初心者向けリファレンスサイトの要件を確認するための質問です。
各質問の [Answer]: タグの後にアルファベットの選択肢を記入してください。

## Question 1
サイトのフレームワーク/ビルドツールは何を使用しますか？

A) Astro（静的サイト生成、パフォーマンス重視）

B) Next.js（React ベース、SSG モード）

C) Vite + vanilla HTML/CSS/JS（シンプル構成）

D) Hugo（Go ベースの静的サイト生成）

E) Other (please describe after [Answer]: tag below)

[Answer]: A) Astro（静的サイト生成、パフォーマンス重視）

## Question 2
サイトのデザインスタイルはどのようなイメージですか？

A) AWS公式ドキュメント風（シンプル、機能的）

B) モダンなカードUI（Tailwind CSS等、視覚的に魅力的）

C) 既存のリファレンスHTML（buildercards-v2-card-list_1.html, buildercards-v2-cheatsheet_1.html）のデザインテイストを活かす

D) Other (please describe after [Answer]: tag below)

[Answer]: B) モダンなカードUI（Tailwind CSS等、視覚的に魅力的）

## Question 3
サイトに含めるページ/コンテンツは以下のうちどれですか？（複数選択可、カンマ区切りで回答）

A) 全カード一覧ページ（既存HTMLの buildercards-v2-card-list_1.html を基にしたもの）

B) コンボ/組み合わせチートシートページ（既存HTMLの buildercards-v2-cheatsheet_1.html を基にしたもの）

C) 初心者向けガイド/遊び方解説ページ

D) カテゴリ別サービス解説ページ

E) トップページ（概要 + ナビゲーション）

F) Other (please describe after [Answer]: tag below)

[Answer]: A) 全カード一覧ページ（既存HTMLの buildercards-v2-card-list_1.html を基にしたもの）,B) コンボ/組み合わせチートシートページ（既存HTMLの buildercards-v2-cheatsheet_1.html を基にしたもの）,C) 初心者向けガイド/遊び方解説ページ

## Question 4
AWS サービスアイコンの取り扱い方について、どうしますか？

A) ローカルのアイコンファイル（/Users/tetsuya/Downloads/Asset-Package_07312025...）からSVGをプロジェクト内にコピーして使う

B) 既存HTMLに埋め込まれたインラインSVGをそのまま活用する

C) AとBの両方（新規ページではアイコンファイルから、既存HTMLはインラインSVGを維持）

D) Other (please describe after [Answer]: tag below)

[Answer]: A) ローカルのアイコンファイル（/Users/tetsuya/Downloads/Asset-Package_07312025...）からSVGをプロジェクト内にコピーして使う

## Question 5
多言語対応は必要ですか？

A) 日本語のみ

B) 日本語メイン + 英語も対応

C) Other (please describe after [Answer]: tag below)

[Answer]: A) 日本語のみ

## Question 6
Cloudflare Pages へのデプロイ設定も含めますか？

A) はい、wrangler.toml やデプロイスクリプトも含める

B) ビルド成果物（静的HTML）の生成まで。デプロイは手動で行う

C) Other (please describe after [Answer]: tag below)

[Answer]: A) はい、wrangler.toml やデプロイスクリプトも含める

## Question 7: セキュリティ拡張
このプロジェクトにセキュリティ拡張ルールを適用しますか？

A) はい — 全てのセキュリティルールをブロッキング制約として適用する（本番グレードのアプリケーション向け）

B) いいえ — セキュリティルールをスキップ（PoC、プロトタイプ、実験的プロジェクト向け）

C) Other (please describe after [Answer]: tag below)

[Answer]: B) いいえ — セキュリティルールをスキップ（PoC、プロトタイプ、実験的プロジェクト向け）

## Question 8: レジリエンシー拡張
このプロジェクトにレジリエンシーベースライン（回復性の設計指針）を適用しますか？

A) はい — レジリエンシーベースラインを設計指針として適用する（ビジネスクリティカルなワークロード向け）

B) いいえ — レジリエンシーベースラインをスキップ（PoC、プロトタイプ、実験的プロジェクト向け）

C) Other (please describe after [Answer]: tag below)

[Answer]: B) いいえ — レジリエンシーベースラインをスキップ（PoC、プロトタイプ、実験的プロジェクト向け）

## Question 9: プロパティベーステスト拡張
このプロジェクトにプロパティベーステスト（PBT）ルールを適用しますか？

A) はい — 全てのPBTルールをブロッキング制約として適用する

B) 部分的 — 純粋関数とシリアライゼーションのみPBTを適用する

C) いいえ — PBTルールをスキップ（シンプルなCRUDアプリ、UIのみのプロジェクト向け）

D) Other (please describe after [Answer]: tag below)

[Answer]: C) いいえ — PBTルールをスキップ（シンプルなCRUDアプリ、UIのみのプロジェクト向け）
