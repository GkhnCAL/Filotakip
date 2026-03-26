require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const path = require('path');
const { initDB } = require('./db/init');

const app = express();
const PORT = process.env.PORT || 3000;

// ── GÜVENLİK ──
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || '*',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Rate limiting — brute force koruması
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
app.use('/api/', limiter);
app.use('/api/auth/login', loginLimiter);

// ── STATIK DOSYALAR (Frontend) ──
app.use(express.static(path.join(__dirname, 'public')));

// ── API ROTALAR ──
app.use('/api/auth', require('./routes/auth'));
app.use('/api/araclar', require('./routes/araclar'));
app.use('/api', require('./routes/data'));

// Sağlık kontrolü
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', time: new Date().toISOString(), app: 'FİLOTAKİP' });
});

// Tüm diğer istekler → frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── BAŞLAT ──
async function start() {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`
╔═══════════════════════════════════════╗
║   FİLOTAKİP Sunucu Başladı           ║
║   Port: ${PORT}                            ║
║   Ortam: ${process.env.NODE_ENV || 'development'}                  ║
╚═══════════════════════════════════════╝
      `);
    });
  } catch (err) {
    console.error('Başlatma hatası:', err);
    process.exit(1);
  }
}

start();
