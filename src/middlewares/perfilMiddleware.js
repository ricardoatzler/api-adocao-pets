function permitirPerfil(...perfisPermitidos) {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ message: 'Usuário não autenticado' });
    }

    if (!perfisPermitidos.includes(req.usuario.role)) {
      return res.status(403).json({ message: 'Acesso negado' });
    }

    return next();
  };
}

module.exports = {
  permitirPerfil,
};
