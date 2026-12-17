//HTML Selectors 

//accessing element by IDs
const heading = document.getElementById("title"); 
console.log(heading.textContent); 
//accessing element by class
const paragraphs = document.getElementsByClassName("info"); 
console.log(paragraphs[0].textContent); 
console.log(paragraphs.length); 
//accessing element by tags
const paras = document.getElementsByTagName("p"); 
console.log(paras.length); 
//console.log(paras[0].textContent);

//Query Selectors - uses CSS selectors and returns first matching element
const headings = document.querySelector("#title"); //# -> id
const paragraph = document.querySelector(".info"); // . -> class
const button = document.querySelector("button") 
//to return all matching elements 
const paragraphss= document.querySelectorAll("p"); 
for(let i=0; i< paragraphss.length;i++){
    console.log(paragraphss[i].textContent);
}
const buttons = document.querySelectorAll("button"); 
//if element is inside div then write ("div element")
for(let i=0; i< buttons.length;i++){
    console.log(buttons[i].textContent);
}

//how to change values of after selecting
//textcontent vs innerhtml vs value 

//1. textcontent - used to read and write plain text 
paragraph.textContent = "changed"; 
console.log(paragraph.textContent); 

//2. innerHTML - to read/write html markup inside an element 
paragraph.innerHTML = "<b>new text</b>"; 
console.log(paragraph.textContent);

//3. value - to read/update the current value of input field 

//Changing CSS styles 
heading.style.color = "red"; 
heading.style.fontFamily = "Times New Romans"; 
heading.style.backgroundColor = "yellow"; 

//to change an attribute - use getAttribute() and setAttribute()
/*
const link = document.getElementById("link");

console.log(link.getAttribute("href"));

link.setAttribute("href", "https://google.com");
*/

//using classList - for operations on css components 
const message = document.getElementById("message"); 
message.classList.add("highlight"); 
message.classList.remove("highlight");
message.classList.toggle("highlight"); //toggle: adds class if not applied or removes if applied
message.classList.contains("highlight"); //checks if class is present

//Events and Event Listeners 
const result = document.getElementById("result"); 

button.addEventListener("click", function(){
    result.textContent = "Button Clicked!"; 
});
//we can write the same function with arrow key 
button.addEventListener("dblclick", ()=>{
    result.textContent = "button clicked!"; 
})
//we can use a named function too
// function changeText(){
//     result.textContent = "button clicked"; 
// }
// button.addEventListener("click", changeText); 