import {
    buscarTodos,
    buscarPorId,
    salvar,
    atualizarPorId,
    removerPorId,
    buscarAtivos,
    buscarPorGenero,
} from "../repositories/jogoRepository.js";

// Service: as regras de negócio
// O Jogo não tem regra de negócio: as validações do Model já bastam

export async function listarJogos() {
    return await buscarTodos();
}

export async function buscarJogo(id) {
    return await buscarPorId(id);
}

export async function criarJogo(dados) {
    return await salvar(dados);
}

export async function atualizarJogo(id, dados) {
    return await atualizarPorId(id, dados);
}

export async function removerJogo(id) {
    return await removerPorId(id);
}

export async function listarJogosAtivos() {
    return await buscarAtivos();
}

export async function listarJogosPorGenero(genero) {
    return await buscarPorGenero(genero);
}
