const banco = require('../config/banco');

async function listarPetsDisponiveis() {
  const [pets] = await banco.query(
    "SELECT id, name, age, species, size, status, description FROM pets WHERE status = 'available' ORDER BY id"
  );

  return pets;
}

async function listarPets() {
  const [pets] = await banco.query(
    'SELECT id, name, age, species, size, status, description FROM pets ORDER BY id'
  );

  return pets;
}

async function buscarPetPorId(id) {
  const [pets] = await banco.query(
    'SELECT id, name, age, species, size, status, description FROM pets WHERE id = ?',
    [id]
  );

  return pets[0];
}

async function criarPet({ name, age, species, size, description }) {
  const [resultado] = await banco.query(
    'INSERT INTO pets (name, age, species, size, description) VALUES (?, ?, ?, ?, ?)',
    [name, age, species, size, description]
  );

  return resultado.insertId;
}

async function atualizarPet(id, dadosPet) {
  const campos = [];
  const valores = [];

  Object.entries(dadosPet).forEach(([campo, valor]) => {
    campos.push(`${campo} = ?`);
    valores.push(valor);
  });

  valores.push(id);

  await banco.query(
    `UPDATE pets SET ${campos.join(', ')} WHERE id = ?`,
    valores
  );
}

async function removerPet(id) {
  const [resultado] = await banco.query('DELETE FROM pets WHERE id = ?', [id]);

  return resultado.affectedRows;
}

module.exports = {
  listarPetsDisponiveis,
  listarPets,
  buscarPetPorId,
  criarPet,
  atualizarPet,
  removerPet,
};
