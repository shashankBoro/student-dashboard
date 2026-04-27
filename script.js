// Tab switching
function openTab(tabName) {
    let tabs = document.querySelectorAll(".tab-content");
    let buttons = document.querySelectorAll(".tabs button");

    tabs.forEach(tab => tab.classList.remove("active-tab"));
    buttons.forEach(btn => btn.classList.remove("active"));

    document.getElementById(tabName).classList.add("active-tab");
    event.target.classList.add("active");
}

// Task Management
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <span onclick="toggleTask(${index})" class="${task.completed ? 'completed' : ''}">
                ${task.name}
            </span>
            <button onclick="deleteTask(${index})">❌</button>
        `;

        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value.trim() === "") return;

    tasks.push({ name: input.value, completed: false });
    input.value = "";

    saveTasks();
    displayTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

// Notes System
function saveNote() {
    let note = document.getElementById("noteInput").value;
    localStorage.setItem("note", note);
    document.getElementById("savedNote").innerText = note;
}

function loadNote() {
    let note = localStorage.getItem("note");
    if (note) {
        document.getElementById("savedNote").innerText = note;
    }
}

// Initialize
displayTasks();
loadNote();