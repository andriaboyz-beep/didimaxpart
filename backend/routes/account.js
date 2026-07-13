// ============================================================
// DIDIMAX — Account Routes (sql.js)
// ============================================================
const express = require('express');
const db = require('../db/setup');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/workspaces', authMiddleware, (req, res) => {
  const ws = db.all('SELECT * FROM workspaces WHERE user_id = ?', [req.user.id]);
  res.json(ws);
});

router.get('/summary', authMiddleware, (req, res) => {
  const ws = req.query.workspace_id
    ? db.get('SELECT * FROM workspaces WHERE id=? AND user_id=?', [req.query.workspace_id, req.user.id])
    : db.get('SELECT * FROM workspaces WHERE user_id=? ORDER BY id ASC LIMIT 1', [req.user.id]);
  if (!ws) return res.status(404).json({ error: 'Workspace tidak ditemukan' });
  res.json(ws);
});

module.exports = router;
