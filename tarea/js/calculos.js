const promedio = (...notas) => {
    const suma = notas.reduce((total, nota) => total + nota, 0);
    return suma / notas.length;
};

const estado = (nota, minima = 13) =>
    nota >= minima ? "Aprobado" : "Desaprobado";

const reporte = (estudiante) => {
    const { nombre, notas } = estudiante;

    const prom = promedio(...notas);

    return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

export { promedio, estado, reporte };