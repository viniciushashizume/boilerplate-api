import {
    listarCompras,
    buscarCompra,
    criarCompra,
    atualizarCompra,
    removerCompra,
    listarComprasDoCliente,
} from "../services/compraService.js";

// Controller: recebe req e res, chama o service e responde

// GET /compras: lista todas (200)
export async function listar(req, res) {
    let compras = await listarCompras();
    res.send(compras);
}

// GET /compras/:id: 200, 404 ou 400
export async function buscar(req, res) {
    try {
        let compra = await buscarCompra(req.params.id);

        // null: o _id tem o formato certo, mas não existe no banco
        if (compra === null) {
            return res.status(404).send({ erro: "Compra não encontrada" });
        }

        res.send(compra);
    } catch (erro) {
        // _id com formato errado
        res.status(400).send({ erro: erro.message });
    }
}

// POST /compras: 201 ou 400
export async function criar(req, res) {
    try {
        let compra = await criarCompra(req.body);
        res.status(201).send(compra);
    } catch (erro) {
        // Erro de validação do Schema
        res.status(400).send({ erro: erro.message });
    }
}

// PUT /compras/:id: 200, 404 ou 400
export async function atualizar(req, res) {
    try {
        let compra = await atualizarCompra(req.params.id, req.body);

        if (compra === null) {
            return res.status(404).send({ erro: "Compra não encontrada" });
        }

        res.send({ mensagem: "Compra atualizada" });
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

// DELETE /compras/:id: 200, 404 ou 400
export async function remover(req, res) {
    try {
        let compra = await removerCompra(req.params.id);

        if (compra === null) {
            return res.status(404).send({ erro: "Compra não encontrada" });
        }

        res.send({ mensagem: "Compra removida" });
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

// POST /compras/cliente: as compras de um cliente (200 ou 400)
// O filtro vem no body: { "email": "ana@email.com" }
export async function listarDoCliente(req, res) {
    // Sem o e-mail no body, nem vai ao banco
    if (!req.body.email) {
        return res.status(400).send({ erro: "Informe o email no body" });
    }

    // O Model salva o e-mail sem espaços e em minúsculas: a busca usa o mesmo formato
    let email = req.body.email.trim().toLowerCase();

    let compras = await listarComprasDoCliente(email);
    res.send(compras);
}
