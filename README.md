# Product Maturity Dashboard

議事録をアップロードまたは貼り付けると、プロダクトの完成度、未議論領域、判断待ち事項、リリース工程、サービス像、Webホットモックを確認できるダッシュボードです。

## できること

- 議事録ファイルのアップロード、または本文貼り付けで分析
- 経営層の判断基準や会社の方針を入力して評価の重み付けに反映
- 総合完成度、弱い領域、未議論項目、要判断項目を可視化
- 議事録が増えるたびに完成度推移とリリース工程を更新
- 議事録からサービス構成とWebホットモックを自動生成

## GitHub Pagesで公開する手順

1. GitHubの左上または右上にある `New` / `+` から新しいリポジトリを作成します。
2. Repository name は `product-maturity-dashboard` などにします。
3. 最初は `Public` を選ぶのが簡単です。
4. `Add a README file` はオフのまま作成してください。
5. 作成後の画面で `uploading an existing file` を選びます。
6. このフォルダ内の以下のファイルをアップロードします。

- `index.html`
- `styles.css`
- `app.js`
- `server.js`
- `README.md`
- `.gitignore`
- `.nojekyll`
- `package.json`

7. `Commit changes` を押します。
8. リポジトリの `Settings` を開きます。
9. 左メニューの `Pages` を開きます。
10. `Build and deployment` の `Source` で `Deploy from a branch` を選びます。
11. `Branch` を `main`、フォルダを `/ (root)` にして `Save` を押します。
12. 1〜3分ほど待つと、公開URLが表示されます。

公開URLは通常、次のような形になります。

```text
https://ユーザー名.github.io/product-maturity-dashboard/
```

このURLをスマホで開くと、スマホ上から議事録ファイルを選択したり、メモアプリの内容を貼り付けたりできます。

## ローカルで確認する場合

PC上で確認する場合は、Node.jsが入っていれば次のコマンドで起動できます。

```bash
node server.js
```

起動後、PCでは次のURLを開きます。

```text
http://127.0.0.1:4173/
```

同じWi-Fi上のスマホから確認できるURLもターミナルに表示されます。

## データ保存について

この初期版では、入力した議事録や判断基準はブラウザ内に保存されます。サーバーやGitHubへ議事録本文を送信しません。

ただし、同じURLを開いても、PCとスマホの保存データは別々です。販売向けにする場合は、ログイン、データベース保存、権限管理、暗号化、監査ログなどを追加してください。

## GitHubに載せないもの

以下は作業用ファイルなのでアップロード不要です。

- `server.log`
- `server.err`
- `.env`
- 実際の議事録データ
- 会社名、顧客名、個人情報、機密情報を含むサンプルデータ

