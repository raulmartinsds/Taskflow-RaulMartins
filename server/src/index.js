const express = require("express");
const cors = require("cors");
const { PORT } = require("./config/env");
const taskRoutes= require("./routes/task.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/v1/tasks", taskRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada." });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "El cuerpo de la petición no es un JSON válido." });
    }
    if (err.message === "NOT_FOUND") {
        return res.status(404).json({ error: "Recurso no encontrado." });
    }

    console.error(err);
    res.status(500).json({ error: "Error interno del servidor" });
});

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log("Servidor escuchando en http://localhost:" + PORT);
    });
}

module.exports = app;