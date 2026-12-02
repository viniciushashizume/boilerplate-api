import Usuario from "../models/Usuario.js";

export async function buscarTodos() {
    return await Usuario.find();
}

export async function buscarPorEmail(email) {
    return await Usuario.find({ email: email });
}

// Só o login precisa do hash: ele não vem nas outras buscas
export async function buscarPorEmailComSenha(email) {
    return await Usuario.find({ email: email }).select("+senhaHash");
}

export async function salvar(dados) {
    return await Usuario.create(dados);
}
