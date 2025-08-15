function verificaIntervalo(a, b, c) {
    if (a >= 50 && a <= 99 && b >= 50 && b <= 99 && c >= 50 && c <= 99) {
        console.log("Correto! Todos estão entre 50 e 99.");
    } else {
        console.log("Errado! Algum número está fora do intervalo.");
    }
}

verificaIntervalo(55, 60, 90);
verificaIntervalo(40, 70, 80);
