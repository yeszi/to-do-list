var todos = [];
var input = document.getElementById("todo-input");
var dateInput = document.getElementById("todo-deadline");
var addBtn = document.getElementById("add-btn");
var todoList = document.getElementById("todo-list");
var themeBtn = document.getElementById("theme-btn");
// Render
function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach(function (todo) {
        var li = document.createElement("li");
        li.className = "todo-item";
        if (todo.completed)
            li.classList.add("completed");
        var left = document.createElement("div");
        var text = document.createElement("div");
        text.className = "todo-text";
        text.textContent = todo.text;
        var date = document.createElement("div");
        date.className = "todo-deadline";
        date.textContent = "Tenggat: " + todo.deadline;
        left.appendChild(text);
        left.appendChild(date);
        var btnGroup = document.createElement("div");
        btnGroup.className = "action-btns";
        var doneBtn = document.createElement("button");
        doneBtn.className = "done-btn";
        doneBtn.textContent = todo.completed ? "↺ Belum" : "✓ Selesai";
        doneBtn.onclick = function () { return toggleDone(todo.id); };
        var editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";
        editBtn.onclick = function () { return editTodo(todo.id); };
        var deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Hapus";
        deleteBtn.onclick = function () { return deleteTodo(todo.id); };
        btnGroup.appendChild(doneBtn);
        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(deleteBtn);
        li.appendChild(left);
        li.appendChild(btnGroup);
        todoList.appendChild(li);
    });
}
// Tambah Todo
function addTodo() {
    if (input.value.trim() === "" || dateInput.value === "") {
        alert("Isi teks dan tanggal!");
        return;
    }
    var newTodo = {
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
// Edit Todo
function editTodo(id) {
    var todo = todos.find(function (t) { return t.id === id; });
    if (!todo)
        return;
    var newText = prompt("Edit tugas:", todo.text);
    if (!newText)
        return;
    var newDeadline = prompt("Edit tenggat (YYYY-MM-DD):", todo.deadline);
    if (!newDeadline)
        return;
    todo.text = newText;
    todo.deadline = newDeadline;
    renderTodos();
}
// Toggle selesai / belum
function toggleDone(id) {
    var todo = todos.find(function (t) { return t.id === id; });
    if (!todo)
        return;
    todo.completed = !todo.completed;
    renderTodos();
}
// Hapus
function deleteTodo(id) {
    todos = todos.filter(function (t) { return t.id !== id; });
    renderTodos();
}
// Ganti Tema
themeBtn.onclick = function () {
    document.body.classList.toggle("dark");
    themeBtn.textContent =
        document.body.classList.contains("dark")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
};
addBtn.addEventListener("click", addTodo);
