import mongoose from "mongoose";

let usuarioSchema = new mongoose.Schema({
    nome: {
        type: String,
        trim: true,
        required: [true, "O nome é obrigatório"],
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        required: [true, "O e-mail é obrigatório"],
    },
    senhaHash: {
        type: String,
        required: [true, "A senha é obrigatória"],
        // não vem nas buscas, a não ser que peça com .select("+senhaHash")
        select: false,
    },
    tipo: {
        type: String,
        enum: {
            values: ["cliente", "admin"],
            message: "{VALUE} não é um tipo válido",
        },
        default: "cliente",
    },
}, {
    timestamps: true,
    // tira o senhaHash de toda resposta da API, inclusive do create
    toJSON: {
        transform: (doc, ret) => {
            delete ret.senhaHash;
            return ret;
        },
    },
});

let Usuario = mongoose.model("Usuario", usuarioSchema);

export default Usuario;
