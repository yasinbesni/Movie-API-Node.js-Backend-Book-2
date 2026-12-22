# Movie API başlangıç projesi

Bu klasörde film ekleme, listeleme, güncelleme ve silme işlemlerini destekleyen bir Express uygulaması bulacaksınız. Uygulama verileri MongoDB’de saklar. Kullanıcı hesaplarını ilerleyen bölümlerde ekleyeceğiz.

## Kurulum

Node.js 24 kullanın. Terminali bu klasörde, `package.json` dosyasının yanında açın.

```bash
npm ci
```

`example.env` dosyasını `.env` adıyla kopyalayın (PowerShell: `Copy-Item example.env .env`; Bash/Zsh: `cp example.env .env`). Kendi yerel ya da ayrı deneme MongoDB bağlantınızı `MONGODB_URL` olarak girin. Gerçek bağlantı bilgilerinizi depoya göndermeyin. Yerel erişimde `TRUST_PROXY_HOPS=0` bırakın; diğer ayarları da şablona göre tamamlayın.

```bash
npm start
```

`npm run dev` ile geliştirme sırasında nodemon kullanabilirsiniz. Varsayılan port 3000'dir.

## Başlangıcı kontrol edin

- `GET /health` → 200, `{"status":"ok"}`.
- `GET /docs` → Movie API dokümantasyonu.
- `GET /movies` → film listesi ve sayfalama bilgileri.
- `POST /movies` ile film ekleyin. Dönen film kimliğini `:movieId` yerine yazarak `GET /movies/:movieId` ile filmi görüntüleyin, `PATCH /movies/:movieId` ile güncelleyin veya `DELETE /movies/:movieId` ile silin.

Örnek istek gövdelerini `http://localhost:3000/docs` adresinde bulabilirsiniz. Bölümlerdeki değişiklikleri aynı çalışma klasörüne uygulayın.

## Film eklerken

`movies` koleksiyonunda `title` ve `releaseYear` için kısmi benzersiz indeks tanımlıdır. Yılı sayı olan bir filmde aynı ad ve yıl ikilisini tekrar gönderirseniz `409 Conflict` alırsınız. Yıl alanı gönderilmeyen kayıtlar bu indeksin dışındadır. Eski veritabanınızda yinelenen kayıtlar veya farklı bir indeks varsa denemeye ayrı bir veritabanında başlayın. MongoDB Compass’ta **Indexes** sekmesinden tanımı kontrol edin.
