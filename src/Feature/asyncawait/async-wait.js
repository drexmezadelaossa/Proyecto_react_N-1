
function esperarDosSegundos(numero) {

    return new Promise((resolve, reject) => {

        // isNaN= si no es un numero
        // 2000 milisegundos = 2 segundos
        if (isNaN(numero)) {
            reject("Debe ingresar un número válido.");
            return;
        }
        setTimeout(() => {
            let resultado = numero * 2;

            resolve(resultado);

        }, 2000);

    });
}

async function calcularDoble() {

    // Se obtiene el número ingresado por el usuario
    let numero = parseFloat(document.getElementById("numero").value);

    let resultadoDiv = document.getElementById("resultado");

    try {

        resultadoDiv.style.color = "black";
        resultadoDiv.textContent = "Calculando... espere 2 segundos";

        let doble = await esperarDosSegundos(numero);
        resultadoDiv.style.color = "green";
        resultadoDiv.textContent = "El doble del número es: " + doble;

    } catch (error) {
        resultadoDiv.style.color = "red";
        resultadoDiv.textContent = error;

    }
}