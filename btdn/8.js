
let tasks = [
    { id: Date.now(), title: "Code projects", completed: false },
    { id: Date.now() + 1, title: "Do homework", completed: false }
];

const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement('li');

        li.innerHTML = `
            <span class="task-text ${task.completed ? 'completed' : ''}" 
                  onclick="toggleStatus(${task.id})">
                ${task.title}
            </span>
            <button onclick="editTask(${task.id})">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    const title = taskInput.value.trim();
    if (title === "") return alert("Vui lòng nhập tên công việc!");

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    taskInput.value = "";
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newTitle = prompt("Chỉnh sửa công việc:", task.title);

    if (newTitle !== null && newTitle.trim() !== "") {
        task.title = newTitle.trim();
        renderTasks();
    }
}


function toggleStatus(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
    }
}

renderTasks();