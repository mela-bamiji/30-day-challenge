//========== CHUNK 1: State, DOM References & Pure Functions ==========//
// Application state: array of task objects {id, text, completed}
let tasks = [];

// DOM element references
const todoForm = document.querySelector("#todo-form");
const taskInput = document.querySelector("#task-input");
const errorMessage = document.querySelector("#error-message");
const taskList = document.querySelector("#task-list");
const taskCounter = document.querySelector("#task-counter");

// Validates raw input and returns an object with {valid, value, error}
function validateTaskInput(rawText) {
    const trimmed = rawText.trim();

    if (trimmed === "") {
        return { valid: false, value: "", error: "Please enter a task before adding."};
    }

    return {valid: true, value: trimmed, error: ""};
}

// Counts how many tasks are not yet completed using a loop
function countRemainingTasks(taskArray) {
    let remaining = 0;

    for (const task of taskArray) {
        if (!task.completed) {
            remaining += 1;
        }
    }

    return remaining;
}

//========== CHUNK 2: Rendering & Events ==========//
// Renders the tasks array into the <ul> and updates the counter
function renderTasks() {
    taskList.textContent = "";

    tasks.forEach((task) => {
        const item = document.createElement("li");
        item.className = task.completed ? "task-item completed" : "task-item";

        const textSpan = document.createElement("span");
        textSpan.className = "task-text";
        textSpan.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.className = "btn-done";
        doneBtn.textContent = task.completed ? "Undo" : "Done";
        doneBtn.addEventListener("click", () => toggleTask(task.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        actions.append(doneBtn, deleteBtn);
        item.append(textSpan, actions);
        taskList.appendChild(item);
    });

    const remaining = countRemainingTasks(tasks);
    taskCounter.textContent = remaining === 1 ? "1 task left" : `${remaining} tasks left`;
}

// Toggles a task's completed state by ID
function toggleTask(taskID) {
    tasks = tasks.map((task) => {
        if (task.id === taskID) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    renderTasks();
}

// Removes a task by id
function deleteTask(taskID) {
    tasks = tasks.filter((task) => task.id !== taskID);
    renderTasks();
}

// Handle form submission with validation and preventDefault()
todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const check = validateTaskInput(taskInput.value);
    if (!check.valid) {
        errorMessage.textContent = check.error;
        taskInput.focus();
        return;
    }

    errorMessage.textContent = "";
    tasks.push ({
        id: Date.now(),
        text: check.value,
        completed: false,
    });

    taskInput.value = "";
    renderTasks();
});

// Initial render
renderTasks();