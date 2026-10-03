# 04. Minecraft サーバーの立て方

実例：`C:\Users\yu042\Desktop\MinecraftServer`（Forge 65.1.0 / Minecraft 26.2 / Java 25）

## 全体の流れ

```
① Java を入れる → ② サーバーソフトを選ぶ → ③ ダウンロード・インストール
→ ④ EULA に同意 → ⑤ 設定（メモリ・server.properties） → ⑥ 起動 → ⑦ 接続
```

## ① Java を入れる

Minecraft サーバーは Java で動きます。**バージョンを合わせる** のが大事。

| Minecraft | 必要な Java |
|---|---|
| 1.20.5 〜 1.21.x | Java 21 |
| 26.x | Java 25 |

おすすめは **Eclipse Temurin**（https://adoptium.net/ ）。入ったか確認：

```bash
java -version
```

## ② サーバーソフトを選ぶ

| 種類 | 入れられるもの | 参加する側 | 向いている用途 |
|---|---|---|---|
| **Vanilla**（公式） | データパックだけ | バニラでOK | 素のマイクラ |
| **Paper** | **プラグイン** ＋データパック | バニラでOK | 軽い・コマンドや管理機能を足したい |
| **Forge** / **NeoForge** | **Mod** ＋データパック | **同じ Mod を入れる必要あり** | 新アイテム・新ブロック・大型 Mod |
| **Fabric** | Mod（Fabric用） | 同じ Mod が必要 | 軽量 Mod、最新版への対応が速い |

> ❗ **プラグインと Mod は別物**。Paper に Mod は入らないし、Forge にプラグインは入らない。
> 実際に「Mod を入れたい」ので Paper → Forge に切り替えた経験あり（旧 Paper 一式は `_paper_backup` に保存）。

## ③ ダウンロードとインストール

### Paper の場合
1. https://papermc.io/downloads/paper から jar をダウンロード
2. 空のフォルダに置く（例：`paper.jar`）
3. 起動するだけ（インストール作業なし）

### Forge の場合
1. https://files.minecraftforge.net/ から **Installer** をダウンロード
2. サーバーフォルダでインストーラーを実行：

```bash
java -jar forge-26.2-65.1.0-installer.jar --installServer
```

3. `libraries/`、`run.bat`、`user_jvm_args.txt` などが作られる

## ④ EULA に同意

1回起動すると `eula.txt` ができて止まります。中身を書き換える：

```
eula=true
```

（Minecraft EULA: https://aka.ms/MinecraftEULA を読んだうえで）

## ⑤ 設定

### メモリ（user_jvm_args.txt）

```
-Xmx4G
-Xms2G
```

- `-Xmx` = 最大メモリ、`-Xms` = 最初に確保するメモリ
- Mod サーバーは 4G〜、バニラ/Paper なら 2G〜 が目安。PC のメモリの半分以上は割り当てない

Paper の場合は起動コマンドに直接書きます：`java -Xmx2G -Xms2G -jar paper.jar --nogui`

### server.properties（よく触る項目）

| 項目 | 意味 | 例 |
|---|---|---|
| `server-port` | 接続ポート | `25565` |
| `motd` | サーバー一覧に出る説明文 | `My Server` |
| `max-players` | 最大人数 | `10` |
| `gamemode` | 初期ゲームモード | `survival` |
| `difficulty` | 難易度 | `normal` |
| `online-mode` | 正規アカウント確認 | **`true` のまま**にする |
| `white-list` | ホワイトリスト有効 | 公開するなら `true` |
| `enable-rcon` / `rcon.password` | 外部からコマンドを送る機能 | パスワードは秘密に |
| `level-name` | ワールドのフォルダ名 | `world` |

変更したらサーバーを再起動すると反映されます。

## ⑥ 起動と停止

### 一番シンプル（ウィンドウが出る）
Forge なら `run.bat` をダブルクリック。

### バックグラウンドで起動（実際に使っているもの：`start-server.ps1`）

```powershell
$javaExe = "C:\Program Files\Eclipse Adoptium\jdk-25.0.4.101-hotspot\bin\java.exe"
$argsFile = "@libraries/net/minecraftforge/forge/26.2-65.1.0/win_args.txt"

$proc = Start-Process -FilePath $javaExe `
    -ArgumentList "@user_jvm_args.txt",$argsFile,"--nogui" `
    -WorkingDirectory $root `
    -RedirectStandardOutput "$root\console.log" `
    -RedirectStandardError "$root\console_err.log" `
    -PassThru -WindowStyle Hidden
```

ポイント：
- `--nogui` … サーバーの GUI ウィンドウを出さない
- `-RedirectStandardOutput` … ログを `console.log` に書き出す
- プロセス ID を `server.pid` に保存しておき、停止スクリプトで使う

### 停止
**いきなりプロセスを殺さない**（ワールドが壊れることがある）。必ず `stop` コマンドで止める：
- コンソールに `stop` と入力
- RCON 経由：`.\rcon.ps1 -Command "stop"`（実際の `stop-server.ps1` がこれをやっている）

## ⑦ 接続

| どこから | アドレス |
|---|---|
| 同じ PC | `localhost` |
| 同じ Wi-Fi の別の端末 | PC のローカル IP（例：`192.168.3.6`）。`ipconfig` で調べる |
| インターネット経由 | [06. サーバーの公開方法](06-server-publish.md) を参照 |

## 便利な管理コマンド

| コマンド | 意味 |
|---|---|
| `op プレイヤー名` | 管理者権限を与える |
| `whitelist add プレイヤー名` | ホワイトリストに追加 |
| `list` | 今いるプレイヤー |
| `save-all` | 今すぐ保存 |
| `stop` | 保存して停止 |

## バックアップ

**サーバーを止めてから** `world` フォルダをコピーするだけ。Mod を入れる前・バージョンを上げる前は必ずやる。

## トラブルシューティング

| 症状 | 原因と対策 |
|---|---|
| `UnsupportedClassVersionError` | Java のバージョンが古い → 新しい Java を入れる |
| すぐ止まる | `eula.txt` が `false` のまま |
| `Address already in use` / `FAILED TO BIND TO PORT` | すでにサーバーが動いている、または別アプリがポートを使用中 |
| 重い / 落ちる | メモリ不足 → `-Xmx` を増やす、Mod を減らす |
| ログを見たい | `logs/latest.log`、クラッシュ時は `crash-reports/` |

次 → [05. Mod・プラグインの入れ方](05-server-mods-plugins.md)
