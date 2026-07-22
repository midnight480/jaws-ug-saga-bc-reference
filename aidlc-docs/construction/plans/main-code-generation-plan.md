# Code Generation Plan: AWS BuilderCards v2 Reference Site

## Unit Context
- **Unit**: main（単一ユニット）
- **Technology**: Astro + Tailwind CSS
- **Deploy Target**: Cloudflare Pages
- **Language**: 日本語

## Code Generation Steps

### Step 1: Project Structure Setup
- [x] Astro プロジェクトの初期化（package.json, astro.config.mjs, tsconfig.json）
- [x] Tailwind CSS の設定（tailwind.config.mjs, postcss.config.mjs）
- [x] Cloudflare Pages アダプター設定
- [x] 基本ディレクトリ構造の作成（src/pages, src/layouts, src/components, src/data, public/icons）

### Step 2: AWS Service Icons Setup
- [x] `/Users/tetsuya/Downloads/Asset-Package_07312025.49d3aab7f9e6131e51ade8f7c6c8b961ee7d3bb1` からSVGアイコンを `public/icons/` へコピー
- [x] 使用するサービスのアイコンを特定してコピー

### Step 3: Common Layout & Components
- [x] BaseLayout.astro（共通HTML構造、Tailwind読み込み、ナビゲーション）
- [x] Header.astro（サイトヘッダー、ナビゲーション）
- [x] Footer.astro（フッター）
- [x] ServiceCard.astro（サービスカード表示コンポーネント）
- [x] ComboCard.astro（組み合わせ表示コンポーネント）

### Step 4: Data Layer
- [x] src/data/cards.ts - 全カードデータ（カテゴリ、枚数、コスト情報）
- [x] src/data/combos.ts - 組み合わせ/コンボデータ
- [x] src/data/patterns.ts - 定番アーキテクチャパターンデータ

### Step 5: Top Page (index.astro)
- [x] サイト概要セクション
- [x] 各ページへのナビゲーションカード
- [x] AWS BuilderCards v2 の簡潔な紹介

### Step 6: Card List Page (cards.astro)
- [x] buildercards-v2-card-list_1.html の内容をAstroコンポーネント化
- [x] カテゴリ別表示（コンピュート、ストレージ、DB、ネットワーク、統合、分析、管理、セキュリティ）
- [x] 枚数表示（ピップ表示）
- [x] コストありカード（★）の区別
- [x] デッキ構成バーの表示

### Step 7: Cheatsheet Page (cheatsheet.astro)
- [x] buildercards-v2-cheatsheet_1.html の内容をAstroコンポーネント化
- [x] 軸カード3枚（EC2, Lambda, S3）の組み合わせハブ表示
- [x] 定番アーキテクチャ5構成の表示
- [x] 補助カード（コストあり★）セクション

### Step 8: Beginner Guide Page (guide.astro)
- [x] ゲーム概要セクション
- [x] セットアップ手順
- [x] ビルドフェーズの流れ
- [x] 初心者向け戦略ヒント（どのカードを優先的に取るべきか）
- [x] Starterカードのリタイア戦略

### Step 9: Cloudflare Pages Deploy Configuration
- [x] wrangler.toml の作成
- [x] ビルドスクリプト設定（package.json scripts）

### Step 10: README.md (日本語)
- [x] プロジェクト概要
- [x] ローカル開発手順
- [x] ビルド & デプロイ手順
- [x] ディレクトリ構造の説明

## Success Criteria
- `npm run build` が成功する
- 全4ページが正しいHTMLとして出力される
- レスポンシブデザインが機能する
- AWS サービスアイコンが正しく表示される
