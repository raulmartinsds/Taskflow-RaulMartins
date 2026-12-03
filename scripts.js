const formulario= document.getElementById("form-tareas");
const inputTarea=document.getElementById("add-tarea");
const lista = document.getElementById("lista-tareas");
const plantilla = document.getElementById("plantilla-tarea");
const statTotal=document.getElementById("total");
const statPend= document.getElementById("pend");
const statCompl= document.getElementById("compl");
const botonesfiltro= document.querySelectorAll("[data-filtro]");
const selectPrioridad = document.getElementById("prioridad");

let tareas =JSON.parse(localStorage.getItem("tareas")) || [];
let filtroActual ="todos";

function guardar(){
    localStorage.setItem("tareas", JSON.stringify(tareas));
}
const coloresPrioridad = {
    alta: "bg-rose-100 text-rose-700",
    media: "bg-amber-100 text-amber-700",
    baja: "bg-emerald-100 text-emerald-700"
};

function render(){
    lista.innerHTML="";

    const visibles= tareas.filter(function(tarea){
        if(filtroActual==="pendientes"){
            return !tarea.completada;
        }
        if(filtroActual === "completadas"){
            return tarea.completada;
        }
        return true;
    })
    visibles.forEach(function(tarea) {
        const copia=plantilla.content.cloneNode(true);
        const li= copia.querySelector("li");
        li.dataset.id =tarea.id;
        const texto= copia.querySelector(".texto");
        texto.textContent= tarea.texto;
        const check=copia.querySelector(".check");
        check.checked= tarea.completada;
        check.setAttribute("aria-label", "Marcar como completada: "+tarea.texto);

        const botonElim = copia.querySelector(".elim");
        botonElim.setAttribute("aria-label", "Eliminar tarea: "+tarea.texto);
        const prioridad = tarea.prioridad || "media";
        const etiqueta = copia.querySelector(".prioridad");
        etiqueta.textContent = prioridad.charAt(0).toUpperCase() + prioridad.slice(1);
        etiqueta.className += " " + coloresPrioridad[prioridad];
        if(tarea.completada){
            texto.classList.add("line-through", "opacity-60");
        }
        lista.appendChild(copia);
    });


    const total = tareas.length;
    const completadas = tareas.filter(function(t){
        return t.completada;
    }).length;
    statTotal.textContent=total;
    statCompl.textContent=completadas
    statPend.textContent=total-completadas;;


    botonesfiltro.forEach(function (boton) {
    const activo = boton.dataset.filtro === filtroActual;
    boton.setAttribute("aria-pressed", activo);
    boton.classList.toggle("bg-acento", activo);
    boton.classList.toggle("bg-cabecera", !activo);
});
}
render();

formulario.addEventListener("submit", function(evento){
    evento.preventDefault();
    const texto= inputTarea.value.trim();
    if(texto==""){
        return;
    }
    const nuevaTarea={id: Date.now(), texto:texto,prioridad: selectPrioridad.value, completada:false};
    tareas.push(nuevaTarea);
    guardar();
    inputTarea.value="";
    render();
});

lista.addEventListener("click", function(evento){
    if(evento.target.classList.contains("elim")){
        const li=evento.target.closest("li");
        const id=Number(li.dataset.id);
        tareas= tareas.filter(function(tarea){
            return tarea.id!==id;
        });
        guardar();
        render();
        const siguiente = lista.querySelector(".elim");
        if (siguiente) {
            siguiente.focus();
        }
    }
});
lista.addEventListener("change", function (evento) {
    if (evento.target.classList.contains("check")) {
        const li = evento.target.closest("li");
        const id = Number(li.dataset.id);

        const tarea = tareas.find(function (t) {
            return t.id === id;
        });
        tarea.completada = evento.target.checked;
        guardar();
        render();
        const checkNuevo = lista.querySelector('li[data-id="' + id + '"] .check');
        if (checkNuevo) {
            checkNuevo.focus();
        }
    }
});

botonesfiltro.forEach(function(boton){
    boton.addEventListener("click", function(){
        filtroActual=boton.dataset.filtro;
        render();
    })
})

