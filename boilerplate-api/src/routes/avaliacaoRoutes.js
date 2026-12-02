import {
    listar,
    buscar,
    criar,
    atualizar,
    remover,
    listarDoJogo,
} from "../controllers/avaliacaoController.js";
import { validarAvaliacao } from "../middlewares/validarAvaliacao.js";

// Recebe o router do app.js e cadastra as rotas de avaliações
export function avaliacaoRoutes(router) {
    router.get("/avaliacoes", listar);

    // Rota fixa ANTES do /avaliacoes/:id
    router.get("/avaliacoes/jogo/:jogoId", listarDoJogo);

    router.get("/avaliacoes/:id", buscar);
    router.post("/avaliacoes", validarAvaliacao, criar);
    router.put("/avaliacoes/:id", atualizar);
    router.delete("/avaliacoes/:id", remover);
}
