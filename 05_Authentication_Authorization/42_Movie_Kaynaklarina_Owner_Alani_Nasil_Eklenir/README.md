# 42. Bölüm — Movie Kaynaklarına Sahiplik (`owner`) Alanı Nasıl Eklenir?

Film ekleme, güncelleme ve silme işlemlerini Service katmanına taşıyın. Film yazma yollarını JWT ile koruyun. Eski kayıtlara otomatik sahip atamayın.

Bu bölümde yeni ortam değişkeni yok. Mevcut `.env` dosyanızı koruyun. `code/example.env` dosyasını ayarları karşılaştırmak için kullanabilirsiniz.

## Değişen dosyalar

- `code/src/controllers/movies.js`
- `code/src/db/models/movie.js`
- `code/src/docs/openapi.js`
- `code/src/routers/movies.js`
- `code/src/services/movies.js`

Bu dosyaları önceki bölümün çalışma projesindeki karşılıklarıyla karşılaştırın. Tam dosyayı aldıysanız kitaptaki parçaları tekrar eklemeyin.
