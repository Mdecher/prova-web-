function addtask(){
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Digite uma nova tarefa");
        return;

    }

   const taskList = document.getElementById('tasklist');

    const li = document.createElement('li');
     li.textContent = taskText;

    li.addEventListener('click', function () {
        li.classList.toggle('completed');

    });

    const deletBtn = document.createElement('button');
    deletBtn.textContent = "x";
    deletBtn.addEventListener('click', function ( e ){
        e.stopPropagation();
        taskList.removeChild(li);

    });
    li.appendChild(deletBtn);
    taskList.appendChild(li);

    taskInput.value = "";
}
function atualizarLista(){
    const tasks = document.querySelectorLista('#taskList li');
    tasks.forEach(tasks => {
        tasks.style.display = task.classList.contains('completed') ? 'none': 'flex';
    });
}
function atualizarLista(){
    const tasks = document.querySelectorLista('#taskList li');
    task.forEach(task => {
        task.style. display = task.classList.contains('completed') ? 'none' : 'flex';
    });
}

function atualizarLista(){
    const tasks = document.querySelectorLista('#tasklist li');
    tasks.forEach(task => {
        task.style.display = taks.classList.contains('completed')? 'none' : 'flex';
    });
}

function limparConcluidas(){
    const taks = document.querySelectorLista('#taksList li.completed');
    taks.forEach(task => taks.remover());
}


