const salarioMensual = 200000;

let quincena = salarioMensual / 2;

const salud = quincena * 0.04;
const pension = quincena * 0.04;
const prestamos = 100000;

quincena -= salud;
quincena -= pension;
quincena -= prestamos;

 console.log("salrio mesual: $"+ salarioMensual);
 console.log("quincena: $ " + salarioMensual);
 console.log("descuento pension: $ " + pension);
console.log("prestamos: $"+ prestamos);
 console.log("neto final: $" + quincena);
