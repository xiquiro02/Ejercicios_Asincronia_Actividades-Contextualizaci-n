/*
    A. Crea un ejemplo sincrónico y otro asincrónico explicando en un comentario qué
    diferencia observas. 
*/
// Sincrónico
console.log("Inicio");
console.log("Prueba 1");
console.log("Prueba 2");
console.log("Prueba 3");
console.log("Prueba 4");
console.log("Prueba 5");
console.log("Fin");

console.log("\n");

// Asincrónico
console.log("Inicio");
console.log("Bienvenidos");
setTimeout(() => {
    console.log("Prueba asincrónica");
}, 2000);
console.log("Feliz navidad");
console.log("Fin");

// Comentario: 
// En Sincrónico se ejecutan en un orden un tras otra, 
// mientras que asincrónico el proceso asincrónico no bloquea la tareas.