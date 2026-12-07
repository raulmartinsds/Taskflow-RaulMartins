# Punto 5. Ingeniería de prompts y experimentos con IA

## 5.1. Definición de roles

Para esta actividad se ha utilizado un prompt con definición de rol, indicando a la IA que actuara como un desarrollador web senior especializado en JavaScript, HTML y Tailwind CSS.

El objetivo era analizar la función `render()` del archivo `scripts.js` de TaskFlow, explicar su funcionamiento y describir qué otras funciones utiliza, sin modificar el código.

La IA explicó que la función `render()` se encarga de actualizar la interfaz de la aplicación. Para ello:

- Limpia el contenido actual de la lista de tareas.
- Utiliza `tareasVisibles()` para obtener las tareas que deben mostrarse.
- Llama a `pintarTarea()` para representar cada tarea.
- Actualiza las estadísticas mediante `pintarEstadisticas()`.
- Actualiza el aspecto de los filtros con `marcarFiltroActivo()`.

Con este experimento se ha comprobado que definir un rol ayuda a obtener respuestas más enfocadas en el contexto del proyecto.

## 5.2. Few-shot prompting

En este apartado se ha utilizado la técnica few-shot prompting, proporcionando a la IA dos ejemplos de peticiones y respuestas para que siguiera el mismo formato.

Los ejemplos utilizados fueron:

**Ejemplo 1:**
- Petición: Añadir una búsqueda de tareas.
- Respuesta esperada: Implementar un campo de búsqueda que permita localizar tareas por su título.

**Ejemplo 2:**
- Petición: Añadir un filtro por prioridad.
- Respuesta esperada: Incorporar opciones para mostrar únicamente las tareas de prioridad baja, media o alta.

Después se pidió a la IA que propusiera una funcionalidad nueva para TaskFlow siguiendo el mismo formato.

La IA propuso ordenar las tareas por prioridad, mostrando primero las de prioridad alta, después las de prioridad media y finalmente las de prioridad baja.

También proporcionó un ejemplo de implementación utilizando JavaScript y el método `sort()`, creando una copia del array original para evitar modificarlo directamente.

Con este experimento se ha comprobado que proporcionar ejemplos ayuda a orientar el formato y el tipo de respuesta de la IA.

## 5.4. Ampliación de TaskFlow con nuevas funcionalidades

En este apartado se ha ampliado la aplicación TaskFlow incorporando nuevas funcionalidades con ayuda de la inteligencia artificial.

Las mejoras realizadas han sido las siguientes:

**Filtro por prioridad:**

Se ha añadido un selector que permite mostrar únicamente las tareas de prioridad alta, media o baja.

**Buscador de tareas:**

Se ha incorporado un campo de búsqueda que permite localizar tareas escribiendo parte de su título. La búsqueda se actualiza automáticamente mientras se escribe.

**Combinación de filtros:**

El filtro por prioridad y el buscador funcionan junto con los filtros de estado que ya tenía la aplicación: todos, pendientes y completadas.

**Edición asistida por IA:**

También se ha realizado una edición del proyecto con ayuda de inteligencia artificial para mejorar y trabajar sobre el código de TaskFlow.

Después de implementar las mejoras, se han realizado pruebas para comprobar que las nuevas funcionalidades funcionan correctamente.
