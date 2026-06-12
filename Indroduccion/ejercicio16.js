// Función que imprime la hora actual en formato HH:MM:SS
function imprimirReloj() {
  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, '0');
  const minutos = String(ahora.getMinutes()).padStart(2, '0');
  const segundos = String(ahora.getSeconds()).padStart(2, '0');
  console.log(` Hora actual: ${horas}:${minutos}:${segundos}`);
}

// Función que imprime una frase motivacional al azar
function imprimirFraseDelDia() {
  const frases = [
    " Cree en ti y todo será posible.",
    " Cada día es una nueva oportunidad.",
    " El esfuerzo de hoy es el éxito de mañana.",
    " Nunca dejes de aprender.",
    " La disciplina vence al talento."
  ];
  const indice = Math.floor(Math.random() * frases.length);
  console.log(`Frase del día: "${frases[indice]}"`);
}

// Llamar a ambas funciones tres veces para ver la variación
for (let i = 1; i <= 3; i++) {
  console.log(`\n--- Iteración ${i} ---`);
  imprimirReloj();
  imprimirFraseDelDia();
}
