// O e-mail do filtro não vai para o banco: nenhum Model valida ele
export function validarEmail(req, res, next) {
    if (!req.body.email) {
        return res.status(400).send({ erro: "Informe o email no body" });
    }

    next();
}
