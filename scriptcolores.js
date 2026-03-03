inputRed = document.getElementById("red");
inputGreen = document.getElementById("green");
inputBlue = document.getElementById("blue");
fondo = document.querySelector("body");


inputRed.addEventListener('input', editarEstilo);
inputGreen.addEventListener('input', editarEstilo);
inputBlue.addEventListener('input', editarEstilo);

function editarEstilo(){
    let valorRojo = inputRed.value;
    let valorVerde = inputGreen.value;
    let valorAzul = inputBlue.value;
    //alert(`el valor RGB seleccionado es ${valorRojo}.${valorVerde}.${valorAzul}`);//
    fondo.style.backgroundColor = `rgb(${valorRojo},${valorVerde},${valorAzul})`
}