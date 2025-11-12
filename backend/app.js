const express = require('express');
const cors = require('cors');
const { ensureSchema } = require('./services/schemaService');

const app = express();

app.use(cors());
app.use(express.json());

// Initialize DB schema
ensureSchema();

// Mount routes
const routes = require('./routes');
app.use(routes);

module.exports = app;