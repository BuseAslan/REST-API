# REST API

Node.js ve Express ile geliştirilmiş, kullanıcı kaydı ve JWT tabanlı kimlik doğrulamalı basit bir REST API.

## Özellikler
- Kullanıcı kaydı ve girişi (bcrypt ile şifre hashleme)
- JWT ile kimlik doğrulama
- Giriş yapmış kullanıcıya özel görev CRUD işlemleri
- Merkezi hata yönetimi

## Kullanılan Teknolojiler
- Node.js, Express
- bcryptjs, jsonwebtoken, dotenv

## Kurulum
1. `git clone https://github.com/kullanici-adi/rest-api.git`
2. `npm install`
3. `.env.example` dosyasını `.env` olarak kopyala ve `JWT_SECRET` değerini ayarla
4. `npm start`

## Endpoint'ler

| Metot  | Yol                    | Açıklama              | Yetki |
|--------|------------------------|-----------------------|-------|
| POST   | /api/auth/kayit        | Kullanıcı kaydı       | Hayır |
| POST   | /api/auth/giris        | Giriş, token alma     | Hayır |
| GET    | /api/gorevler          | Görevleri listele     | Evet  |
| POST   | /api/gorevler          | Görev oluştur         | Evet  |
| PUT    | /api/gorevler/:id      | Görev güncelle        | Evet  |
| DELETE | /api/gorevler/:id      | Görev sil             | Evet  |

## Örnek İstek
```bash
curl -X POST http://localhost:3000/api/auth/kayit \
  -H "Content-Type: application/json" \
  -d '{"ad":"Ali","eposta":"ali@ornek.com","sifre":"123456"}'
```

## Lisans
MIT