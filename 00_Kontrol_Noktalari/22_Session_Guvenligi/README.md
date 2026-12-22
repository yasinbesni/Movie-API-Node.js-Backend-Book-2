# Kontrol noktası — 22. bölüm sonrası Session (Oturum)

Bu klasörde 13. bölümde oluşturulan kullanıcı kaydı ve login sistemi **korundu**. 17–22. bölümlerde eklenen `express-session`, MongoDB'de oturum kayıtları, çıkış ve başarılı giriş sonrası Session ID yenilemesi birleştirildi.

`package.json` bu kontrol noktasında gereken yeni bağımlılıkları içerir. Öncelikle `.env` içinde `MONGODB_URL` ve güçlü `SESSION_SECRET` yapılandırılmalıdır. `npm install`, ardından `npm start` ile ayrı test veritabanında denenebilir.

Bu örneği ayrı bir deneme veritabanında çalıştırın. Canlı ortamda HTTPS, varsa ters proxy ayarları ve CSRF koruması gerekir.
