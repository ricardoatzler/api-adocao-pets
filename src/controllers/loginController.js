const loginService = require('../services/loginService');

async function login(req, res) {
  try {
    const resultado = await loginService.login(req.body);

    return res.status(200).json(resultado);
  } catch (error) {
    const statusCode = error.statusCode || 500;
    const message =
      statusCode === 500 ? 'Erro interno do servidor' : error.message;

    return res.status(statusCode).json({ message });
  }
}

module.exports = {
  login,
};
