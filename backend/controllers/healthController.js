async function health(req, res) {
  res.json({ status: 'ok' });
}

async function root(req, res) {
  res.send('Welcome to the backend API! Try /api/health for a health check.');
}

module.exports = { health, root };