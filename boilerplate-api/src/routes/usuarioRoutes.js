import { listar } from "../controllers/usuarioController.js";

export function usuarioRoutes(router) {
    router.get("/usuarios", listar);
}
