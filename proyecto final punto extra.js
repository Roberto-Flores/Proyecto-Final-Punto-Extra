//Variables utiles 
var precio_base = 2000

//Valores de los recargos 
var edad_18 = 0.1; 
var edad_25 = 0.2;
var edad_50 = 0.3;

var hijos_recargo = 0.2;
var propiedades_recargo = 0.35;
var salario_recargo = 0.05;

//====================================
// CICLO PRINCIPAL
//====================================

var continuar = true;

while(continuar){

//Recargo
var recargo = 0
var recargo_total = 0
var precio_final = 0

//Datos
var nombre = prompt("Ingrese su nombre o escriba 'Salir' para terminar")

//CONDICION PARA SALIR

if(nombre.toUpperCase() == "SALIR"){

    continuar = false;
    alert("Programa finalizado");
    break;

}

//====================================

var edad = prompt("¿Cuantos años tiene?")

var casado = prompt("¿Está casado actualmente?", "si/no")

var edad_conyuge = 0

if("SI" == casado.toUpperCase()){

 edad_conyuge = prompt("¿Que edad tiene su esposo/a?")

}

//Convertir a numero

var edad_numero = parseInt(edad)
var edad_conyuge_numero = parseInt(edad_conyuge)

//====================================
// HIJOS
//====================================

var hijos = prompt("¿Tiene hijos?", "si/no")

var cantidad_hijos = 0;

if("SI" == hijos.toUpperCase()){

cantidad_hijos = parseInt(prompt("¿Cuántos hijos tiene?"));

}

//====================================
// PROPIEDADES
//====================================

var propiedades = parseInt(prompt("¿Cuántas propiedades tiene?"));

//====================================
// SALARIO
//====================================

var salario = parseFloat(prompt("¿Cuál es su salario mensual?"));

//====================================
// RECARGO ASEGURADO
//====================================

if(edad_numero>=18 && edad_numero<=24){

recargo = precio_base * edad_18

}
else if(edad_numero>=25 && edad_numero<=49){

recargo = precio_base * edad_25

}
else if(edad_numero>=50){

recargo = precio_base * edad_50

}

recargo_total += recargo;

//====================================
// RECARGO CONYUGE
//====================================

if("SI" == casado.toUpperCase()){

if(edad_conyuge_numero>=18 && edad_conyuge_numero<=24){

recargo = precio_base * edad_18

}
else if(edad_conyuge_numero>=25 && edad_conyuge_numero<=49){

recargo = precio_base * edad_25

}
else if(edad_conyuge_numero>=50){

recargo = precio_base * edad_50

}

recargo_total += recargo;

}

//====================================
// RECARGO HIJOS
//====================================

recargo = cantidad_hijos * (precio_base * hijos_recargo)

recargo_total += recargo;

//====================================
// RECARGO PROPIEDADES
//====================================

recargo = propiedades * (precio_base * propiedades_recargo)

recargo_total += recargo;

//====================================
// RECARGO SALARIO
//====================================

recargo = salario * salario_recargo

recargo_total += recargo;

//====================================
// PRECIO FINAL
//====================================

precio_final = precio_base + recargo_total

//====================================
// RESULTADOS
//====================================

alert("Para el asegurado: " + nombre)

alert("Recargo total: Q." + recargo_total)

alert("Precio final: Q." + precio_final)

}