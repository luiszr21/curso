exports.paginaInicial = (req, res,next) => {
     res.render('index'
   );
   console.log(`'paginaInicial'olha o que tem na sessão: ${req.session.nome} ${req.session.sobrenome}`);
   next();
}

exports.trataPost = (req, res) => {
    res.send('Nova rota de POST');
}