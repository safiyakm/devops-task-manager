
const API_URL = "/api/tasks";

// Load and display tasks
async function loadTasks() {
    const taskList = document.getElementById("taskList");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to retrieve tasks");
        }

        const tasks = await response.json();

        taskList.innerHTML = "";

        if (tasks.length === 0) {
            taskList.textContent = "No tasks available. Add a new task!";
            return;
        }

        tasks.forEach(task => {
            const taskItem = document.createElement("div");
            taskItem.className = "task-item";

            const taskInfo = document.createElement("div");
            taskInfo.className = "task-info";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;

            checkbox.addEventListener("change", () => {
                toggleTask(task.id);
            });

            const title = document.createElement("span");
            title.textContent = task.title;

            if (task.completed) {
                title.classList.add("completed");
            }

            taskInfo.appendChild(checkbox);
            taskInfo.appendChild(title);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteTask(task.id);
            });

            taskItem.appendChild(taskInfo);
            taskItem.appendChild(deleteButton);

            taskList.appendChild(taskItem);
        });

    } catch (error) {
        taskList.textContent = "Error connecting to backend. Please check the server.";
        console.error(error);
    }
}

// Add a new task
async function addTask() {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();

    if (!title) {
        alert("Please enter a task!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Unable to add task");
        }

        input.value = "";
        await loadTasks();

    } catch (error) {
        alert("Failed to add task. Check backend connection.");
        console.error(error);
    }
}

// Mark task as completed or incomplete
async function toggleTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PATCH"
        });

        if (!response.ok) {
            throw new Error("Unable to update task");
        }

        await loadTasks();

    } catch (error) {
        alert("Failed to update task.");
        console.error(error);
    }
}

// Delete a task
async function deleteTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        await loadTasks();

    } catch (error) {
        alert("Failed to delete task.");
        console.error(error);
    }
}

// Button click event
document.getElementById("addTaskBtn")
    .addEventListener("click", addTask);

// Allow Enter key to add tasks
document.getElementById("taskInput")
    .addEventListener("keypress", event => {
        if (event.key === "Enter") {
            addTask();
        }
    });

// Load tasks when the page opens
loadTasks();
