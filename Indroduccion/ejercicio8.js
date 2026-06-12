
const edad = 21;          
const acompanante = true; 

if (edad < 13) {
    console.log("NO PUEDE ENTRAR");
} else if (edad >= 13 && edad <= 17) {
    if (acompanante) {
        console.log("ENTRADA PERMITIDA CON ACOMPAÑANTE");
    } else {
        console.log("NO PUEDE ENTRAR SIN ACOMPAÑANTE");
    }
} else {
    console.log("ENTRADA PERMITIDA");
}
