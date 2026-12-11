'use strict'
//------- VAR -----------
var numero = 12;
if (numero == 12) {
    console.log('Pasa');
}

//------ LET --------
var numero = 40
console.log(numero);

if (true) {
    var numero = 50;
    console.log(numero)
}

console.log(numero);


/* La diferencia es que con VAR definimos una variable global y con LET a nivel de bloke */

var texto = 'Programando con Adrian';
console.log (texto);

if (true) {
    let texto = 'Curso de desarrollador web';
    console.log(texto);
}

console.log(texto);