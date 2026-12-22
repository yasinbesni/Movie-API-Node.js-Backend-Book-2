# 30. Bölüm — Access ve Refresh Token'ı Cookie (Çerez) ile Nasıl Taşırız?

Proje kökünde `npm install --save-exact cookie-parser@1.4.7` çalıştırın. Oturum girişini koruyup `POST /auth/jwt/login` yolunu ekleyin.

## Bu adımda değişen dosyalar

- `code/package-lock.json`
- `code/package.json`
- `code/src/controllers/auth.js`
- `code/src/routers/auth.js`
- `code/src/server.js`
- `code/src/utils/authCookies.js`

Dosyaları önceki bölümün sonundaki projenizle karşılaştırın. Tam dosyayı kullanırsanız aynı kod parçalarını tekrar eklemeyin.

Mevcut `.env` dosyanızı koruyun. `code/example.env` bu aşamada kullanılan ayarları gösterir.
