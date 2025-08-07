<!-- Include this HTML snippet -->
<input type="text" id="input" placeholder="Enter a task" />
<button onclick="AddTask()">Add Task</button>
<div id="task-container"></div>

<script>
function AddTask() {
  const inputField = document.getElementById('input');
  const input = inputField.value.trim();

  if (input === '') {
    alert('Please enter a task.');
    return;
  }

  const container = document.getElementById('task-container');
  const taskDiv = document.createElement('div');
  taskDiv.classList.add('ind-task');

  const taskText = document.createElement('p');
  taskText.textContent = input;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', DeleteTask);

  taskDiv.appendChild(taskText);
  taskDiv.appendChild(deleteBtn);
  container.appendChild(taskDiv);

  inputField.value = '';
}

function DeleteTask(event) {
  event.target.parentElement.remove();
}
</script>
