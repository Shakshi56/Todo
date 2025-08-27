document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  let input = document.getElementById("taskInput");
  let dueDateInput = document.getElementById("dueDate");

  let taskText = input.value.trim();
  let dueDate = dueDateInput.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Current Date & Time
  let now = new Date();
  let dateTime = now.toLocaleString();

  let li = document.createElement("li");

  li.innerHTML = `
    <span class="task-text" onclick="toggleComplete(this)">${taskText}</span>
    <span class="task-date">Created: ${dateTime}</span>
    ${dueDate ? `<span class="task-due">Due: ${dueDate}</span>` : ""}
    <button class="delete-btn" onclick="deleteTask(this)">X</button>
  `;

  document.getElementById("taskList").appendChild(li);

  // Reset inputs
  input.value = "";
  dueDateInput.value = "";
}

function toggleComplete(taskSpan) {
  taskSpan.parentElement.classList.toggle("completed");
}

function deleteTask(btn) {
  btn.parentElement.remove();
}
