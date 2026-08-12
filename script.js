// =========================
// ELEMENTOS DEL HTML
// =========================

const resultado = document.getElementById("resultado");
const operacion = document.getElementById("operacion");

const botones = document.querySelectorAll(".boton");
const botonLimpiar = document.getElementById("limpiar");
const botonBorrar = document.getElementById("borrar");


// =========================
// VARIABLES
// =========================

let numeroActual = "";
let numeroAnterior = "";
let operador = "";


// =========================
// BOTONES NUMÉRICOS
// =========================

botones.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const valor = boton.textContent;

        if (!isNaN(valor) || valor === ".") {

            numeroActual += valor;

            resultado.textContent = numeroActual;
        }

    });

});


// =========================
// BOTÓN LIMPIAR
// =========================

botonLimpiar.addEventListener("click", function() {

    numeroActual = "";
    numeroAnterior = "";
    operador = "";

    operacion.textContent = "";
    resultado.textContent = "0";

});


// =========================
// BOTÓN BORRAR
// =========================

botonBorrar.addEventListener("click", function() {

    numeroActual = numeroActual.slice(0, -1);

    if (numeroActual === "") {
        resultado.textContent = "0";
    } else {
        resultado.textContent = numeroActual;
    }

});

// =========================
// OPERADORES
// =========================

const botonesOperadores = document.querySelectorAll(".operador");

botonesOperadores.forEach(function(boton) {

    boton.addEventListener("click", function() {

        // Si no hemos escrito ningún número, no hacemos nada
        if (numeroActual === "") {
            return;
        }

        // Guardamos el número actual
        numeroAnterior = numeroActual;

        // Guardamos el operador que presionamos
        operador = boton.textContent;

        // Mostramos la operación en la pantalla
        operacion.textContent = numeroAnterior + " " + operador;

        // Limpiamos el número actual
        numeroActual = "";

    });

});

// =========================
// BOTÓN IGUAL
// =========================

const botonIgual = document.querySelector(".igual");

botonIgual.addEventListener("click", function() {

    if (numeroAnterior === "" || numeroActual === "" || operador === "") {
        return;
    }

    const numero1 = Number(numeroAnterior);
    const numero2 = Number(numeroActual);

    let resultadoFinal;

    if (operador === "+") {
        resultadoFinal = numero1 + numero2;

    } else if (operador === "−") {
        resultadoFinal = numero1 - numero2;

    } else if (operador === "×") {
        resultadoFinal = numero1 * numero2;

    } else if (operador === "÷") {

        if (numero2 === 0) {
            resultado.textContent = "Error";
            return;
        }

        resultadoFinal = numero1 / numero2;

    } else if (operador === "%") {
        resultadoFinal = numero1 % numero2;
    }

    resultado.textContent = resultadoFinal;

    operacion.textContent =
        numeroAnterior + " " + operador + " " + numeroActual;

    numeroActual = String(resultadoFinal);
    numeroAnterior = "";
    operador = "";

});