# 54. bölüm — Profil ve izleme listesi

Bu proje 51. bölümdeki hesap yönetimini, 52. bölümdeki profil ve e-posta işlemlerini, 53 ve 54. bölümlerdeki izleme listesini içerir. 55. bölüme buradan devam edebilirsiniz.

1. Node.js 24 ile bu klasörde `npm ci` çalıştırın.
2. Mevcut geliştirme ayarlarınızı koruyun. Yeni bir çalışma kopyası açıyorsanız `example.env` dosyasından `.env` oluşturup 50. bölümdeki ayarları tamamlayın. Örnek SMTP değerleri gönderim yapmaz. JWT ve oturum için farklı gizli değerler kullanın.
3. Transaction destekleyen bir MongoDB deneme veritabanıyla `npm run dev` çalıştırın.
4. 52. bölümdeki profil denemelerine etkin bir hesapla başlayın. E-posta değişikliği için yeni deneme adresine erişim gerekir. Adres değiştikten sonra tekrar giriş yapın.
5. 54. bölümdeki denemeden önce `watchlistitems` koleksiyonunun bileşik benzersiz indeksini kontrol edin. İki ayrı test hesabı ve ortak katalogda bir film kullanın.

`scripts/check-email.js` 46. bölümün e-posta doğrulama servisini sınar. Profil, adres değişikliği ve izleme listesi denemeleri kitapta yer alır. Bu sürüm yerel eğitim içindir. Swagger belgesinde sonraki bölümlerde eklenen tüm yollar bulunmayabilir.
