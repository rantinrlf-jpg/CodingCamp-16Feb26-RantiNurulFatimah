const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskTable = document.getElementById("taskTable");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const filterBtn = document.getElementById("filterBtn");
const taskCounter = document.getElementById("taskCounter");
const progressBar = document.getElementById("progressBar");
const toast = document.getElementById("toast");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let showCompletedOnly = false;

/* SAVE */
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* TOAST */
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}

/* UPDATE COUNTER & PROGRESS */
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;

    taskCounter.textContent = `${total} Tasks`;
    progressBar.style.width = total === 0 ? "0%" : `${(completed/total)*100}%`;
}

/* ADD TASK */
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const date = dateInput.value;

    if (!text || !date) {
        showToast("Please fill all fields!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        date,
        completed: false
    });

    save();
    render();
    showToast("Task added!");
    taskInput.value = "";
    dateInput.value = "";
});

/* RENDER */
function render() {
    taskTable.innerHTML = "";

    tasks.sort((a,b)=> new Date(a.date) - new Date(b.date));

    let filtered = showCompletedOnly
        ? tasks.filter(t=>t.completed)
        : tasks;

    if(filtered.length===0){
        taskTable.innerHTML = `<tr><td colspan="4">No task found</td></tr>`;
        updateStats();
        return;
    }

    filtered.forEach(task=>{
        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="${task.completed?'completed':''}">${task.text}</td>
            <td>${task.date}</td>
            <td>${task.completed?'Completed':'Pending'}</td>
            <td>
                <button onclick="toggle(${task.id})">✔</button>
                <button onclick="removeTask(${task.id})">✖</button>
            </td>
        `;
        taskTable.appendChild(row);
    });

    updateStats();
}

/* TOGGLE */
function toggle(id){
    tasks = tasks.map(t=> t.id===id ? {...t, completed:!t.completed} : t);
    save();
    render();
}

/* DELETE */
function removeTask(id){
    tasks = tasks.filter(t=>t.id!==id);
    save();
    render();
    showToast("Task deleted!");
}

/* DELETE ALL */
deleteAllBtn.addEventListener("click", ()=>{
    tasks=[];
    save();
    render();
});

/* FILTER */
filterBtn.addEventListener("click", ()=>{
    showCompletedOnly=!showCompletedOnly;
    render();
});

/* THEME */
themeToggle.addEventListener("click", ()=>{
    document.body.classList.toggle("light");
});

/* INIT */
render();