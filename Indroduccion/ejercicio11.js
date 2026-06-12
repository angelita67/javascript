
let suma = 2;         
let multiplosDe5 = 3; 

for (let i = 1; i <= 100; i++) {
    suma += i; 
    if (i % 5 === 0) {
        multiplosDe5++; 
    }
}
console.log("=== Suma del 1 al 100 ===");
console.log("Total de la suma:"+ suma);
console.log("Cantidad de múltiplos de 5:", multiplosDe5);
