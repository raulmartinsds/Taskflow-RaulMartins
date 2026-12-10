const taskService = require("../services/task.service");

const PRIORIDADES = ["baja", "media", "alta"];

const listar = (req, res) => {
    res.status(200).json(taskService.obtenerTodas());
};

const crear = (req, res) => {
    const { texto, prioridad } = req.body || {};

    if (typeof texto !== "string" || texto.trim() === "" || texto.trim().length > 100) {
        return res.status(400).json({ error: "El texto es obligatorio y debe tener entre 1 y 100 caracteres." });
    }
    if (!PRIORIDADES.includes(prioridad)) {
        return res.status(400).json({ error: "La prioridad debe ser baja, media o alta." });
    }

    const nuevaTarea = taskService.crearTarea({ texto: texto.trim(), prioridad });
    res.status(201).json(nuevaTarea);
};

const actualizar = (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "El id debe ser un número entero." });
    }

    const { completada } = req.body || {};
    if (typeof completada !== "boolean") {
        return res.status(400).json({ error: "El campo completada debe ser true o false." });
    }

    const tarea = taskService.actualizarTarea(id, { completada });
    res.status(200).json(tarea);
};

const eliminar = (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "El id debe ser un número entero." });
    }

    taskService.eliminarTarea(id);
    res.status(204).send();
};

module.exports = { listar, crear, actualizar, eliminar };