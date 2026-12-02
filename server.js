require("dotenv").config();
const express = require("express");
const authRoutes = require("./routes/auth");
const gorevRoutes = require("./routes/gorevler");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mesaj: "REST API çalışıyor" });
});

app.use("/api/auth", authRoutes);
app.use("/api/gorevler", gorevRoutes);

// Tanımsız rotalar için
app.use((req, res) => {
  res.status(404).json({ hata: "Rota bulunamadı" });
});

// Genel hata yakalayıcı
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ hata: "Sunucu hatası" });
});

app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor`);
});