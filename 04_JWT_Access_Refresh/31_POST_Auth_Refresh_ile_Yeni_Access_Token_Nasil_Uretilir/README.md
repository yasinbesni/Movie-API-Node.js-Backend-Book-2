# 31. Bölüm — POST /auth/refresh ile Yeni Erişim Belirteci Nasıl Üretilir?

`POST /auth/refresh` yolunu ekleyin. Bu aşamada yalnızca erişim çerezi yenilenir.

## Bu adımda değişen dosyalar

- `code/src/controllers/auth.js`
- `code/src/routers/auth.js`
- `code/src/services/auth.js`

Dosyaları önceki bölümün sonundaki projenizle karşılaştırın. Tam dosyayı kullanırsanız aynı kod parçalarını tekrar eklemeyin.

Mevcut `.env` dosyanızı koruyun. `code/example.env` bu aşamada kullanılan ayarları gösterir.
