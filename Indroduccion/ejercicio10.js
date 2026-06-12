// Calculadora con switch
const num1 = 10;
const num2 = 0;
const operador = '/'; // puede ser '+', '-', '*', '/'

switch (operador) {
    case '+':
        console.log(`${num1} + ${num2} = ${num1 + num2}`);
        break;
    case '-':
        console.log(`${num1} - ${num2} = ${num1 - num2}`);
        break;
    case '*':
        console.log(`${num1} * ${num2} = ${num1 * num2}`);
        break;
    case '/':
        if (num2 === 0) {
            console.log("ERROR: División entre cero no permitida");
        } else {
            console.log(`${num1} / ${num2} = ${num1 / num2}`);
        }
        break;
    default:
        console.log("Operador inválido");
}
