
var taskInput = document.getElementById('taskInput');
var addBtn = document.getElementById('addBtn');
var taskList = document.getElementById('taskList');
var emptyState = document.getElementById('emptyState');

addBtn.addEventListener('click', function() {
    addTask();
});


taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    var taskText = taskInput.value;
    
    // Check if input is empty
    if (taskText.trim() === '') {
        alert('Please enter a task!');
        return;
    }
    
    var taskItem = document.createElement('li');
    taskItem.className = 'task-item';
    
    var taskSpan = document.createElement('span');
    taskSpan.className = 'task-text';
    taskSpan.textContent = taskText;
    
    var deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    
    deleteBtn.addEventListener('click', function() {
        deleteTask(taskItem);
    });
    
    taskItem.appendChild(taskSpan);
    taskItem.appendChild(deleteBtn);
    
    taskList.appendChild(taskItem);

    taskInput.value = '';
    taskInput.focus();
 
    updateEmptyState();
}

function deleteTask(taskItem) {
    taskItem.remove();
    updateEmptyState();
}

function updateEmptyState() {
    var tasks = taskList.getElementsByClassName('task-item');
    
    if (tasks.length === 0) {
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
    }
}

updateEmptyState();
