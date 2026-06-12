// Array de puntajes desordenados
const puntajes = [78, 95, 62, 88, 45, 99, 73];

// 1. Crear una copia con spread
const copia = [...puntajes];
console.log("Copia:", copia);

// 2. Ordenar de mayor a menor
const ordenados = copia.sort((a, b) => b - a);
console.log("Ordenados (desc):", ordenados);

// 3. Obtener los top 3 con slice
const top3 = ordenados.slice(0, 3);
console.log("Top 3:", top3);

// 4. Calcular su promedio con reduce
const promedio = top3.reduce((acc, n) => acc + n, 0) / top3.length;
console.log("Promedio Top 3:", promedio.toFixed(2));
