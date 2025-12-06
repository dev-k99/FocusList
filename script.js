(() => {
  const storageKey = "focuslist:tasks:v1";

  const state = {
    tasks: [],
    filter: "all",
  };

  const els = {
    form: document.getElementById("task-form"),
    input: document.getElementById("task-input"),
    list: document.getElementById("task-list"),
    filterButtons: Array.from(document.querySelectorAll(".segmented__btn")),
    count: document.getElementById("task-count"),
    toast: document.getElementById("toast"),
    completeAll: document.getElementById("complete-all"),
    clearCompleted: document.getElementById("clear-completed"),
  };

  const store = {
    load() {
      try {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (err) {
        console.warn("Could not read tasks", err);
        return [];
      }
    },
    save(tasks) {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    },
  };

  function createId() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return `task-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 7)}`;
  }

  function showToast(message) {
    els.toast.textContent = message;
    if (message) {
      setTimeout(() => {
        els.toast.textContent = "";
      }, 2200);
    }
  }

  function setFilter(filter) {
    state.filter = filter;
    els.filterButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === filter);
    });
    render();
  }

  function addTask(text) {
    const task = {
      id: createId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    state.tasks = [task, ...state.tasks];
    store.save(state.tasks);
    render();
    showToast("Task added");
  }

  function toggleTask(id, completed) {
    state.tasks = state.tasks.map((task) => (task.id === id ? { ...task, completed } : task));
    store.save(state.tasks);
    render();
  }

  function updateTaskText(id, text) {
    state.tasks = state.tasks.map((task) => (task.id === id ? { ...task, text } : task));
    store.save(state.tasks);
    render();
    showToast("Task updated");
  }

  function removeTask(id) {
    state.tasks = state.tasks.filter((task) => task.id !== id);
    store.save(state.tasks);
    render();
    showToast("Task removed");
  }

  function completeAll() {
    if (!state.tasks.length) return;
    const allDone = state.tasks.every((task) => task.completed);
    state.tasks = state.tasks.map((task) => ({ ...task, completed: !allDone }));
    store.save(state.tasks);
    render();
    showToast(allDone ? "Reset tasks" : "All tasks completed");
  }

  function clearCompleted() {
    const remaining = state.tasks.filter((task) => !task.completed);
    if (remaining.length === state.tasks.length) return;
    state.tasks = remaining;
    store.save(state.tasks);
    render();
    showToast("Cleared completed tasks");
  }

  function filteredTasks() {
    if (state.filter === "active") return state.tasks.filter((task) => !task.completed);
    if (state.filter === "completed") return state.tasks.filter((task) => task.completed);
    return state.tasks;
  }

  function renderCount() {
    const total = state.tasks.length;
    const done = state.tasks.filter((t) => t.completed).length;
    const active = total - done;
    els.count.textContent = `${active} active · ${done} completed · ${total} total`;
  }

  function handleEditStart(li) {
    li.classList.add("is-editing");
    const input = li.querySelector(".task-edit");
    if (!input) return;
    input.value = input.dataset.original || input.value;
    input.focus();
    input.select();
  }

  function handleEditCommit(li) {
    const input = li.querySelector(".task-edit");
    if (!input) return;
    const newValue = input.value.trim();
    const id = li.dataset.id;
    const original = input.dataset.original;
    li.classList.remove("is-editing");
    if (!newValue) {
      input.value = original;
      showToast("Task text kept");
      return;
    }
    if (newValue === original) return;
    input.dataset.original = newValue;
    updateTaskText(id, newValue);
  }

  function handleEditCancel(li) {
    li.classList.remove("is-editing");
    const input = li.querySelector(".task-edit");
    if (input && input.dataset.original) {
      input.value = input.dataset.original;
    }
  }

  function createTaskNode(task) {
    const li = document.createElement("li");
    li.className = `task${task.completed ? " is-done" : ""}`;
    li.dataset.id = task.id;

    const left = document.createElement("div");
    left.className = "task__left";

    const label = document.createElement("label");
    label.className = "checkbox";
    label.setAttribute("aria-label", `Mark ${task.text} as completed`);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "toggle";
    checkbox.checked = task.completed;

    const box = document.createElement("span");
    box.className = "custom-box";
    box.setAttribute("aria-hidden", "true");

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.text;

    label.append(checkbox, box, title);

    const editor = document.createElement("input");
    editor.type = "text";
    editor.className = "task-edit";
    editor.value = task.text;
    editor.dataset.original = task.text;
    editor.setAttribute("aria-label", `Edit task ${task.text}`);

    left.append(label, editor);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn ghost edit-btn";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("aria-label", `Edit ${task.text}`);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn ghost delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", `Delete ${task.text}`);

    actions.append(editBtn, deleteBtn);

    li.append(left, actions);
    return li;
  }

  function render() {
    const tasks = filteredTasks();
    els.list.innerHTML = "";

    if (!tasks.length) {
      const empty = document.createElement("li");
      empty.className = "task empty";
      empty.innerHTML = '<span class="muted">No tasks here yet — add your first one!</span>';
      els.list.append(empty);
    } else {
      tasks.forEach((task) => {
        els.list.append(createTaskNode(task));
      });
    }

    renderCount();
  }

  function bindEvents() {
    els.form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = els.input.value.trim();
      if (!value) return;
      addTask(value);
      els.input.value = "";
      els.input.focus();
    });

    els.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => setFilter(btn.dataset.filter));
    });

    els.completeAll.addEventListener("click", completeAll);
    els.clearCompleted.addEventListener("click", clearCompleted);

    els.list.addEventListener("change", (event) => {
      const checkbox = event.target;
      if (!(checkbox instanceof HTMLInputElement) || !checkbox.classList.contains("toggle")) return;
      const li = checkbox.closest(".task");
      if (!li) return;
      toggleTask(li.dataset.id, checkbox.checked);
    });

    els.list.addEventListener("click", (event) => {
      const target = event.target;
      const li = target.closest(".task");
      if (!li) return;
      if (target.classList.contains("delete-btn")) {
        removeTask(li.dataset.id);
      }
      if (target.classList.contains("edit-btn")) {
        handleEditStart(li);
      }
    });

    els.list.addEventListener("keydown", (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.classList.contains("task-edit")) return;
      if (event.key === "Enter") {
        event.preventDefault();
        handleEditCommit(input.closest(".task"));
      }
      if (event.key === "Escape") {
        handleEditCancel(input.closest(".task"));
      }
    });

    els.list.addEventListener("blur", (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.classList.contains("task-edit")) return;
      handleEditCommit(input.closest(".task"));
    }, true);
  }

  function hydrate() {
    state.tasks = store.load();
    render();
  }

  hydrate();
  bindEvents();
})(); 

