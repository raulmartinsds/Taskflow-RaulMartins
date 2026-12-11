let tasks = [];
let siguienteId = 1;

const obtenerTodas = () => {
    return [...tasks];
};

const crearTarea = (data) => {
    const nuevaTarea = {
        id: siguienteId++,
        texto: data.texto,
        prioridad: data.prioridad,
        completada: false
    };
    tasks.push(nuevaTarea);
    return nuevaTarea;
};

const actualizarTarea = (id, cambios) => {
    const tarea = tasks.find((t) => t.id === id);
    if (!tarea) {
        throw new Error("NOT_FOUND");
    }
    Object.assign(tarea, cambios);
    return tarea;
};

const eliminarTarea = (id) => {
    const indice = tasks.findIndex((t) => t.id === id);
    if (indice === -1) {
        throw new Error("NOT_FOUND");
    }
    tasks.splice(indice, 1);
};

module.exports = { obtenerTodas, crearTarea, actualizarTarea, eliminarTarea };