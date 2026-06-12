// Función para contar vocales en un texto
function contarVocales(texto) {
  const minusculas = texto.toLowerCase(); // convertir todo a minúsculas
  let contador = 0;

  for (let i = 0; i < minusculas.length; i++) {
    const caracter = minusculas[i];
    if ("aeiou".includes(caracter)) {
      contador++;
    }
  }

  return contador;
}

// Pruebas con tres frases diferentes
const frase1 = "JavaScript es muy popular en 2026";
const frase2 = "La programación es divertida";
const frase3 = "¡Hola mundo!";

console.log("Frase 1:", frase1, "→ Vocales:", contarVocales(frase1));
console.log("Frase 2:", frase2, "→ Vocales:", contarVocales(frase2));
console.log("Frase 3:", frase3, "→ Vocales:", contarVocales(frase3));
