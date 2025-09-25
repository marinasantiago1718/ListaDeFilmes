document.addEventListener("DOMContentLoaded", function () {
    loadTasks();
});

let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");




function addTask() {
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Insira um nome de filme válido.");
        return;
    }

    let exists = Array.from(document.querySelectorAll("#taskList li span"))
                      .some(span => span.textContent.toLowerCase() === taskText.toLowerCase());
    if (exists) {
        alert("Este filme já foi adicionado!");
        return;
    }

    let li = document.createElement("li"); 
   

    let task = document.createElement("span"); 
    task.textContent = taskText;

    let ratingInput = document.createElement("input");
    ratingInput.type = "number";
    ratingInput.min = "1";
    ratingInput.max = "5";
    ratingInput.placeholder = "Nota";


    let deleteButton = document.createElement("button");
    deleteButton.textContent = "X";
    deleteButton.classList.add("delete-btn");

    task.addEventListener("click", function(){toggleTask(li);});

    deleteButton.addEventListener("click", function(e) {
    deleteTask(e, li);
});

    li.appendChild(task);
    li.appendChild(ratingInput);
    li.appendChild(deleteButton);
    taskList.appendChild(li);
    taskInput.value = "";
    
    saveTasks()
}

function toggleTask(li){
    li.classList.toggle("completed");
    saveTasks();
}

function deleteTask(event, li){
    event.stopPropagation();
    li.remove();
    saveTasks();
}

function saveTasks() {
    let tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").innerText.trim(),
            completed: li.classList.contains("completed"),
            rating: li.querySelector("input").value 
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = task.text;
        span.addEventListener("click", function(){ toggleTask(li); });

        let ratingInput = document.createElement("input");
        ratingInput.type = "number";
        ratingInput.min = "1";
        ratingInput.max = "5";
        ratingInput.placeholder = "Nota";
        ratingInput.value = task.rating || "";
        ratingInput.addEventListener("change", saveTasks);

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "X";
        deleteButton.classList.add("delete-btn");
        deleteButton.addEventListener("click", function(e){ deleteTask(e, li); });

        if(task.completed) li.classList.add("completed");

        li.appendChild(span);
        li.appendChild(ratingInput);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}









