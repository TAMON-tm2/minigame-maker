# ミニゲーム生成パッケージ

ゲームの内容を入力すると、無料チャットに投げる用プロンプトを生成し、返ってきたHTMLを機械チェックして、公開用ファイル全部入りのzipをダウンロードできます。

公開ページ：https://tamon-tm2.github.io/minigame-maker/

## 使い方

1. タイトル・ゲームの内容などを入力して「プロンプトを作る」
2. プロンプトをコピーして、無料チャット（新しい会話）に貼って送信
3. 返ってきたHTMLをコピーして貼り、「チェックする」（機械チェック9項目。9番目は Markdownリンク形式のURLが残っていないか。表示文字とURLが同じ [https://…](https://…) は貼った時点でURLだけに自動で直し、直した件数を表示します）
4. 落ちたら、書き直し用プロンプトを同じチャットの続きに貼る（2回まで。それでも落ちたら人間が確認）
5. 通ったら動作テストで遊んで確かめ、必要なら og.png の文言（タイトル・説明・下の行）を直して、zip（index.html・og.png・README.md）をダウンロード

すべてブラウザの中だけで動きます。サーバーも外部への送信もありません。入力内容はそのブラウザの localStorage にだけ保存されます。

## 部品

生成AIには作り直させない完成済みの部品です（`src/parts.html`）。

- スタート画面 `id="mg-start"`、結果画面 `id="mg-result"`、シェアボタン `id="mg-share"`
- OGPタグのひな形、画面サイズ調整（スマホ・PC両対応）
- 診断の仕組み：スコア帯の配列 `MG_DIAGNOSES`（各要素は `{min, label, text}`）
- ゲーム側は `function mgOnStart(area)` を定義し、終わったら `mgShowResult(score, diagnosis)` を呼ぶ

## ファイル

- `index.html` 公開しているアプリ本体（`node build.js` で作る。直接は編集しない）
- `src/app.html` 画面とチェック・zip の処理
- `src/parts.html` 部品
- `tests/game-tap.js` テスト用の最小ゲーム
- `og.png` このアプリのシェア用画像

## 作り直し

```
node build.js
```
