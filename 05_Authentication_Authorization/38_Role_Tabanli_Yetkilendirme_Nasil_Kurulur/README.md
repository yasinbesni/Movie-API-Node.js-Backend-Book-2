# 38. Bölüm — Rol Tabanlı Yetkilendirme (Role-Based Authorization) Nasıl Kurulur?

Yönetim yolunu `/users` kaydından hemen sonra bağlayın. Test hesabıyla 401, 403 ve 200 sonuçlarını karşılaştırın.

Bu bölümde yeni ortam değişkeni yok. Mevcut `.env` dosyanızı koruyun. `code/example.env` dosyasını ayarları karşılaştırmak için kullanabilirsiniz.

## Değişen dosyalar

- `code/src/db/models/user.js`
- `code/src/middlewares/requireRole.js`
- `code/src/routers/admin.js`
- `code/src/server.js`

Bu dosyaları önceki bölümün çalışma projesindeki karşılıklarıyla karşılaştırın. Tam dosyayı aldıysanız kitaptaki parçaları tekrar eklemeyin.
