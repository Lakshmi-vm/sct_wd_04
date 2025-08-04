const form = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskDate = document.getElementById('task-date');
const taskList = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  tasks.sort((a, b) => new Date(a.date) - new Date(b.date));
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    li.innerHTML = `
      <span class="task-text ${task.completed ? 'completed' : ''}">
        ${task.text} ${task.date ? `<small>(${task.date})</small>` : ''}
      </span>
      <button onclick="toggleTask(${index})">✅</button>
      <button onclick="editTask(${index})">✏️</button>
      <button onclick="deleteTask(${index})">🗑️</button>
    `;
    taskList.appendChild(li);
  });
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  updateTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  updateTasks();
}

function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText;
    updateTasks();
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const task = {
    text: taskInput.value,
    date: taskDate.value,
    completed: false
  };
  tasks.push(task);
  updateTasks();
  taskInput.value = '';
  taskDate.value = '';
});

function updateTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

renderTasks();
