# 単語帳トレーナー(GitHub Pages版)

間隔反復(FSRS)で単語を復習する静的Webアプリ。データはこの端末に保存し、任意でGoogleスプレッドシート(Apps Script経由)と同期する。

- `index.html` アプリ本体 / `vendor/ts-fsrs.umd.js` 復習間隔のライブラリ(ts-fsrs 5.4.1) / `manifest.webmanifest` ホーム画面用
- `gas/Code.gs` スプレッドシート側のスクリプト
- URLと合言葉はアプリの画面で入力し、**この端末にだけ**保存する(リポジトリには書かない)

## 公開
1. リポジトリのSettings → Pages → Deploy from a branch → `main` / `/(root)`
2. `https://<ユーザー名>.github.io/<リポジトリ名>/` を開く
