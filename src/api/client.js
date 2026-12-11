const esLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.protocol === "file:";

const API_URL = esLocal
    ? "http://localhost:3000/api/v1/tasks"
    : "https://taskflow-api-eosin.vercel.app/api/v1/tasks";

async function manejarRespuesta(respuesta) {
    if (respuesta.status === 204) {
        return null;
    }

    const datos = await respuesta.json().catch(function () {
        return {};
    });

    if (!respuesta.ok) {
        throw new Error(datos.error || "Error HTTP " + respuesta.status);
    }

    return datos;
}

async function obtenerTareas() {
    const respuesta = await fetch(API_URL);
    return manejarRespuesta(respuesta);
}

async function crearTareaApi(tarea) {
    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tarea)
    });
    return manejarRespuesta(respuesta);
}

async function actualizarTareaApi(id, cambios) {
    const respuesta = await fetch(API_URL + "/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cambios)
    });
    return manejarRespuesta(respuesta);
}

async function eliminarTareaApi(id) {
    const respuesta = await fetch(API_URL + "/" + id, { method: "DELETE" });
    return manejarRespuesta(respuesta);
}