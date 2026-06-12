const opciones = [1, 2, 3, 0]; // simulación de elecciones del usuario
let i = 0;
let opcion;

do {
  opcion = opciones[i];
  console.log("\n=== MENÚ CALCULADORA ===");
  console.log("1. Sumar");
  console.log("2. Restar");
  console.log("3. Multiplicar");
  console.log("0. Salir");
  console.log(`Eliges: ${opcion}`);

  switch (opcion) {
    case 1:
      console.log("➕ Vamos a sumar dos números.");
      break;
    case 2:
      console.log("➖ Vamos a restar dos números.");
      break;
    case 3:
      console.log("✖️ Vamos a multiplicar dos números.");
      break;
    case 0:
      console.log("👋 Saliendo de la calculadora...");
      break;
    default:
      console.log("⚠️ Opción inválida");
  }
  i++;
} while (opcion !== 0);

console.log("\n✅ Sesión terminada");
