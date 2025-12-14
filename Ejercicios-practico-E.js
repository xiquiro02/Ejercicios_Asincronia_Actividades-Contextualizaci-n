/*
    E. Escribe una función async que utilice await para esperar una promesa y explique
    dónde ocurre la asincronía.
*/
function obtenerSuma() {
  return new Promise((resolve, reject) => {
    setTimeout(() =>
    {
        let sumar = true;
        if (sumar)
        {
            let suma = 5 + 10;
            resolve(`La suma es: ${suma}`);
        }
        else
        {
            reject('La operación no puede ser ejecutada.')
        }
    }, 2000);
  });
}

async function iniciarSuma() {
    const datos = await obtenerSuma()
    .then((datos) =>
        {
            console.log("Esperando datos de la suma...");
            console.log(datos);
        })
    .catch ((error) =>
        {
            console.log(error);
        });
}

iniciarSuma();