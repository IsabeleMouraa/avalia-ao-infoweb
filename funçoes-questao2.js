function contarVogaisConsoantes(frase) {
    let vogais = "aeiouáéíóúãõâêîôû";
    let contVogais = 0;
    let contConsoantes = 0;

    frase = frase.toLowerCase();

    for (let char of frase) {
        if (/[a-záéíóúãõâêîôû]/.test(char)) {
            if (vogais.includes(char)) {
                contVogais++;
            } else {
                contConsoantes++;
            }
        }
    }

    return { vogais: contVogais, consoantes: contConsoantes };
}

console.log(contarVogaisConsoantes("Hoje o dia está lindo"));
