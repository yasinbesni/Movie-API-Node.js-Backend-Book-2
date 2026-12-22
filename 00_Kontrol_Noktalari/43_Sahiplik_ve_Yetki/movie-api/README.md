# Movie API — 43. bölüm

Bu klasörden başlıyorsanız Node.js 24 kullanın. Terminali `package.json` dosyasının yanında açın.

1. `npm ci` ile kilit dosyasındaki bağımlılıkları kurun.
2. `example.env` dosyasını `.env` adıyla kopyalayın. `MONGODB_URL` için ayrı bir deneme veritabanı seçin.
3. Aşağıdaki komutu iki kez çalıştırın. İlk çıktıyı `SESSION_SECRET`, ikincisini `JWT_ACCESS_SECRET` için kullanın. Bu değerleri paylaşmayın.

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

4. `npm start` ile uygulamayı başlatın. Varsayılan adres `http://localhost:3000` olur. `GET /health` ile bağlantıyı kontrol edin.

Mevcut projenizde ilerliyorsanız ortam ayarlarınızı koruyun. Örnek dosyayı kişisel ayarlarınızın üzerine kopyalamayın.

## İstekleri deneyin

Yeni bir hesap için `POST /auth/register` isteğinde `name`, `email` ve `password` alanlarını kullanın. Giriş isteklerinde yalnızca `email` ve `password` gönderin.

| Yol | İşlev |
| --- | --- |
| `POST /auth/login` | Sunucuda oturum açar. |
| `POST /auth/logout` | Mevcut sunucu oturumunu sonlandırır. JWT çerezlerini etkilemez. |
| `POST /auth/jwt/login` | Erişim ve yenileme çerezlerini ayarlar. |
| `POST /auth/refresh` | Yenileme çerezini kullanır ve iki çerezi yeniden ayarlar. |
| `GET /users/me` | Geçerli erişim çereziyle giriş yapan kullanıcının profilini döndürür. |

## Rol ve sahiplik

`POST /auth/jwt/login` ile giriş yapın. Oturum çerezi tek başına korumalı yollara erişim sağlamaz. Ayrı test hesaplarını 38. bölümdeki gibi hazırlayın.

| Yol | Kim kullanabilir? |
| --- | --- |
| `GET /movies` ve `GET /movies/:movieId` | Herkes |
| `GET /admin/access-check` | Yönetici rolü olan kullanıcı |
| `POST /movies` | Geçerli erişim çerezi olan kullanıcı |
| `PATCH /movies/:movieId` ve `DELETE /movies/:movieId` | Yalnızca kaydı ekleyen kullanıcı |
| `GET /users/me/movies` | Giriş yapan kullanıcı kendi eklediği filmleri görür |

`/docs` sayfası film işlemlerini gösterir. Yeni film eklerken yalnızca film bilgilerini gönderin. `owner` alanını sunucu belirler. Sahibi belirtilmemiş eski kayıtlar ortak katalogda kalır. Bu kayıtları başka bir hesaba atamayın.

35. bölümden beri kullandığınız ortam değişkenleri yeterlidir. 43. bölümdeki sayfalama örneğini tamamladıktan sonra aynı uygulamayla 44. bölüme devam edin.

## Film eklerken

`movies` koleksiyonunda `title` ve `releaseYear` için kısmi benzersiz indeks tanımlıdır. Yılı sayı olan bir filmde aynı ad ve yıl ikilisini tekrar gönderirseniz `409 Conflict` alırsınız. Yıl alanı gönderilmeyen kayıtlar bu indeksin dışındadır. Eski veritabanınızda yinelenen kayıtlar veya farklı bir indeks varsa denemeye ayrı bir veritabanında başlayın. MongoDB Compass’ta **Indexes** sekmesinden tanımı kontrol edin.
