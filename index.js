const addTask = document.getElementById("add-task");
const taskContainer = document.getElementById("task-container");
const inputTask = document.getElementById("input-task");
 
let tasks = [];

addTask.addEventListener("click", function () {
    task = document.createElement("div");
    task.classList.add("task");

    tasks.push( inputTask.value);
    console.log(tasks);

    let taskList = document.createElement("li");
    taskList.innerText = `${inputTask.value}`;
    task.appendChild(taskList)


    let checkBtn = document.createElement("button");
     checkBtn.innerHTML=`<i class="fa-solid fa-check"></i>`
     checkBtn.classList.add("checkBtn")
     task.appendChild(checkBtn)

    let deleteBtn = document.createElement("button");
     deleteBtn.innerHTML=`<i class="fa-solid fa-trash-can"></i>`
     deleteBtn.classList.add("deleteBtn")
     task.appendChild(deleteBtn)

     if(inputTask.value===""){
        alert("Enter a task")
     }
     else{
        taskContainer.appendChild(task)
     }

    inputTask.value = "";
    
     checkBtn.addEventListener('click', function(){
        checkBtn.parentElement.style.textDecoration="line-through"
     })

     deleteBtn.addEventListener('click', function(e){
        let target=e.target;
        target.parentElement.parentElement.remove();
     })
});



