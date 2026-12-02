// Fica no fim do app.js: só chega aqui a requisição que nenhuma rota atendeu
export function rotaNaoEncontrada(req, res) {
    res.status(404).send({ erro: `Rota ${req.method} ${req.url} não encontrada` });
}
