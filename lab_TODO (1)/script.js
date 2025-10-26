const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

let todos = JSON.parse(localStorage.getItem('todos')) || [];


function newTodo() {
  const text = prompt('Введіть нову справу:');
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text,
    done: false
  };

  todos.push(newTask);
  saveAndRender();
}


function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveAndRender();
}


function checkTodo(id) {
  const todo = todos.find(t => t.id === id);
  todo.done = !todo.done;
  saveAndRender();
}

function renderTodo(todo) {
  const checkedClass = todo.done ? 'text-success text-decoration-line-through' : '';
  const checkedAttr = todo.done ? 'checked' : '';

  return `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <input 
          type="checkbox" 
          class="form-check-input me-2" 
          id="${todo.id}" 
          ${checkedAttr} 
          onchange="checkTodo(${todo.id})"
        />
        <label for="${todo.id}">
          <span class="${checkedClass}">${todo.text}</span>
        </label>
      </div>
      <button class="btn btn-danger btn-sm" onclick="deleteTodo(${todo.id})">delete</button>
    </li>
  `;
}


function render() {
  list.innerHTML = todos.map(renderTodo).join('');
  updateCounter();
}

function updateCounter() {
  itemCountSpan.textContent = todos.length;
  uncheckedCountSpan.textContent = todos.filter(todo => !todo.done).length;
}


function saveAndRender() {
  localStorage.setItem('todos', JSON.stringify(todos));
  render();
}


render();
