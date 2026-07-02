const adocoesService = require('../services/adocoesService');

function responderErro(res, error) {
  const statusCode = error.statusCode || 500;
  const message =
    statusCode === 500 ? 'Erro interno do servidor' : error.message;

  return res.status(statusCode).json({ message });
}

async function listarAdocoes(req, res) {
  try {
    const adocoes = await adocoesService.listarAdocoes();

    return res.status(200).json(adocoes);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function realizarAdocao(req, res) {
  try {
    const adocao = await adocoesService.realizarAdocao(req.body, req.usuario);

    return res.status(201).json(adocao);
  } catch (error) {
    return responderErro(res, error);
  }
}

module.exports = {
  listarAdocoes,
  realizarAdocao,
};
