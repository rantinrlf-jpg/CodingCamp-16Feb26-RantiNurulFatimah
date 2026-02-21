const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskTable = document.getElementById("taskTable");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const filterBtn = document.getElementById("filterBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let showCompletedOnly = false;

/* ===============================
   SAVE TO LOCAL STORAGE
================================ */
function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ===============================
   ADD TASK
================================ */
addBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (taskText === "" || taskDate === "") {
        alert("Task and Date must be filled!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        date: taskDate,
        completed: false
    };

    tasks.push(task);

    saveToLocalStorage();
    renderTasks();

    taskInput.value = "";
    dateInput.value = "";
});

/* ===============================
   RENDER TASKS
================================ */
function renderTasks() {

    taskTable.innerHTML = "";

    // SORT BY DATE (TERDEKAT DULU)
    tasks.sort((a, b) => new Date(a.date) - new Date(b.date));

    let filteredTasks = showCompletedOnly
        ? tasks.filter(task => task.completed)
        : tasks;

    if (filteredTasks.length === 0) {
        taskTable.innerHTML = `
            <tr>
                <td colspan="4">No task found</td>
            </tr>
        `;
        return;
    }

    filteredTasks.forEach(task => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </td>
            <td>${task.date}</td>
            <td>${task.completed ? "Completed" : "Pending"}</td>
            <td>
                <button onclick="toggleTask(${task.id})">✔</button>
                <button onclick="deleteTask(${task.id})">X</button>
            </td>
        `;

        taskTable.appendChild(row);
    });
}

/* ===============================
   TOGGLE COMPLETE
================================ */
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveToLocalStorage();
    renderTasks();
}

/* ===============================
   DELETE TASK
================================ */
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveToLocalStorage();
    renderTasks();
}

/* ===============================
   DELETE ALL
================================ */
deleteAllBtn.addEventListener("click", function () {
    tasks = [];
    saveToLocalStorage();
    renderTasks();
});

/* ===============================
   FILTER COMPLETED
================================ */
filterBtn.addEventListener("click", function () {
    showCompletedOnly = !showCompletedOnly;
    renderTasks();
});

/* ===============================
   LOAD SAAT PERTAMA DIBUKA
================================ */
renderTasks();