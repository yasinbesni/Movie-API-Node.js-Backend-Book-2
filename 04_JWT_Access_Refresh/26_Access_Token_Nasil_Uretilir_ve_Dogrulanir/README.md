# 26. Bölüm — Access Token (Erişim Belirteci) Nasıl Üretilir ve Doğrulanır?

Proje kökünde `npm install --save-exact jsonwebtoken@9.0.3` çalıştırın. `.env` dosyasına ayrı bir `JWT_ACCESS_SECRET` ekleyin. Geçici denemeyi `package.json` ile aynı klasörde çalıştırın.

## Bu adımda değişen dosyalar

- `code/package-lock.json`
- `code/package.json`
- `code/src/config/env.js`
- `code/src/utils/token.js`

Dosyaları önceki bölümün sonundaki projenizle karşılaştırın. Tam dosyayı kullanırsanız aynı kod parçalarını tekrar eklemeyin.

Mevcut `.env` dosyanızı koruyun. `code/example.env` bu aşamada kullanılan ayarları gösterir.
