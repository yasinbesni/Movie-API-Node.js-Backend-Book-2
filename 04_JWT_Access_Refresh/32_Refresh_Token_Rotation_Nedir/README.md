# 32. Bölüm — Refresh Token Rotation (Yenileme Belirteci Döndürme) Nedir?

Yenileme sırasında iki çerezi de güncelleyin. Yeni şemayı denemek için test hesabınızla yeniden JWT girişi yapın.

## Bu adımda değişen dosyalar

- `code/src/controllers/auth.js`
- `code/src/db/models/refreshToken.js`
- `code/src/services/auth.js`

Dosyaları önceki bölümün sonundaki projenizle karşılaştırın. Tam dosyayı kullanırsanız aynı kod parçalarını tekrar eklemeyin.

Mevcut `.env` dosyanızı koruyun. `code/example.env` bu aşamada kullanılan ayarları gösterir.
