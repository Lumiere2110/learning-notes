// 1. データ（localStorage から読み込む）
const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');

let todos = load();

function load() {
  try {
    return JSON.parse(localStorage.getItem('todos') || '[]');
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// 2. 画面に描く
function render() {
  list.innerHTML = '';
  todos.forEach((todo, i) => {
    const li = document.createElement('li');
    li.textContent = todo.text;
    if (todo.done) li.classList.add('done');

    // クリックで完了切り替え
    li.addEventListener('click', () => {
      todo.done = !todo.done;
      save();
      render();
    });

    // ダブルクリックで削除
    li.addEventListener('dblclick', () => {
      todos.splice(i, 1);
      save();
      render();
    });

    list.appendChild(li);
  });
}

// 3. 操作されたらデータを変えて描き直す
form.addEventListener('submit', (e) => {
  e.preventDefault();
  todos.push({ text: input.value, done: false });
  input.value = '';
  save();
  render();
});

render();
