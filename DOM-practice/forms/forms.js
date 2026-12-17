const form = document.getElementById("registration"); 
const msg = document.getElementById("message"); 

form.addEventListener("submit", (event)=>{
    event.preventDefault(); 
    const name = document.getElementById("name").value.trim();
    const pass = document.getElementById("password").value; 
    const email = document.getElementById("email").value.trim(); 
    if((name || pass || email)===null){
        msg.textContent= "please fill all fields";
    }
    else if(!email.includes("@")){
        msg.textContent = "please use @ in email "; 

    }
    else if (pass.length<8){
        msg.textContent= "password length should be more than 8 words"; 
    }
    else{
        msg.textContent = "form submitted!"; 
        form.reset(); 
    }
});