
const formulario = document.getElementById("form-tareas");
const inputTarea = document.getElementById("add-tarea");
const lista = document.getElementById("lista-tareas");
const plantilla = document.getElementById("plantilla-tarea");
const statTotal = document.getElementById("total");
const statPend = document.getElementById("pend");
const statCompl = document.getElementById("compl");
const botonesfiltro = document.querySelectorAll("[data-filtro]");
const selectPrioridad = document.getElementById("prioridad");
const filtroPrioridad = document.getElementById("filtro-prioridad");
const inputBusqueda = document.getElementById("buscar-tarea");

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
let filtroActual = "todos";
let prioridadActual = "todas";
let busquedaActual = "";

/**
 * Guarda el array de tareas en LocalStorage.
 */
function guardar() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

const coloresPrioridad = {
    alta: "bg-rose-100 text-rose-700",
    media: "bg-amber-100 text-amber-700",
    baja: "bg-emerald-100 text-emerald-700"
};

const PRIORIDADES = ["baja", "media", "alta"];

/**
 * Devuelve una prioridad permitida.
 * @param {string} valor - Prioridad seleccionada en el formulario.
 * @returns {string} `valor` si es "baja", "media" o "alta"; en caso contrario, "media".
 */
function prioridadValida(valor) {
    return PRIORIDADES.includes(valor) ? valor : "media";
}

/**
 * Filtra las tareas según su estado, prioridad y texto de búsqueda.
 * @returns {Array<{id: number, texto: string, prioridad: string, completada: boolean}>} Tareas que deben mostrarse.
 */
function tareasVisibles() {
    return tareas.filter(function (tarea) {
        const coincideEstado =
            filtroActual === "todos" ||
            (filtroActual === "pendientes" && !tarea.completada) ||
            (filtroActual === "completadas" && tarea.completada);

        const coincidePrioridad =
            prioridadActual === "todas" ||
            tarea.prioridad === prioridadActual;

        const coincideBusqueda =
            tarea.texto.toLocaleLowerCase("es").includes(busquedaActual);

        return coincideEstado && coincidePrioridad && coincideBusqueda;
    });
}

/**
 * Pone en mayúscula la primera letra de un texto.
 * @param {string} texto - Texto que se va a transformar.
 * @returns {string} Texto con la primera letra en mayúscula.
 */
function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/**
 * Crea el elemento de lista de una tarea y lo añade al DOM.
 * @param {{id: number, texto: string, prioridad: string, completada: boolean}} tarea - Tarea que se va a pintar.
 */
function pintarTarea(tarea) {
    const copia = plantilla.content.cloneNode(true);
    const li = copia.querySelector("li");
    li.dataset.id = tarea.id;

    const texto = copia.querySelector(".texto");
    texto.textContent = tarea.texto;

    if (tarea.completada) {
        texto.classList.add("line-through", "opacity-60");
    }

    const check = copia.querySelector(".check");
    check.checked = tarea.completada;
    check.setAttribute("aria-label", "Marcar como completada: " + tarea.texto);

    copia.querySelector(".elim").setAttribute("aria-label", "Eliminar tarea: " + tarea.texto);

    const clave = coloresPrioridad[tarea.prioridad] ? tarea.prioridad : "media";
    const etiqueta = copia.querySelector(".prioridad");
    etiqueta.textContent = capitalizar(clave);
    etiqueta.classList.add(...coloresPrioridad[clave].split(" "));

    lista.appendChild(copia);
}

/**
 * Actualiza los contadores de total, pendientes y completadas.
 */
function pintarEstadisticas() {
    const total = tareas.length;

    const completadas = tareas.filter(function (tarea) {
        return tarea.completada;
    }).length;

    statTotal.textContent = total;
    statCompl.textContent = completadas;
    statPend.textContent = total - completadas;
}

/**
 * Marca el botón del filtro que está activo.
 */
function marcarFiltroActivo() {
    botonesfiltro.forEach(function (boton) {
        const activo = boton.dataset.filtro === filtroActual;

        boton.setAttribute("aria-pressed", String(activo));
        boton.classList.toggle("bg-acento", activo);
        boton.classList.toggle("bg-cabecera", !activo);
    });
}

/**
 * Vuelve a pintar la lista, las estadísticas y el filtro activo.
 */
function render() {
    lista.innerHTML = "";
    tareasVisibles().forEach(pintarTarea);
    pintarEstadisticas();
    marcarFiltroActivo();
}

render();

inputTarea.addEventListener("input", function () {
    inputTarea.setCustomValidity("");
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const texto = inputTarea.value.trim();

    if (texto === "") {
        inputTarea.setCustomValidity("Escribe una tarea.");
        inputTarea.reportValidity();
        return;
    }

    inputTarea.setCustomValidity("");

    const nuevaTarea = {
        id: Date.now(),
        texto: texto,
        prioridad: prioridadValida(selectPrioridad.value),
        completada: false
    };

    tareas.push(nuevaTarea);
    guardar();
    inputTarea.value = "";
    render();
});

lista.addEventListener("click", function (evento) {
    if (evento.target.classList.contains("elim")) {
        const li = evento.target.closest("li");
        const id = Number(li.dataset.id);

        tareas = tareas.filter(function (tarea) {
            return tarea.id !== id;
        });

        guardar();
        render();

        const siguiente = lista.querySelector(".elim");

        if (siguiente) {
            siguiente.focus();
        }
    }
});

/**
 * Obtiene el id de la tarea asociada a un elemento de la lista.
 * @param {Element} elemento - Elemento situado dentro del `li` de la tarea.
 * @returns {number} Id numérico de la tarea.
 */
function idDesde(elemento) {
    return Number(elemento.closest("li").dataset.id);
}

/**
 * Cambia el estado de una tarea, la guarda y vuelve a pintar la lista.
 * @param {number} id - Id de la tarea.
 * @param {boolean} completada - Nuevo estado de la tarea.
 * @returns {boolean} `true` si la tarea existía y se actualizó.
 */
function marcarCompletada(id, completada) {
    const tarea = tareas.find(function (t) {
        return t.id === id;
    });

    if (!tarea) {
        return false;
    }

    tarea.completada = completada;
    guardar();
    render();

    return true;
}

/**
 * Devuelve el foco al checkbox de una tarea.
 * @param {number} id - Id de la tarea.
 */
function enfocarCheck(id) {
    const checkNuevo = lista.querySelector('li[data-id="' + id + '"] .check');

    if (checkNuevo) {
        checkNuevo.focus();
    }
}

/**
 * Actualiza una tarea cuando cambia su checkbox.
 * @param {Event} evento - Evento change de la lista.
 */
function alCompletarTarea(evento) {
    if (!evento.target.classList.contains("check")) {
        return;
    }

    const id = idDesde(evento.target);
    const actualizada = marcarCompletada(id, evento.target.checked);

    if (actualizada) {
        enfocarCheck(id);
    }
}

lista.addEventListener("change", alCompletarTarea);

botonesfiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
        filtroActual = boton.dataset.filtro;
        render();
    });
});

/**
 * Actualiza el filtro de prioridad seleccionado.
 */
filtroPrioridad.addEventListener("change", function () {
    prioridadActual = filtroPrioridad.value;
    render();
});

/**
 * Actualiza la búsqueda mientras el usuario escribe.
 */
inputBusqueda.addEventListener("input", function () {
    busquedaActual = inputBusqueda.value.trim().toLocaleLowerCase("es");
    render();
});
