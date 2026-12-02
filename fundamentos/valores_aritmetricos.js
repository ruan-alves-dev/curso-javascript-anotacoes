/*
    *, /, +, -, **

*/

const num1 = 2;
const num2 = 3;
const num3 = 4; 

console.log(num1+num2+num3/3);

//CONTADOR 
/*
    INCREMENTO ++
    DECREMENTO --
*/
let contador = 1;
contador++ // 2
contador++ // 3

console.log(contador);

let contadorDecremento = 10;
contadorDecremento-- // 9
contadorDecremento-- // +
console.log(contadorDecremento);

let contador2 = 1;
contador2++ // 2
contador2++ // 3
console.log(contador);

//--------

const passo = 50;
let contador3 = 0

contador3 += passo // contador = contador + passo
console.log(contador3)

//NaN not a number

const n = 3;
const n2 = 'Ruan';

console.log(n * n2);

//NaN not a number

const n3 = 3;
const n4 = parseFloat('5.2')

//const n4 = Number('5.2')

console.log(n3 * n4);