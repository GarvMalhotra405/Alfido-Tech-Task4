const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage on startup
window.onload = function () {
  const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  storedTasks.forEach(task => renderTask(task));
  taskInput.focus();
};

// Add a task
function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  renderTask(taskText);
  saveTask(taskText);

  taskInput.value = "";
  taskInput.focus();
}

// Render task in list
function renderTask(taskText) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <span class="remove" onclick="removeTask(this)">✖</span>
  `;
  taskList.appendChild(li);
}

// Remove task
function removeTask(el) {
  const taskText = el.previousElementSibling.textContent;
  el.parentElement.remove();
  deleteTask(taskText);
}

// Save to localStorage
function saveTask(taskText) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Delete from localStorage
function deleteTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add with Enter key
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});
