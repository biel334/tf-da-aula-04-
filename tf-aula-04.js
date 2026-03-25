// ==============================
// 1. Uso básico de funções
// ==============================
function saudacao(nome) {
    return `Olá, ${nome}!`;
}

console.log("1. Função básica:");
console.log(saudacao("Gabriel"));


// ==============================
// 2. Função como valor em constante
// ==============================
const soma = function(a, b) {
    return a + b;
};

console.log("\n2. Função em constante:");
console.log("Soma:", soma(5, 3));


// ==============================
// 3. Função como método em objeto
// ==============================
const pessoa = {
    nome: "Ana",
    falar: function() {
        return `Oi, eu sou ${this.nome}`;
    }
};

console.log("\n3. Função em objeto:");
console.log(pessoa.falar());


// ==============================
// 4. Exemplo de callback
// ==============================
function processarNumero(numero, callback) {
    return callback(numero);
}

function dobrar(n) {
    return n * 2;
}

console.log("\n4. Callback:");
console.log("Resultado:", processarNumero(4, dobrar));