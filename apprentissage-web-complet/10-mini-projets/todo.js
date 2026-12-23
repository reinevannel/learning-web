const input = document.getElementById('input');
const list = document.getElementById('list');
const addBtn = document.getElementById('add');

let todos = JSON.parse(localStorage.getItem('todos') || '[]');

function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
  list.innerHTML = todos.map((todo, i) => `
    <li class="flex items-center gap-2 p-2 bg-slate-50 rounded">
      <input type="checkbox" ${todo.done ? 'checked' : ''} onchange="toggle(${i})">
      <span class="${todo.done ? 'line-through text-slate-400' : ''}">${todo.text}</span>
      <button onclick="remove(${i})" class="ml-auto text-red-500">✕</button>
    </li>
  `).join('');
}

function add() {
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = '';
  save();
  render();
}

function toggle(i) {
  todos[i].done = !todos[i].done;
  save();
  render();
}

function remove(i) {
  todos.splice(i, 1);
  save();
  render();
}

addBtn.onclick = add;
input.onkeydown = (e) => e.key === 'Enter' && add();
render();
