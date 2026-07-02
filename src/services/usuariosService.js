const bcrypt = require('bcrypt');

const usuariosModel = require('../models/usuariosModel');

const rolesPermitidos = ['admin', 'adopter'];

function criarErro(message, statusCode) {
  const erro = new Error(message);
  erro.statusCode = statusCode;
  return erro;
}

function validarId(id) {
  const idNumerico = Number(id);

  if (!Number.isInteger(idNumerico) || idNumerico <= 0) {
    throw criarErro('ID inválido', 400);
  }

  return idNumerico;
}

function usuarioEhAdmin(usuarioAutenticado) {
  return usuarioAutenticado.role === 'admin';
}

function usuarioEhProprioPerfil(usuarioAutenticado, usuarioId) {
  return usuarioAutenticado.userId === usuarioId;
}

function validarAcessoAoPerfil(usuarioAutenticado, usuarioId) {
  if (
    !usuarioEhAdmin(usuarioAutenticado) &&
    !usuarioEhProprioPerfil(usuarioAutenticado, usuarioId)
  ) {
    throw criarErro('Acesso negado', 403);
  }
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

async function listarUsuarios() {
  return usuariosModel.listarUsuarios();
}

async function buscarUsuario(id, usuarioAutenticado) {
  const usuarioId = validarId(id);

  validarAcessoAoPerfil(usuarioAutenticado, usuarioId);

  const usuario = await usuariosModel.buscarUsuarioPorId(usuarioId);

  if (!usuario) {
    throw criarErro('Usuário não encontrado', 404);
  }

  return usuario;
}

async function atualizarUsuario(id, dadosUsuario, usuarioAutenticado) {
  const usuarioId = validarId(id);

  validarAcessoAoPerfil(usuarioAutenticado, usuarioId);

  const usuario = await usuariosModel.buscarUsuarioPorId(usuarioId);

  if (!usuario) {
    throw criarErro('Usuário não encontrado', 404);
  }

  const { name, email, password, phone, role } = dadosUsuario;
  const dadosAtualizacao = {};

  if (role !== undefined) {
    throw criarErro('Role não pode ser atualizado', 400);
  }

  if (name !== undefined) {
    if (!name) {
      throw criarErro('Name não pode ser vazio', 400);
    }

    dadosAtualizacao.name = name;
  }

  if (email !== undefined) {
    if (!email) {
      throw criarErro('Email não pode ser vazio', 400);
    }

    const usuarioExistente = await usuariosModel.buscarUsuarioPorEmail(email);

    if (usuarioExistente && usuarioExistente.id !== usuarioId) {
      throw criarErro('E-mail já cadastrado', 409);
    }

    dadosAtualizacao.email = email;
  }

  if (password !== undefined) {
    if (!password) {
      throw criarErro('Password não pode ser vazio', 400);
    }

    dadosAtualizacao.password = await bcrypt.hash(password, 10);
  }

  if (phone !== undefined) {
    if (!phone) {
      throw criarErro('Phone não pode ser vazio', 400);
    }

    dadosAtualizacao.phone = phone;
  }

  if (Object.keys(dadosAtualizacao).length === 0) {
    throw criarErro('Informe ao menos um campo para atualizar', 400);
  }

  await usuariosModel.atualizarUsuario(usuarioId, dadosAtualizacao);

  return usuariosModel.buscarUsuarioPorId(usuarioId);
}

async function removerUsuario(id) {
  const usuarioId = validarId(id);

  const usuario = await usuariosModel.buscarUsuarioPorId(usuarioId);

  if (!usuario) {
    throw criarErro('Usuário não encontrado', 404);
  }

  await usuariosModel.removerUsuario(usuarioId);
}

module.exports = {
  cadastrarUsuario,
  listarUsuarios,
  buscarUsuario,
  atualizarUsuario,
  removerUsuario,
};
