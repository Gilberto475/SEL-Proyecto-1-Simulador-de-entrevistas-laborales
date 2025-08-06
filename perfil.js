let total = 10;
let correctas = 7;
let errores = total - correctas;
let porcentaje = (correctas / total) * 100;

document.getElementById("total").innerText = total;
document.getElementById("correctas").innerText = correctas;
document.getElementById("errores").innerText = errores;
document.getElementById("barraProgreso").style.width = porcentaje + "%";
