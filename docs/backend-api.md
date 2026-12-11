## 1. Axios

### ¿Qué es?

Axios es una biblioteca de JavaScript que permite realizar peticiones HTTP desde el navegador o desde Node.js. Se utiliza para enviar y recibir información entre una aplicación y un servidor.

### ¿Para qué se utiliza?

Permite realizar operaciones como GET, POST, PATCH y DELETE. También facilita el tratamiento de las respuestas y los errores que se producen durante las peticiones.

Entre sus características destacan:

- Permite enviar y recibir datos de una API.
- Facilita el tratamiento de las respuestas.
- Permite configurar cabeceras y parámetros.
- Dispone de interceptores para ejecutar código antes o después de una petición.

### Relación con TaskFlow

En nuestro proyecto utilizamos `fetch` en el archivo `src/api/client.js` para comunicarnos con la API REST.

Axios podría utilizarse para realizar las mismas operaciones. La principal diferencia es que `fetch` viene integrado en JavaScript, mientras que Axios es una biblioteca externa que habría que instalar.

## 2. Postman

### ¿Qué es?

Postman es una herramienta que permite realizar peticiones HTTP a una API para comprobar su funcionamiento sin necesidad de tener un frontend conectado.

### ¿Para qué se utiliza?

Permite enviar peticiones GET, POST, PATCH y DELETE, introducir datos en formato JSON y comprobar las respuestas del servidor.

También permite guardar peticiones en colecciones para organizar las pruebas y repetirlas cuando sea necesario.

Entre sus principales utilidades destacan:

- Comprobar si los endpoints responden correctamente.
- Enviar información al servidor.
- Revisar los códigos de estado HTTP.
- Comprobar los mensajes de error.
- Organizar las peticiones en colecciones.

### Relación con TaskFlow

Durante el desarrollo de TaskFlow hemos utilizado Thunder Client, una extensión integrada en Visual Studio Code que permite realizar este mismo tipo de pruebas.

Con ella hemos comprobado que nuestra API permite crear, consultar, actualizar y eliminar tareas. También hemos probado diferentes situaciones de error, como enviar datos incorrectos o intentar eliminar una tarea que no existe.

Postman ofrece funcionalidades similares, pero funciona como una plataforma independiente, mientras que Thunder Client está integrado en Visual Studio Code.

## 3. Sentry

### ¿Qué es?

Sentry es una plataforma de monitorización que permite detectar, registrar y analizar errores que se producen en una aplicación mientras está funcionando.

### ¿Para qué se utiliza?

Se utiliza para localizar problemas que pueden aparecer cuando una aplicación está desplegada y siendo utilizada por otras personas.

Entre sus principales funciones destacan:

- Detectar errores automáticamente.
- Registrar información sobre cuándo y dónde se producen.
- Mostrar detalles y trazas de los errores.
- Ayudar a encontrar el origen de los problemas.
- Facilitar el seguimiento de errores en producción.

### Relación con TaskFlow

En nuestro backend utilizamos `console.error(err)` para registrar en la consola los errores inesperados del servidor.

Sentry permitiría ampliar esta funcionalidad, ya que podríamos recibir información sobre los errores que se producen en producción, por ejemplo, cuando TaskFlow está desplegado en Vercel.

De esta manera, sería más sencillo detectar y analizar problemas sin depender únicamente de la consola del servidor.

## 4. Swagger (OpenAPI)

### ¿Qué es?

Swagger es un conjunto de herramientas que permite diseñar, documentar y probar APIs REST utilizando la especificación OpenAPI.

OpenAPI es un estándar que permite describir cómo funciona una API, incluyendo sus rutas, métodos HTTP, datos necesarios y respuestas posibles.

### ¿Para qué se utiliza?

Permite generar documentación de una API de forma organizada e interactiva.

Entre sus principales posibilidades destacan:

- Documentar los endpoints disponibles.
- Explicar qué datos necesita cada petición.
- Mostrar los códigos de respuesta HTTP.
- Describir los parámetros y las respuestas.
- Probar las operaciones desde una interfaz web mediante Swagger UI.

### Relación con TaskFlow

Nuestra API dispone de diferentes endpoints para gestionar las tareas:

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/v1/tasks` | Obtener todas las tareas. |
| POST | `/api/v1/tasks` | Crear una tarea. |
| PATCH | `/api/v1/tasks/:id` | Actualizar una tarea. |
| DELETE | `/api/v1/tasks/:id` | Eliminar una tarea. |

Actualmente explicamos estas operaciones en el README del proyecto.

Con Swagger podríamos ampliar esa documentación y permitir que otros desarrolladores consultasen y probasen los endpoints desde una interfaz web, sin necesidad de revisar el código fuente.

## Conclusión

Estas cuatro herramientas permiten cubrir diferentes necesidades durante el desarrollo y mantenimiento de una aplicación.

Axios facilita la comunicación con una API, Postman permite comprobar que las peticiones funcionan correctamente, Sentry ayuda a detectar y analizar errores cuando la aplicación está en funcionamiento y Swagger permite documentar los endpoints de forma interactiva.
