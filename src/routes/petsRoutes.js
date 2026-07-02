const express = require('express');

const petsController = require('../controllers/petsController');
const { verificarToken } = require('../middlewares/autenticacaoMiddleware');
const { permitirPerfil } = require('../middlewares/perfilMiddleware');

const router = express.Router();

router.get('/available', petsController.listarPetsDisponiveis);

router.get(
  '/',
  verificarToken,
  permitirPerfil('admin'),
  petsController.listarPets
);

router.get(
  '/:id',
  verificarToken,
  permitirPerfil('admin'),
  petsController.buscarPet
);

router.post(
  '/',
  verificarToken,
  permitirPerfil('admin'),
  petsController.criarPet
);

router.put(
  '/:id',
  verificarToken,
  permitirPerfil('admin'),
  petsController.atualizarPet
);

router.delete(
  '/:id',
  verificarToken,
  permitirPerfil('admin'),
  petsController.removerPet
);

module.exports = router;
