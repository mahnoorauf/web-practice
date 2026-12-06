const increment = document.getElementById("increment"); 
const decrement = document.getElementById("decrement"); 
const reset = document.getElementById("reset"); 
const button = document.getElementById("count");
let count = 0; 
//defining functions
function inc(){
    count++;
    button.textContent= count; 
}
function dec(){
    count--;  
    if(button.textContent>0){
        button.textContent= count;
    }
}
function res(){
    count = 0; 
    button.textContent = count; 
}
increment.addEventListener("click", inc); 
decrement.addEventListener("click", dec); 
reset.addEventListener("click", res); 
