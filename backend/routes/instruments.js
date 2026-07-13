// ============================================================
// DIDIMAX — Instruments Routes (sql.js)
// ============================================================
const express = require('express');
const db = require('../db/setup');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, (req, res) => {
  const { category } = req.query;
  const sql = `SELECT i.*, p.bid, p.ask, p.change_pct, p.high, p.low, p.updated_at
               FROM instruments i LEFT JOIN prices p ON p.instrument_id = i.id
               ${category ? 'WHERE i.category = ?' : ''} ORDER BY i.id`;
  const rows = category ? db.all(sql, [category]) : db.all(sql);
  res.json(rows);
});

router.get('/:symbol', authMiddleware, (req, res) => {
  const row = db.get(
    `SELECT i.*, p.bid, p.ask, p.change_pct, p.high, p.low FROM instruments i
     LEFT JOIN prices p ON p.instrument_id = i.id WHERE i.symbol = ? LIMIT 1`,
    [req.params.symbol]
  );
  if (!row) return res.status(404).json({ error: 'Instrumen tidak ditemukan' });
  res.json(row);
});

module.exports = router;
