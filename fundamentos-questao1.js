let hoje = new Date();
let diasSemana = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

let diaSemana = diasSemana[hoje.getDay()];
let hora = String(hoje.getHours()).padStart(2, "0");
let minutos = String(hoje.getMinutes()).padStart(2, "0");
let segundos = String(hoje.getSeconds()).padStart(2, "0");

console.log(`Hoje é: ${diaSemana}.`);
console.log(`A hora atual é: ${hora}:${minutos}:${segundos}`);
