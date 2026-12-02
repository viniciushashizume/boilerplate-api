import { listarUsuarios } from "../services/usuarioService.js";

// GET /usuarios: 200
export async function listar(req, res) {
    let usuarios = await listarUsuarios();
    res.send(usuarios);
}
