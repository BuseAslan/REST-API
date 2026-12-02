const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

// Bellek içi kullanıcı deposu (gerçek projede veritabanı kullanılmalı)
const kullanicilar = [];
let sonrakiId = 1;

// POST /api/auth/kayit
router.post("/kayit", async (req, res) => {
  const { ad, eposta, sifre } = req.body;

  if (!ad || !eposta || !sifre) {
    return res.status(400).json({ hata: "Ad, e-posta ve şifre zorunludur" });
  }

  if (sifre.length < 6) {
    return res.status(400).json({ hata: "Şifre en az 6 karakter olmalıdır" });
  }

  const mevcut = kullanicilar.find((k) => k.eposta === eposta);
  if (mevcut) {
    return res.status(409).json({ hata: "Bu e-posta zaten kayıtlı" });
  }

  const sifreHash = await bcrypt.hash(sifre, 10);
  const yeniKullanici = {
    id: sonrakiId++,
    ad,
    eposta,
    sifre: sifreHash,
  };
  kullanicilar.push(yeniKullanici);

  res.status(201).json({
    mesaj: "Kayıt başarılı",
    kullanici: { id: yeniKullanici.id, ad, eposta },
  });
});

// POST /api/auth/giris
router.post("/giris", async (req, res) => {
  const { eposta, sifre } = req.body;

  if (!eposta || !sifre) {
    return res.status(400).json({ hata: "E-posta ve şifre zorunludur" });
  }

  const kullanici = kullanicilar.find((k) => k.eposta === eposta);
  if (!kullanici) {
    return res.status(401).json({ hata: "E-posta veya şifre hatalı" });
  }

  const sifreDogru = await bcrypt.compare(sifre, kullanici.sifre);
  if (!sifreDogru) {
    return res.status(401).json({ hata: "E-posta veya şifre hatalı" });
  }

  const token = jwt.sign(
    { id: kullanici.id, eposta: kullanici.eposta },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ mesaj: "Giriş başarılı", token });
});

module.exports = router;