let tasks = [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const newTaskBtn = document.getElementById("newTask");
const progress = document.getElementById("progress");
const numbers = document.getElementById("numbers");


function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    updateTasksList();
    updateStats();
}


function updateTasksList() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const listItem = document.createElement("li");

        listItem.innerHTML = `
            <div class="taskItem">
                <div class="task">
                    <input
                        type="checkbox"
                        class="checkbox"
                        ${task.completed ? "checked" : ""}
                    >

                    <p class="${task.completed ? "completed" : ""}">
                        ${task.text}
                    </p>
                </div>

                <div class="icons">
                    <button onclick="editTask(${index})">✏️</button>
                    <button onclick="deleteTask(${index})">🗑️</button>
                </div>
            </div>
        `;

        listItem
            .querySelector(".checkbox")
            .addEventListener("change", () => {
                toggleTaskComplete(index);
            });

        taskList.appendChild(listItem);
    });
}


function toggleTaskComplete(index) {
    tasks[index].completed = !tasks[index].completed;

    updateTasksList();
    updateStats();
}


function deleteTask(index) {
    tasks.splice(index, 1);

    updateTasksList();
    updateStats();
}


function editTask(index) {
    const newText = prompt("Edit Task", tasks[index].text);

    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();

        updateTasksList();
    }
}


function updateStats() {
    const completedTasks = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;

    numbers.innerText = `${completedTasks} / ${totalTasks}`;

    const percentage =
        totalTasks === 0
            ? 0
            : (completedTasks / totalTasks) * 100;

    progress.style.width = `${percentage}%`;
}


newTaskBtn.addEventListener("click", function (e) {
    e.preventDefault();
    addTask();
});


taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        addTask();
    }
});