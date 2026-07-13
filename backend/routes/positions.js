// ============================================================
// DIDIMAX — Positions Routes (sql.js)
// ============================================================
const express = require('express');
const db = require('../db/setup');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, (req, res) => {
  const rows = db.all(
    `SELECT * FROM positions WHERE user_id = ? AND status = 'open' ORDER BY opened_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});

router.post('/', authMiddleware, (req, res) => {
  const { workspace_id, symbol, type, lot, open_price } = req.body;
  if (!workspace_id || !symbol || !type || !lot || !open_price)
    return res.status(400).json({ error: 'Field tidak lengkap' });

  const ws = db.get('SELECT * FROM workspaces WHERE id=? AND user_id=?', [workspace_id, req.user.id]);
  if (!ws) return res.status(403).json({ error: 'Workspace tidak ditemukan' });

  const id = db.insert(
    `INSERT INTO positions (user_id,workspace_id,symbol,type,lot,open_price,current_price) VALUES (?,?,?,?,?,?,?)`,
    [req.user.id, workspace_id, symbol, type, lot, open_price, open_price]
  );
  res.status(201).json(db.get('SELECT * FROM positions WHERE id=?', [id]));
});

router.delete('/:id', authMiddleware, (req, res) => {
  const pos = db.get(`SELECT * FROM positions WHERE id=? AND user_id=? AND status='open'`, [req.params.id, req.user.id]);
  if (!pos) return res.status(404).json({ error: 'Posisi tidak ditemukan' });
  db.run(`UPDATE positions SET status='closed', closed_at=datetime('now') WHERE id=?`, [req.params.id]);
  if (pos.pl !== 0) {
    db.insert(
      `INSERT INTO transactions (user_id,workspace_id,type,amount,status,method,note) VALUES (?,?,?,?,?,?,?)`,
      [req.user.id, pos.workspace_id, 'Close Position', pos.pl, 'Berhasil', 'Trading Account', `${pos.type} ${pos.symbol} ${pos.lot} lot`]
    );
  }
  res.json({ ok: true, closed_pl: pos.pl });
});

module.exports = router;
