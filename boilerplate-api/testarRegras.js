import mongoose from "./src/config/conexao.js";
import * as jogoService from "./src/services/jogoService.js";
import * as compraService from "./src/services/compraService.js";
import * as avaliacaoService from "./src/services/avaliacaoService.js";

async function testar(descricao, funcao) {
    console.log("\n--- " + descricao);
    try {
        let resultado = await funcao();
        console.log("OK");
        return resultado;
    } catch (erro) {
        console.log("ERRO:", erro.message);
    }
}

let hollow = await jogoService.criarJogo({ titulo: "Hollow Knight", preco: 46.99, genero: "Indie", desenvolvedora: { nome: "Team Cherry" } });
let celeste = await jogoService.criarJogo({ titulo: "Celeste", preco: 36.99, desconto: 50, genero: "Indie", desenvolvedora: { nome: "Maddy Makes Games" } });

let compra = await testar("Compra: total calculado com desconto", () =>
    compraService.criarCompra({
        cliente: { nome: "Ana", email: "ana@email.com" },
        itens: [{ jogoId: hollow._id.toString() }, { jogoId: celeste._id.toString() }],
        formaPagamento: "Pix",
    })
);

console.log("Itens:", compra.itens[0].titulo, compra.itens[0].preco, "|", compra.itens[1].titulo, compra.itens[1].preco);
console.log("Total:", compra.total);

await testar("Compra: sem jogos", () =>
    compraService.criarCompra({ cliente: { nome: "Ana", email: "ana@email.com" }, itens: [], formaPagamento: "Pix" })
);

await testar("Compra: jogo que a Ana já tem", () =>
    compraService.criarCompra({ cliente: { nome: "Ana", email: "ana@email.com" }, itens: [{ jogoId: hollow._id.toString() }], formaPagamento: "Pix" })
);

await testar("Avaliação: compra ainda pendente", () =>
    avaliacaoService.criarAvaliacao({
        jogo: { id: hollow._id.toString() },
        autor: { nome: "Ana", email: "ana@email.com" },
        recomendado: true,
        texto: "Exploração incrível e chefes muito bem feitos.",
    })
);

await testar("Compra: aprovar", () =>
    compraService.atualizarCompra(compra._id, { status: "Aprovada" })
);

await testar("Avaliação: compra aprovada", () =>
    avaliacaoService.criarAvaliacao({
        jogo: { id: hollow._id.toString() },
        autor: { nome: "Ana", email: "ana@email.com" },
        recomendado: true,
        texto: "Exploração incrível e chefes muito bem feitos.",
    })
);

await testar("Compra: reembolsar", () =>
    compraService.atualizarCompra(compra._id, { status: "Reembolsada" })
);

await testar("Compra: aprovar de novo depois do reembolso", () =>
    compraService.atualizarCompra(compra._id, { status: "Aprovada" })
);

await mongoose.disconnect();
