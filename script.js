const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = [];

taskForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    if (taskText) {
        addTask(taskText);
        taskInput.value = "";
    }
});

function addTask(text) {
    const task = {
        id: Date.now(),
        text: text,
        completed: false,
    };

    tasks.push(task); // <-- FIXED
    renderTasks();
}

<<<<<<< HEAD
=======
function deleteTask(id) {
    tasks = tasks.filter((task)=> task.id !== id);
    renderTasks();
}

>>>>>>> delete-feature
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.textContent = task.text;
        taskList.appendChild(li);
    });
}
