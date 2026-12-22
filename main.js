const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const count = document.querySelector('#count');
const filters = document.querySelector('#filters');

function loadTasks() {
  const saved = localStorage.getItem('tasks');
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

let tasks = loadTasks();
let currentFilter = 'all';

function createTask(task) {
  const li = document.createElement('li');
  li.classList.add('task');
  li.dataset.id = task.id;
  if (task.done) {
    li.classList.add('done');
  }

  const span = document.createElement('span');
  span.textContent = task.text;

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.classList.add('delete');

  li.appendChild(span);
  li.appendChild(delBtn);
  return li;
}

function render() {
  let visible = tasks;
  if (currentFilter === 'done') {
    visible = tasks.filter(function (t) {
      return t.done === true;
    });
  } else if (currentFilter === 'active') {
    visible = tasks.filter(function (t) {
      return t.done === false;
    });
  }

  list.innerHTML = '';
  visible.forEach(function (task) {
    list.appendChild(createTask(task));
  });

  count.textContent = 'Total tasks: ' + tasks.length;

  filters.querySelectorAll('button').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.filter === currentFilter);
  });
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text === '') return;

  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = '';
  saveTasks();
  render();
});

list.addEventListener('click', function (e) {
  const li = e.target.closest('.task');
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.classList.contains('delete')) {
    tasks = tasks.filter(function (t) {
      return t.id !== id;
    });
  } else {
    tasks = tasks.map(function (t) {
      if (t.id === id) {
        return { id: t.id, text: t.text, done: !t.done };
      }
      return t;
    });
  }
  saveTasks();
  render();
});

filters.addEventListener('click', function (e) {
  const filter = e.target.dataset.filter;
  if (!filter) return;

  currentFilter = filter;
  render();
});

render();