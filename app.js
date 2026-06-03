const visor = document.getElementById("resultado");
const expresion = document.getElementById("expresion");

let resetear = false;

function mostrar(valor) {
    visor.value = valor;
}

function actualizarExpresion(texto) {
    expresion.textContent = texto || "";
}

function manejarNumero(valor) {

    if (resetear) {
        resetear = false;
        actualizarExpresion("");
        mostrar(valor === "." ? "0." : valor);
        return;
    }

    if (valor === ".") {
        let parte = visor.value.split(/[+\-×÷]/).pop();

        if (parte.includes(".")) return;

        if (visor.value === "0") {
            mostrar("0.");
            return;
        }
    }

    mostrar(visor.value === "0" ? valor : visor.value + valor);
}

function manejarOperador(op) {

    if (visor.value === "0") {
        alert("El formato usado no es válido!");
        return;
    }

    let ultimo = visor.value.slice(-1);

    if (["+", "-", "×", "÷"].includes(ultimo)) {
        mostrar(visor.value.slice(0, -1) + op);
    } else {
        mostrar(visor.value + op);
    }
}

function limpiar() {
    mostrar("0");
    actualizarExpresion("");
    resetear = false;
}

function borrar() {
    mostrar(visor.value.length > 1 ? visor.value.slice(0, -1) : "0");
}

function porcentaje() {
    let numero = parseFloat(visor.value);

    if (!isNaN(numero)) {
        actualizarExpresion(visor.value + " %");
        mostrar(numero / 100);
    }
}

function calcular() {

    try {

        actualizarExpresion(visor.value + " =");

        let operacion = visor.value
            .replace(/×/g, "*")
            .replace(/÷/g, "/");

        let resultado = eval(operacion);

        if (!isFinite(resultado)) throw Error();

        mostrar(parseFloat(resultado.toFixed(10)));
        resetear = true;

    } catch {
        mostrar("Error");
        setTimeout(() => mostrar("0"), 2000);
    }
}

document.querySelectorAll("button").forEach(boton => {

    boton.addEventListener("click", () => {

        let valor = boton.innerText;

        if (valor === "c") limpiar();
        else if (valor === "←") borrar();
        else if (valor === "%") porcentaje();
        else if (valor === "=") calcular();
        else if (["+", "-", "×", "÷"].includes(valor)) manejarOperador(valor);
        else manejarNumero(valor);

    });

});