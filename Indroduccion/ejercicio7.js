const nota = 2.5;
   
if (nota < 0) {
    console.log("ERROR DE VALIDACIÓN");
} else if (nota > 5) {
    console.log("ERROR DE VALIDACIÓN");
} else if (nota < 3.0) {
    console.log("DEFICIENTE");
} else if (nota >= 3.0 && nota <= 3.9) {
    console.log("ACEPTABLE");
} else if (nota >= 4.0 && nota <= 4.5) {
    console.log("SOBRESALIENTE");
} else if (nota >= 4.6) {
    console.log("EXCELENTE");
}

