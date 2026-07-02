const petsModel = require('../models/petsModel');

const tamanhosPermitidos = ['small', 'medium', 'large'];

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

function validarIdade(age) {
  const idade = Number(age);

  if (age === '' || age === null || !Number.isInteger(idade) || idade < 0) {
    throw criarErro(
      'Age deve ser um número inteiro maior ou igual a zero',
      400
    );
  }

  return idade;
}

function validarTamanho(size) {
  if (!tamanhosPermitidos.includes(size)) {
    throw criarErro('Size deve ser small, medium ou large', 400);
  }
}

async function listarPetsDisponiveis() {
  return petsModel.listarPetsDisponiveis();
}

async function listarPets() {
  return petsModel.listarPets();
}

async function buscarPet(id) {
  const petId = validarId(id);
  const pet = await petsModel.buscarPetPorId(petId);

  if (!pet) {
    throw criarErro('Pet não encontrado', 404);
  }

  return pet;
}

async function criarPet(dadosPet) {
  const { name, age, species, size, description, status } = dadosPet;

  if (status !== undefined) {
    throw criarErro('Status não pode ser informado no cadastro', 400);
  }

  if (!name || age === undefined || !species || !size) {
    throw criarErro('Name, age, species e size são obrigatórios', 400);
  }

  const idade = validarIdade(age);

  validarTamanho(size);

  const petId = await petsModel.criarPet({
    name,
    age: idade,
    species,
    size,
    description: description || null,
  });

  return petsModel.buscarPetPorId(petId);
}

async function atualizarPet(id, dadosPet) {
  const petId = validarId(id);
  const pet = await petsModel.buscarPetPorId(petId);

  if (!pet) {
    throw criarErro('Pet não encontrado', 404);
  }

  const { name, age, species, size, description, status } = dadosPet;
  const dadosAtualizacao = {};

  if (status !== undefined) {
    throw criarErro('Status não pode ser atualizado manualmente', 400);
  }

  if (name !== undefined) {
    if (!name) {
      throw criarErro('Name não pode ser vazio', 400);
    }

    dadosAtualizacao.name = name;
  }

  if (age !== undefined) {
    dadosAtualizacao.age = validarIdade(age);
  }

  if (species !== undefined) {
    if (!species) {
      throw criarErro('Species não pode ser vazio', 400);
    }

    dadosAtualizacao.species = species;
  }

  if (size !== undefined) {
    validarTamanho(size);

    dadosAtualizacao.size = size;
  }

  if (description !== undefined) {
    dadosAtualizacao.description = description;
  }

  if (Object.keys(dadosAtualizacao).length === 0) {
    throw criarErro('Informe ao menos um campo para atualizar', 400);
  }

  await petsModel.atualizarPet(petId, dadosAtualizacao);

  return petsModel.buscarPetPorId(petId);
}

async function removerPet(id) {
  const petId = validarId(id);
  const pet = await petsModel.buscarPetPorId(petId);

  if (!pet) {
    throw criarErro('Pet não encontrado', 404);
  }

  if (pet.status !== 'available') {
    throw criarErro('Pet adotado não pode ser removido', 400);
  }

  await petsModel.removerPet(petId);
}

module.exports = {
  listarPetsDisponiveis,
  listarPets,
  buscarPet,
  criarPet,
  atualizarPet,
  removerPet,
};
