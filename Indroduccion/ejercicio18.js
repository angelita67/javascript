// Función que convierte pesos a dólares
function pesosADolares(pesos, tasa = 4100) {
  const dolares = pesos / tasa;
  return dolares.toFixed(2); // Retorna con 2 decimales
}

// Pruebas con diferentes montos
console.log(`$82,000 pesos → $${pesosADolares(82000)} dólares (tasa por defecto)`);
console.log(`$410,000 pesos → $${pesosADolares(410000)} dólares (tasa por defecto)`);
console.log(`$500,000 pesos → $${pesosADolares(500000, 4000)} dólares (tasa personalizada)`);
