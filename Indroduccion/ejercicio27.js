// Array de estudiantes con nombre y nota
const estudiantes = [
  { nombre: "Ana", nota: 4.5 },
  { nombre: "Luis", nota: 2.8 },
  { nombre: "Pedro", nota: 3.2 },
  { nombre: "Carla", nota: 4.0 },
  { nombre: "Diego", nota: 3.7 }
];

// 1. Encontrar al estudiante con la nota más alta
const mejorEstudiante = estudiantes.reduce((max, e) => e.nota > max.nota ? e : max);
console.log("Mejor estudiante:", mejorEstudiante);

// 2. Calcular el promedio del curso
const promedio = estudiantes.reduce((acc, e) => acc + e.nota, 0) / estudiantes.length;
console.log("Promedio del curso:", promedio.toFixed(2));

// 3. Filtrar los aprobados (nota >= 3.0)
const aprobados = estudiantes.filter(e => e.nota >= 3.0);
console.log("Aprobados:", aprobados);

// 4. Verificar con some/every
const algunoReprobo = estudiantes.some(e => e.nota < 3.0);
console.log("¿Alguno reprobó?:", algunoReprobo);

const todosAprobaron = estudiantes.every(e => e.nota >= 3.0);
console.log("¿Todos aprobaron?:", todosAprobaron);
