//              012345
let umaString = "Um texto"
console.log(umaString.length)
console.log(umaString.charAt(1))
console.log(umaString.concat(' lindo demais'))
console.log(umaString.indexOf('o', 3))
console.log(umaString.lastIndexOf('o', 3))
console.log(umaString.match(/[a-z]/))
console.log(umaString.match(/[x]/))
console.log(umaString.toUpperCase)

// Number com string

let num1 = 10.565656;

console.log(num1.toString());
console.log(num1.toFixed(2));
console.log(Number.isInteger(num1));

let temp = num1 * 'Ruan';
console.log(temp);

let num4 = 0.7;
let num5 = 0.6;

num4 += num5;
num4 += num5;
num4 += num5;

num4 = parseFloat(num1.toFixed(2));