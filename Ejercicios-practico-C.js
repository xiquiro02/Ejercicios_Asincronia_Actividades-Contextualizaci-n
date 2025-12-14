/*
    C. Crea un callback que dependa del resultado de un setTimeout.
*/

function tarea(callback) {
  setTimeout(() => {
    console.log("Estoy horneado un pastel cuando termine avísame.");
    callback();
  }, 1000);
}

tarea(() => {
  console.log("El pastel termino de hornearse, ya lo puedes sacar del horno.");
});
