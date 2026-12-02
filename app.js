  clearCompletedBtn.disabled = completedCount === 0;

  filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
    const isActive = btn.dataset.filter === currentFilter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });


form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ id: nextId(), text, done: false });
  input.value = "";
  input.focus();
  save();
  render();
});

list.addEventListener("click", (e) => {
  const actionTarget = e.target.closest("[data-action]");
  if (!actionTarget) return;

  const item = actionTarget.closest("li[data-id]");
  if (!item) return;

  const id = Number(item.dataset.id);
  const action = actionTarget.dataset.action;

  if (action === "delete") {
    tasks = tasks.filter((t) => t.id !== id);
  } else if (action === "toggle") {
    tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  } else {
    return;
  }

  save();
  render();
});

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;

  currentFilter = btn.dataset.filter;
  render();
});

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  save();
  render();
});

render();