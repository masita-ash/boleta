
// datos del alum
const estudiante = {
    nombre: "Kevin Jesus Moreno Lopez",
    control: "000000000",
    especialidad: "Técnico en Programación",
    semestre: "Primero",
    grupo: "A",
    turno: "Vespertino"
};

// calificaciones

const materias = [
    {
        nombre: "Matemáticas",
        parcial1: 9,
        parcial2: 9,
        parcial3: 10
    },
    {
        nombre: "Inglés",
        parcial1: 10,
        parcial2: 10,
        parcial3: 10
    },
    {
        nombre: "Quimica",
        parcial1: 8,
        parcial2: 9,
        parcial3: 9
    },
    {
        nombre: "Tecnología",
        parcial1: 8,
        parcial2: 8,
        parcial3: 9
    },
    {
        nombre: "Español",
        parcial1: 9,
        parcial2: 10,
        parcial3: 10
    },
    {
        nombre: "Filosofia",
        parcial1: 10,
        parcial2: 9,
        parcial3: 10
    },
];

// datos

document.querySelector(".datos-grid").innerHTML = `
    <p><strong>Nombre:</strong> ${estudiante.nombre}</p>
    <p><strong>Número de control:</strong> ${estudiante.control}</p>
    <p><strong>Especialidad:</strong> ${estudiante.especialidad}</p>
    <p><strong>Semestre:</strong> ${estudiante.semestre}</p>
    <p><strong>Grupo:</strong> ${estudiante.grupo}</p>
    <p><strong>Turno:</strong> ${estudiante.turno}</p>
`;

// calcu de calif

const tabla = document.getElementById("tabla-calificaciones");

let sumaPromedios = 0;

materias.forEach(materia => {

    const promedio = (
        materia.parcial1 +
        materia.parcial2 +
        materia.parcial3
    ) / 3;

    sumaPromedios += promedio;

    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${materia.nombre}</td>
        <td>${materia.parcial1}</td>
        <td>${materia.parcial2}</td>
        <td>${materia.parcial3}</td>
        <td>${promedio.toFixed(2)}</td>
    `;

    tabla.appendChild(fila);
});

// prom gen

const promedioGeneral = sumaPromedios / materias.length;

document.getElementById("promedio-general").textContent =
    promedioGeneral.toFixed(2);