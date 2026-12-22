# 29. Bölüm — Refresh Token'ı Veritabanında Neden Takip Etmek İsteyebiliriz?

Yenileme kaydı modelini oluşturun. Kayıt ve giriş fonksiyonlarının yanına `issueRefreshToken` ekleyin.

## Bu adımda değişen dosyalar

- `code/src/db/models/refreshToken.js`
- `code/src/services/auth.js`

Dosyaları önceki bölümün sonundaki projenizle karşılaştırın. Tam dosyayı kullanırsanız aynı kod parçalarını tekrar eklemeyin.

Mevcut `.env` dosyanızı koruyun. `code/example.env` bu aşamada kullanılan ayarları gösterir.
