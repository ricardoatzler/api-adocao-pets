const usuariosService = require('../services/usuariosService');

async function cadastrarUsuario(req, res) {
  try {
    const usuario = await usuariosService.cadastrarUsuario(req.body);

    return res.status(201).json(usuario);
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message =
      statusCode === 500 ? 'Erro interno do servidor' : error.message;

    return res.status(statusCode).json({ message });
  }
}

module.exports = {
  cadastrarUsuario,
};
