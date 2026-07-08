const express = require('express');
const app = express();
const PORT = 3000;


const usuariosRouter = require('./routes/usuarios');
app.use('/usuarios', usuariosRouter);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API funcionando correctamente' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});// Línea de prueba para rebase
