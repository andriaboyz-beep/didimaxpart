// ============================================================
// DIDIMAX — Calendar Routes (sql.js)
// ============================================================
const express = require('express');
const db = require('../db/setup');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, (req, res) => {
  const { impact, currency } = req.query;
  let sql = 'SELECT * FROM calendar WHERE 1=1';
  const args = [];
  if (impact)   { sql += ' AND impact=?';   args.push(impact); }
  if (currency) { sql += ' AND currency=?'; args.push(currency); }
  sql += ' ORDER BY event_time ASC';
  res.json(db.all(sql, args));
});

module.exports = router;
