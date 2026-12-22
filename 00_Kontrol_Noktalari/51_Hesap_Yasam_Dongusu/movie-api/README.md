# 51. bölüm — Hesap yaşam döngüsü

Bu proje 47–51. bölümlerdeki değişiklikleri içerir. 52. bölüme buradan devam edebilirsiniz.

1. Node.js 24 ile proje klasöründe `npm ci` çalıştırın.
2. Yeni çalışma kopyasında `example.env` dosyasını `.env` adıyla kopyalayın. Önceden kullandığınız bir `.env` varsa değerlerini koruyup eksik alanları 50. bölüme göre tamamlayın.
3. Transaction destekleyen bir MongoDB deneme veritabanı ve test SMTP hesabı seçin. Örnek adresler gönderim yapmaz. JWT ve oturum için ayrı gizli değerler oluşturun.
4. `npm run dev` komutuyla sunucuyu başlatın. 50. bölümdeki doğrulama, parola yenileme ve destek denemelerini sırayla uygulayın.
5. `DELETE /users/me` denemesi için ayrı bir hesap açın. Bu aşamada yeniden etkinleştirme yolu yok.

`scripts/check-email.js` yalnızca 46. bölümün doğrulama servisini sınar. Bu sürümde çalıştırmadan önce SMTP ortam ayarlarını da doldurun. API dokümantasyonu bu aşamada bütün yeni yolları içermez. Bu proje yerel eğitim içindir.
