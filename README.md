# 🐑 フォーカスひつじ (Focus Hitsuji)

集中時間を記録して、バーチャルひつじを育てよう！ポモドーロタイマー搭載の生産性トラッカー。

## 概要

**フォーカスひつじ**は、海外で話題の[Shepherd](https://shepherdtime.com/)にインスパイアされた、日本向けの集中時間トラッキングWebアプリです。

### 主な機能

- 🔥 **ポモドーロタイマー** - 25分集中→5分休憩のサイクル（カスタマイズ可能）
- 🐑 **ひつじ育成** - 集中時間に応じてバーチャルひつじが成長（5段階）
- 📊 **詳細な分析** - 日別・週別の集中時間グラフ
- 📋 **タスク管理** - カテゴリ別タスクの作成・管理
- 🔥 **ストリーク** - 連続集中日数の記録
- 🌿 **ひつじ牧場** - 過去30日間のひつじコレクション

## 技術スタック

- **フロントエンド**: Next.js 15 + TypeScript + Tailwind CSS
- **バックエンド/DB**: Convex
- **認証**: Clerk
- **フォント**: Noto Sans JP

## セットアップ

```bash
# 依存パッケージのインストール
npm install

# 環境変数の設定
cp .env.example .env.local
# .env.local に以下を設定:
# NEXT_PUBLIC_CONVEX_URL=
# NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
# CLERK_SECRET_KEY=

# Convex開発サーバー起動
npx convex dev

# Next.js開発サーバー起動
npm run dev
```

## ライセンス

MIT
