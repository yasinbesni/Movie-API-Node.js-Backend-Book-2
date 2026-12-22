# 35. Bölüm — Authentication Middleware (Kimlik Doğrulama Ara Katmanı) Kullanıcıyı İsteğe Nasıl Ekler?

`GET /users/me` yolunu ekleyin. Bölüm sonundaki yedi adımı izleyerek giriş, yenileme ve profil isteklerini karşılaştırın.

## Bu adımda değişen dosyalar

- `code/src/controllers/users.js`
- `code/src/middlewares/authenticate.js`
- `code/src/routers/users.js`
- `code/src/server.js`

Dosyaları önceki bölümün sonundaki projenizle karşılaştırın. Tam dosyayı kullanırsanız aynı kod parçalarını tekrar eklemeyin.

Mevcut `.env` dosyanızı koruyun. `code/example.env` bu aşamada kullanılan ayarları gösterir.
