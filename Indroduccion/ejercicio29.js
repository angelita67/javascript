// Array con países visitados (con repeticiones)
const visitados = ['Colombia', 'México', 'España', 'México', 'Argentina', 'Colombia', 'Perú', 'Argentina'];

// 1. Crear un Set para obtener países únicos
const paisesUnicos = new Set(visitados);
console.log("Países únicos:", paisesUnicos);

// 2. Imprimir cuántos distintos visitó
console.log("Cantidad de países distintos:", paisesUnicos.size);

// 3. Crear otro Set con los planeados para 2027
const planeados2027 = new Set(['Chile', 'México', 'Brasil', 'España', 'Perú']);

// 4. Encontrar países comunes entre ambos
const comunes = [...paisesUnicos].filter(p => planeados2027.has(p));
console.log("Países comunes entre visitados y planeados:", comunes);
