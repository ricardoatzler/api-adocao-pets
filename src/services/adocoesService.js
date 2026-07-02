const adocoesModel = require('../models/adocoesModel');
const petsModel = require('../models/petsModel');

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

async function listarAdocoes() {
  return adocoesModel.listarAdocoes();
}

async function realizarAdocao(dadosAdocao, usuarioAutenticado) {
  const { pet_id } = dadosAdocao;

  if (pet_id === undefined) {
    throw criarErro('pet_id é obrigatório', 400);
  }

  const usuarioId = usuarioAutenticado.userId;
  const petId = validarId(pet_id);

  const pet = await petsModel.buscarPetPorId(petId);

  if (!pet) {
    throw criarErro('Pet não encontrado', 404);
  }

  const adocaoExistente = await adocoesModel.buscarAdocaoPorUsuarioEPet(
    usuarioId,
    petId
  );

  if (adocaoExistente) {
    throw criarErro('Usuário já adotou este pet', 409);
  }

  if (pet.status !== 'available') {
    throw criarErro('Pet não está disponível para adoção', 400);
  }

  const adocaoId = await adocoesModel.criarAdocao({
    user_id: usuarioId,
    pet_id: petId,
  });

  await petsModel.atualizarPet(petId, {
    status: 'adopted',
  });

  return adocoesModel.buscarAdocaoPorId(adocaoId);
}

module.exports = {
  listarAdocoes,
  realizarAdocao,
};
