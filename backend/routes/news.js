// ============================================================
// DIDIMAX — News Routes (sql.js)
// ============================================================
const express = require('express');
const db = require('../db/setup');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const tag   = req.query.tag;
  const rows  = tag
    ? db.all('SELECT * FROM news WHERE tag=? ORDER BY created_at DESC LIMIT ?', [tag, limit])
    : db.all('SELECT * FROM news ORDER BY created_at DESC LIMIT ?', [limit]);
  res.json(rows);
});

router.get('/:id', authMiddleware, (req, res) => {
  const row = db.get('SELECT * FROM news WHERE id=?', [req.params.id]);
  if (!row) return res.status(404).json({ error: 'Berita tidak ditemukan' });
  res.json(row);
});

module.exports = router;
