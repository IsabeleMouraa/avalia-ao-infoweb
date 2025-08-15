let num1 = 8;
let num2 = 5;

if (num1 % 2 !== 0 && num2 % 2 === 0) {
    console.log(`${num1} é ímpar e será considerado maior que ${num2}`);
} else if (num2 % 2 !== 0 && num1 % 2 === 0) {
    console.log(`${num2} é ímpar e será considerado maior que ${num1}`);
} else if (num1 > num2) {
    console.log(`${num1} é maior que ${num2}`);
} else if (num2 > num1) {
    console.log(`${num2} é maior que ${num1}`);
} else {
    console.log("Os dois números são iguais.");
}
