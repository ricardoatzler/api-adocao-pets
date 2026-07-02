const petsService = require('../services/petsService');

function responderErro(res, error) {
  const statusCode = error.statusCode || 500;
  const message =
    statusCode === 500 ? 'Erro interno do servidor' : error.message;

  return res.status(statusCode).json({ message });
}

async function listarPetsDisponiveis(req, res) {
  try {
    const pets = await petsService.listarPetsDisponiveis();

    return res.status(200).json(pets);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function listarPets(req, res) {
  try {
    const pets = await petsService.listarPets();

    return res.status(200).json(pets);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function buscarPet(req, res) {
  try {
    const pet = await petsService.buscarPet(req.params.id);

    return res.status(200).json(pet);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function criarPet(req, res) {
  try {
    const pet = await petsService.criarPet(req.body);

    return res.status(201).json(pet);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function atualizarPet(req, res) {
  try {
    const pet = await petsService.atualizarPet(req.params.id, req.body);

    return res.status(200).json(pet);
  } catch (error) {
    return responderErro(res, error);
  }
}

async function removerPet(req, res) {
  try {
    await petsService.removerPet(req.params.id);

    return res.status(204).send();
  } catch (error) {
    return responderErro(res, error);
  }
}

module.exports = {
  listarPetsDisponiveis,
  listarPets,
  buscarPet,
  criarPet,
  atualizarPet,
  removerPet,
};
