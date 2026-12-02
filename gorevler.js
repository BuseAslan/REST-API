const express = require("express");
const tokenDogrula = require("../middleware/authMiddleware");

const router = express.Router();

// Bellek içi görev deposu
const gorevler = [];
let sonrakiId = 1;

// Tüm giriş yapmış rotalar için token zorunlu
router.use(tokenDogrula);

// GET /api/gorevler - Kullanıcının görevlerini listele
router.get("/", (req, res) => {
  const kullaniciGorevleri = gorevler.filter(
    (g) => g.kullaniciId === req.kullanici.id
  );
  res.json(kullaniciGorevleri);
});

// POST /api/gorevler - Yeni görev oluştur
router.post("/", (req, res) => {
  const { baslik } = req.body;

  if (!baslik || !baslik.trim()) {
    return res.status(400).json({ hata: "Başlık zorunludur" });
  }

  const yeniGorev = {
    id: sonrakiId++,
    kullaniciId: req.kullanici.id,
    baslik: baslik.trim(),
    tamamlandi: false,
  };
  gorevler.push(yeniGorev);

  res.status(201).json(yeniGorev);
});

// PUT /api/gorevler/:id - Görevi güncelle
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const gorev = gorevler.find(
    (g) => g.id === id && g.kullaniciId === req.kullanici.id
  );

  if (!gorev) {
    return res.status(404).json({ hata: "Görev bulunamadı" });
  }

  const { baslik, tamamlandi } = req.body;
  if (baslik !== undefined) gorev.baslik = String(baslik).trim();
  if (tamamlandi !== undefined) gorev.tamamlandi = Boolean(tamamlandi);

  res.json(gorev);
});

// DELETE /api/gorevler/:id - Görevi sil
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const indeks = gorevler.findIndex(
    (g) => g.id === id && g.kullaniciId === req.kullanici.id
  );

  if (indeks === -1) {
    return res.status(404).json({ hata: "Görev bulunamadı" });
  }

  gorevler.splice(indeks, 1);
  res.status(204).end();
});

module.exports = router;