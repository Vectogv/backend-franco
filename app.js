const express = require('express');
const app = express();
require('dotenv').config();

const alquilerR = require('./routes/alquilerroutes');
const autosR = require('./routes/autosroutes');
const clientesR = require('./routes/clienteroutes');

const PORT = process.env.PORT || 3000;

app.use(express.json());

// rutas
app.use('/api/alquiler', alquilerR);
app.use('/api/autos', autosR);
app.use('/api/clientes', clientesR);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});