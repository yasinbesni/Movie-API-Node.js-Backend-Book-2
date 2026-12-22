# 70. bölüm — Örnekler

Bütünleşik proje code/movie-api klasöründedir. Kurulum ve deneme komutları için bu klasördeki README.md dosyasını açın.

## 1. Aynı Movie API, Yeni Sorumluluklar

```text
Film isteği → Kullanıcı kimliği → Yetki kontrolü → Veri işlemi
                                  ↓
                        Yanıt ve güvenlik kaydı
```

## 2. Önce otomatik testleri çalıştırın

```bash
npm ci
node --test test/password.test.js
node --test test/health.test.js
npm test
```

## 3. Yenileme belirteçleri nasıl birbirine bağlanır?

```text
R1
↓ kullanıldı
R2
↓ kullanıldı
R3
```

## 4. Yenileme belirteçleri nasıl birbirine bağlanır?

```text
raw değer → yalnız client
hash → DB
familyId → rotation zinciri
usedAt → tekrar kullanım sinyali
revokedAt → invalidation
expiresAt → zaman sınırı
```

## 5. Profil Fotoğrafının Yüklenme Süreci

```text
POST /users/me/avatar
↓
authenticate → yalnız giriş yapmış kullanıcı
↓
Multer → dosya geçici olarak req.file.buffer (RAM)
↓
src/services/files.js → sharp ile görüntüyü doğrula / WebP üret
↓
AVATAR_STORAGE=local → uploads/avatars/...webp (sunucu diski)
veya
AVATAR_STORAGE=cloudinary → src/services/cloudinary.js → Cloudinary
↓
MongoDB User.avatarUrl → yerel yol veya Cloudinary HTTPS adresi
↓
Yerel yol → Express sunar / Cloudinary adresi → Cloudinary sunar
```
