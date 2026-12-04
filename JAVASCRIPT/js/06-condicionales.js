'use strict'
//Conditional if

//OPERADORES LOGICOS

//a == b (es igual)
//a === b (es estrictamente igual)

//a != b (es distinto)
//a !== b (Es estrictamente distinto)

// <, <=, >, >= (Menos, menor o igual, mayor, mayor o igual)

//a <= b

//a && b (Operador and "y")

//a || b (Operador "o")

//!a (Operador not "no")


var edad = 11;
var nombre = 'adrian';
var year = 2024;

if (edad >= 18) {

    console.log(nombre + ': Eres mayor de edad ');
    
}else {
    console.log(nombre + ': Eres menor de edad ');
}


if (edad >=18 && edad <54) {
    console.log(nombre + ': Eres mayor de edad');
}else if (edad >= 55) {
    console.log(nombre + ': Eres viejo');
}else {
    console.log(nombre + ': Eres Menor');
}

//if (year == 1994 || (year >= 1981 && year <= 1993)) 
    if (year == 1994 || (year >= 1994 && year <= 200)) {
        console.log('generacion Z')
    
}else {
    console.log('No perteneces a generacion Z')
}