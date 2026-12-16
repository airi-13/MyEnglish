# 単語帳トレーナー(GitHub Pages版)

間隔反復(FSRS)で単語を復習する静的Webアプリ。データはこの端末に保存し、任意で非公開リポジトリ(`data` ブランチ)と同期する。

- `index.html` アプリ本体 / `vendor/ts-fsrs.umd.js` 復習間隔のライブラリ(ts-fsrs 5.4.1) / `manifest.webmanifest` ホーム画面用
- 同期先のリポジトリとトークンは、アプリの設定画面で入力し、**この端末にだけ**保存する(このリポジトリには書かない)

## 公開
1. リポジトリのSettings → Pages → Deploy from a branch → `main` / `/(root)`
2. `https://<ユーザー名>.github.io/<リポジトリ名>/` を開く

## 辞書データ
`dict/` は、EJDict(ejdict-hand)から作った英和辞書データ(CC0 1.0)。入手元と加工は `dict/LICENSE-EJDict.txt` を参照。

## 動作確認
`tests/` に、模擬環境のテストがある(`cd tests && npm install && npm test`)。
