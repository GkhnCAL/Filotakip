const router = require('express').Router();
const { pool } = require('../db/init');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// Tüm araçları getir
router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM araclar ORDER BY plaka');
    res.json(result.rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Tek araç
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM araclar WHERE id=$1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Araç bulunamadı' });
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Araç ekle
router.post('/', authMiddleware, adminOnly, async (req, res) => {
  const a = req.body;
  try {
    const result = await pool.query(`
      INSERT INTO araclar (id,plaka,kategori,cins,marka,tip,model_yili,durum,sasi_no,motor_no,
        lastik,renk,yakit,km,surucu,birim,muayene_bas,muayene_bit,vize_bit,sigorta_bit,trafik_bit,notlar)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22)
      RETURNING *`,
      [a.id,a.plaka,a.kategori,a.cins,a.marka,a.tip,a.model_yili,a.durum||'Aktif',
       a.sasi_no,a.motor_no,a.lastik,a.renk,a.yakit,a.km,a.surucu,a.birim,
       a.muayene_bas||null,a.muayene_bit||null,a.vize_bit||null,a.sigorta_bit||null,a.trafik_bit||null,a.notlar]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Araç güncelle
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  const a = req.body;
  try {
    const result = await pool.query(`
      UPDATE araclar SET plaka=$1,kategori=$2,cins=$3,marka=$4,tip=$5,model_yili=$6,
        durum=$7,sasi_no=$8,motor_no=$9,lastik=$10,renk=$11,yakit=$12,km=$13,surucu=$14,
        birim=$15,muayene_bas=$16,muayene_bit=$17,vize_bit=$18,sigorta_bit=$19,
        trafik_bit=$20,notlar=$21,updated_at=NOW()
      WHERE id=$22 RETURNING *`,
      [a.plaka,a.kategori,a.cins,a.marka,a.tip,a.model_yili,a.durum,a.sasi_no,a.motor_no,
       a.lastik,a.renk,a.yakit,a.km,a.surucu,a.birim,a.muayene_bas||null,a.muayene_bit||null,
       a.vize_bit||null,a.sigorta_bit||null,a.trafik_bit||null,a.notlar,req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Araç sil
router.delete('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    await pool.query('DELETE FROM araclar WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
