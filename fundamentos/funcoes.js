function saudacao(nome){
    console.log(`Bom dia, ${nome}`);
    return 1234556
}
function saudacao2(nome){
    return (`Bom dia, ${nome}`)
}

function soma(x,y){
    const resultado = x + y;
    return resultado
}

const raiz = function(n){
    return n **0.5
};

const raiz2 = n => n **0.5;

console.log(raiz(9))
console.log(raiz2(16))
console.log(soma(2,2))
console.log(soma(2,4))
const variavel2 =  saudacao2;
const variavel= saudacao('LUIZ')
console.log(variavel)
console.log(variavel2)
saudacao('LUIZ')
saudacao('RUAN')
saudacao('ANDRÉ')
saudacao('ANDRÉ')