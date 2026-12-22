# Movie API — 35. bölüm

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

Film yolları herkese açıktır. `/docs` film işlemlerini gösterir. Profil için 35. bölümün sonundaki denemeyi uygulayın.
