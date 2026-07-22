# 要件定義書: AWS BuilderCards v2 初心者向けリファレンスサイト

## インテント分析

| 項目 | 内容 |
|------|------|
| **ユーザーリクエスト** | AWS BuilderCards v2 の初心者向けリファレンスサイトを Cloudflare Pages にデプロイする。カードの組み合わせがわからない初心者の課題を解決するチートシートを提供する |
| **リクエストタイプ** | New Project（新規プロジェクト） |
| **スコープ** | Multiple Components（静的サイト、複数ページ、デプロイ設定） |
| **複雑度** | Moderate（複数ページの静的サイト + 既存リファレンスHTMLの統合） |

## 機能要件

### FR-01: トップページ（暗黙的に含まれる）
- サイトの概要表示
- 各ページへのナビゲーション
- AWS BuilderCards v2 の簡潔な紹介

### FR-02: 全カード一覧ページ
- 既存 `buildercards-v2-card-list_1.html` の内容を Astro コンポーネントとして再構成
- カテゴリ別のカード表示（コンピュート、ストレージ、データベース等）
- 各カードの枚数、コスト有無の表示
- AWS サービスアイコンの表示

### FR-03: コンボ/組み合わせチートシートページ
- 既存 `buildercards-v2-cheatsheet_1.html` の内容を Astro コンポーネントとして再構成
- サービスカードと補助カードの組み合わせパターン表示
- 初心者が「どのカードをどう組み合わせるか」を一目で理解できるレイアウト

### FR-04: 初心者向けガイド/遊び方解説ページ
- ゲームの基本ルール解説
- セットアップ手順
- ビルドフェーズの流れ
- 初心者向けの戦略ヒント
- Zenn記事（https://zenn.dev/issy/articles/zenn-aws-buildercards）の情報を参考に構成

## 非機能要件

### NFR-01: 技術スタック
- **フレームワーク**: Astro（静的サイト生成）
- **スタイリング**: Tailwind CSS（モダンなカードUI）
- **デプロイ先**: Cloudflare Pages
- **言語**: 日本語のみ

### NFR-02: パフォーマンス
- 静的サイト生成（SSG）によるファストレンダリング
- SVGアイコンの最適化

### NFR-03: デプロイ設定
- wrangler.toml を含むデプロイ設定
- Cloudflare Pages 向けビルドスクリプト

### NFR-04: アイコン管理
- AWS サービスアイコンを `/Users/tetsuya/Downloads/Asset-Package_07312025.49d3aab7f9e6131e51ade8f7c6c8b961ee7d3bb1` からプロジェクト内にコピー
- SVG形式で管理

### NFR-05: アクセシビリティ
- セマンティックHTML
- 適切なコントラスト比
- レスポンシブデザイン

## リファレンス資料
- `/reference/buildercards-v2-card-list_1.html` - 全カード一覧（組み込み対象）
- `/reference/buildercards-v2-cheatsheet_1.html` - コンボチートシート（組み込み対象）
- https://zenn.dev/issy/articles/zenn-aws-buildercards - 参考記事

## Extension Configuration

| Extension | Enabled | Decided At |
|---|---|---|
| Security Baseline | No | Requirements Analysis |
| Resiliency Baseline | No | Requirements Analysis |
| Property-Based Testing | No | Requirements Analysis |
