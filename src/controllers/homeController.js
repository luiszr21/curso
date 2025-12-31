const Contato = require('../models/ContatoModel');

exports.index = async (req, res) => {
  try {
    if (!req.session.user) {
      return res.render('index', { contatos: [] });
    }

    const contatos = await Contato.buscaContatos(req.session.user._id);

    return res.render('index', { contatos });
  } catch (e) {
    console.log(e);
    return res.render('404');
  }
};
