/*
    D. Implementa una promesa que pueda fallar usando reject.
*/

const promesa = new Promise((resolve, reject) => {
        const usuario = "Sebastian";
        setTimeout(() => {
            if (usuario === "Ximena") 
            {
                resolve("Usuario correcto puede ingresar");
            } 
            else 
            {
                reject("Usuario incorrecto no puedes ingresar");
            }
        }, 1500);
});

promesa
.then((valido) => 
    {
        console.log(valido);
    })
.catch((fallar) => 
    {
        console.log(fallar);
    });