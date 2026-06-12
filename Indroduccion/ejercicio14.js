
let numero;
let intentos = 0;

do {
  // Generar número aleatorio entre 1 y 100
  numero = Math.floor(Math.random() * 100) + 1;
  intentos++;
  console.log(`Intento ${intentos}: número generado = ${numero}`);
} while (numero >= 10);

console.log(`Se obtuvo un número menor a 10 (${numero}) después de ${intentos} intentos.`);
