require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
app.use(express.json());

// Bonus: custom request-logger middleware
app.use((req, res, next) => {
  const ts = new Date().toISOString();
  console.log(`[${ts}] ${req.method} ${req.url}`);
  next();
});

// Serve static HTML page at /
app.use(express.static(path.join(__dirname, 'public')));

// ── Routes ──────────────────────────────────────────────────

// GET / → "My Week 2 API!" (plain-text fallback when no static file matches)
app.get('/', (req, res) => {
  res.send('My Week 2 API!');
});

// POST /user → accepts { name, email }, responds "Hello, [name]!"
app.post('/user', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({
      error: 'Missing required fields: name and email are required.',
    });
  }
  res.json({ message: `Hello, ${name}!` });
});

// GET /user/:id → "User [id] profile"
app.get('/user/:id', (req, res) => {
  res.send(`User ${req.params.id} profile`);
});

// ── Global error handler ───────────────────────────────────
app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// ── Start server ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
