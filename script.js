// Select HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Store tasks
let tasks = [
    {
        id: 1,
        title: "Learn JavaScript",
        completed: false
    },
    {
        id: 2,
        title: "Build a website",
        completed: true
    }
];

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
        });

        const span = document.createElement("span");
        span.textContent = task.title;
        const editButton = document.createElement("button");
editButton.textContent = "Edit";

editButton.addEventListener("click", function() {
    const updatedTitle = prompt("Edit your task:", task.title);

    if (updatedTitle !== null && updatedTitle.trim() !== "") {
        task.title = updatedTitle.trim();
        displayTasks();
    }
});
        const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", function() {
    tasks = tasks.filter(function(item) {
        return item.id !== task.id;
    });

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

    displayTasks();

    taskInput.value = "";
});
