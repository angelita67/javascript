const contraseñas = ['hola' , '1234' , 'contraseñafuertes2034'];

let i = 0;
let descartadas = 0;
let encontrada = null;

while (i < contraseñas.length && !encontrada) {
  const intento = contraseñas[i];
  if (intento.length >= 8) {
    encontrada = intento;
  } else {
    descartadas++;
  }
  i++;
}

if (encontrada) {
  console.log(`🔑 Contraseña válida encontrada: "${encontrada}"`);
  console.log(`Se descartaron ${descartadas} contraseñas antes de llegar a ella.`);
} else {
  console.log("⚠️ No se encontró ninguna contraseña suficientemente fuerte.");
}



