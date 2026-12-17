const questions = [
    "What is HTML?",
    "What is CSS?",
    "What is JavaScript?",
    "What is DOM?",
    "What is React?"
];

const answers = ["", "", "", "", ""];

let currentIndex = 0;
let seconds = 300;
let minutes = 5; 

// Write your code here

//1. Display questions by editing textcontent of h3 tag 
const quesTag = document.getElementById("question"); 
function displayQuestion(){
    //increase currentIndex when Next or Prev button is pressed
    quesTag.textContent = questions[currentIndex]; 
    displayAnswer(currentIndex); 
}

//Display answers 
const ansTag = document.getElementById("answer"); 
function saveAnswer(){
    //first store the user ans in the ans array 
    answers[currentIndex] = ansTag.value; 
}
function displayAnswer(){
    ansTag.value = answers[currentIndex]; 
}
//Add eventListener 
ansTag.addEventListener("input", saveAnswer); 

//Prev and Next Buttons
const prevbtn = document.getElementById("prev"); 
const nextbtn = document.getElementById("next"); 

function prevButton(){
    if(currentIndex>0){
    currentIndex--; 
    displayQuestion(); 
    }
}
function nextButton(){
    if(currentIndex<questions.length-1){
    currentIndex++; 
    displayQuestion(); 
}
}
prevbtn.addEventListener("click", prevButton)
nextbtn.addEventListener("click", nextButton); 

//add timer 
const timer = document.getElementById("timer"); 
let sec = 0; 
const timerId = setInterval(()=>{
    seconds --; 
    sec = seconds%60; //use modulus for seconds always
    const formatted =`${minutes}:${String(sec).padStart(2, "0")}`;
    timer.textContent= formatted; 

    if (seconds ==0 ){
        clearInterval(timerId); 
        console.log("time's up!");
        submit(); 
    }
}, 1000);
const submitbtn = document.getElementById("submit"); 
//submittion
function submit(){
    clearInterval(timerId); 
    ansTag.disabled = true; 
    prevbtn.disabled = true; 
    nextbtn.disabled = true; 
    submitbtn.disabled = true; 
}
submitbtn.addEventListener("click", submit); 