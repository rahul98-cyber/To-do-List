
const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const countEl = document.getElementById("count");
const filtersEl = document.getElementById("filters");
const clearCompletedBtn = document.getElementById("clear-completed");

const totalCountEl = document.getElementById("total-count");
const completedCountEl = document.getElementById("completed-count");
const remainingCountEl = document.getElementById("remaining-count");
const progressBar = document.getElementById("progress-bar");
const progressPercent = document.getElementById("progress-percent");

let tasks = [];
let currentFilter = "all";
let nextTaskId = 1;

// Load saved tasks
try {
  const savedTasks = JSON.parse(localStorage.getItem("focusflow-tasks") || "[]");

  if (Array.isArray(savedTasks)) {
    tasks = savedTasks.filter(task =>
      task &&
      Number.isInteger(task.id) &&
      typeof task.text === "string" &&
      typeof task.done === "boolean"
    );
  }
} catch (error) {
  tasks = [];
}

nextTaskId = tasks.reduce((max, task) =>
  Math.max(max, task.id), 0
) + 1;

// Save tasks
function save() {
  localStorage.setItem("focusflow-tasks", JSON.stringify(tasks));
}

// Render app
function render() {
  const completedCount = tasks.filter(task => task.done).length;
  const remainingCount = tasks.length - completedCount;

  totalCountEl.textContent = tasks.length;
  completedCountEl.textContent = completedCount;
  remainingCountEl.textContent = remainingCount;

  const percentage = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  progressBar.style.width = percentage + "%";
  progressPercent.textContent = percentage + "%";

  countEl.textContent =
    `${remainingCount} ${remainingCount === 1 ? "task" : "tasks"} left`;

  clearCompletedBtn.disabled = completedCount === 0;

  filtersEl.querySelectorAll(".filter-btn").forEach(btn => {
    const active = btn.dataset.filter === currentFilter;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  list.innerHTML = "";

  if (filteredTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";

    empty.textContent = tasks.length === 0
      ? "✦ Your workspace is clear! Add your first task."
      : "No tasks found in this filter.";

    list.appendChild(empty);
    return;
  }

  filteredTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = "task-item" + (task.done ? " done" : "");
    item.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.done;
    checkbox.dataset.action = "toggle";
    checkbox.setAttribute("aria-label", "Mark task completed");

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;
    text.dataset.action = "toggle";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.action = "delete";
    deleteBtn.setAttribute("aria-label", "Delete task");

    item.append(checkbox, text, deleteBtn);
    list.appendChild(item);
  });
}

// Add task
form.addEventListener("submit", event => {
  event.preventDefault();

  const text = input.value.trim();

  if (!text) return;

  tasks.push({
    id: nextTaskId++,
    text,
    done: false
  });

  input.value = "";
  save();
  render();
  input.focus();
});

// Toggle or delete tasks
list.addEventListener("click", event => {
  const target = event.target.closest("[data-action]");
  if (!target) return;

  const item = target.closest("li[data-id]");
  if (!item) return;

  const id = Number(item.dataset.id);

  if (target.dataset.action === "delete") {
    tasks = tasks.filter(task => task.id !== id);
  } else if (target.dataset.action === "toggle") {
    tasks = tasks.map(task =>
      task.id === id
        ? { ...task, done: !task.done }
        : task
    );
  } else {
    return;
  }

  save();
  render();
});

// Filters
filtersEl.addEventListener("click", event => {
  const btn = event.target.closest("[data-filter]");
  if (!btn) return;

  currentFilter = btn.dataset.filter;
  render();
});

// Clear completed tasks
clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  save();
  render();
});

// Initial render
render();
