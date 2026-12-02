// O service usa o jogo.id e o autor.email antes do Schema validar a avaliação
export function validarAvaliacao(req, res, next) {
    let jogo = req.body.jogo;
    let autor = req.body.autor;

    if (!jogo || !jogo.id) {
        return res.status(400).send({ erro: "Informe o _id do jogo avaliado" });
    }

    if (!autor || !autor.email) {
        return res.status(400).send({ erro: "Informe o e-mail do autor" });
    }

    next();
}
