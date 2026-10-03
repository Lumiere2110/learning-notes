# 08. プラグインの作り方（Paper）

実例：`C:\Users\yu042\Desktop\MinecraftServer\plugin-dev`（`MyFirstPlugin`：`/hello` コマンド＋参加時メッセージ）

## 必要なもの

| もの | 役割 |
|---|---|
| **Java（JDK）25** | Java のコードをコンパイルする（26.x 用） |
| **Gradle** | ビルドツール。ライブラリのダウンロード〜jar 作成まで自動でやる。`gradlew.bat` が入っていれば別途インストール不要 |
| **エディタ** | IntelliJ IDEA Community（おすすめ）か VS Code（Extension Pack for Java） |

## プロジェクトの構成

```
plugin-dev/
├── settings.gradle.kts             ← プロジェクト名
├── build.gradle.kts                ← ビルド設定（使うライブラリなど）
├── gradlew / gradlew.bat           ← Gradle を起動するスクリプト
└── src/main/
    ├── java/com/example/myfirstplugin/
    │   ├── MyFirstPlugin.java      ← 本体（起動・停止時の処理）
    │   ├── HelloCommand.java       ← /hello コマンド
    │   └── JoinListener.java       ← 参加時のイベント
    └── resources/
        └── plugin.yml              ← プラグインの名刺（必須）
```

> 💡 IntelliJ の「Minecraft Development」プラグインを入れると、New Project からこの雛形を自動で作れます。

## ① build.gradle.kts

```kotlin
plugins {
    java
    // gradlew runServer でテスト用の Paper サーバーを起動できるようにする
    id("xyz.jpenilla.run-paper") version "3.1.0"
}

group = "com.example"
version = "1.0.0"

repositories {
    mavenCentral()
    maven("https://repo.papermc.io/repository/maven-public/")
}

dependencies {
    // Paper API。サーバー側にあるので jar には含めない = compileOnly
    compileOnly("io.papermc.paper:paper-api:26.2.build.129-stable")
}

java {
    toolchain.languageVersion = JavaLanguageVersion.of(25)
}
```

ポイント：
- `repositories` … ライブラリをどこから取ってくるか
- `dependencies` … どのライブラリを使うか。Paper API のバージョンはサーバーと合わせる
- `compileOnly` … コンパイルには使うけど jar には入れない

## ② plugin.yml

```yaml
name: MyFirstPlugin
version: '${version}'          # build.gradle.kts の version が入る
main: com.example.myfirstplugin.MyFirstPlugin   # 本体クラスの「パッケージ名.クラス名」
api-version: '26.2'
description: はじめてのPaperプラグイン
author: yu042
```

`main` が間違っていると「Cannot find main class」で読み込まれない。

## ③ 本体クラス

```java
public final class MyFirstPlugin extends JavaPlugin {

    // サーバー起動時（プラグイン有効化時）に呼ばれる
    @Override
    public void onEnable() {
        // イベントリスナーの登録
        getServer().getPluginManager().registerEvents(new JoinListener(), this);
        // コマンドの登録 (/hello)
        registerCommand("hello", "あいさつを返します", new HelloCommand());
        getLogger().info("MyFirstPlugin が有効になりました!");
    }

    // サーバー停止時に呼ばれる
    @Override
    public void onDisable() {
        getLogger().info("MyFirstPlugin が無効になりました");
    }
}
```

`JavaPlugin` を継承（`extends`）して、`onEnable` に「登録処理」を書くのが基本形。

## ④ コマンドを作る

```java
public final class HelloCommand implements BasicCommand {
    @Override
    public void execute(CommandSourceStack source, String[] args) {
        String name = source.getSender().getName();
        source.getSender().sendMessage(
                Component.text("こんにちは、" + name + " さん!", NamedTextColor.GREEN));
    }
}
```

- `args` … コマンドの後ろの引数。`/hello a b` なら `args[0]="a"`, `args[1]="b"`
- `Component.text(...)` … 色付きメッセージを作る（Adventure という仕組み）

### 練習：引数を使ってみる
```java
if (args.length > 0) {
    source.getSender().sendMessage(Component.text(args[0] + " さんにもよろしく!"));
}
```

## ⑤ イベントを受け取る

```java
public final class JoinListener implements Listener {
    @EventHandler
    public void onJoin(PlayerJoinEvent event) {
        event.getPlayer().sendMessage(
                Component.text("ようこそ!MyFirstPlugin が動いています", NamedTextColor.AQUA));
    }
}
```

- `implements Listener` ＋ メソッドに `@EventHandler` を付ける
- 引数の型で「どのイベントか」が決まる

よく使うイベント：

| イベント | いつ |
|---|---|
| `PlayerJoinEvent` / `PlayerQuitEvent` | 参加・退出 |
| `BlockBreakEvent` / `BlockPlaceEvent` | ブロック破壊・設置（`event.setCancelled(true)` で取り消せる） |
| `PlayerDeathEvent` | 死亡 |
| `EntityDamageEvent` | ダメージを受けた |
| `AsyncChatEvent` | チャット |

## ⑥ ビルドとテスト

```bash
.\gradlew.bat build
```

→ `build/libs/MyFirstPlugin-1.0.0.jar` ができる。

テスト用サーバーを起動（本番と被らないようにポート 25566）：

```bash
.\gradlew.bat runServer
```

Minecraft から `localhost:25566` に接続して `/hello` を試す。

## ⑦ 本番サーバーに入れる

`build/libs/*.jar` を Paper サーバーの `plugins/` にコピーして再起動。（[05](05-server-mods-plugins.md) 参照）

> ⚠️ 今の本番サーバーは Forge なのでプラグインは動かない。プラグインを使うなら Paper サーバーで。

## つまずきポイント

| エラー | 原因 |
|---|---|
| `Unsupported class file major version` | Java のバージョン不一致 |
| `Could not resolve io.papermc.paper:paper-api` | `repositories` に Paper のリポジトリがない / バージョン名の誤り |
| `Cannot find main class` | plugin.yml の `main` とクラスのパッケージ名が不一致 |
| 文字化け | `compileJava { options.encoding = "UTF-8" }` を設定する |
| コマンドが反応しない | `onEnable` で登録しているか、ログに読み込みエラーがないか |

## 次のステップ

- `config.yml` で設定を読む：`saveDefaultConfig()` → `getConfig().getString("message")`
- 一定時間ごとに処理：`Bukkit.getScheduler().runTaskTimer(...)`
- 権限：`player.hasPermission("myplugin.admin")`
- 公式ドキュメント：https://docs.papermc.io/paper/dev

次 → [09. Mod の作り方](09-mod-dev.md)
