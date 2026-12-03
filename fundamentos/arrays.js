//                0       1       2      3
const pessoas = ['RUAN', 'NAUR', 'JOAO', 'VINI'];

pessoas[2] = 'Ana'
pessoas[4] = 'Luiz'
pessoas.unshift('Vito') //Adicioa no começo

const removido = pessoas.shift()
pessoas.push('André')
pessoas.pop()

console.log(removido)
console.log(pessoas);
console.log(pessoas.slice(0, -1));
console.log(pessoas.slice(0, 3));
console.log(pessoas[0]);
console.log(pessoas[3]);
console.log(pessoas[50]);
console.log(pessoas.length);


