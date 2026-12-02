const jwt = require("jsonwebtoken");

function tokenDogrula(req, res, next) {
  const baslik = req.headers.authorization || "";
  const [tip, token] = baslik.split(" ");

  if (tip !== "Bearer" || !token) {
    return res.status(401).json({ hata: "Token gerekli" });
  }

  try {
    const cozulmus = jwt.verify(token, process.env.JWT_SECRET);
    req.kullanici = cozulmus;
    next();
  } catch (err) {
    return res.status(401).json({ hata: "Geçersiz veya süresi dolmuş token" });
  }
}

module.exports = tokenDogrula;