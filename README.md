# AWS BuilderCards v2 初心者リファレンス

AWS BuilderCards v2 を初めてプレイする人向けのリファレンスサイトです。カード一覧、おすすめの組み合わせ、初心者ガイドを提供します。

## 技術スタック

- [Astro](https://astro.build/) - 静的サイトジェネレーター
- [Tailwind CSS](https://tailwindcss.com/) - ユーティリティファースト CSS
- [Cloudflare Pages](https://pages.cloudflare.com/) - ホスティング

## ローカル開発

```bash
npm install
npm run dev
```

http://localhost:4321 でサイトが起動します。

## ビルド

```bash
npm run build
```

`dist/` ディレクトリに静的ファイルが生成されます。

## デプロイ

Cloudflare Pages にデプロイします。

```bash
npm run deploy
```

初回は Cloudflare のプロジェクト作成を求められます。以降は同コマンドで更新されます。

- ビルドコマンド: `npm run build`
- 出力ディレクトリ: `dist/`
- Node.js バージョン: 18 以上

ローカルで Cloudflare Pages 環境を試す場合:

```bash
npm run build
npm run pages:dev
```

## ディレクトリ構造

```
├── public/
│   └── icons/          # AWS サービスアイコン (SVG)
├── src/
│   ├── components/     # 共通コンポーネント
│   ├── data/           # カード・コンボ・パターンデータ
│   ├── layouts/        # ページレイアウト
│   ├── pages/          # ページ (index, cards, cheatsheet, guide)
│   └── styles/         # グローバル CSS
├── astro.config.mjs
├── tailwind.config.mjs
├── wrangler.toml       # Cloudflare Pages 設定
└── package.json
```

## ページ構成

| ページ | パス | 内容 |
|--------|------|------|
| ホーム | `/` | サイト概要、ナビゲーション |
| カード一覧 | `/cards/` | 36サービスカードをカテゴリ別に表示 |
| チートシート | `/cheatsheet/` | EC2/Lambda/S3を軸としたおすすめコンボ |
| 初心者ガイド | `/guide/` | ゲームの流れ、戦略ヒント |

## 参考リンク

- [AWS BuilderCards 公式](https://aws.amazon.com/jp/builders-flash/202509/builder-cards-2nd-edition/)
- [JAWS-UG 佐賀](https://jawsug-saga.connpass.com/)

## 謝辞

- [楽しみながら学べる AWS BuilderCards の遊び方、そして日本語化に込めた思い](https://aws.amazon.com/jp/builders-flash/202405/japanese-builder-cards/)
- [AWS BuilderCards 2nd Edition 完全ガイド (Zenn - issy)](https://zenn.dev/issy/articles/zenn-aws-buildercards)
- [AWS BuilderCards 2nd Edition の遊び方](https://aws.amazon.com/jp/builders-flash/202509/builder-cards-2nd-edition/)
- [JAWS-UG AWS BuilderCards 日本語化プロジェクト](https://github.com/jaws-ug/AWS-BuilderCards-Japanese)

## ライセンス

このリポジトリのコードは MIT ライセンスで提供されています。

AWS サービスアイコンは [AWS Architecture Icons](https://aws.amazon.com/jp/architecture/icons/) の利用規約に従います。
