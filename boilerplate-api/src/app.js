import express from "express";
import { registrarLog } from "./middlewares/registrarLog.js";
import { jogoRoutes } from "./routes/jogoRoutes.js";
import { compraRoutes } from "./routes/compraRoutes.js";
import { avaliacaoRoutes } from "./routes/avaliacaoRoutes.js";
import { authRoutes } from "./routes/authRoutes.js";
import { usuarioRoutes } from "./routes/usuarioRoutes.js";
import { rotaNaoEncontrada } from "./middlewares/rotaNaoEncontrada.js";

let router = express();

router.use(express.json());

// router.use aplica o middleware em TODAS as rotas
router.use(registrarLog);

// Rotas: cada recurso cadastra as suas
jogoRoutes(router);
compraRoutes(router);
avaliacaoRoutes(router);
authRoutes(router);
usuarioRoutes(router);

// Depois de TODAS as rotas
router.use(rotaNaoEncontrada);

export default router;
