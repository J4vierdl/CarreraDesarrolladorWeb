'use strict'

/*Switch es una estructura de control que permite ejecutar diferentes casos segun el valor de una expresion o variable. 
*/

var edad = 75;
var imprimir = "";

switch(edad){
    case 18:
        imprimir = "Acabas de cumplir la mayoria de edad";
        break;
    case 25:
        imprimir = "Ya eres un adulto";
        break;
    case 40:
        imprimir = "Crisis de los 40";
        break;
    case 75:
        imprimir = "Eres ya un anciano";
        break;
default:
    imprimir = "No tienes una edad registrada";
    break;
}

console.log(imprimir);