'use strict'
/* Bucle while: sirve para ejecutar un bloque de código mientras se cumpla una condición */

var year = 2024;
/*
while(year <= 2051){
    console.log("Estamos en el año: " + year);
    year++; // Esto es lo mismo que year = year + 1
}
*/
while(year != 1991){
    console.log("Estamos en el año: " + year);
    year--; // Esto es lo mismo que year = year - 1, esto va en decremento.

    if(year == 2000){
        break; // Esto sirve para romper el bucle y salir de él.
    }
}

var years = 20;
do{
    console.log('mientras sea menor a 25')
    years++;
} while(years < 25);