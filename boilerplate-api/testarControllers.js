import mongoose from "./src/config/conexao.js";
import * as jogoController from "./src/controllers/jogoController.js";
import * as compraController from "./src/controllers/compraController.js";
import * as avaliacaoController from "./src/controllers/avaliacaoController.js";

// Arquivo para conferir os controllers SEM o Postman.
// Um controller recebe (req, res). Aqui criamos um req e um res "de mentira":
// - o req é só um objeto com params e body
// - o res guarda o status e mostra no terminal o que seria enviado

// Cria um res que imita o do Express
function criarRes() {
    let res = {
        codigo: 200, // se ninguém chamar o status, o Express responde 200
        resposta: null,
        status: function (codigo) {
            res.codigo = codigo;
            return res; // devolve o próprio res para permitir res.status(404).send(...)
        },
        send: function (dados) {
            res.resposta = dados;
        },
    };
    return res;
}

// Chama a função do controller e mostra o resultado
async function testar(descricao, funcaoDoController, req) {
    let res = criarRes();
    await funcaoDoController(req, res);

    console.log("\n--- " + descricao);
    console.log("Status:", res.codigo);
    console.log("Resposta:", JSON.stringify(res.resposta));

    // Devolve a resposta para usar nos próximos testes (ex.: o _id)
    return res.resposta;
}

// JOGOS
let hollow = await testar("POST /jogos: Hollow Knight", jogoController.criar, {
    body: {
        titulo: "Hollow Knight",
        preco: 46.99,
        genero: "Indie",
        desenvolvedora: { nome: "Team Cherry", pais: "Austrália" },
    },
});

await testar("POST /jogos: dados inválidos", jogoController.criar, {
    body: { titulo: "X", preco: -10, genero: "Puzzle" },
});

await testar("GET /jogos/:id: Hollow Knight", jogoController.buscar, {
    params: { id: hollow._id },
});

await testar("GET /jogos/:id: _id que não existe", jogoController.buscar, {
    params: { id: "665f1c2e9b1d4a3f8c7e9999" },
});

await testar("GET /jogos/:id: _id com formato errado", jogoController.buscar, {
    params: { id: "abc" },
});

await testar("PUT /jogos/:id: 30% de desconto", jogoController.atualizar, {
    params: { id: hollow._id },
    body: { desconto: 30 },
});

await testar("PUT /jogos/:id: desconto acima do máximo", jogoController.atualizar, {
    params: { id: hollow._id },
    body: { desconto: 95 },
});

// COMPRAS
let compra = await testar("POST /compras: compra da Ana", compraController.criar, {
    body: {
        cliente: { nome: "Ana Souza", email: "ana@email.com" },
        itens: [{ jogoId: hollow._id.toString() }],
        formaPagamento: "Pix",
    },
});

await testar("PUT /compras/:id: status inválido", compraController.atualizar, {
    params: { id: compra._id },
    body: { status: "Entregue" },
});

await testar("PUT /compras/:id: compra aprovada", compraController.atualizar, {
    params: { id: compra._id },
    body: { status: "Aprovada" },
});

// AVALIAÇÕES
let avaliacao = await testar("POST /avaliacoes: avaliação da Ana", avaliacaoController.criar, {
    body: {
        jogo: { id: hollow._id, titulo: "Hollow Knight" },
        autor: { nome: "Ana Souza", email: "ana@email.com" },
        recomendado: true,
        texto: "Exploração incrível e chefes muito bem feitos.",
        horasJogadas: 42,
    },
});

await testar("DELETE /avaliacoes/:id", avaliacaoController.remover, {
    params: { id: avaliacao._id },
});

await testar("DELETE /avaliacoes/:id: de novo", avaliacaoController.remover, {
    params: { id: avaliacao._id },
});

// LISTAR (não recebe params nem body)
let jogos = await testar("GET /jogos", jogoController.listar, {});
console.log("Total de jogos:", jogos.length);

// Fecha a conexão para o terminal liberar
await mongoose.disconnect();
