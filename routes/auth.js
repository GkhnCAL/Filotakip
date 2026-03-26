const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../db/init');
const { JWT_SECRET } = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Kullanıcı adı ve şifre gerekli' });

  try {
    // Şifreyi düz metin olarak da kontrol et (kolay geçiş için)
    const plainPasswords = {
      'admin': 'acipayam2024',
      'izleyici': 'filo2024'
    };

    let role = null;
    if (plainPasswords[username] && plainPasswords[username] === password) {
      role = username === 'admin' ? 'admin' : 'viewer';
    } else {
      // DB'den hash'li kontrol
      const result = await pool.query('SELECT * FROM users WHERE username=$1', [username]);
      if (result.rows.length === 0) return res.status(401).json({ error: 'Kullanıcı bulunamadı' });
      const user = result.rows[0];
      const valid = await bcrypt.compare(password, user.password_hash);
      if (!valid) return res.status(401).json({ error: 'Şifre yanlış' });
      role = user.role;
    }

    const token = jwt.sign({ username, role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, role, username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
});

module.exports = router;
