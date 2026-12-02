export function permitir(cargos)
{
    return function (req, res, next){
        if(cargos.includes(req.usuario.cargo) === false){
            return res.status(403).send({erro: "sem permissao"})
        }
    }
}