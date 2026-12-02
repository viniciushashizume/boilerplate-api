// O login não salva nada: nenhum Model confere o e-mail e a senha
export function validarLogin(req, res, next) {
    if (!req.body.email || !req.body.senha) {
        return res.status(400).send({ erro: "Informe o e-mail e a senha" });
    }

    next();
}
