type Todo = {
    id: number;
    text: string;
    deadline: string;
    completed: boolean;
};

let todos: Todo[] = [];

const input = document.getElementById("todo-input") as HTMLInputElement;
const dateInput = document.getElementById("todo-deadline") as HTMLInputElement;
const addBtn = document.getElementById("add-btn") as HTMLButtonElement;
const todoList = document.getElementById("todo-list") as HTMLUListElement;
const themeBtn = document.getElementById("theme-btn") as HTMLButtonElement;

// Render
function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo-item";
        if (todo.completed) li.classList.add("completed");

        const left = document.createElement("div");

        const text = document.createElement("div");
        text.className = "todo-text";
        text.textContent = todo.text;

        const date = document.createElement("div");
        date.className = "todo-deadline";
        date.textContent = "Tenggat: " + todo.deadline;

        left.appendChild(text);
        left.appendChild(date);

        const btnGroup = document.createElement("div");
        btnGroup.className = "action-btns";

        const doneBtn = document.createElement("button");
        doneBtn.className = "done-btn";
        doneBtn.textContent = todo.completed ? "↺ Belum" : "✓ Selesai";
        doneBtn.onclick = () => toggleDone(todo.id);

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTodo(todo.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Hapus";
        deleteBtn.onclick = () => deleteTodo(todo.id);

        btnGroup.appendChild(doneBtn);
        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(deleteBtn);

        li.appendChild(left);
        li.appendChild(btnGroup);

        todoList.appendChild(li);
    });
}

function addTodo() {
    if (input.value.trim() === "" || dateInput.value === "") {
        alert("Isi teks dan tanggal!");
        return;
    }

    const newTodo: Todo = {
        id: Date.now(),
        text: input.value,
        deadline: dateInput.value,
        completed: false
    };

    todos.push(newTodo);
    input.value = "";
    dateInput.value = "";
    renderTodos();
}

function editTodo(id: number) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    const newText = prompt("Edit tugas:", todo.text);
    if (!newText) return;

    const newDeadline = prompt("Edit tenggat (YYYY-MM-DD):", todo.deadline);
    if (!newDeadline) return;

    todo.text = newText;
    todo.deadline = newDeadline;

    renderTodos();
}

function toggleDone(id: number) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    todo.completed = !todo.completed;
    renderTodos();
}

function deleteTodo(id: number) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
}

themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
    themeBtn.textContent = 
        document.body.classList.contains("dark") 
        ? "☀️ Light Mode" 
        : "🌙 Dark Mode";
};

addBtn.addEventListener("click", addTodo);
