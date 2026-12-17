//Paper ke according five-star rating widget create karna hai. 
// Har star span tag se represent hoga aur uski CSS class star hogi. 
// Checked star ki additional class checked hogi. Initially saare stars unchecked honge. 
// Star check karne par usse pehle wale stars bhi checked hone chahiyein. 
// Already checked star ko click karne par woh unchecked hoga aur previous stars unaffected rahenge. 
// Code reusable function ya class mein organize karna hai.
function starfunc(containerId){
    const container = document.getElementById(containerId); 
    const star = container.querySelectorAll("star"); 
    star.forEach((star,index)=>{
        star.addEventListener("click", ()=>{
            if(star.classList.contains("checked")){
                star.classList.remove("checked"); 
            }
            else if(!star.classList.contains("checked")){
                for(let i=0; i<=index;i++){
                    star[i].classList.add("checked"); 
                }
            }
        })
    });
}