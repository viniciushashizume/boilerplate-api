import {
    buscarTodos,
    buscarPorId,
    salvar,
    atualizarPorId,
    removerPorId,
    buscarComprasDoJogo,
    buscarPorEmailCliente,
} from "../repositories/compraRepository.js";
// O service pode usar mais de um repository: aqui ele também consulta os jogos
import { buscarPorId as buscarJogoPorId } from "../repositories/jogoRepository.js";

// Service: as regras de negócio

export async function listarCompras() {
    return await buscarTodos();
}

export async function buscarCompra(id) {
    return await buscarPorId(id);
}

// Regras da compra:
// 1. precisa ter pelo menos 1 jogo e sem jogo repetido
// 2. cada jogo precisa existir e estar à venda (ativo)
// 3.cliente nao pode comprar um jogo que já tem
// 4. titulo, preço e total vêm do BD, com o desconto aplicado: nunca do body
export async function criarCompra(dados) {
    if (!dados.cliente || !dados.cliente.email) {
        throw new Error("O e-mail do cliente é obrigatório");
    }

    if (!dados.itens || dados.itens.length === 0) {
        throw new Error("A compra precisa de pelo menos 1 jogo");
    }

    // Mesmo formato que o Model salva: sem espaços e em minúsculas
    let email = dados.cliente.email.trim().toLowerCase();

    let itens = [];
    let idsUsados = [];
    let total = 0;

    // for (e não forEach): o await dentro do forEach NÃO espera a busca terminar
    for (let i = 0; i < dados.itens.length; i++) {
        let jogoId = dados.itens[i].jogoId;

        if (idsUsados.includes(jogoId)) {
            throw new Error("O mesmo jogo aparece duas vezes na compra");
        }
        idsUsados.push(jogoId);

        let jogo = await buscarJogoPorId(jogoId);

        if (jogo === null) {
            throw new Error(`Jogo ${jogoId} não encontrado`);
        }

        if (jogo.ativo === false) {
            throw new Error(`${jogo.titulo} não está mais à venda`);
        }

        // copras canceladas ou reembolsadas não contam: o cliente pode comprar de novo
        let compras = await buscarComprasDoJogo(email, jogoId);
        let comprasValidas = compras.filter((compra) => {
            return compra.status !== "Cancelada" && compra.status !== "Reembolsada";
        });

        if (comprasValidas.length > 0) {
            throw new Error(`Você já tem o jogo ${jogo.titulo}`);
        }

        // preço com desconto, arredondado em 2 casas
        let preco = jogo.preco - (jogo.preco * jogo.desconto) / 100;
        preco = Math.round(preco * 100) / 100;

        itens.push({ jogoId: jogoId, titulo: jogo.titulo, preco: preco });
        total = total + preco;
    }

    dados.itens = itens;
    dados.total = Math.round(total * 100) / 100;

    return await salvar(dados);
}

// regras da atualização:
export async function atualizarCompra(id, dados) {
    let compra = await buscarPorId(id);

    // nao existe: devolve null e o controller responde 404
    if (compra === null) {
        return null;
    }

    delete dados.total;
    delete dados.itens;

    if (compra.status === "Reembolsada" && dados.status && dados.status !== "Reembolsada") {
        throw new Error("Uma compra reembolsada não pode mudar de status");
    }

    return await atualizarPorId(id, dados);
}

export async function removerCompra(id) {
    return await removerPorId(id);
}

export async function listarComprasDoCliente(email) {
    return await buscarPorEmailCliente(email);
}
