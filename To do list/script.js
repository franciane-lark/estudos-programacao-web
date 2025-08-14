function addTask() {
  const taskInput = document.getElementById('newTask');
  const taskText = taskInput.value.trim();

  if (taskText !== '') {
    const taskList = document.getElementById('taskList');
    const taskItem = document.createElement('li');

    // Adiciona o texto da tarefa
    taskItem.textContent = taskText;

    // Adiciona o botão de concluir
    const doneButton = document.createElement('button');
    doneButton.textContent = 'Concluir';
    doneButton.onclick = () => toggleDone(taskItem);

    // Adiciona o botão de excluir
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Excluir';
    deleteButton.onclick = () => deleteTask(taskItem);

    taskItem.appendChild(doneButton);
    taskItem.appendChild(deleteButton);

    taskList.appendChild(taskItem);

    // Limpa o campo de input após adicionar
    taskInput.value = '';
  }
}

function toggleDone(taskItem) {
  taskItem.classList.toggle('done');
}

function deleteTask(taskItem) {
  taskItem.remove();
}
