# TaskFlow

Aplicación web de gestión de tareas: permite crear, completar, eliminar y filtrar tareas con prioridades, y muestra estadísticas en tiempo real. Está formada por un frontend (HTML, Tailwind CSS y JavaScript) y una API REST propia construida con Node.js y Express. Funciona en móvil y escritorio.

## Demo

- Web: https://primerproyectoraul.vercel.app/
- API: https://taskflow-api-eosin.vercel.app/api/v1/tasks

## Funcionalidades

- Crear tareas con un formulario validado, tanto en el cliente como en el servidor
- Marcar tareas como completadas y eliminarlas
- Filtrar por todos, pendientes y completadas
- Prioridades (alta, media y baja) con etiquetas de color
- Estadísticas en tiempo real: total, pendientes y completadas
- Estados de red en la interfaz: indicador de carga, aviso de error y botón para reintentar
- Diseño responsive (móvil y escritorio)
- Accesibilidad: uso completo con teclado, foco visible, etiquetas `label`, atributos `aria` y gestión del foco al completar o eliminar tareas
- Datos gestionados por una API REST

## Tecnologías

**Frontend**
- HTML5 semántico y `<template>` para dibujar las tareas
- CSS3 y Tailwind CSS
- JavaScript con `fetch`, `async/await` y manejo de errores

**Backend**
- Node.js y Express
- `cors`, `dotenv` y `nodemon`
- Arquitectura por capas (rutas, controladores y servicios)

**Herramientas y despliegue**
- Git y GitHub, con ramas y Pull Requests
- Vercel, con despliegue automático desde `main`
- Figma (wireframes) y Thunder Client (pruebas de la API)

## Arquitectura

```
Taskflow-RaulMartins/
├── index.html
├── scripts.js                 # Lógica de la interfaz y estados de red
├── src/
│   └── api/
│       └── client.js          # Capa de red: funciones fetch hacia la API
├── wireframe/                 # Wireframes del diseño
├── docs/
│   ├── ai/                    # Documentación sobre IA aplicada al desarrollo
│   ├── pruebas-api.md         # Pruebas de la API
│   └── backend-api.md         # Herramientas del ecosistema backend
└── server/
    ├── .env.example
    ├── package.json
    └── src/
        ├── index.js                        # Arranque y middlewares
        ├── config/env.js                   # Variables de entorno
        ├── routes/task.routes.js           # Rutas
        ├── controllers/task.controller.js  # Validación y respuestas HTTP
        └── services/task.service.js        # Lógica de negocio
```

El backend aplica el principio de separación de responsabilidades en tres capas:

- **Rutas:** asocian un verbo HTTP y una URL con un controlador. No toman decisiones.
- **Controladores:** extraen los datos de la petición (`req.params`, `req.body`), los validan en la frontera de red y responden con el código HTTP adecuado. No contienen lógica de negocio.
- **Servicios:** contienen la lógica de negocio y no conocen Express, `req` ni `res`. Cuando algo falla lanzan un error estándar (por ejemplo, `NOT_FOUND`).

En el frontend, `src/api/client.js` concentra todas las llamadas a la API, y `scripts.js` se ocupa de la interfaz. El estado de la aplicación es un array de tareas que se sincroniza con el servidor: primero se confirma el cambio en la API y después se actualiza la pantalla.

## Middlewares

Cada petición atraviesa una cadena de middlewares, funciones con acceso a `req`, `res` y `next`, en el orden en que se registran:

1. `cors()`: añade las cabeceras que permiten al navegador consultar la API desde otro origen.
2. `express.json()`: convierte el cuerpo JSON de la petición en un objeto disponible en `req.body`.
3. Router de tareas, montado bajo el prefijo versionado `/api/v1/tasks`.
4. Middleware de ruta no encontrada: responde con un 404 en JSON si ninguna ruta atendió la petición.
5. Middleware global de errores (con cuatro parámetros: `err, req, res, next`). Traduce los errores a códigos HTTP:
   - `NOT_FOUND` lanzado por el servicio, a 404.
   - JSON mal formado, a 400.
   - Cualquier error inesperado se registra en la consola del servidor y se responde con un 500 y un mensaje genérico, sin filtrar detalles técnicos al cliente.

## API REST

URL base: `/api/v1/tasks`

| Método | Ruta | Descripción | Respuesta |
|---|---|---|---|
| GET | `/` | Lista todas las tareas | 200 |
| POST | `/` | Crea una tarea | 201 |
| PATCH | `/:id` | Marca una tarea como completada o pendiente | 200 |
| DELETE | `/:id` | Elimina una tarea | 204, sin cuerpo |

### Validaciones

- `texto`: obligatorio, de tipo cadena, de 1 a 100 caracteres una vez eliminados los espacios.
- `prioridad`: obligatoria, con uno de estos valores: `baja`, `media` o `alta`.
- `completada`: debe ser un booleano (`true` o `false`).
- `id`: debe ser un número entero.

## Cómo ejecutarlo en local

Requisitos: Node.js y npm.

1. Clona el repositorio:
   ```
   git clone https://github.com/raulmartinsds/Taskflow-RaulMartins.git
   cd Taskflow-RaulMartins
   ```
2. Prepara el servidor:
   ```
   cd server
   copy .env.example .env
   npm install
   ```
   En macOS o Linux, usa `cp .env.example .env`.
3. Arráncalo:
   ```
   npm run dev
   ```
   El servidor queda escuchando en `http://localhost:3000`.
4. Abre `index.html` en el navegador. El cliente detecta que es un entorno local y usa la API en `localhost:3000`.

## Despliegue

El proyecto se publica en Vercel con dos proyectos conectados al mismo repositorio:

- **Frontend:** la raíz del repositorio, como sitio estático.
- **Backend:** la carpeta `server` (Root Directory), como aplicación Express que Vercel ejecuta como función.

Para que funcione en ambos entornos:

- `server/src/index.js` solo abre el puerto cuando no está en Vercel, y exporta la aplicación con `module.exports = app`.
- `server/src/config/env.js` solo exige la variable `PORT` fuera de Vercel.
- `src/api/client.js` elige la URL de la API según el entorno: `localhost:3000` en local y la dirección de Vercel en producción.

Cada cambio en `main` se despliega automáticamente.

## Documentación adicional

- [docs/ai](docs/ai): comparativa de asistentes de IA, flujos de trabajo, prompts y reflexiones
- [docs/pruebas-api.md](docs/pruebas-api.md): pruebas de la API, incluidos los casos de error
- [docs/backend-api.md](docs/backend-api.md): Axios, Postman, Sentry y Swagger
