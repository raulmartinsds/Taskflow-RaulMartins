# Pruebas de la API

**Herramienta:** Thunder Client
**URL base:** `http://localhost:3000/api/v1/tasks`

Las pruebas se hicieron con el servidor recién reiniciado, de modo que la primera tarea creada tiene `id: 1`.

## Casos correctos

| Petición | Esperado | Obtenido |
|---|---|---|
| `GET /` sin tareas | 200 y `[]` | 200 y `[]` |
| `POST /` con `{"texto": "Probar la API", "prioridad": "alta"}` | 201 y la tarea creada | 201 y `{"id": 1, "texto": "Probar la API", "prioridad": "alta", "completada": false}` |
| `GET /` con una tarea | 200 y un array con la tarea | 200 y un array con la tarea de `id: 1` |
| `PATCH /1` con `{"completada": true}` | 200 y la tarea actualizada | 200 y la tarea con `"completada": true` |
| `DELETE /1` | 204 sin cuerpo | 204 sin cuerpo |

## Casos con error forzado

| Petición | Esperado | Obtenido |
|---|---|---|
| `POST /` sin el campo `texto` | 400 | 400 y `{"error": "El texto es obligatorio y debe tener entre 1 y 100 caracteres."}` |
| `POST /` con `"texto": ""` | 400 | 400 y el mismo mensaje |
| `POST /` con un texto de más de 100 caracteres | 400 | 400 y el mismo mensaje |
| `POST /` con `"prioridad": "extrema"` | 400 | 400 y `{"error": "La prioridad debe ser baja, media o alta."}` |
| `POST /` con JSON mal formado (`{"texto": "hola",`) | 400 | 400 y `{"error": "El cuerpo de la petición no es un JSON válido."}` |
| `PATCH /abc` con `{"completada": true}` | 400 | 400 y `{"error": "El id debe ser un número entero."}` |
| `PATCH /1` con `{"completada": "si"}` | 400 | 400 y `{"error": "El campo completada debe ser true o false."}` |
| `PATCH /999` con `{"completada": true}` | 404 | 404 y `{"error": "Recurso no encontrado."}` |
| `DELETE /abc` | 400 | 400 y `{"error": "El id debe ser un número entero."}` |
| `DELETE /999` | 404 | 404 y `{"error": "Recurso no encontrado."}` |
| `GET /api/v1/tareas` (ruta inexistente) | 404 | 404 y `{"error": "Ruta no encontrada."}` |

## Conclusiones

- Todas las peticiones con datos inválidos se rechazan en el controlador con un 400 y no llegan al servicio.
- Los errores `NOT_FOUND` del servicio se convierten en un 404 mediante el middleware global de errores, que antes devolvía un 500.
- Los fallos inesperados responden con un mensaje genérico y la traza completa solo se registra en la consola del servidor.
- Al guardar un archivo, nodemon reinicia el servidor y las tareas en memoria se vacían, algo previsto al no haber base de datos.