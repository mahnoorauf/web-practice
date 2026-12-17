//Write JavaScript to display a countdown starting from 10 seconds. 
// When the timer reaches zero, display "Time's up!"

let count = 10; 
const timer = setInterval(()=>{
    console.log(count); 
    count--;
    if(count===0){
        console.log("Time's up!"); 
        clearInterval(); 
    } 
},1000)