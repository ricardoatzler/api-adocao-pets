const express = require('express');

const adocoesController = require('../controllers/adocoesController');
const { verificarToken } = require('../middlewares/autenticacaoMiddleware');
const { permitirPerfil } = require('../middlewares/perfilMiddleware');

const router = express.Router();

router.get(
  '/',
  verificarToken,
  permitirPerfil('admin'),
  adocoesController.listarAdocoes
);

router.post(
  '/',
  verificarToken,
  permitirPerfil('adopter'),
  adocoesController.realizarAdocao
);

module.exports = router;
