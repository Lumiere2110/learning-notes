# 📚 learning-notes — 作り方まとめノート

Claude に「作って」と頼んで作ってきたものの **作り方・しくみ** を、あとから自分で読み返せるようにまとめた学習用リポジトリです。
実際に手元で動いているもの（Forge サーバー、`MyFirstPlugin`、`examplemod`、Mod管理アプリ）を例にして説明しています。

## 目次

### 🧰 基本の道具（最初に読む）
| # | テーマ | 内容 |
|---|---|---|
| 01 | [GitHub の使い方](docs/01-github-basics.md) | Git と GitHub の違い、add / commit / push の基本 |
| 02 | [リポジトリの作り方](docs/02-create-repository.md) | `git init` から最初のコミットまで、.gitignore、README |
| 03 | [リポジトリの公開方法](docs/03-publish-repository.md) | GitHub に push、公開/非公開、GitHub Pages、ライセンス |

### ⛏ Minecraft サーバー
| # | テーマ | 内容 |
|---|---|---|
| 04 | [サーバーの立て方](docs/04-server-setup.md) | Java、Paper / Forge の違い、起動スクリプト、server.properties |
| 05 | [Mod・プラグインの入れ方](docs/05-server-mods-plugins.md) | mods / plugins フォルダ、バージョン合わせ、トラブル対応 |
| 06 | [サーバーの公開方法](docs/06-server-publish.md) | LAN、ポート開放、ファイアウォール、ホワイトリスト、安全対策 |

### 🛠 Minecraft で「作る」
| # | テーマ | 内容 |
|---|---|---|
| 07 | [データパックの作り方](docs/07-datapack.md) | pack.mcmeta、function、レシピ、tick/load（[サンプル付き](examples/datapack/hello-pack)） |
| 08 | [プラグインの作り方](docs/08-plugin-dev.md) | Paper + Gradle、コマンドとイベント、テストサーバー |
| 09 | [Mod の作り方](docs/09-mod-dev.md) | Forge MDK、アイテム/ブロック登録、ビルドとサーバーへの配置 |

### 💻 アプリ
| # | テーマ | 内容 |
|---|---|---|
| 10 | [アプリの基礎的な作り方](docs/10-app-basics.md) | HTML / CSS / JavaScript、データ保存、GitHub Pages で公開 |

### 📖 おまけ
- [用語集](docs/glossary.md) — 出てくる言葉の意味をまとめています

## おすすめの読む順番

```
01 GitHub の使い方 → 02 リポジトリの作り方 → 03 公開方法
        ↓
04 サーバーを立てる → 05 Mod/プラグインを入れる → 06 友達に公開する
        ↓
07 データパック（コードなしで改造） → 08 プラグイン（Java 入門） → 09 Mod（Java 応用）
        ↓
10 アプリ（Web の基礎）
```

迷ったら **「やりたいこと」から逆引き** してください：

| やりたいこと | 読むページ |
|---|---|
| 友達とマイクラで遊びたい | 04 → 06 |
| 新しいアイテムやブロックを追加したい | 09（Mod） |
| サーバーにコマンドを追加したい（バニラ参加OK） | 08（プラグイン） |
| レシピや進捗をちょっと変えたい | 07（データパック） |
| 作ったものを人に見せたい | 02 → 03 |

## このリポジトリの使い方

- 新しく何かを作ったら `docs/` にページを足していく
- 実際のコードの小さな例は `examples/` に置く
- 変更したらコミットして履歴を残す（やり方は [01](docs/01-github-basics.md)）

> ⚠️ パスワード・トークン（RCON パスワード、GitHub トークンなど）は **絶対にこのリポジトリに書かない** こと。公開した瞬間に誰でも見られます。
