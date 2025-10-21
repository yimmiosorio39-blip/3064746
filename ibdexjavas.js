function fnGeo() {
    let datoVariable ="";
    datoVariable = document.getElementById("txDato"). value;
    console.log("ingresaste el dato", datoVariable);
}

function fnCalculaRider() 
{
let numero1 = document.querySelector("#txNum1").value;
let numero2 = document.querySelector("#txNum2").value;

let resultadoSuma = parseInt(numero1) + parseInt(numero2);
console.log("la suma de los datos",
numero1, "+", numero2, "es:", resultadoSuma);

console.log(`la suma de los datos:
    ${numero1} + ${numero2} es: ${resultadoSuma}`);
}

function fnCalculaRiderR()
{
let numero1 = document.querySelector("#txNum1").value;
let numero2 = document.querySelector("#txNum2").value;

let resultadoResta = parseInt(numero1) - parseInt(numero2);
console.log("la resta de los datos",
numero1, "-", numero2, "es:", resultadoResta);

console.log(`la resta de los datos:
    ${numero1} - ${numero2} es: ${resultadoResta}`);
}


function fnCalculaRiderM()
{
let numero1 = document.querySelector("#txNum1").value;
let numero2 = document.querySelector("#txNum2").value;

let resultadoMultiplicacion = parseInt(numero1) * parseInt(numero2);
console.log("la multiplicacion de los datos",
numero1, "-", numero2, "es:", resultadoMultiplicacion);

console.log(`la multiplicacion de los datos:
    ${numero1} * ${numero2} es: ${resultadoMulplicacion}`);
}


 function fnCalculaRiderD()
{
let numero1 = document.querySelector("#txNum1").value;
let numero2 = document.querySelector("#txNum2").value;

let resultadoDivision = parseInt(numero1) / parseInt(numero2);
console.log("la division de los datos",
numero1, "/", numero2, "es:", resultadoDivision);

console.log(`la division de los datos:
    ${numero1} / ${numero2} es: ${resultadoDivision}`);
}

 function fnCalculaRiderD()
{
let numero1 = document.querySelector("#txNum1").value;
let numero2 = document.querySelector("#txNum2").value;

let resultadoDivision = parseInt(numero1) / parseInt(numero2);
console.log("la division de los datos",
numero1, "/", numero2, "es:", resultadoDivision);

console.log(`la division de los datos:
    ${numero1} / ${numero2} es: ${resultadoDivision}`);
}

