const formulario = document.getElementById("form-tareas");
const inputTarea = document.getElementById("add-tarea");
const lista = document.getElementById("lista-tareas");
const plantilla = document.getElementById("plantilla-tarea");
const statTotal = document.getElementById("total");
const statPend = document.getElementById("pend");
const statCompl = document.getElementById("compl");
const botonesfiltro = document.querySelectorAll("[data-filtro]");
const selectPrioridad = document.getElementById("prioridad");
const inputBusqueda = document.getElementById("buscar-tarea");

const estadoCarga = document.getElementById("estado-carga");
const estadoError = document.getElementById("estado-error");
const mensajeError = document.getElementById("mensaje-error");
const botonReintentar = document.getElementById("btn-reintentar");

let tareas = [];
let filtroActual = "todos";

const filtroPrioridad = document.getElementById("filtro-prioridad");
let prioridadActual = "todas";
let busquedaActual = "";

const coloresPrioridad = {
    alta: "bg-rose-100 text-rose-700",
    media: "bg-amber-100 text-amber-700",
    baja: "bg-emerald-100 text-emerald-700"
};

function setCargando(cargando) {
    estadoCarga.classList.toggle("hidden", !cargando);
}

function mostrarError(texto, permitirReintento) {
    mensajeError.textContent = texto;
    botonReintentar.classList.toggle("hidden", !permitirReintento);
    estadoError.classList.remove("hidden");
}

function ocultarError() {
    estadoError.classList.add("hidden");
    mensajeError.textContent = "";
}

function mensajeDe(error) {
    if (error instanceof TypeError) {
        return "No se pudo conectar con el servidor.";
    }
    return error.message;
}

function render() {
    lista.innerHTML = "";

    const visibles = tareas.filter(function (tarea) {
    const coincideEstado =
        filtroActual === "todos" ||
        (filtroActual === "pendientes" && !tarea.completada) ||
        (filtroActual === "completadas" && tarea.completada);

    const coincidePrioridad =
        prioridadActual === "todas" ||
        tarea.prioridad === prioridadActual;
    const coincideBusqueda = 
        tarea.texto.toLowerCase().includes(busquedaActual);    

    return coincideEstado && coincidePrioridad&&coincideBusqueda;
    });

    visibles.sort(function (a, b) {
    const orden = { alta: 1, media: 2, baja: 3 };
    return orden[a.prioridad] - orden[b.prioridad];
    });

    visibles.forEach(function (tarea) {
        const copia = plantilla.content.cloneNode(true);
        const li = copia.querySelector("li");
        li.dataset.id = tarea.id;
        const texto = copia.querySelector(".texto");
        texto.textContent = tarea.texto;
        const check = copia.querySelector(".check");
        check.checked = tarea.completada;
        check.setAttribute("aria-label", "Marcar como completada: " + tarea.texto);

        const botonElim = copia.querySelector(".elim");
        botonElim.setAttribute("aria-label", "Eliminar tarea: " + tarea.texto);

        const prioridad = tarea.prioridad || "media";
        const etiqueta = copia.querySelector(".prioridad");
        etiqueta.textContent = prioridad.charAt(0).toUpperCase() + prioridad.slice(1);
        etiqueta.className += " " + coloresPrioridad[prioridad];

        if (tarea.completada) {
            texto.classList.add("line-through", "opacity-60");
        }
        lista.appendChild(copia);
    });

    const total = tareas.length;
    const completadas = tareas.filter(function (t) {
        return t.completada;
    }).length;
    statTotal.textContent = total;
    statCompl.textContent = completadas;
    statPend.textContent = total - completadas;

    botonesfiltro.forEach(function (boton) {
        const activo = boton.dataset.filtro === filtroActual;
        boton.setAttribute("aria-pressed", activo);
        boton.classList.toggle("bg-petroleo", activo);
        boton.classList.toggle("text-white", activo);
        boton.classList.toggle("bg-cabecera", !activo);
        boton.classList.toggle("text-petroleo", !activo);
    });
}

async function cargarTareas() {
    ocultarError();
    setCargando(true);
    try {
        tareas = await obtenerTareas();
        render();
    } catch (error) {
        mostrarError(mensajeDe(error), true);
    } finally {
        setCargando(false);
    }
}

formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();
    ocultarError();

    const texto = inputTarea.value.trim();
    if (texto === "") {
        return;
    }

    const botonAnadir = formulario.querySelector('button[type="submit"]');
    botonAnadir.disabled = true;

    try {
        const creada = await crearTareaApi({
            texto: texto,
            prioridad: selectPrioridad.value
        });
        tareas.push(creada);
        inputTarea.value = "";
        render();
    } catch (error) {
        mostrarError(mensajeDe(error), false);
    } finally {
        botonAnadir.disabled = false;
    }
});

lista.addEventListener("click", async function (evento) {
    if (evento.target.classList.contains("elim")) {
        const li = evento.target.closest("li");
        const id = Number(li.dataset.id);
        ocultarError();

        try {
            await eliminarTareaApi(id);
            tareas = tareas.filter(function (tarea) {
                return tarea.id !== id;
            });
            render();
            const siguiente = lista.querySelector(".elim");
            if (siguiente) {
                siguiente.focus();
            }
        } catch (error) {
            mostrarError(mensajeDe(error), false);
        }
    }
});

lista.addEventListener("change", async function (evento) {
    if (evento.target.classList.contains("check")) {
        const check = evento.target;
        const li = check.closest("li");
        const id = Number(li.dataset.id);
        ocultarError();

        try {
            const actualizada = await actualizarTareaApi(id, { completada: check.checked });
            tareas = tareas.map(function (t) {
                return t.id === id ? actualizada : t;
            });
            render();
            const checkNuevo = lista.querySelector('li[data-id="' + id + '"] .check');
            if (checkNuevo) {
                checkNuevo.focus();
            }
        } catch (error) {
            check.checked = !check.checked;
            mostrarError(mensajeDe(error), false);
        }
    }
});

botonesfiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
        filtroActual = boton.dataset.filtro;
        render();
    });
});

filtroPrioridad.addEventListener("change", function () {
    prioridadActual = filtroPrioridad.value;
    render();
});
inputBusqueda.addEventListener("input", function () {
    busquedaActual = inputBusqueda.value.trim().toLowerCase();
    render();
});

botonReintentar.addEventListener("click", cargarTareas);

cargarTareas();