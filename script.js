const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

function loadTodos() {
  const saved = localStorage.getItem('todos');
  return saved ? JSON.parse(saved) : [];
}

function saveTodos(todos) {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  const todos = loadTodos();
  list.innerHTML = '';
  todos.forEach((todo, idx) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if(todo.done) li.classList.add('todo-done');
    li.innerHTML = `
      <span>${todo.text}</span>
      <span class="todo-actions">
        <button class="complete-btn" data-idx="${idx}" title="Mark as done">✔</button>
        <button class="delete-btn" data-idx="${idx}" title="Delete">✘</button>
      </span>
    `;
    list.appendChild(li);
  });
}

list.addEventListener('click', function(e){
  const todos = loadTodos();
  if (e.target.classList.contains('complete-btn')) {
    const idx = e.target.dataset.idx;
    todos[idx].done = !todos[idx].done;
    saveTodos(todos);
    renderTodos();
  } else if (e.target.classList.contains('delete-btn')) {
    const idx = e.target.dataset.idx;
    todos.splice(idx, 1);
    saveTodos(todos);
    renderTodos();
  }
});

form.addEventListener('submit', function(e){
  e.preventDefault();
  const text = input.value.trim();
  if(text) {
    const todos = loadTodos();
    todos.push({text, done: false});
    saveTodos(todos);
    renderTodos();
    input.value = '';
  }
});

renderTodos();
