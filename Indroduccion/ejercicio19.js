// Función para calcular el IMC
function calcularIMC(peso, altura) {
  return (peso / (altura * altura)).toFixed(2);
}

// Función para clasificar el IMC
function clasificarIMC(imc) {
  if (imc < 18.5) {
    return "Bajo peso";
  } else if (imc >= 18.5 && imc < 25) {
    return "Normal";
  } else if (imc >= 25 && imc < 30) {
    return "Sobrepeso";
  } else {
    return "Obesidad";
  }
}

// Probar con peso 72 kg y altura 1.70 m
const peso = 72;
const altura = 1.70;
const imc = calcularIMC(peso, altura);
const clasificacion = clasificarIMC(imc);

console.log(`📊 Tu IMC es: ${imc}`);
console.log(`✅ Clasificación: ${clasificacion}`);
