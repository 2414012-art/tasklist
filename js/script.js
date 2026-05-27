document.addEventListener ('DOMContentLoaded', () => {
    const taskInput = document.getElementById("taskInput");
    const categorySelect = document.getElementById("categorySelect");
    const dueDateInput =  document.getElementById("dueDateInput");
    const addTaskButton = document.getElementById("addTask");
    const taskList = document.getElementById("taskList");
    const searchInput = document.getElementById("searchInput");
    const filterSelect = document.getElementById("filterSelect");
    const statisticsDiv = document.getElementById("statistics");

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    flatpickr(dueDateInput, {
            dateFormat: "Y-m-d",
            minDate: "today"
        });

    function saveTasks() {
        
        //valida que el campo de taskInput no esté vacío
        if ( taskInput.value === "" || categorySelect.value === "" || dueDateInput.value === "" ) {
            alert("Por favor, llene todos los campos");
            return false;
        }

        localStorage.setItem('tasks', JSON.stringify(tasks));
        return true;
        
    };

    function createTaskElement (task) {
        let newTask = document.createElement("li");//crea elementos de lista

        let taskElement = document.createElement("span");

        taskElement.textContent = task.text + " " + task.category + " " + task.date ;
        
        let btnDelete = document.createElement("button"); //boton eliminar
        btnDelete.textContent = "Eliminar";
        btnDelete.classList.add("btn","btn-danger"); 
        btnDelete.onclick = function() { 
            let index= tasks.indexOf(task);
            tasks.splice(index, 1);

            localStorage.setItem('tasks', JSON.stringify(tasks));
            renderTask();
            updateStatistics();
        }
        //boton completar
        let btnComplete = document.createElement("button");
        btnComplete.textContent = "Completar";
        btnComplete.classList.add("btn", "btn-success"); 

        newTask.appendChild(taskElement);
        newTask.appendChild(btnDelete);
        newTask.appendChild(btnComplete);
        taskList.appendChild(newTask);

    };

    function addTask () {

        let totalTasks = {
        text: taskInput.value,
        category: categorySelect.value,
        date: dueDateInput.value
        }

        tasks.push(totalTasks);
        //validar que los campos de la tarea son válidos
        let validInputs = saveTasks(); // guarda true o false
        
        if (validInputs === false) {
            tasks.pop();
            return; // se detiene si no es válido
        };

        taskInput.value      = "";
        categorySelect.value = "";
        dueDateInput.value   = "";

        renderTask();
        updateStatistics();
    };
    
    addTaskButton.addEventListener('click', addTask);

    

    function renderTask () {
        taskList.innerHTML = ""; //  limpiar el cuadro de texto

        let searchText = searchInput.value.toLowerCase();
 
        for (let i = 0; i < tasks.length; i++) {
            let task = tasks[i];
 
            // Búsqueda
            if (searchText !== "" && !task.text.toLowerCase().includes(searchText)) {
                continue;
            }
 
            createTaskElement(task, i);
        
        }
    };

    function updateStatistics () {
        let totalTasks = tasks.length;
        //contador de estadísticas
        statisticsDiv.textContent = "Total: " + totalTasks + " " + "Activas: " + totalTasks;
    };

    searchInput.addEventListener('input', function() {
        renderTask();
    });

    renderTask();
    updateStatistics();
    
});





