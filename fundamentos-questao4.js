function verificaNumeros(x, y) {
    return x === 30 || y === 30 || (x + y === 30) || (x === 12 && y === 12);
}

console.log(verificaNumeros(12, 12)); 
console.log(verificaNumeros(20, 10)); 
console.log(verificaNumeros(15, 5));  
