function calcularIdade(dataNascimento)
{
    let hoje = new Date()
    let nascimento = new Date(dataNascimento)

    let idade = hoje.getFullYear() - nascimento.getFullYear()
}

