// Función para limpiar y capitalizar nombres completos
function limpiarNombre(nombreCrudo) {
  return nombreCrudo
    .trim() // quita espacios al inicio y al final
    .split(/\s+/) // divide por uno o más espacios
    .map(palabra => 
      palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase()
    ) // capitaliza cada palabra
    .join(' '); // une con un solo espacio
}

// Ejemplo de uso:
const nombreCrudo = "  laura MEnDoZA  ";
const nombreLimpio = limpiarNombre(nombreCrudo);
console.log("Nombre limpio:", nombreLimpio); // Resultado: "Laura Mendoza"
