let alunos = [
    ["Aluno1", [10, 50, 100]],
    ["Aluno2", [55, 78, 90]],
    ["Aluno3", [70, 70, 70]],
    ["Aluno4", [90, 80, 60]],
    ["Aluno5", [100, 95, 85]]
];

for (let i = 0; i < alunos.length; i++) {
    let nome = alunos[i][0];
    let notas = alunos[i][1];
    let media = (notas[0] + notas[1] + notas[2]) / 3;

    if (media >= 70) {
        console.log(`${nome}, média ${media.toFixed(2)}, Aprovado`);
    } else {
        console.log(`${nome}, média ${media.toFixed(2)}, Reprovado`);
    }
}
