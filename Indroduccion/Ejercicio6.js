
const tipo = "carro";
const horas = 5;
 
const valorHoras = tipo ==="carro" ? 3000:
tipo === "moto" ? 15000:
0;

const total = valorHoras * horas;
console.log(`vehiculo: ${tipo}`);
console.log (`horas: ${horas}`);
console.log (`valor por horas: $${valorHoras}`);
console.log(`total a pagar: $${total}`);
