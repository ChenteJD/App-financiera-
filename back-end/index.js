const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const morgan = require('morgan');

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

// Basic test route
app.get('/', (req, res) => {
  res.send('API de Mi App Financiera funcionando');
});

const financeRoutes = require('./routes/financeRoutes');
app.use('/api', financeRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
