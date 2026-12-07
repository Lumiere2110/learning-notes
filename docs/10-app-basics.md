# 10. アプリの基礎的な作り方（Web アプリ）

実例：
- **Mod 管理アプリ**（`MinecraftServer\mod-organizer`）… Mod をカテゴリ・バージョン別に管理。GitHub にデータを同期できる
- **TOEIC トレーナー**（`Desktop\Claudeで作ったもの\toeic-trainer.html`）… HTML 1ファイルだけのアプリ

小さな完成品サンプル → [`examples/app/todo`](../examples/app/todo)

## Web アプリは3つの言語でできている

| ファイル | 言語 | 役割 | 家で例えると |
|---|---|---|---|
| `index.html` | HTML | **何を** 表示するか（ボタン、入力欄、文章） | 骨組み・部屋 |
| `style.css` | CSS | **どう見せるか**（色、大きさ、配置） | 内装・ペンキ |
| `app.js` | JavaScript | **どう動くか**（クリックしたら追加、保存） | 電気・水道 |

ブラウザさえあれば動くので、インストール不要・スマホでも使えるのが強み。

## ① HTML：画面の部品を置く

```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>やることリスト</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>やることリスト</h1>
  <form id="form">
    <input id="input" placeholder="やることを入力" required>
    <button>追加</button>
  </form>
  <ul id="list"></ul>
  <script src="app.js"></script>
</body>
</html>
```

- `id="..."` … JavaScript から「この部品」と指定するための名前
- `<meta name="viewport">` … スマホで見やすくするおまじない
- `<script>` は `</body>` の直前に置く（部品ができてから JS を動かすため）

## ② CSS：見た目を整える

```css
body {
  font-family: sans-serif;
  max-width: 480px;
  margin: 40px auto;
  padding: 0 16px;
}
li.done { text-decoration: line-through; color: gray; }
```

`セレクタ { プロパティ: 値; }` の形。`body` = タグ名、`.done` = class、`#list` = id。

## ③ JavaScript：動きをつける

基本の流れは **「データを持つ → 画面に描く → 操作されたらデータを変えて描き直す」**。

```js
// 1. データ
let todos = [];

// 2. 画面に描く
function render() {
  list.innerHTML = '';
  todos.forEach((todo, i) => {
    const li = document.createElement('li');
    li.textContent = todo.text;           // innerHTML ではなく textContent（安全）
    if (todo.done) li.classList.add('done');
    li.addEventListener('click', () => {  // クリックで完了切り替え
      todo.done = !todo.done;
      save(); render();
    });
    list.appendChild(li);
  });
}

// 3. 操作されたら
form.addEventListener('submit', (e) => {
  e.preventDefault();                     // ページの再読み込みを止める
  todos.push({ text: input.value, done: false });
  input.value = '';
  save(); render();
});
```

| よく使うもの | 意味 |
|---|---|
| `document.getElementById('list')` | HTML の部品を取ってくる |
| `addEventListener('click', ...)` | 「クリックされたら」 |
| `createElement` / `appendChild` | 部品を作って追加 |
| `console.log(x)` | デバッグ表示（F12 → Console で見える） |

## ④ データを保存する

ページを閉じても消えないように保存します。

### localStorage（ブラウザの中に保存）
```js
function save() {
  localStorage.setItem('todos', JSON.stringify(todos));   // 配列 → 文字列にして保存
}
function load() {
  todos = JSON.parse(localStorage.getItem('todos') || '[]'); // 文字列 → 配列に戻す
}
```
- かんたん。ただし **そのブラウザの中だけ**（スマホと PC で共有できない）

### ファイルに書き出す / 読み込む
Mod 管理アプリの「書き出し」「読み込み」ボタンがこれ。JSON ファイルとしてダウンロード・アップロードする。

### GitHub に保存する（Mod 管理アプリの「GitHub連携」）
GitHub の API（`https://api.github.com/repos/持ち主/リポジトリ/contents/data.json`）に `fetch` で読み書きする。
どの端末からでも同じデータが見られる。

> ⚠️ このとき使う **GitHub トークンはコードに書かない**。アプリの画面で入力して、その端末の localStorage にだけ保存する。

## ⑤ 動かし方・確認のしかた

- `index.html` をダブルクリックするだけで動く
- **F12（開発者ツール）** が最強の味方
  - Console … エラーと `console.log` が出る。**動かないときはまずここ**
  - Elements … HTML/CSS をその場でいじって試せる
  - Application → Local Storage … 保存されたデータを見られる
- VS Code の拡張機能「Live Server」を使うと、保存するたびに自動で再読み込み

## GitHub Pages で公開

1. アプリのフォルダをリポジトリにする（[02](02-create-repository.md)）
2. GitHub に push（[03](03-publish-repository.md)）
3. Settings → Pages → Branch: `main` / `(root)` → Save
4. `https://ユーザー名.github.io/リポジトリ名/` でスマホからも使える

※ 無料プランでは Pages は Public リポジトリのみ。

## アプリ作りの進め方

1. **何ができればいいか** を3行で書く（例：Mod を追加できる／一覧で見られる／カテゴリで絞れる）
2. HTML で画面だけ作る（動かなくていい）
3. JS で「追加」→「表示」→「保存」の順に動かす
4. CSS で見た目を整える
5. 機能を1つずつ足す（足したらコミット！）

## 次のステップ

| やりたいこと | 学ぶもの |
|---|---|
| 大きなアプリを整理して作りたい | React / Vue などのフレームワーク、`npm` |
| サーバー側の処理・データベース | Node.js、Python（Flask / FastAPI） |
| スマホアプリにしたい | PWA（Web アプリをホーム画面に追加）、React Native、Flutter |
| PC アプリにしたい | Electron、Tauri |

参考：MDN Web Docs（https://developer.mozilla.org/ja/ ）… HTML/CSS/JS の公式級リファレンス
