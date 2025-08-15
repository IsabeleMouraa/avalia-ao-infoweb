function maiorEMenor(lista) {
    let maior = lista[0];
    let menor = lista[0];

    for (let num of lista) {
        if (num > maior) maior = num;
        if (num < menor) menor = num;
    }

    return { maior, menor };
}

console.log(maiorEMenor([4, 2, 9, 1, 6, 12, 3, 8, -2, 11]));
