
// GET HTML ELEMENTS
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const themeToggle = document.getElementById("theme-toggle");
const clearCompleted = document.getElementById("clear-completed");
const filterBar = document.getElementById("filter-bar");

// APPLICATION STATE
let tasks = [];

try {
    tasks = JSON.parse(
        localStorage.getItem("focusboard_tasks")
    ) || [];
} catch {
    tasks = [];
}

let currentFilter = "all";

// SAVE TASKS
function saveTasks() {
    localStorage.setItem(
        "focusboard_tasks",
        JSON.stringify(tasks)
    );
}

// UPDATE COUNTER
function updateCounter() {
    const left = tasks.filter(task => !task.completed).length;

    taskCounter.textContent =
        `${left} ${left === 1 ? "task" : "tasks"} remaining`;
}

// FILTER TASKS
function getFilteredTasks() {
    if (currentFilter === "active") {
        return tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        return tasks.filter(task => task.completed);
    }

    return tasks;
}

// RENDER TASKS
function renderTasks() {
    taskList.replaceChildren();

    const filteredTasks = getFilteredTasks();

    if (filteredTasks.length === 0) {
        const message = document.createElement("li");
        message.className = "empty-message";

        message.textContent = "No tasks found. Add a new task!";

        taskList.appendChild(message);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = `task-item priority-${task.priority}`;

        if (task.completed) {
            li.classList.add("completed");
        }

        // TASK CONTENT
        const content = document.createElement("div");
        content.className = "task-content";

        // CHECKBOX
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            tasks = tasks.map(t =>
                t.id === task.id
                    ? { ...t, completed: checkbox.checked }
                    : t
            );

            saveTasks();
            renderTasks();
        });

        // TASK TEXT
        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        // DOUBLE CLICK TO EDIT
        span.addEventListener("dblclick", () => {
            editTask(span, task);
        });

        content.append(checkbox, span);

        // PRIORITY BADGE
        const badge = document.createElement("span");
        badge.className = `priority-badge badge-${task.priority}`;
        badge.textContent = task.priority;

        // DELETE BUTTON
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.type = "button";
        deleteBtn.textContent = "×";
        deleteBtn.setAttribute("aria-label", "Delete task");

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();
            renderTasks();
        });

        li.append(content, badge, deleteBtn);

        taskList.appendChild(li);
    });

    updateCounter();
}

// EDIT TASK
function editTask(span, task) {

    const input = document.createElement("input");

    input.type = "text";
    input.className = "edit-input";
    input.value = task.text;

    span.replaceWith(input);

    input.focus();
    input.select();

    let editing = true;

    function finishEdit(save) {
        if (!editing) return;

        editing = false;

        const newText = input.value.trim();

        if (save && newText !== "") {
            tasks = tasks.map(t =>
                t.id === task.id
                    ? { ...t, text: newText }
                    : t
            );

            saveTasks();
        }

        renderTasks();
    }

    // ENTER TO SAVE
    input.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            finishEdit(true);
        }

        // ESCAPE TO CANCEL
        if (event.key === "Escape") {
            finishEdit(false);
        }
    });

    // BLUR TO SAVE
    input.addEventListener("blur", () => {
        finishEdit(true);
    });
}

// ADD NEW TASK
taskForm.addEventListener("submit", event => {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") return;

    const task = {
        id: Date.now(),
        text: text,
        priority: prioritySelect.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskForm.reset();
    prioritySelect.value = "medium";

    renderTasks();

    taskInput.focus();
});

// FILTER BUTTONS
filterBar.addEventListener("click", event => {

    const button = event.target.closest(".filter-btn");

    if (!button) return;

    currentFilter = button.dataset.filter;

    // UPDATE ACTIVE BUTTON
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    renderTasks();
});

// CLEAR COMPLETED TASKS
clearCompleted.addEventListener("click", () => {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();
});

// THEME SWITCHER
function updateThemeButton() {
    if (document.body.classList.contains("dark-theme")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
}

// LOAD SAVED THEME
const savedTheme = localStorage.getItem("focusboard_theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

updateThemeButton();

// TOGGLE THEME
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    const theme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";

    localStorage.setItem("focusboard_theme", theme);

    updateThemeButton();
});

// INITIAL RENDER
renderTasks();
