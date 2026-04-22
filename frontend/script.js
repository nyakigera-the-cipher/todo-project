const API = 'http://127.0.0.1:5000';

// Load all tasks when page opens
async function loadTasks() {
    const response = await fetch(`${API}/tasks`);
    const tasks = await response.json();
    displayTasks(tasks);
}

// Display tasks on the page
function displayTasks(tasks) {
    const taskList = document.getElementById('taskList');

    if (tasks.length === 0) {
        taskList.innerHTML = '<p class="empty-msg">No tasks yet — add one above! ⚡</p>';
        return;
    }

    taskList.innerHTML = tasks.map(task => `
        <div class="task-item">
            <span class="task-title ${task.completed ? 'done' : ''}">
                ${task.completed ? '✅' : '⏳'} ${task.title}
            </span>
            <div class="task-actions">
                ${!task.completed ? 
                    `<button class="btn-complete" 
                        onclick="completeTask(${task.id})">
                        Done
                    </button>` : ''}
                <button class="btn-delete" 
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        </div>
    `).join('');
}

// Add new task
async function addTask() {
    const input = document.getElementById('taskInput');
    const title = input.value.trim();

    if (!title) {
        alert('Please enter a task!');
        return;
    }

    await fetch(`${API}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
    });

    input.value = '';
    loadTasks();
}

// Mark task as complete
async function completeTask(id) {
    await fetch(`${API}/tasks/${id}`, {
        method: 'PUT'
    });
    loadTasks();
}

// Delete a task
async function deleteTask(id) {
    await fetch(`${API}/tasks/${id}`, {
        method: 'DELETE'
    });
    loadTasks();
}

// Load tasks on startup
loadTasks();