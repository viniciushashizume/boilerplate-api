import {
    listar,
    buscar,
    criar,
    atualizar,
    remover,
    listarDoCliente,
} from "../controllers/compraController.js";
import { validarCompra } from "../middlewares/validarCompra.js";
import { validarEmail } from "../middlewares/validarEmail.js";

// Recebe o router do app.js e cadastra as rotas de compras
export function compraRoutes(router) {
    router.get("/compras", listar);
    router.get("/compras/:id", buscar);
    router.post("/compras", validarCompra, criar);

    // Filtro pelo body: precisa ser POST (GET não leva body no navegador)
    router.post("/compras/cliente", validarEmail, listarDoCliente);

    router.put("/compras/:id", atualizar);
    router.delete("/compras/:id", remover);
}
