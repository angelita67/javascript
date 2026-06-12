const titulo = "cien años de soleda";
const autor = "grabiel garcia marquez";
const añoPublicado = 1967;
const pagina = 496;
const disponible = true;

console.log ("titulo:",titulo,"-", typeof titulo);
console.log ("autor:",autor,"-", typeof autor);
console.log ("añoPublicado:",añoPublicado,"-", typeof añoPublicado );
console.log ("pagina:",pagina,"-", typeof pagina);
console.log ("disponible:",disponible,"-", typeof disponible);

const ficha = `el libro ${titulo}, fue escrito por $${autor} en el año ${añoPublicado}. tiene ${pagina} pagina y su disponibilidad es:${disponible}`; 
console.log(ficha); 