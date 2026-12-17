//A PART 

const { createElement } = require("react");

//ok so bytagname -> returns all the a tags but we need the first one so we could write 
//a[0]
//const atag  = document.getElementsByTagName("a"); 

//remove -> will remove the entire a tag but we need to remove the ATTRIBUTE href 
//atag.remove();

//right approach:
const atag = document.querySelector("a"); //this returns the first element only 
atag.removeAttribute("href"); 

//Part B 

const parentB = span.parentNode; 

//get the parent elements first 
const parentA = atag.parentNode; 
const span = document.querySelector("span"); 

//will need to create 2 tags because in html one tag cannot be used at 2 diff places
const newTagA = document.createElement("div"); 
const newTagB = document.createElement("div"); 

//preserve original texts too 
newTagA.textContent = atag.textContent; 
newTagB.textContent = span.textContent; 

parentA.replaceChild(newTagA,atag); 
parentB.replaceChild(newTagB, span); 




