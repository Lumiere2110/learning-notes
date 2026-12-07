# 09. Mod の作り方（Forge）

実例：`C:\Users\yu042\Desktop\Claudeで作ったもの\MinecraftModDev`（Forge MDK ベースの `examplemod`：食べられるアイテム＋ブロック＋クリエイティブタブ）

## プラグインとの違い

| | プラグイン | Mod |
|---|---|---|
| 触れる範囲 | サーバーの API（用意された窓口）だけ | **ゲームの中身そのもの** |
| 新しいアイテム・ブロック | ❌ | ✅ |
| テクスチャ・モデル | ❌ | ✅ |
| 遊ぶ人 | 何も入れなくていい | 同じ Mod を入れる |
| 難しさ | ★★ | ★★★ |

## 必要なもの

- **JDK 25**（Minecraft 26.x 用）
- **Forge MDK**（Mod Development Kit）… https://files.minecraftforge.net/ の「Mdk」をダウンロードして展開
- **IntelliJ IDEA**（おすすめ）

## プロジェクトの構成

```
MinecraftModDev/
├── build.gradle                  ← ビルド設定（ForgeGradle）
├── gradle.properties             ← Gradle の設定
├── deploy-to-server.ps1          ← 作った jar をサーバーの mods へコピー（自作）
└── src/main/
    ├── java/com/example/examplemod/
    │   ├── ExampleMod.java       ← 本体：アイテム・ブロックの登録
    │   └── Config.java           ← 設定ファイル
    └── resources/
        ├── META-INF/mods.toml    ← Mod の名刺（必須）
        ├── pack.mcmeta
        └── assets/examplemod/    ← テクスチャ・モデル・翻訳（自分で追加）
```

## ① セットアップ

MDK を展開したフォルダを IntelliJ で開くと、Gradle が Minecraft 本体などを自動ダウンロードします（初回は時間がかかる）。

```bash
.\gradlew.bat build
```

が通れば準備完了。

## ② mods.toml（Mod の名刺）

```toml
modLoader="javafml"
loaderVersion="[65,)"
license="All Rights Reserved"

[[mods]]
modId="examplemod"          # 小文字英数字と _ のみ。Java の MODID と一致させる
version="1.0.0"
displayName="Example Mod"
description='''Example mod description.'''

[[dependencies.examplemod]]
    modId="minecraft"
    mandatory=true
    versionRange="[26.2,26.3,)"
    side="BOTH"
```

## ③ 本体クラスとアイテムの登録

Mod の基本は **「登録（Register）」**。ゲームに「こういうアイテムがあるよ」と教えます。

```java
@Mod(ExampleMod.MODID)
public final class ExampleMod {
    public static final String MODID = "examplemod";

    // 「登録係」を作る
    public static final DeferredRegister<Item> ITEMS =
            DeferredRegister.create(ForgeRegistries.ITEMS, MODID);

    // examplemod:example_item という食べ物アイテム
    public static final RegistryObject<Item> EXAMPLE_ITEM = ITEMS.register("example_item",
        () -> new Item(new Item.Properties()
            .setId(ITEMS.key("example_item"))
            .food(new FoodProperties.Builder()
                .alwaysEdible()
                .nutrition(1)
                .saturationModifier(2f)
                .build())));

    public ExampleMod(FMLJavaModLoadingContext context) {
        var modBusGroup = context.getModBusGroup();
        ITEMS.register(modBusGroup);   // 登録係をゲームに渡す（忘れると何も追加されない）
    }
}
```

ブロックの場合は `BLOCKS` で `Block` を登録し、さらに手に持てるように **同じ名前で `BlockItem` も登録** します。

```java
public static final RegistryObject<Block> EXAMPLE_BLOCK = BLOCKS.register("example_block",
    () -> new Block(BlockBehaviour.Properties.of()
        .setId(BLOCKS.key("example_block"))
        .mapColor(MapColor.STONE)));

public static final RegistryObject<Item> EXAMPLE_BLOCK_ITEM = ITEMS.register("example_block",
    () -> new BlockItem(EXAMPLE_BLOCK.get(), new Item.Properties().setId(ITEMS.key("example_block"))));
```

## ④ 見た目（リソース）

コードで登録しただけだと **紫と黒のチェック柄**（テクスチャなし）になります。`src/main/resources/assets/examplemod/` に追加：

```
assets/examplemod/
├── lang/
│   ├── en_us.json          ← 英語名
│   └── ja_jp.json          ← 日本語名
├── items/
│   └── example_item.json   ← アイテムの見た目の定義
├── models/item/
│   └── example_item.json   ← モデル
└── textures/item/
    └── example_item.png    ← 16×16 の画像
```

`lang/ja_jp.json`
```json
{
  "item.examplemod.example_item": "サンプルのごはん",
  "block.examplemod.example_block": "サンプルブロック"
}
```

`models/item/example_item.json`
```json
{
  "parent": "minecraft:item/generated",
  "textures": { "layer0": "examplemod:item/example_item" }
}
```

`items/example_item.json`
```json
{
  "model": { "type": "minecraft:model", "model": "examplemod:item/example_item" }
}
```

> 💡 リソースの形式はバージョンでよく変わる。困ったら MDK の例や、バニラの jar の中（`assets/minecraft/`）の同じ種類のファイルを真似するのが確実。
> レシピやルートテーブルは `src/main/resources/data/examplemod/` に [データパック](07-datapack.md) と同じ形式で書ける。

## ⑤ 動かしてみる

```bash
.\gradlew.bat runClient    # Mod 入りのマイクラが起動する
.\gradlew.bat runServer    # Mod 入りのテストサーバー
```

クリエイティブで追加したアイテムが出てくるか確認。

## ⑥ ビルドしてサーバーへ

```bash
.\gradlew.bat build
.\deploy-to-server.ps1
```

`deploy-to-server.ps1` は `build/libs` の最新の jar を `MinecraftServer\mods` にコピーするスクリプト。あとはサーバーを再起動、**遊ぶ人のクライアントにも同じ jar を入れる**。

## つまずきポイント

| 症状 | 原因 |
|---|---|
| アイテムが出てこない | `ITEMS.register(modBusGroup)` を呼んでいない |
| 紫黒のチェック柄 | テクスチャ/モデルのパスやファイル名の誤り（**全部小文字**） |
| 名前が `item.examplemod.xxx` と表示 | lang ファイルがない / キーの誤り |
| `Mod examplemod ... does not match` | mods.toml の `modId` と Java の `MODID` が違う |
| ビルドが遅い/失敗 | 初回はダウンロードに時間がかかる。`.\gradlew.bat --stop` で Gradle を再起動 |

## 自分の Mod にするとき

1. `examplemod` を全部自分の Mod ID に置換（Java、mods.toml、フォルダ名 `assets/xxx`）
2. パッケージ名 `com.example.examplemod` も変更（例：`com.yu042.mymod`）
3. `build.gradle` の `group` と `version` を変更

## 参考
- Forge ドキュメント：https://docs.minecraftforge.net/
- Forge の例：https://github.com/MinecraftForge/MDKExamples

次 → [10. アプリの基礎的な作り方](10-app-basics.md)
