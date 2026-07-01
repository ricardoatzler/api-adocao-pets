const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const usuariosModel = require('../models/usuariosModel');

function criarErro(message, statusCode) {
  const erro = new Error(message);
  erro.statusCode = statusCode;
  return erro;
}

async function login(dadosLogin) {
  const { email, password } = dadosLogin;

  if (!email || !password) {
    throw criarErro('Email e password são obrigatórios', 400);
  }

  const usuario = await usuariosModel.buscarUsuarioPorEmail(email);

  if (!usuario) {
    throw criarErro('Credenciais inválidas', 401);
  }

  const senhaValida = await bcrypt.compare(password, usuario.password);

  if (!senhaValida) {
    throw criarErro('Credenciais inválidas', 401);
  }

  if (!process.env.JWT_SECRET) {
    throw criarErro('JWT_SECRET não configurado', 500);
  }

  const token = jwt.sign(
    {
      userId: usuario.id,
      role: usuario.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    }
  );

  return { token };
}

module.exports = {
  login,
};
