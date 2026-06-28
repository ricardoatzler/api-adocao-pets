const express = require('express');
const cors = require('cors');

const usuariosRoutes = require('./src/routes/usuariosRoutes');
const loginRoutes = require('./src/routes/loginRoutes');
const petsRoutes = require('./src/routes/petsRoutes');
const adocoesRoutes = require('./src/routes/adocoesRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'API de adoção de pets',
  });
});

app.use('/users', usuariosRoutes);
app.use('/login', loginRoutes);
app.use('/pets', petsRoutes);
app.use('/adoptions', adocoesRoutes);

module.exports = app;
