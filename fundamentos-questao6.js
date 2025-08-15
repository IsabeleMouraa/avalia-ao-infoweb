let numeros = [1, 2, 2, 3, 1, 2, 4, 1, 1];
let contagem = {};
let maisFrequente = numeros[0];
let maxContagem = 0;

for (let num of numeros) {
    contagem[num] = (contagem[num] || 0) + 1;
    if (contagem[num] > maxContagem) {
        maxContagem = contagem[num];
        maisFrequente = num;
    }
}

console.log("Número mais frequente:", maisFrequente);
