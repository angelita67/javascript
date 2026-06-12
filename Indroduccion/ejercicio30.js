console.log("=== TRIÁNGULO DE ASTERISCOS (for anidado) ===");

for (let fila = 1; fila <= 7; fila++) {
    let linea = "";
    for (let col = 1; col <= fila; col++) {
        linea += "*";
    }
    console.log(linea);
}
