# 22. bölüm kontrol noktası — Session güvenliği

13. bölüm kontrol noktasından devam eder. Film API'si ve önceki kayıt/giriş doğrulaması korunmuştur.

- Node.js 24 ile `npm ci` çalıştırın.
- `example.env` dosyasını `.env` olarak kopyalayın. Mevcut ayarları koruyun; yerel `SESSION_SECRET` için `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` çıktısını kullanın. MongoDB bağlantınızı ayarlayın.
- `npm run dev` ile başlatın.
- Yerelde `TRUST_PROXY_HOPS=0` kullanın. HTTPS dağıtımında proxy topolojisine uygun ayar gerekir.
- `POST /auth/register`, `POST /auth/login` ve `POST /auth/logout` yolları 13–22. bölüm örnekleriyle sınanabilir; test çerezlerini paylaşmayın. Debug yolları bilerek dahil edilmedi; 17, 21 ve 22. bölümdeki yerel denemeler için genel 404'ten önce geçici olarak ekleyip sonra kaldırın.
- Film yolları önceki gibi herkese açıktır. Henüz bütün uygulamanın yetkilendirme, CSRF ve production güvenliği tamamlanmamıştır. Bu bir ara kontrol noktasıdır.
