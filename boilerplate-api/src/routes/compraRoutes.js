import {
    listar,
    buscar,
    criar,
    atualizar,
    remover,
    listarDoCliente,
} from "../controllers/compraController.js";

// Recebe o router do app.js e cadastra as rotas de compras
export function compraRoutes(router) {
    router.get("/compras", listar);
    router.get("/compras/:id", buscar);
    router.post("/compras", criar);

    // Filtro pelo body: precisa ser POST (GET não leva body no navegador)
    router.post("/compras/cliente", listarDoCliente);

    router.put("/compras/:id", atualizar);
    router.delete("/compras/:id", remover);
}
