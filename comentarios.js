let comentarios = await Comentario.find()

comentarios.forEach((comentario) =>{
    console.log(comentario.nota)
})           