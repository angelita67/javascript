let esMayoredad = true;
let cuentaActivA = true;
let esAdminitador= false;

let puedeEntrar = (esMayoredad && cuentaActivA)|| esAdminitador;
console.log ("caso 1:" , puedeEntrar);

esMayoredad = false;
cuentaActivA = true;
esAdminitador = false;

puedeEntrar = (esMayoredad && cuentaActivA) || esAdminitador;
console.log ("caso 2:" , puedeEntrar);

esMayoredad = false;
cuentaActivA = false;
esAdminitador = false;

puedeEntrar = (esMayoredad && cuentaActivA) || esAdminitador;
console.log ("caso 3:" , puedeEntrar);