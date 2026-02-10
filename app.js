(function () {
  "use strict";

  const STORAGE_KEY = "todos";

  let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  let currentFilter = "all";

  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");
  const footer = document.getElementById("todo-footer");
  const countEl = document.getElementById("todo-count");
  const clearBtn = document.getElementById("clear-completed");
  const filterBtns = document.querySelectorAll(".filter-btn");

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function filteredTodos() {
    if (currentFilter === "active") return todos.filter((t) => !t.done);
    if (currentFilter === "completed") return todos.filter((t) => t.done);
    return todos;
  }

  function render() {
    const visible = filteredTodos();
    list.innerHTML = "";

    if (todos.length === 0) {
      footer.classList.add("hidden");
      list.innerHTML = '<li class="empty-message">タスクがありません</li>';
      return;
    }

    if (visible.length === 0) {
      list.innerHTML =
        '<li class="empty-message">該当するタスクがありません</li>';
    }

    visible.forEach((todo) => {
      const li = document.createElement("li");
      li.className = "todo-item" + (todo.done ? " completed" : "");

      const checkbox = document.createElement("div");
      checkbox.className = "todo-checkbox";
      checkbox.addEventListener("click", () => toggle(todo.id));

      const text = document.createElement("span");
      text.className = "todo-text";
      text.textContent = todo.text;

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "btn-delete";
      deleteBtn.textContent = "削除";
      deleteBtn.addEventListener("click", () => remove(todo.id));

      li.append(checkbox, text, deleteBtn);
      list.appendChild(li);
    });

    const remaining = todos.filter((t) => !t.done).length;
    countEl.textContent = `残り ${remaining} 件`;
    footer.classList.remove("hidden");
    clearBtn.style.display = todos.some((t) => t.done) ? "" : "none";
  }

  function addTodo(text) {
    todos.push({ id: Date.now(), text, done: false });
    save();
    render();
  }

  function toggle(id) {
    const todo = todos.find((t) => t.id === id);
    if (todo) todo.done = !todo.done;
    save();
    render();
  }

  function remove(id) {
    todos = todos.filter((t) => t.id !== id);
    save();
    render();
  }

  function clearCompleted() {
    todos = todos.filter((t) => !t.done);
    save();
    render();
  }

  function setFilter(filter) {
    currentFilter = filter;
    filterBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    render();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTodo(text);
    input.value = "";
    input.focus();
  });

  clearBtn.addEventListener("click", clearCompleted);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  render();
})();
