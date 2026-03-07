const taxToggleBtn = document.getElementById("switchCheckDefault");
const totalTax = document.getElementsByClassName("total-tax");



taxToggleBtn.addEventListener("click" ,()=> {
   for(let info of totalTax) {
    if(info.style.display !=="inline") {
        info.style.display = "inline"
    }else {
        info.style.display = "none";
    }
   }
});