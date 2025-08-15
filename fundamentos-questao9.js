let frase = "Hoje o dia está lindo";
let palavras = frase.split(" ");
let somaTamanhos = 0;

for (let palavra of palavras) {
    somaTamanhos += palavra.length;
}

console.log(`A soma dos tamanhos das palavras é: ${somaTamanhos}`);
