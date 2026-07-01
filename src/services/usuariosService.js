const bcrypt = require('bcrypt');

const usuariosModel = require('../models/usuariosModel');

const rolesPermitidos = ['admin', 'adopter'];

function criarErro(message, statusCode) {
  const erro = new Error(message);
  erro.statusCode = statusCode;
  return erro;
}

async function cadastrarUsuario(dadosUsuario) {
  const { name, email, password, phone, role } = dadosUsuario;

  if (!name || !email || !password || !phone) {
    throw criarErro('Name, email, password e phone são obrigatórios', 400);
  }

  const roleUsuario = role || 'adopter';

  if (!rolesPermitidos.includes(roleUsuario)) {
    throw criarErro('Role deve ser admin ou adopter', 400);
  }

  const usuarioExistente = await usuariosModel.buscarUsuarioPorEmail(email);

  if (usuarioExistente) {
    throw criarErro('E-mail já cadastrado', 409);
  }

  const senhaCriptografada = await bcrypt.hash(password, 10);

  const usuarioId = await usuariosModel.criarUsuario({
    name,
    email,
    password: senhaCriptografada,
    phone,
    role: roleUsuario,
  });

  return usuariosModel.buscarUsuarioPorId(usuarioId);
}

module.exports = {
  cadastrarUsuario,
};
