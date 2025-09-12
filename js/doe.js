const numeroPix = "(79) 99939-1880";
let barratemp = document.querySelector("#barraTemp");

function copiar(){
    var tempImput = document.createElement("input");
    tempImput.value=numeroPix;
    document.body.appendChild(tempImput);
    tempImput.select();
    document.execCommand("copy");
    tempImput.remove();
    barratemp.style.display = "flex";
    barratemp.style.justifyContent = "center";
    barratemp.style.alignItems = "center";
    barratemp.style.flexDirection = "column";
    setTimeout (()=>{
        barratemp.style.display = "none";
    },2000)
}