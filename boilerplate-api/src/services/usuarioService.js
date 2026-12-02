import { buscarTodos } from "../repositories/usuarioRepository.js";

export async function listarUsuarios() {
    return await buscarTodos();
}
