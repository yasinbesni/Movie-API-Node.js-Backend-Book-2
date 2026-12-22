# Movie API — Final projesi

Node.js 24 ile bu klasörde `npm ci` çalıştırın. Otomatik testler için kendi veritabanınızı veya SMTP hesabınızı ayarlamanız gerekmez. İlk çalıştırmada MongoDB ikilisinin indirilmesi gerekebilir.

| Komut | Kapsam |
| --- | --- |
| `node --test test/password.test.js` | 60. bölüm |
| `node --test test/health.test.js` | 61. bölüm |
| `node --test test/auth.test.js` | 62. bölüm |
| `node --test test/profiles.test.js` | 63. bölüm |
| `npm test` | Yukarıdaki testler ve bütünleşik senaryolar |

`test/api.test.js` adımları ortak veriyi sırayla kullanır. Bu dosyayı bütün olarak çalıştırın. Testler geçici MongoDB replica set kullanır. SMTP ve tarama servisleri yerel olarak taklit edilir. Cloudinary ve gerçek e-posta teslimi ayrı sınanmalıdır.

## Uygulamayı başlatma

Yeni çalışma klasöründe `example.env` dosyasını `.env` adıyla kopyalayın. Ayrı gizli değerler üretin. Transaction destekleyen test veritabanını, uygulama adreslerini ve kullanacağınız hizmetleri yapılandırın. `npm start` ile başlatın. `GET /health` yanıtını kontrol edin.

Postman’de önce `GET /auth/csrf` isteğini gönderin. Çerezleri koruyun ve yanıttaki `csrfToken` değerini veri değiştiren isteklerde `X-CSRF-Token` başlığında gönderin. Her istemci kendi değerini kullanır. 70. bölümde yollar ve beklenen yanıtlar listelenmiştir.

`DELETE /users/me` hesabı erişime kapatır. Yalnız ayrı bir deneme hesabı kullanın. Canlıya geçişten önce 69. bölümdeki kontrolleri kendi ortamınızda uygulayın.
