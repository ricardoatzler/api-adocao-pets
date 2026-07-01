const banco = require('../config/banco');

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

module.exports = {
  buscarUsuarioPorEmail,
  buscarUsuarioPorId,
  criarUsuario,
};
