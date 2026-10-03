# 01. GitHub の使い方

## Git と GitHub の違い

| | Git | GitHub |
|---|---|---|
| 何？ | パソコンに入れる **道具（ソフト）** | インターネット上の **置き場所（サービス）** |
| 役割 | ファイルの変更履歴を記録する | 履歴ごとファイルを保存・共有・公開する |
| 例えると | ゲームの **セーブ機能** | セーブデータを置く **クラウド** |

Git だけでも使えます（自分の PC の中だけで履歴管理）。GitHub に上げると、別の PC から使えたり、人に見せたりできます。

## 3つの場所を覚える

```
 作業フォルダ  ──git add──▶  ステージ  ──git commit──▶  ローカルリポジトリ  ──git push──▶  GitHub
（普通に編集）            （次に記録する物）          （自分のPC内の履歴）              （ネット上）
                                                                       ◀──git pull──
```

- **add** … 「これを次のセーブに含めます」と選ぶ
- **commit** … セーブする（メッセージ付き）
- **push** … セーブを GitHub にアップロード
- **pull** … GitHub の最新を手元にダウンロード

## 最初に1回だけやる設定

```bash
git config --global user.name "あなたの名前"
git config --global user.email "GitHubに登録したメールアドレス"
```

GitHub CLI（`gh`）でログインしておくと、push のときのパスワード入力が不要になります。

```bash
gh auth login
```

ログインできているかの確認：

```bash
gh auth status
```

## 毎日使うコマンド

| コマンド | 意味 |
|---|---|
| `git status` | 今どのファイルが変わったか見る（**迷ったらまずこれ**） |
| `git add ファイル名` | そのファイルをステージに乗せる |
| `git add .` | 変更したファイル全部をステージに乗せる |
| `git commit -m "メッセージ"` | セーブする |
| `git push` | GitHub に送る |
| `git pull` | GitHub から最新を取ってくる |
| `git log --oneline` | セーブの履歴を一覧で見る |
| `git diff` | まだ add していない変更内容を見る |

### よくある流れ

```bash
git status
git add .
git commit -m "データパックのページを追加"
git push
```

## コミットメッセージのコツ

- **何をしたか** を短く書く：`サーバー起動スクリプトを追加` / `READMEの誤字を修正`
- 1コミット = 1つの変更 にすると、あとで戻しやすい

## ブランチ（少し慣れてから）

ブランチは「別の世界線」です。本線（`main`）を壊さずに試し作業ができます。

```bash
git switch -c try-new-feature   # 新しいブランチを作って移動
# ... 編集して commit ...
git switch main                 # 本線に戻る
git merge try-new-feature       # 試した内容を本線に取り込む
```

## 失敗したときの戻し方

| 状況 | コマンド |
|---|---|
| 編集したけど元に戻したい（まだ add してない） | `git restore ファイル名` |
| add しちゃったのを取り消したい | `git restore --staged ファイル名` |
| 直前のコミットメッセージを直したい（まだ push してない） | `git commit --amend -m "新しいメッセージ"` |
| 過去のコミットを打ち消したい | `git revert コミットID` |

> ⚠️ `git reset --hard` や `git push --force` は履歴を消してしまうので、意味が分かるまで使わない。

## GitHub の画面で見られるもの

- **Code** … ファイル一覧。README.md が自動で表示される
- **Commits** … 履歴。誰がいつ何を変えたか
- **Issues** … やること・バグのメモ帳
- **Pull requests** … 「この変更を取り込んでください」というお願い（チーム開発で使う）
- **Settings** … 公開/非公開の切り替え、Pages の設定など

次 → [02. リポジトリの作り方](02-create-repository.md)
