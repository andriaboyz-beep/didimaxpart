// ============================================================
// DIDIMAX — Transactions Routes (sql.js)
// ============================================================
const express = require('express');
const db = require('../db/setup');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const type  = req.query.type;
  const rows  = type
    ? db.all('SELECT * FROM transactions WHERE user_id=? AND type=? ORDER BY created_at DESC LIMIT ?', [req.user.id, type, limit])
    : db.all('SELECT * FROM transactions WHERE user_id=? ORDER BY created_at DESC LIMIT ?', [req.user.id, limit]);
  res.json(rows);
});

router.post('/deposit', authMiddleware, (req, res) => {
  const { workspace_id, amount, method } = req.body;
  if (!workspace_id || !amount || amount <= 0) return res.status(400).json({ error: 'Data tidak valid' });
  const ws = db.get('SELECT * FROM workspaces WHERE id=? AND user_id=?', [workspace_id, req.user.id]);
  if (!ws) return res.status(403).json({ error: 'Workspace tidak ditemukan' });

  const txId = db.insert(
    `INSERT INTO transactions (user_id,workspace_id,type,amount,status,method) VALUES (?,?,?,?,?,?)`,
    [req.user.id, workspace_id, 'Deposit', amount, 'Berhasil', method || 'Bank Transfer']
  );
  db.run('UPDATE workspaces SET balance=balance+?, equity=equity+?, free_margin=free_margin+? WHERE id=?',
    [amount, amount, amount, workspace_id]);
  res.status(201).json(db.get('SELECT * FROM transactions WHERE id=?', [txId]));
});

router.post('/withdraw', authMiddleware, (req, res) => {
  const { workspace_id, amount, method } = req.body;
  if (!workspace_id || !amount || amount <= 0) return res.status(400).json({ error: 'Data tidak valid' });
  const ws = db.get('SELECT * FROM workspaces WHERE id=? AND user_id=?', [workspace_id, req.user.id]);
  if (!ws) return res.status(403).json({ error: 'Workspace tidak ditemukan' });
  if (ws.free_margin < amount) return res.status(400).json({ error: 'Free margin tidak mencukupi' });

  const txId = db.insert(
    `INSERT INTO transactions (user_id,workspace_id,type,amount,status,method) VALUES (?,?,?,?,?,?)`,
    [req.user.id, workspace_id, 'Withdraw', -amount, 'Berhasil', method || 'Bank BCA']
  );
  db.run('UPDATE workspaces SET balance=balance-?, equity=equity-?, free_margin=free_margin-? WHERE id=?',
    [amount, amount, amount, workspace_id]);
  res.status(201).json(db.get('SELECT * FROM transactions WHERE id=?', [txId]));
});

module.exports = router;
