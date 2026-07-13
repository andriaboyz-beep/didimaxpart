// ============================================================
// DIDIMAX — Auth Routes (sql.js version)
// ============================================================
const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const db      = require('../db/setup');
const { authMiddleware, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email dan password wajib diisi' });

  const user = db.get('SELECT * FROM users WHERE email = ?', [email]);
  if (!user || !bcrypt.compareSync(password, user.password_hash))
    return res.status(401).json({ error: 'Email atau password salah' });

  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    JWT_SECRET, { expiresIn: '7d' }
  );
  res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role, verified: user.verified } });
});

router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) return res.status(400).json({ error: 'Semua field wajib diisi' });
  if (password.length < 6) return res.status(400).json({ error: 'Password minimal 6 karakter' });

  const existing = db.get('SELECT id FROM users WHERE email = ?', [email]);
  if (existing) return res.status(409).json({ error: 'Email sudah terdaftar' });

  const hash   = bcrypt.hashSync(password, 10);
  const userId = db.insert('INSERT INTO users (email, password_hash, name) VALUES (?,?,?)', [email, hash, name]);
  db.insert(
    `INSERT INTO workspaces (user_id,type,name,balance,equity,margin,free_margin,floating_pl,bonus) VALUES (?,?,?,0,0,0,0,0,0)`,
    [userId, 'area_trader', 'Area Trader']
  );

  const token = jwt.sign({ id: userId, email, name, role: 'trader' }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: userId, email, name, role: 'trader', verified: 0 } });
});

router.get('/me', authMiddleware, (req, res) => {
  const user = db.get('SELECT id,email,name,role,verified,created_at FROM users WHERE id=?', [req.user.id]);
  if (!user) return res.status(404).json({ error: 'User tidak ditemukan' });
  res.json(user);
});

module.exports = router;
