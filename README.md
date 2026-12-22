# Node.js ile Backend Geliştirme: Kullanıcı Yönetimi ve Güvenli API'ler

## 2. Kitap — Movie API kodları

Resmî depo: https://github.com/yasinbesni/Movie-API-Node.js-Backend-Book-2

Bu paket kitapla birlikte kullanılır. 01–70 numaralı bölüm klasörleri öğrenme sırasını korur. Çoğu `code/` klasörü yalnız ilgili bölümde değişen dosyaları içerir; bunlar ayrı uygulamalar değildir. Kodları tek bir çalışma kopyasında birleştirin. `kod_ornekleri.md` içindeki tasarım karşılaştırmaları, HTTP örnekleri ve fonksiyon parçaları da bağımsız çalıştırılacak dosyalar değildir.

## 22. bölümden 35. bölüme

22. bölümdeki uygulamayla devam edin. 26. bölümde JWT paketini, 30. bölümde çerez okuyucusunu kurun. Her bölümün `README.md` dosyası hangi dosyaların değiştiğini gösterir. 35. bölümün sonunda [oturum ve JWT örneğiyle](00_Kontrol_Noktalari/35_Session_ve_JWT/movie-api/README.md) karşılaştırın. CSRF ve transaction adımları daha sonraki bölümlere aittir.

## Yükleme örneklerinden testlere geçiş

55–60. bölümlerde 54. bölümden ilerleyebilir veya 58. bölüm sonundaki projeyi karşılaştırma için açabilirsiniz. 61–70. bölümlerde 70. bölümün `code/movie-api` klasöründeki bütünleşik projeyi ayrı bir kopyada kullanın. Bu sürümde CSRF ve kimlik denetimlerinin sırası değişir. 61. bölümdeki karşılaştırma tablosu iki sürümün farklarını gösterir.

## Tam projeyi çalıştırma

70. bölümün `code/movie-api/` klasörü birleştirilmiş final uygulamasıdır. Terminali burada açın. Örnekleri çalıştırmak için Node.js 24 kullanın.

```bash
npm ci --ignore-scripts
cp example.env .env
```

PowerShell kullanıyorsanız kopyalama komutu `Copy-Item example.env .env` olur. `.env` içindeki MongoDB adresini kendi deneme veritabanınızla değiştirin. Gizli değer içeren ayarlarda her değişken için ayrı bir değer üretin:

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
npm start
```

İlk kurulumda `example.env` dosyasını `.env` adıyla kopyalayın. Bölüm değiştirirken mevcut `.env` dosyanızı koruyun. Örnekteki yeni alanları kendi ayarlarınızla tamamlayın.

## Kontrol

Depo kökünde `node tools/dogrula.mjs`, bölüm sayısını, JavaScript sözdizimini, tam projelerin importlarını ve örnek ortam ayarlarını denetler. Final proje klasöründe `npm test`, otomatik olarak ayrı ve geçici MongoDB replica set oluşturur; sizin MongoDB adresinizi kullanmaz. İlk testte MongoDB test ikilisi indirilir; internet erişimi gerekir. Bu test bağımlılıklarını canlı ortama yüklemek için kullanmayın; canlı kurulumda `npm ci --ignore-scripts --omit=dev` kullanılır.

## Başlangıç ve kontrol sürümleri

İlk bölüm için `00_Baslangic_Movie_API/code/movie-api/` klasörünü kullanın. Film kataloğu hazırdır. Kullanıcı kaydı ve oturum açma özelliklerini ilerleyen bölümlerde ekleyeceksiniz.

`00_Kontrol_Noktalari/` içindeki 13, 22, 35, 43, 46, 51, 54 ve 58 sürümleri yalnız o aşamaya kadar işlenen konuları içerir. Sonraki bölümlerin güvenlik özellikleri için 70. bölüm finalini kullanın. Her tam projenin kendi `package.json`, `package-lock.json` ve `example.env` dosyası vardır.

Final uygulamada önce `GET /auth/csrf` çağrısıyla çerez ve `csrfToken` alın. Veri değiştiren isteklerde aynı istemcinin çerezleriyle birlikte `X-CSRF-Token` başlığı gönderilir. Tarayıcıda `credentials: "include"` kullanın. Oturum girişi `/auth/login`, JWT girişi `/auth/jwt/login` yolundadır.

Finalde parola sıfırlama, e-posta değişikliği, hesap kapatma ve refresh rotation transaction kullanır. MongoDB Atlas veya replica set gerekir. SMTP için yerel bir test posta kutusu kullanılabilir. Destek dosya eki ClamAV taraması olmadan gönderilmez; dosyasız destek isteği tarayıcı hizmetine ihtiyaç duymaz. Cloudinary yalnız `AVATAR_STORAGE=cloudinary` seçildiğinde gerekir. Yerel avatar saklama varsayılandır.

SMTP adresi ve kimlik bilgileri, Cloudinary bilgileri, frontend HTTPS adresi ve varsa reverse proxy sayısı kendi ortamınızla doğrulanmalıdır. `TRUST_PROXY=1` yalnız API’nin doğrudan önünde bir güvenilir proxy olduğunda seçilir.
