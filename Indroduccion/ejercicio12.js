// Definir el número secreto
let numeroSecreto = 42;

// Simular intentos del usuario con un array
let intentosUsuario = [10, 25, 42, 60, 75];
let intentos = 0;
let i = 0;

// Usar while para iterar mientras no se acierte
while (i < intentosUsuario.length) {
  intentos++;
  if (intentosUsuario[i] === numeroSecreto) {
    console.log(`¡Acertaste! Te tomó ${intentos} intentos.`);
    break;
  } else {
    console.log(`Intento ${intentos}: ${intentosUsuario[i]} no es el número secreto.`);
  }
  i++;
}
