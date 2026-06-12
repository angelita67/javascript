// 1. Crear array vacío
let invitados = [];

// 2. Agregar 4 nombres con push
invitados.push("Ana");
invitados.push("Luis");
invitados.push("Pedro");
invitados.push("Carla");
console.log("Tras push:", invitados);

// 3. Agregar un VIP al inicio con unshift
invitados.unshift("VIP - María");
console.log("Tras unshift:", invitados);

// 4. Quitar el invitado en índice 2 con splice
invitados.splice(2, 1);
console.log("Tras splice (índice 2 eliminado):", invitados);

// 5. Verificar si 'Pedro' está en la lista con includes
console.log("¿Está Pedro?:", invitados.includes("Pedro"));

// 6. Ordenar alfabéticamente con sort
invitados.sort();
console.log("Lista final ordenada:", invitados);
