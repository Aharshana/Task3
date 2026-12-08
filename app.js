"use strict";

// The supplied save/load helper uses the browser's localStorage.
const STORAGE_KEY = "practice-tasks";
const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const message = document.getElementById("message");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    // Accept both the starter pack's string format and this version's task objects.
    return saved
      .map((item) => {
        if (typeof item === "string") return { id: createId(), text: item, completed: false };
        if (item && typeof item.text === "string") {
          return {
            id: typeof item.id === "string" ? item.id : createId(),
            text: item.text,
            completed: Boolean(item.completed)
          };
        }
        return null;
      })
      .filter((item) => item && item.text.trim().length > 0);
  } catch (error) {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    showMessage("Could not save tasks. Check your browser storage settings.");
    return false;
  }
}

function createId() {
  return (typeof crypto !== "undefined" && crypto.randomUUID)
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function showMessage(text = "") {
  message.textContent = text;
}

function addTask(text) {
  tasks.push({ id: createId(), text, completed: false });
  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  save();
  render();
}

function toggleTask(id, completed) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed } : task
  );
  save();
  render();
}

function render() {
  list.replaceChildren();

  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  visibleTasks.forEach((task) => {
    const row = document.createElement("li");
    row.className = `task-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark "${task.text}" as ${task.completed ? "active" : "completed"}`);
    checkbox.addEventListener("change", () => toggleTask(task.id, checkbox.checked));

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", `Delete task: ${task.text}`);
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    row.append(checkbox, label, deleteButton);
    list.append(row);
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const percent = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  document.getElementById("task-count").textContent = String(tasks.length);
  document.getElementById("remaining-count").textContent =
    `${activeCount} ${activeCount === 1 ? "task" : "tasks"} left`;
  document.getElementById("progress-value").textContent = `${percent}%`;
  document.getElementById("progress-bar").style.width = `${percent}%`;
  document.getElementById("empty-state").hidden = visibleTasks.length > 0;

  const emptyTitle = document.getElementById("empty-title");
  const emptyCopy = document.getElementById("empty-copy");
  if (tasks.length === 0) {
    emptyTitle.textContent = "A fresh start";
    emptyCopy.textContent = "Your list is clear. Add a task above and take the first step.";
  } else if (visibleTasks.length === 0 && currentFilter === "active") {
    emptyTitle.textContent = "All caught up!";
    emptyCopy.textContent = "There are no active tasks. Enjoy the progress you've made.";
  } else {
    emptyTitle.textContent = "Nothing here yet";
    emptyCopy.textContent = "No completed tasks in this view.";
  }

  document.querySelectorAll(".filter-button").forEach((button) => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    showMessage("Please enter a task before adding it.");
    input.focus();
    return;
  }

  addTask(text);
  input.value = "";
  showMessage("Task added and saved.");
  input.focus();
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

document.getElementById("clear-completed").addEventListener("click", () => {
  const before = tasks.length;
  tasks = tasks.filter((task) => !task.completed);
  if (tasks.length !== before) {
    save();
    render();
    showMessage("Completed tasks cleared.");
  } else {
    showMessage("There are no completed tasks to clear.");
  }
});

// Initial render restores the tasks loaded from localStorage.
render();
