const display = document.getElementById("display")

document.querySelectorAll("button").forEach(button =>{
    button.addEventListener("click",()=> {

        if (button.textContent === "C") {
            display.value ="";

        } else if (button.id === "backspace") {
            display.value = display.value.slice(0,-1)

         } else if (button.textContent === "=") {
            try{
            display.value =eval(display.value);
            } catch{
                display.value = "Error";
            }

        } else {
        display.value +=button.textContent;
        }
        
    });
});