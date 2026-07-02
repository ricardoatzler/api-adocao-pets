const banco = require('../config/banco');

async function listarAdocoes() {
  const [adocoes] = await banco.query(`
    SELECT
      a.id,
      a.user_id,
      u.name AS user_name,
      u.email AS user_email,
      a.pet_id,
      p.name AS pet_name,
      DATE_FORMAT(a.adoption_date, '%Y-%m-%d') AS adoption_date
    FROM adoptions a
    INNER JOIN users u ON u.id = a.user_id
    INNER JOIN pets p ON p.id = a.pet_id
    ORDER BY a.id
  `);

  return adocoes;
}

async function buscarAdocaoPorId(id) {
  const [adocoes] = await banco.query(
    `
    SELECT
      a.id,
      a.user_id,
      u.name AS user_name,
      u.email AS user_email,
      a.pet_id,
      p.name AS pet_name,
      DATE_FORMAT(a.adoption_date, '%Y-%m-%d') AS adoption_date
    FROM adoptions a
    INNER JOIN users u ON u.id = a.user_id
    INNER JOIN pets p ON p.id = a.pet_id
    WHERE a.id = ?
  `,
    [id]
  );

  return adocoes[0];
}

async function buscarAdocaoPorUsuarioEPet(userId, petId) {
  const [adocoes] = await banco.query(
    'SELECT id, user_id, pet_id, adoption_date FROM adoptions WHERE user_id = ? AND pet_id = ?',
    [userId, petId]
  );

  return adocoes[0];
}

async function criarAdocao({ user_id, pet_id }) {
  const [resultado] = await banco.query(
    'INSERT INTO adoptions (user_id, pet_id, adoption_date) VALUES (?, ?, CURRENT_DATE())',
    [user_id, pet_id]
  );

  return resultado.insertId;
}

module.exports = {
  listarAdocoes,
  buscarAdocaoPorId,
  buscarAdocaoPorUsuarioEPet,
  criarAdocao,
};
