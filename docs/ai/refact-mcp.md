# Punto 4. Refactorización y configuración de servidores MCP

## 4.1. Refactorización del código

En este apartado se ha realizado una refactorización del código JavaScript de TaskFlow para mejorar su organización, legibilidad y mantenimiento, manteniendo el funcionamiento original de la aplicación.

Se han revisado y organizado las funciones existentes, procurando que cada una tenga una responsabilidad concreta.

También se han añadido validaciones para evitar datos incorrectos, como prioridades no válidas o textos vacíos.

## 4.2. Documentación con JSDoc

Se ha añadido documentación JSDoc a las 12 funciones del archivo `scripts.js`.

Esta documentación permite identificar qué hace cada función, qué parámetros recibe y qué devuelve, facilitando la comprensión y el mantenimiento del código.

## 4.3. Configuración del servidor MCP

Se ha configurado el servidor MCP filesystem en Cursor para permitir que la IA pueda acceder a los archivos del proyecto TaskFlow.

Para ello, se ha creado el archivo `.cursor/mcp.json` con la siguiente configuración:

    {
      "mcpServers": {
        "filesystem": {
          "command": "C:\\Program Files\\nodejs\\npx.cmd",
          "args": [
            "-y",
            "@modelcontextprotocol/server-filesystem",
            "C:\\Users\\Raúl Martins\\Desktop\\Taskflow-RaulMartins"
          ]
        }
      }
    }


## 4.4. Comprobación de la conexión

Después de configurar el servidor, Cursor mostró que el servidor filesystem estaba conectado y que tenía 16 herramientas habilitadas.

## Conclusión

Se ha completado la refactorización del código de TaskFlow, se ha documentado mediante JSDoc y se ha configurado el servidor MCP filesystem en Cursor.
