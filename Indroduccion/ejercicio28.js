// 1. Crear la agenda como un Map
const agenda = new Map();

// 2. Agregar 5 contactos (clave = nombre, valor = teléfono)
agenda.set("Ana", "300-111-2222");
agenda.set("Luis", "301-222-3333");
agenda.set("Pedro", "302-333-4444");
agenda.set("Carla", "303-444-5555");
agenda.set("Diego", "304-555-6666");

// 3. Imprimir el teléfono de 2 específicos con get
console.log("Teléfono de Ana:", agenda.get("Ana"));
console.log("Teléfono de Carla:", agenda.get("Carla"));

// 4. Verificar si existe 'Pedro' con has
console.log("¿Existe Pedro?:", agenda.has("Pedro"));

// 5. Eliminar uno con delete
agenda.delete("Luis");
console.log("Tras eliminar a Luis:", agenda);

// 6. Recorrer toda la agenda con forEach
console.log("\n--- Agenda completa ---");
agenda.forEach((telefono, nombre) => {
  console.log(`${nombre} → ${telefono}`);
});

// 7. Mostrar el tamaño final
console.log("\nTamaño final de la agenda:", agenda.size);
