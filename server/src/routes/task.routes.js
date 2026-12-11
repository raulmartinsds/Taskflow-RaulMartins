const { Router } = require("express");
const controller = require("../controllers/task.controller");

const router = Router();

router.get("/", controller.listar);
router.post("/", controller.crear);
router.patch("/:id", controller.actualizar);
router.delete("/:id", controller.eliminar);

module.exports = router;