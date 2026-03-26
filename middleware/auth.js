const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'filotakip-acipayam-2024-secret-key';

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token gerekli' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Geçersiz token' });
  }
}

function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Admin yetkisi gerekli' });
  next();
}

module.exports = { authMiddleware, adminOnly, JWT_SECRET };
