const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

async function initDB() {
  const client = await pool.connect();
  try {
    await client.query(`
      -- Kullanıcılar
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'viewer',
        created_at TIMESTAMP DEFAULT NOW()
      );

      -- Araçlar
      CREATE TABLE IF NOT EXISTS araclar (
        id VARCHAR(50) PRIMARY KEY,
        plaka VARCHAR(30) UNIQUE NOT NULL,
        kategori VARCHAR(50),
        cins VARCHAR(100),
        marka VARCHAR(100),
        tip VARCHAR(100),
        model_yili VARCHAR(10),
        durum VARCHAR(30) DEFAULT 'Aktif',
        sasi_no VARCHAR(100),
        motor_no VARCHAR(100),
        lastik VARCHAR(100),
        renk VARCHAR(50),
        yakit VARCHAR(50),
        km VARCHAR(20),
        surucu VARCHAR(100),
        birim VARCHAR(100),
        muayene_bas DATE,
        muayene_bit DATE,
        vize_bit DATE,
        sigorta_bit DATE,
        trafik_bit DATE,
        notlar TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      -- Masraflar
      CREATE TABLE IF NOT EXISTS masraflar (
        id VARCHAR(50) PRIMARY KEY,
        hafta VARCHAR(100),
        plaka VARCHAR(30),
        arac_tipi VARCHAR(100),
        birim VARCHAR(100),
        yapilan TEXT,
        mal_yer VARCHAR(100),
        hizmet_yer VARCHAR(100),
        bas_tar DATE,
        bit_tar DATE,
        durum VARCHAR(50),
        mal_maliyet DECIMAL(12,2) DEFAULT 0,
        hizmet_maliyet DECIMAL(12,2) DEFAULT 0,
        toplam DECIMAL(12,2) DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW()
      );

      -- Arızalar
      CREATE TABLE IF NOT EXISTS arizalar (
        id VARCHAR(50) PRIMARY KEY,
        arac_id VARCHAR(50) REFERENCES araclar(id) ON DELETE CASCADE,
        tarih DATE,
        hafta VARCHAR(100),
        tur VARCHAR(100),
        oncelik VARCHAR(30),
        aciklama TEXT,
        durum VARCHAR(50) DEFAULT 'Açık',
        birim VARCHAR(100),
        mal_yer VARCHAR(100),
        hizmet_yer VARCHAR(100),
        mal_maliyet DECIMAL(12,2) DEFAULT 0,
        hizmet_maliyet DECIMAL(12,2) DEFAULT 0,
        maliyet DECIMAL(12,2) DEFAULT 0,
        cozum TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      -- Bakımlar
      CREATE TABLE IF NOT EXISTS bakimlar (
        id VARCHAR(50) PRIMARY KEY,
        arac_id VARCHAR(50) REFERENCES araclar(id) ON DELETE CASCADE,
        tarih DATE,
        tur VARCHAR(100),
        islem TEXT,
        km VARCHAR(20),
        maliyet DECIMAL(12,2) DEFAULT 0,
        servis VARCHAR(100),
        notlar TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      -- Varsayılan admin kullanıcısı (şifre: acipayam2024)
      INSERT INTO users (username, password_hash, role)
      VALUES 
        ('admin', '$2a$10$rQJ8K9mN2pL4xZ5vB8hDOeK5kM3nW7qP1jS6tY9uA2cF4gH0iE3lC', 'admin'),
        ('izleyici', '$2a$10$xK8P2mN5qL7yZ3vB6hDOeM4jK1nV9wQ0iS5tR8uA3cG7gJ2iF6mD', 'viewer')
      ON CONFLICT (username) DO NOTHING;
    `);
    console.log('✅ Veritabanı hazır');
  } finally {
    client.release();
  }
}

module.exports = { pool, initDB };
