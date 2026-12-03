const pessoa1 = {
    nome: 'RUAN',
    sobrenome: 'Alves',
    idade: '21',

    fala() {
        console.log(`${this.nome} ${this.sobrenome} está falando algumaa coisa`);
        console.log(`Minha idade atual ´${this.idade}` );
    }
};

console.log(pessoa1.fala);

function criarPessoa (nome, sobrenomome, idade){
    return{
        nome,
        sobrenomome,
        idade,
    }
}

const pessoa2 = criarPessoa('RUAN', 'ALVES', 21);
const pessoa3 = criarPessoa('VINI', 'GALANO', 21);
console.log(pessoa2.nome)
console.log(pessoa3.nome)