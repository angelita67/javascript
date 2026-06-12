const productos = [50000, 80000, 120000, 35000, 45000];

// 1. Agregar IVA (19%) a cada precio → map
const preciosConIva = productos.map(p => p * 1.19);
console.log("Precios con IVA:", preciosConIva);

// 2. Filtrar productos caros (mayores a 60k) → filter
const productosCaros = productos.filter(p => p > 60000);
console.log("Productos caros:", productosCaros);

// 3. Calcular el total de todos los productos → reduce
const total = productos.reduce((acc, p) => acc + p, 0);
console.log("Total sin IVA:", total);

// 4. Mostrar cada producto con su índice → forEach
console.log("\n--- Lista de productos ---");
productos.forEach((p, i) => {
  console.log(`#${i + 1} → $${p}`);
});

// 5. Encadenar: calcular ahorro total si aplicamos 10% de descuento
const ahorroTotal = productos
  .filter(p => p > 40000)        // solo mayores a 40k
  .map(p => p * 0.10)            // descuento del 10%
  .reduce((sum, d) => sum + d, 0); // sumar descuentos

console.log("\nAhorro total con descuentos:", ahorroTotal);

