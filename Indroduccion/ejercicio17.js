// Función que reinicia el contador
function reiniciarContador() {
  console.log("Contador reiniciado a 0");
}

// Función que notifica al usuario
function notificarUsuario() {
  console.log(" Notificación enviada");
}

// Función que cierra la sesión
function cerrarSesion() {
  console.log(" Sesión cerrada");
}

// Función que ejecuta las tres anteriores en secuencia
function ejecutarLimpieza() {
  reiniciarContador();
  notificarUsuario();
  cerrarSesion();
}

// Llamada a la función principal
ejecutarLimpieza();
