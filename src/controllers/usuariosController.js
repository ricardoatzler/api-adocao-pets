const usuariosService = require('../services/usuariosService');

function responderErro(res, error) {
  const statusCode = error.statusCode || 500;
  const message =
    statusCode === 500 ? 'Erro interno do servidor' : error.message;

  return res.status(statusCode).json({ message });
}

async function cadastrarUsuario(req, res) {
  try {
    const usuario = await usuariosService.cadastrarUsuario(req.body);

    return res.status(201).json(usuario);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function listarUsuarios(req, res) {
  try {
    const usuarios = await usuariosService.listarUsuarios();

    return res.status(200).json(usuarios);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function buscarUsuario(req, res) {
  try {
    const usuario = await usuariosService.buscarUsuario(
      req.params.id,
      req.usuario
    );

    return res.status(200).json(usuario);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function atualizarUsuario(req, res) {
  try {
    const usuario = await usuariosService.atualizarUsuario(
      req.params.id,
      req.body,
      req.usuario
    );

    return res.status(200).json(usuario);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function removerUsuario(req, res) {
  try {
    await usuariosService.removerUsuario(req.params.id);

    return res.status(204).send();
  } catch (error) {
    return responderErro(res, error);
  }
}

module.exports = {
  cadastrarUsuario,
  listarUsuarios,
  buscarUsuario,
  atualizarUsuario,
  removerUsuario,
};
