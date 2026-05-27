const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { initDb } = require('./db');
const routes = require('./routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.listen(process.env.PORT, async () => {
  await initDb();
  console.log(`Server running on port ${process.env.PORT}`);
});

module.exports = app;
