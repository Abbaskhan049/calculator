let button=document.querySelectorAll(".mini");
let display=document.querySelector(".bigbox");


button.forEach((button)=>{
    button.addEventListener("click",()=>{
        let value=button.textContent.trim();
        if(value==="AC"){
            display.value="";
        }
        else if(value==="DEL"){
            display.value=display.value.slice(0, -1);
        }
        else if(value==="="){
            display.value=eval(display.value);
        }
        else{
            display.value+=value;
        }
    });
});
