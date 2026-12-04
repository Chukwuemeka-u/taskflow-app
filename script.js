// Select HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasksDisplay = document.getElementById("totalTasks");
const pendingTasksDisplay = document.getElementById("pendingTasks");
const completedTasksDisplay = document.getElementById("completedTasks");

// Store tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateTaskStats() {
    totalTasksDisplay.textContent = tasks.length;

    const pending = tasks.filter(function(task) {
        return task.completed === false;
    }).length;

    const completed = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    pendingTasksDisplay.textContent = pending;
    completedTasksDisplay.textContent = completed;
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";
    updateTaskStats();
    
    if (tasks.length === 0) {
    taskList.innerHTML = "<li class='empty-message'>No tasks yet. Add a task to get started!</li>";
    return;
}

    const filteredTasks = tasks.filter(function(task) {
    if (currentFilter === "pending") {
        return task.completed === false;
    }

    if (currentFilter === "completed") {
        return task.completed === true;
    }

    return true;
});

filteredTasks.forEach(function(task) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.checked = task.completed;

const span = document.createElement("span");
span.textContent = task.title;

if (task.completed) {
    span.classList.add("completed");
}

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const editButton = document.createElement("button");
editButton.textContent = "Edit";

editButton.addEventListener("click", function() {
    const updatedTitle = prompt("Edit your task:", task.title);

    if (updatedTitle !== null && updatedTitle.trim() !== "") {
        task.title = updatedTitle.trim();
        saveTasks();
        displayTasks();
    }
});
        const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", function() {
    tasks = tasks.filter(function(item) {
        return item.id !== task.id;
    });
    saveTasks();
    displayTasks();
});

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

// Add a new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const task = taskInput.value.trim();

    if (task === "") {
        return;
    }

    const newTask = {
    id: Date.now(),
    title: task,
    completed: false
};

tasks.push(newTask);
saveTasks();

    displayTasks();

    taskInput.value = "";
});
const filterButtons = document.querySelectorAll(".task-filters button");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active-filter");
        });

        button.classList.add("active-filter");

        displayTasks();
    });
});
displayTasks();
