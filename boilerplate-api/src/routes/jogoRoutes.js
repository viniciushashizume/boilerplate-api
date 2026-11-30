import {
    listar,
    buscar,
    criar,
    atualizar,
    remover,
    listarAtivos,
    listarPorGenero,
} from "../controllers/jogoController.js";

// Recebe o router do app.js e cadastra as rotas de jogos
export function jogoRoutes(router) {
    router.get("/jogos", listar);

    // Rotas fixas ANTES do /jogos/:id:
    // senão o Express acha que "ativos" é um _id
    router.get("/jogos/ativos", listarAtivos);
    router.get("/jogos/genero/:genero", listarPorGenero);

    router.get("/jogos/:id", buscar);
    router.post("/jogos", criar);
    router.put("/jogos/:id", atualizar);
    router.delete("/jogos/:id", remover);
}
