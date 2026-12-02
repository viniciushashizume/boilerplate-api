// O service usa o e-mail e os jogoId antes do Schema validar a compra
export function validarCompra(req, res, next) {
    let cliente = req.body.cliente;
    let itens = req.body.itens;

    if (!cliente || !cliente.email) {
        return res.status(400).send({ erro: "Informe o e-mail do cliente" });
    }

    if (!Array.isArray(itens)) {
        return res.status(400).send({ erro: "Os itens precisam ser uma lista" });
    }

    for (let i = 0; i < itens.length; i++) {
        if (!itens[i].jogoId) {
            return res.status(400).send({ erro: "Todo item precisa do jogoId" });
        }
    }

    next();
}
