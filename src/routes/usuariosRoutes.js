const express = require('express');

const usuariosController = require('../controllers/usuariosController');
const { verificarToken } = require('../middlewares/autenticacaoMiddleware');
const { permitirPerfil } = require('../middlewares/perfilMiddleware');

const router = express.Router();

router.post('/', usuariosController.cadastrarUsuario);

router.get(
  '/',
  verificarToken,
  permitirPerfil('admin'),
  usuariosController.listarUsuarios
);

router.get('/:id', verificarToken, usuariosController.buscarUsuario);

router.put('/:id', verificarToken, usuariosController.atualizarUsuario);

router.delete(
  '/:id',
  verificarToken,
  permitirPerfil('admin'),
  usuariosController.removerUsuario
);

module.exports = router;
