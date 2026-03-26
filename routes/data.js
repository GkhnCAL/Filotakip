// ── MASRAFLAR ──
const router = require('express').Router();
const { pool } = require('../db/init');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// MASRAFLAR
router.get('/masraflar', authMiddleware, async (req, res) => {
  try {
    const r = await pool.query('SELECT * FROM masraflar ORDER BY created_at DESC');
    res.json(r.rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/masraflar', authMiddleware, adminOnly, async (req, res) => {
  const m = req.body;
  try {
    const r = await pool.query(`
      INSERT INTO masraflar (id,hafta,plaka,arac_tipi,birim,yapilan,mal_yer,hizmet_yer,
        bas_tar,bit_tar,durum,mal_maliyet,hizmet_maliyet,toplam)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
      [m.id,m.hafta,m.plaka,m.arac_tipi,m.birim,m.yapilan,m.mal_yer,m.hizmet_yer,
       m.bas_tar||null,m.bit_tar||null,m.durum,m.mal_maliyet||0,m.hizmet_maliyet||0,m.toplam||0]
    );
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/masraflar/:id', authMiddleware, adminOnly, async (req, res) => {
  const m = req.body;
  try {
    const r = await pool.query(`
      UPDATE masraflar SET hafta=$1,plaka=$2,arac_tipi=$3,birim=$4,yapilan=$5,mal_yer=$6,
        hizmet_yer=$7,bas_tar=$8,bit_tar=$9,durum=$10,mal_maliyet=$11,hizmet_maliyet=$12,toplam=$13
      WHERE id=$14 RETURNING *`,
      [m.hafta,m.plaka,m.arac_tipi,m.birim,m.yapilan,m.mal_yer,m.hizmet_yer,
       m.bas_tar||null,m.bit_tar||null,m.durum,m.mal_maliyet||0,m.hizmet_maliyet||0,
       m.toplam||0,req.params.id]
    );
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/masraflar/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    await pool.query('DELETE FROM masraflar WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ARIZALAR
router.get('/arizalar', authMiddleware, async (req, res) => {
  try {
    const r = await pool.query('SELECT * FROM arizalar ORDER BY tarih DESC, created_at DESC');
    res.json(r.rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/arizalar', authMiddleware, adminOnly, async (req, res) => {
  const a = req.body;
  try {
    const r = await pool.query(`
      INSERT INTO arizalar (id,arac_id,tarih,hafta,tur,oncelik,aciklama,durum,birim,
        mal_yer,hizmet_yer,mal_maliyet,hizmet_maliyet,maliyet,cozum)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING *`,
      [a.id,a.arac_id,a.tarih||null,a.hafta,a.tur,a.oncelik,a.aciklama,
       a.durum||'Açık',a.birim,a.mal_yer,a.hizmet_yer,
       a.mal_maliyet||0,a.hizmet_maliyet||0,a.maliyet||0,a.cozum]
    );
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/arizalar/:id', authMiddleware, adminOnly, async (req, res) => {
  const a = req.body;
  try {
    const r = await pool.query(`
      UPDATE arizalar SET arac_id=$1,tarih=$2,hafta=$3,tur=$4,oncelik=$5,aciklama=$6,
        durum=$7,birim=$8,mal_yer=$9,hizmet_yer=$10,mal_maliyet=$11,hizmet_maliyet=$12,
        maliyet=$13,cozum=$14,updated_at=NOW()
      WHERE id=$15 RETURNING *`,
      [a.arac_id,a.tarih||null,a.hafta,a.tur,a.oncelik,a.aciklama,a.durum,
       a.birim,a.mal_yer,a.hizmet_yer,a.mal_maliyet||0,a.hizmet_maliyet||0,
       a.maliyet||0,a.cozum,req.params.id]
    );
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/arizalar/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    await pool.query('DELETE FROM arizalar WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// BAKIMLAR
router.get('/bakimlar', authMiddleware, async (req, res) => {
  try {
    const r = await pool.query('SELECT * FROM bakimlar ORDER BY tarih DESC');
    res.json(r.rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/bakimlar', authMiddleware, adminOnly, async (req, res) => {
  const b = req.body;
  try {
    const r = await pool.query(`
      INSERT INTO bakimlar (id,arac_id,tarih,tur,islem,km,maliyet,servis,notlar)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [b.id,b.arac_id,b.tarih||null,b.tur,b.islem,b.km,b.maliyet||0,b.servis,b.notlar]
    );
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/bakimlar/:id', authMiddleware, adminOnly, async (req, res) => {
  const b = req.body;
  try {
    const r = await pool.query(`
      UPDATE bakimlar SET arac_id=$1,tarih=$2,tur=$3,islem=$4,km=$5,maliyet=$6,servis=$7,notlar=$8
      WHERE id=$9 RETURNING *`,
      [b.arac_id,b.tarih||null,b.tur,b.islem,b.km,b.maliyet||0,b.servis,b.notlar,req.params.id]
    );
    res.json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/bakimlar/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    await pool.query('DELETE FROM bakimlar WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// BULK IMPORT — Mevcut localStorage verilerini sunucuya aktar
router.post('/bulk-import', authMiddleware, adminOnly, async (req, res) => {
  const { araclar, masraflar, arizalar, bakimlar } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    for (const a of (araclar || [])) {
      await client.query(`
        INSERT INTO araclar (id,plaka,kategori,cins,marka,tip,model_yili,durum,sasi_no,motor_no,
          lastik,renk,yakit,km,surucu,birim,muayene_bas,muayene_bit,vize_bit,sigorta_bit,trafik_bit,notlar)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22)
        ON CONFLICT (id) DO UPDATE SET plaka=EXCLUDED.plaka, durum=EXCLUDED.durum,
          birim=EXCLUDED.birim, km=EXCLUDED.km, updated_at=NOW()`,
        [a.id,a.plaka,a.kategori,a.cins,a.marka,a.tip,a.model_yili,a.durum||'Aktif',
         a.sasi_no,a.motor_no,a.lastik,a.renk,a.yakit,a.km,a.surucu,a.birim,
         a.muayene_bas||null,a.muayene_bit||null,a.vize_bit||null,a.sigorta_bit||null,
         a.trafik_bit||null,a.notlar]
      );
    }

    for (const m of (masraflar || [])) {
      await client.query(`
        INSERT INTO masraflar (id,hafta,plaka,arac_tipi,birim,yapilan,mal_yer,hizmet_yer,
          bas_tar,bit_tar,durum,mal_maliyet,hizmet_maliyet,toplam)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
        ON CONFLICT (id) DO NOTHING`,
        [m.id||('m_'+Date.now()+'_'+Math.random()),m.hafta,m.plaka,m.arac_tipi,m.birim,
         m.yapilan,m.mal_yer,m.hizmet_yer,m.bas_tar||null,m.bit_tar||null,
         m.durum,m.mal_maliyet||0,m.hizmet_maliyet||0,m.toplam||0]
      );
    }

    for (const ar of (arizalar || [])) {
      await client.query(`
        INSERT INTO arizalar (id,arac_id,tarih,hafta,tur,oncelik,aciklama,durum,birim,
          mal_yer,hizmet_yer,mal_maliyet,hizmet_maliyet,maliyet,cozum)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
        ON CONFLICT (id) DO NOTHING`,
        [ar.id,ar.arac_id,ar.tarih||null,ar.hafta,ar.tur,ar.oncelik,ar.aciklama,
         ar.durum||'Açık',ar.birim,ar.mal_yer,ar.hizmet_yer,
         ar.mal_maliyet||0,ar.hizmet_maliyet||0,ar.maliyet||0,ar.cozum]
      );
    }

    for (const b of (bakimlar || [])) {
      await client.query(`
        INSERT INTO bakimlar (id,arac_id,tarih,tur,islem,km,maliyet,servis,notlar)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (id) DO NOTHING`,
        [b.id,b.arac_id,b.tarih||null,b.tur,b.islem,b.km,b.maliyet||0,b.servis,b.notlar]
      );
    }

    await client.query('COMMIT');
    res.json({ success: true, message: 'Veriler aktarıldı' });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

module.exports = router;
