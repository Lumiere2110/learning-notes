# 07. データパックの作り方

データパックは **プログラミング言語なしで** マイクラを改造できる仕組みです。
コマンド・レシピ・進捗・ルートテーブルなどを、テキストファイル（JSON と `.mcfunction`）で追加します。

- Vanilla / Paper / Forge / Fabric **どのサーバーでも動く**
- 参加者は **何も入れなくていい**

完成品のサンプル → [`examples/datapack/hello-pack`](../examples/datapack/hello-pack)

## フォルダ構成

```
hello-pack/                          ← データパック本体（このフォルダごと入れる）
├── pack.mcmeta                      ← 必須：データパックの説明とバージョン
└── data/
    ├── hello/                       ← 名前空間（自分の名前。小文字・数字・_ のみ）
    │   ├── function/
    │   │   ├── load.mcfunction      ← 読み込み時に実行
    │   │   └── kit.mcfunction       ← /function hello:kit で実行
    │   └── recipe/
    │       └── dirt_to_diamond.json ← 追加レシピ
    └── minecraft/
        └── tags/
            └── function/
                └── load.json        ← 「読み込み時にこれを実行して」という登録
```

> ⚠️ 1.21 以降、フォルダ名は **単数形**（`function`、`recipe`、`advancement`、`loot_table`）。
> 古い解説サイトの `functions/` `recipes/` は今は動かないので注意。

## ① pack.mcmeta

```json
{
  "pack": {
    "description": "はじめてのデータパック",
    "min_format": [107, 1],
    "max_format": [107, 1]
  }
}
```

- `min_format` / `max_format` = 対応するデータパックの **フォーマット番号**。Minecraft のバージョンごとに違う
- **26.2 のデータパックフォーマットは `107.1`**（サーバーの jar 内 `version.json` の `pack_version.data_major/minor` で確認した値）
- 古いバージョン（1.21.8 以前）は `"pack_format": 48` のような整数1つの書き方
- 番号が合わないと `/datapack list` で「互換性なし」と表示される

### 自分のバージョンのフォーマット番号を調べるには
- Minecraft Wiki の「Pack format」ページ
- もしくはサーバー jar（`server-26.2.jar` など）を zip として開き、`version.json` の `pack_version` を見る

## ② function（コマンドのまとまり）

`.mcfunction` ファイルに、**`/` なしで** コマンドを1行ずつ書きます。`#` で始まる行はコメント。

`data/hello/function/load.mcfunction`
```mcfunction
# データパックが読み込まれたときに実行される
tellraw @a {"text":"hello-pack を読み込みました！","color":"green"}
scoreboard objectives add hello_deaths deathCount "死亡回数"
```

`data/hello/function/kit.mcfunction`
```mcfunction
# /function hello:kit で実行。実行した人に初心者セットを渡す
give @s minecraft:stone_sword
give @s minecraft:bread 16
give @s minecraft:torch 32
tellraw @s {"text":"初心者セットを受け取りました","color":"aqua"}
```

ゲーム内で実行：`/function hello:kit`（`名前空間:ファイル名`）

## ③ load / tick（自動で実行）

`data/minecraft/tags/function/load.json` … `/reload` やサーバー起動時に1回実行

```json
{
  "values": ["hello:load"]
}
```

`data/minecraft/tags/function/tick.json` … **毎ティック（1秒に20回）** 実行。重い処理を書くとラグるので注意

```json
{
  "values": ["hello:tick"]
}
```

## ④ レシピ

`data/hello/recipe/dirt_to_diamond.json`（土を9個並べるとダイヤ1個）

```json
{
  "type": "minecraft:crafting_shaped",
  "pattern": [
    "###",
    "###",
    "###"
  ],
  "key": {
    "#": "minecraft:dirt"
  },
  "result": {
    "id": "minecraft:diamond",
    "count": 1
  }
}
```

- 形を問わないレシピは `"type": "minecraft:crafting_shapeless"` ＋ `"ingredients": ["minecraft:dirt", "minecraft:stone"]`
- かまどは `"minecraft:smelting"`

## ⑤ 入れ方

| 場所 | 置くフォルダ |
|---|---|
| サーバー | `world/datapacks/` |
| シングルプレイ | `%appdata%\.minecraft\saves\ワールド名\datapacks\` |

フォルダのまま、または **zip にして**（zip の直下に `pack.mcmeta` が来るように）置きます。

置いたらゲーム内で：

```
/reload
/datapack list
```

`[file/hello-pack]` が有効（enabled）に出ていれば成功。

## よく使うコマンド

| コマンド | 用途 |
|---|---|
| `/reload` | データパックを読み直す（編集したら毎回） |
| `/datapack list` | 有効・無効の一覧 |
| `/datapack disable "file/hello-pack"` | 無効化 |
| `/function 名前空間:名前` | function を実行 |
| `/scoreboard` | 変数（スコア）の管理 |
| `/execute as @a at @s run ...` | 「全員それぞれの位置で」実行 |

## うまく動かないとき

- `/reload` 後にチャットにエラーが出ていないか、`logs/latest.log` を確認
- JSON のカンマ忘れ・余計なカンマ（最後の要素の後ろ）が一番多いミス → VS Code で開くと赤線が出る
- 名前空間・ファイル名に **大文字やスペースを使わない**
- フォルダ名が単数形（`function` / `recipe`）になっているか
- `pack.mcmeta` の場所が1階層ずれていないか（zip のとき特に）

## 便利ツール

- **VS Code** ＋ 拡張機能「Data-pack Helper Plus」… 補完とエラー表示
- **Misode のジェネレーター**（https://misode.github.io/ ）… レシピ・ルートテーブル・ワールド生成の JSON を画面で作れる

次 → [08. プラグインの作り方](08-plugin-dev.md)
