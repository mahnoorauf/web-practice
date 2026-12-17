//Question: Create a webpage that
//  allows the user to enter a task,.
//  add it to a list, 
// and remove individual tasks using a delete button. 
// Empty tasks should not be added.

const addButton = document.getElementById("add")
const list = document.getElementById("list"); 
const input = document.getElementById("task"); 
const delButton = document.getElementById("delete");

function addTask(){
    //input content is accessed by value
    if(input.value.trim()===null){
        console.log("please enter task"); 
        return; 
    }
    //add task
    const li = document.createElement("li"); 
    li.textContent = input.value; 
    list.append(li)

    //delete task button 
    const del = document.createElement("delete"); 
    del.textContent ="delete"; 
    del.addEventListener("click", ()=>{
        li.remove(); 
    })

    //attach button to the task 
    li.appendChild(del); 
    list.appendChild(list); 

}
addButton.addEventListener("click", addTask);
delButton.addEventListener("click", deleteTask); 


