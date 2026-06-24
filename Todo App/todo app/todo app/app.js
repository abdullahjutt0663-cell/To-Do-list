const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let editIndex = -1;

function saveTasks() {
localStorage.setItem('tasks', JSON.stringify(tasks));
displayTasks();
}

function displayTasks() {
taskList.innerHTML = '';
let remaining = 0;

if(tasks.length === 0) {
taskList.innerHTML = '<li id="emptyMsg">No tasks yet, relax 😎</li>';
} else {
tasks.forEach((task, index) => {
if(!task.completed) remaining++;
const li = document.createElement('li');
li.innerHTML = `
<span class="${task.completed? 'completed' : ''}" onclick="toggleTask(${index})">${task.text}</span>
<div>
<button class="editBtn" onclick="editTask(${index})">✏️</button>
<button onclick="deleteTask(${index})">🗑️</button>
</div>
`;
taskList.appendChild(li);
});
}

taskCount.textContent = `${remaining} tasks remaining`;
addBtn.textContent = 'Add'; // Wapis Add kar do
editIndex = -1;
taskInput.value = '';
}

function toggleTask(index) {
tasks[index].completed =!tasks[index].completed;
saveTasks();
}

function editTask(index) {
taskInput.value = tasks[index].text;
editIndex = index;
addBtn.textContent = 'Update'; // Update mode
taskInput.focus();
}

function deleteTask(index) {
tasks.splice(index, 1);
saveTasks();
}

addBtn.addEventListener('click', () => {
const text = taskInput.value.trim();
if(text === '') return;

if(editIndex === -1) {
// Add naya task
tasks.push({text: text, completed: false});
} else {
// Update purana task
tasks[editIndex].text = text;
}

saveTasks();
});

taskInput.addEventListener('keypress', (e) => {
if(e.key === 'Enter') addBtn.click();
});

displayTasks();