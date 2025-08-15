let listaNumeros = [1, 2, 3];
let somaCubos = listaNumeros.reduce((acc, num) => acc + Math.pow(num, 3), 0);
console.log("Soma dos cubos:", somaCubos);
