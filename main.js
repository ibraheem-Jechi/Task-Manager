const taskForm = document.getElementById("Form");
const taskInput = document.getElementById("Input");
const taskList = document.getElementById("AllTasks");
const errorMsg = document.getElementById("error");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTaskElement(task) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  const rowDiv = document.createElement("div");
  rowDiv.className = "task-row";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.addEventListener("change", () => {
    task.completed = checkbox.checked;
    saveTasks();
    renderTasks();
  });

  const textSpan = document.createElement("span");
  textSpan.className = "task-text";
  textSpan.textContent = task.text;

  const statusSpan = document.createElement("span");
  statusSpan.className = "task-status";
  statusSpan.textContent = task.completed ? "Done" : "Not Done";
  statusSpan.style.color = task.completed ? "green" : "orange";

  rowDiv.appendChild(checkbox);
  rowDiv.appendChild(textSpan);
  rowDiv.appendChild(statusSpan);

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "task-actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => startEditing(task, li, textSpan));

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    saveTasks();
    renderTasks();
  });

  actionsDiv.appendChild(editBtn);
  actionsDiv.appendChild(deleteBtn);

  li.appendChild(rowDiv);
  li.appendChild(actionsDiv);

  return li;
}

function startEditing(task, li, textSpan) {
  const input = document.createElement("input");
  input.type = "text";
  input.value = task.text;
  li.querySelector(".task-row").replaceChild(input, textSpan);
  input.focus();

  function saveEdit() {
    const val = input.value.trim();
    if (!val) {
      alert("Task cannot be empty");
      return;
    }
    task.text = val;
    saveTasks();
    renderTasks();
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") renderTasks();
  });
  input.addEventListener("blur", saveEdit);
}

function renderTasks() {
  taskList.innerHTML = "";
  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });
  filteredTasks.forEach((task) =>
    taskList.appendChild(createTaskElement(task))
  );
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    errorMsg.textContent = "Please enter a task.";
    return;
  }
  errorMsg.textContent = "";
  tasks.push({ id: Date.now(), text, completed: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();
