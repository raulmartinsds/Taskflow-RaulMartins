## 1. Explicación de conceptos

### Prompt utilizado (idéntico en ambas)

```
Soy estudiante de ASIR (administración de sistemas y redes) y quiero repasar cómo funciona el DNS.

Explícame qué ocurre, paso a paso, desde que escribo "www.ejemplo.com" en el navegador hasta que obtengo la dirección IP. Incluye el papel del resolvedor, los servidores raíz, los TLD y los servidores autoritativos, y para qué sirve la caché.

Condiciones:
- Máximo 250 palabras.
- Un esquema numerado con los pasos de la consulta.
- Una tabla con los tipos de registro más comunes (A, AAAA, CNAME, MX y NS) y para qué sirve cada uno.
- Al final, un comando de Windows o Linux para comprobar una resolución, con un ejemplo de salida.
- Si algo depende de la configuración, dímelo en lugar de suponerlo.
```

### Resumen de la respuesta de ChatGPT

Organiza la respuesta con encabezados y negritas. Describe la consulta en 7 pasos: solicitud del navegador, comprobación de la caché local, resolvedor recursivo, servidor raíz, servidor TLD, servidor autoritativo y respuesta con almacenamiento en caché durante el TTL. Explica la utilidad de la caché (menor tiempo de respuesta, menos consultas repetidas y menos tráfico DNS) e incluye la tabla de registros A, AAAA, CNAME, MX y NS. Propone `nslookup` con una salida ilustrativa y explica los campos `Server` y `Non-authoritative answer`. Termina con una advertencia genérica: el resolvedor, la caché y las IP dependen de la configuración y del estado del DNS.

### Resumen de la respuesta de Claude

Explica la consulta en 6 pasos: caché del navegador y del sistema (incluido el archivo `hosts`), resolvedor recursivo, servidor raíz, servidor TLD, servidor autoritativo y almacenamiento en caché según el TTL. Relaciona la caché con la latencia y con el retraso en la propagación de cambios de DNS. Incluye la tabla de registros A, AAAA, CNAME, MX y NS y `nslookup` con una salida de ejemplo con una IP del rango reservado para documentación. Cierra con tres factores concretos que dependen de la configuración: el resolvedor usado (DHCP o manual), el TTL de cada dominio y el DNS sobre HTTPS.

### Conclusión

Las dos respuestas son correctas y cumplen casi todas las condiciones del prompt. ChatGPT destaca por un formato más visual y por explicar los campos de la salida de `nslookup`. Claude destaca por concretar de qué depende la configuración y por relacionar la caché con la propagación de los cambios. 

## 2. Detección de errores

### Prompt utilizado (idéntico en ambas)

Actúa como revisor de código senior de JavaScript. Este fragmento es de mi app TaskFlow (HTML, Tailwind y JavaScript sin librerías). Los datos están en un array "tareas" de objetos {id: número, texto, completada, prioridad}. Cada <li> guarda el id de su tarea en data-id, y existe una función guardar() que escribe el array en LocalStorage y otra render() que dibuja la lista.

Revisa el código sin reescribirlo entero. Para cada error que encuentres indica:
1. Qué falla y por qué.
2. Cómo reproducirlo.
3. La corrección mínima.

Ordena los errores de más a menos grave. Si algo no es un error, no lo incluyas. Si necesitas suponer algo, dímelo.

```js
function eliminarTarea(id) {
    const indice = tareas.findIndex(function (t) { return t.id === id; });
    tareas.splice(indice, 1);
    render();
}

lista.addEventListener("click", function (evento) {
    if (evento.target.classList.contains("elim")) {
        const id = evento.target.closest("li").dataset.id;
        eliminarTarea(id);
    }
});

const pendientes = tareas.filter(function (t) { return t.completada = false; });
```

### Resultados

| Criterio | ChatGPT | Claude |
|---|---|---|
| Fallos detectados (de 4) | 3 como error (1, 2 y 4); el fallo 3 solo en una nota y dentro de su código corregido | 4 |
| Falsos positivos | 0 | 0 |
| Relaciona el fallo 2 con el 1 | No: trata el -1 como el caso de un id inexistente | Sí, explica que el -1 viene de la comparación y que el fallo es silencioso |
| Explicación correcta | Sí | Sí |
| Corrección propuesta funciona | Sí | Sí |
| Orden por gravedad | Filtro, tipo del id, `splice` | Tipo del id, filtro, `guardar()` |
| Extras | Nota sobre `guardar()` | Tres suposiciones explícitas, incluida la de `closest(".elim")` si el botón tuviera hijos |

### Conclusión

Ninguna respuesta se inventó fallos. Claude encontró los cuatro, entendió que dos de ellos estaban encadenados y declaró lo que suponía. ChatGPT fue más estructurado y detectó los tres fallos principales, pero dejó el de `guardar()` como una nota.

## 3. Generación de funciones desde lenguaje natural

### Prompt utilizado (idéntico en ambas)

Actúa como desarrollador senior de JavaScript especializado en aplicaciones web.

Estoy desarrollando TaskFlow, una aplicación de gestión de tareas realizada con HTML, Tailwind CSS y JavaScript puro, sin librerías externas.

Los datos se almacenan en un array llamado `tareas`, formado por objetos con esta estructura:

- `id`: número identificador.
- `texto`: descripción de la tarea.
- `completada`: booleano que indica si está finalizada.
- `prioridad`: puede ser "alta", "media" o "baja".

Necesito que generes una función JavaScript llamada `filtrarTareas()` que permita filtrar las tareas según dos criterios:

1. Estado: todas, pendientes o completadas.
2. Prioridad: todas, alta, media o baja.

Requisitos:

- Debe utilizar el método `filter()`.
- No debe modificar el array original `tareas`.
- Debe permitir combinar los dos filtros.
- Debe devolver un nuevo array con los resultados.
- Debe contemplar valores de filtro no válidos de forma segura.
- No utilices librerías externas.

Explícame brevemente cómo funciona la función y proporciona tres ejemplos de uso con resultados esperados.

### Resumen de las diferencias

| Aspecto | ChatGPT | Claude |
|---|---|---|
| Firma | `filtrarTareas(estado, prioridad)`, usa el array global `tareas` | `filtrarTareas(tareas, estado, prioridad)`, recibe el array como parámetro |
| Valores no válidos | Devuelve `[]` | Los trata como `"todas"` y no filtra por ese criterio |
| Normalización de la entrada | No (`"Alta"` o `" alta"` se consideran no válidos) | Sí (minúsculas, sin espacios y conversión a texto) |
| Comprobación de que `tareas` sea un array | No: falla si `tareas` no existe | Sí: devuelve `[]` si no es un array |
| No modifica el original | Sí | Sí |
| Estilo | `function` y bucles claros, como el código de TaskFlow | Funciones flecha y más defensiva |
| Explicación | Paso a paso numerada | Párrafo resumido |
| Ejemplos de uso | 3, con resultados correctos | 3, con resultados correctos (incluye uno con valores no válidos) |

### Conclusión

Las dos funciones son correctas con valores válidos y cumplen los requisitos principales. ChatGPT es más sencilla y fácil de leer, y encaja con el estilo del proyecto. Claude es más robusta y reutilizable, a costa de más código. 

