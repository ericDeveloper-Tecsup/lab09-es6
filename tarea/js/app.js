import {curso, estudiantes} from "./datos.js";
import {reporte} from "./calculos.js";

const nuevo = {
    ...estudiantes[0],
    nombre: "Ana María"
};

const todos = [...estudiantes, nuevo];

const salida = document.getElementById("salida");

salida.innerHTML += `<h2>Curso: ${curso}</h2>`;

todos.forEach(estudiante => {
    salida.innerHTML += `<p>${reporte(estudiante)}</p>`;
});

console.log(`Curso: ${curso}`);

todos.forEach(estudiante => {
    console.log(reporte(estudiante));
});