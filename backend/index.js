const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/reservation', require('./routes/reservation'));

app.listen(5000, () => {
  console.log('Serveur backend sur http://localhost:5000');
});