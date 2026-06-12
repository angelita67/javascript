// Array de productos con nombre, precio y stock
const productos = [
  { nombre: "Mouse", precio: 50000, stock: 10 },
  { nombre: "Teclado", precio: 80000, stock: 0 },
  { nombre: "Monitor", precio: 300000, stock: 5 },
  { nombre: "Webcam", precio: 120000, stock: 2 },
  { nombre: "Audífonos", precio: 90000, stock: 7 }
];

// 1. Filtrar productos con stock mayor a 0
const disponibles = productos.filter(p => p.stock > 0);
console.log("Disponibles:", disponibles);

// 2. Crear array con nombres en mayúsculas
const nombresMayus = disponibles.map(p => p.nombre.toUpperCase());
console.log("Nombres en mayúsculas:", nombresMayus);

// 3. Calcular el valor total del inventario (precio × stock)
const valorTotal = disponibles.reduce((acc, p) => acc + (p.precio * p.stock), 0);
console.log("Valor total del inventario:", valorTotal);
