# 旬和処 川崎 結 - React店舗ホームページ

神奈川県川崎市の和食居酒屋を想定した、Vercelデプロイ対応のReactサイトです。

## ページ構成

- トップ
- こだわり
- メニュー
- 店舗情報
- アクセス
- 予約導線

## 初心者向けの実行方法

1. Node.jsをインストールします。
   - 推奨: Node.js 20以上
   - https://nodejs.org/

2. このフォルダをターミナルで開きます。

3. 依存関係をインストールします。

```bash
npm install
```

4. 開発サーバーを起動します。

```bash
npm run dev
```

5. 表示されたURLをブラウザで開きます。
   - 例: `http://localhost:5173`

## 本番ビルド

Vercelにデプロイする前に、ローカルでビルド確認できます。

```bash
npm run build
```

ビルドに成功すると `dist` フォルダが作成されます。

## Vercelへデプロイする方法

### GitHub経由

1. このプロジェクトをGitHubリポジトリにアップロードします。
2. Vercelにログインします。
3. `Add New Project` から対象リポジトリを選びます。
4. Framework Presetは `Vite` を選びます。
5. Build Commandは `npm run build`、Output Directoryは `dist` のままでデプロイします。

### Vercel CLI経由

```bash
npm install -g vercel
vercel
```

初回は質問に答えるだけでデプロイできます。

## 編集しやすい場所

- 店舗情報やメニュー: `src/main.jsx`
- デザイン調整: `src/styles.css`
- ページタイトルや説明文: `index.html`

## 予約フォームについて

現在の予約フォームはデザイン・入力・送信完了表示を確認できるデモ仕様です。
実際に予約内容を店舗へ送信する場合は、Vercel Functions、Formspree、Googleフォームなどの送信先を接続してください。

Google Mapは川崎駅周辺を仮の店舗位置として埋め込んでいます。実際の住所が決まったら、`src/main.jsx` 内の地図URLと住所を変更してください。
