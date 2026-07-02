const banco = require('../config/banco');

async function listarUsuarios() {
  const [usuarios] = await banco.query(
    'SELECT id, name, email, phone, role FROM users ORDER BY id'
  );

  return usuarios;
}

async function buscarUsuarioPorEmail(email) {
  const [usuarios] = await banco.query('SELECT * FROM users WHERE email = ?', [
    email,
  ]);

  return usuarios[0];
}

async function buscarUsuarioPorId(id) {
  const [usuarios] = await banco.query(
    'SELECT id, name, email, phone, role FROM users WHERE id = ?',
    [id]
  );

  return usuarios[0];
}

async function criarUsuario({ name, email, password, phone, role }) {
  const [resultado] = await banco.query(
    'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, password, phone, role]
  );

  return resultado.insertId;
}

async function atualizarUsuario(id, dadosUsuario) {
  const campos = [];
  const valores = [];

  Object.entries(dadosUsuario).forEach(([campo, valor]) => {
    campos.push(`${campo} = ?`);
    valores.push(valor);
  });

  valores.push(id);

  await banco.query(
    `UPDATE users SET ${campos.join(', ')} WHERE id = ?`,
    valores
  );
}

async function removerUsuario(id) {
  const [resultado] = await banco.query('DELETE FROM users WHERE id = ?', [id]);

  return resultado.affectedRows;
}

module.exports = {
  listarUsuarios,
  buscarUsuarioPorEmail,
  buscarUsuarioPorId,
  criarUsuario,
  atualizarUsuario,
  removerUsuario,
};
