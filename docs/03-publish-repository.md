# 03. リポジトリの公開方法

## Public と Private

| | Public（公開） | Private（非公開） |
|---|---|---|
| 見える人 | 世界中の誰でも | 自分と招待した人だけ |
| 向いているもの | 作品、配布したいツール、学習ノート | 個人的なもの、サーバー設定、未完成品 |
| GitHub Pages | 無料プランで使える | 無料プランでは使えない |

> 💡 迷ったら **Private で作って、見せたくなったら Public に変える** のが安全。

## 手元のリポジトリを GitHub に上げる

### GitHub CLI を使う（かんたん）

```bash
gh repo create learning-notes --private --source . --push
```

### 手動でやる

1. GitHub で空のリポジトリを作る（README などは **追加しない**）
2. 手元で：

```bash
git remote add origin https://github.com/ユーザー名/リポジトリ名.git
git branch -M main
git push -u origin main
```

2回目以降は `git push` だけで OK。

## 公開前の安全チェック（超重要）

一度 Public にしたものは、あとで消しても **誰かにコピーされている可能性** があります。

- [ ] パスワード、トークン、API キーが書かれていないか
  - 例：`server.properties` の `rcon.password`、`ops.json`、GitHub トークン
- [ ] 個人情報（本名、住所、自宅の IP アドレス）がないか
- [ ] 他人が作ったファイル（配布禁止の Mod jar など）を勝手に含めていないか
- [ ] **過去のコミットにも** 含まれていないか（ファイルを消しても履歴に残る！）

確認コマンド：

```bash
git log -p | findstr /i "password token secret"
```

もし秘密情報を push してしまったら → **すぐにそのパスワード/トークンを変更（無効化）する**。履歴から消すより先にこれ。

## Public / Private を切り替える

GitHub の **Settings → 一番下の Danger Zone → Change repository visibility**

CLI なら：

```bash
gh repo edit --visibility public --accept-visibility-change-consequences
```

## GitHub Pages（Web サイトとして公開）

HTML のアプリやドキュメントを `https://ユーザー名.github.io/リポジトリ名/` で公開できます。

1. リポジトリの **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` / `/ (root)` を選んで **Save**
4. 数分待つと URL が表示される

`index.html` がトップページになります。詳しくは [10. アプリの基礎](10-app-basics.md#github-pages-で公開)。

## ライセンス

公開するなら LICENSE を付けると「どう使っていいか」がはっきりします。

| ライセンス | ざっくり |
|---|---|
| MIT | 何に使ってもOK、作者名だけ残してね（一番よく使われる） |
| Apache-2.0 | MIT ＋ 特許の取り決め |
| GPL-3.0 | 使うのは自由だが、改造して配るなら同じく GPL で公開してね |
| なし | 法律上は「誰も使っちゃダメ」扱い |

GitHub で **Add file → Create new file → 名前に `LICENSE` と入力** するとテンプレートを選べます。

## リリース（完成品の配布）

プラグインや Mod の jar を配るときは **Releases** を使います。

```bash
gh release create v1.0.0 build/libs/MyFirstPlugin-1.0.0.jar --title "v1.0.0" --notes "最初のリリース"
```

jar 自体はリポジトリにコミットせず、Releases に添付するのがお作法です。

次 → [04. サーバーの立て方](04-server-setup.md)
