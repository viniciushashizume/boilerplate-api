import {
    buscarTodos,
    buscarPorId,
    salvar,
    atualizarPorId,
    removerPorId,
    buscarPorJogo,
} from "../repositories/avaliacaoRepository.js";
import { buscarPorId as buscarJogoPorId } from "../repositories/jogoRepository.js";
import { buscarComprasDoJogo } from "../repositories/compraRepository.js";

// Service: as regras de negócio

export async function listarAvaliacoes() {
    return await buscarTodos();
}

export async function buscarAvaliacao(id) {
    return await buscarPorId(id);
}

// Regras da avaliação:
// 1. O jogo precisa existir (e o título vem do banco, não do body)
// 2. Só avalia quem tem uma compra APROVADA do jogo
export async function criarAvaliacao(dados) {
    if (!dados.jogo || !dados.jogo.id) {
        throw new Error("Informe o _id do jogo avaliado");
    }

    if (!dados.autor || !dados.autor.email) {
        throw new Error("O e-mail do autor é obrigatório");
    }

    let jogo = await buscarJogoPorId(dados.jogo.id);

    if (jogo === null) {
        throw new Error("Jogo não encontrado");
    }

    let email = dados.autor.email.trim().toLowerCase();
    let compras = await buscarComprasDoJogo(email, dados.jogo.id);

    let aprovadas = compras.filter((compra) => {
        return compra.status === "Aprovada";
    });

    if (aprovadas.length === 0) {
        throw new Error("Só é possível avaliar um jogo com compra aprovada");
    }

    dados.jogo.titulo = jogo.titulo;

    return await salvar(dados);
}

export async function atualizarAvaliacao(id, dados) {
    return await atualizarPorId(id, dados);
}

export async function removerAvaliacao(id) {
    return await removerPorId(id);
}

export async function listarAvaliacoesDoJogo(jogoId) {
    return await buscarPorJogo(jogoId);
}
