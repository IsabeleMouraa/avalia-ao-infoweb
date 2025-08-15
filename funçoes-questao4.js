function contemPalavra(frase, palavra) {
    return frase.toLowerCase().includes(palavra.toLowerCase());
}

console.log(contemPalavra("Como o dia está lindo", "dia")); 
console.log(contemPalavra("Como o dia está lindo", "rosa")); 
