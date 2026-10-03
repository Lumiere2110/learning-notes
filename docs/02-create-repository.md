# 02. リポジトリの作り方

**リポジトリ** = Git で履歴管理されているフォルダのこと。中に `.git` という隠しフォルダがあり、そこに履歴が全部入っています。

## 方法A：手元のフォルダから作る（よく使う）

```bash
cd C:\Users\yu042\Desktop\my-project
git init
```

これで `my-project` がリポジトリになります。次にファイルを用意して最初のコミット：

```bash
git add .
git commit -m "最初のコミット"
```

## 方法B：GitHub 上で先に作ってから手元にコピー

1. GitHub 右上の **＋ → New repository**
2. 名前を入れて、Public / Private を選んで **Create repository**
3. 手元にコピー（clone）：

```bash
git clone https://github.com/ユーザー名/リポジトリ名.git
```

## 方法C：GitHub CLI で一発（手元のフォルダから作って GitHub にも作る）

```bash
gh repo create my-project --private --source . --push
```

`--private` を `--public` にすると公開リポジトリになります（公開については [03](03-publish-repository.md)）。

## 最初に入れておくと良いファイル

### README.md
リポジトリの説明書。GitHub のトップに表示されます。最低限これを書く：

```markdown
# プロジェクト名
何をするものか（1〜2行）

## 使い方
起動方法やコマンド
```

### .gitignore
**Git で管理しないファイル** のリスト。ビルド結果、巨大ファイル、パスワードの入ったファイルを書きます。

Minecraft 系の Java プロジェクト（プラグイン / Mod）ならこんな感じ：

```gitignore
# Gradle のキャッシュとビルド結果
.gradle/
build/
# テスト用サーバー・クライアントの実行フォルダ
run/
run-data/
# IDE の設定
.idea/
*.iml
.vscode/
```

サーバーフォルダを管理するなら：

```gitignore
world/
logs/
libraries/
*.jar
console*.log
# パスワードが書かれている可能性があるもの
server.properties
```

> 💡 GitHub で New repository を作るときに「Add .gitignore」でテンプレート（Java、Node など）を選べます。

### LICENSE（公開するなら）
他の人がどう使っていいかのルール。詳しくは [03](03-publish-repository.md#ライセンス)。

## 良いフォルダ構成の例

```
my-project/
├── README.md        ← 説明
├── .gitignore       ← 管理しないもの
├── docs/            ← ドキュメント
├── src/             ← ソースコード
└── examples/        ← サンプル
```

このリポジトリ（learning-notes）もこの形になっています。

## チェックリスト

- [ ] `git init` した（または clone した）
- [ ] README.md を書いた
- [ ] .gitignore を書いた（**パスワード入りファイルが含まれていないか確認**）
- [ ] `git status` で余計なファイルが出ていないか確認した
- [ ] 最初のコミットをした

次 → [03. リポジトリの公開方法](03-publish-repository.md)
