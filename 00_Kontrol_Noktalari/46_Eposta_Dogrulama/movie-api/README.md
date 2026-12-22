# 46. bölüm — E-posta doğrulama

Bu klasör 46. bölümün sonundaki Movie API projesini içerir. 44. bölümdeki geçici kontrol yolu kaldırıldı. E-posta gönderimi 50. bölümde eklenecek.

`npm ci` ile bağımlılıkları kurun. Yeni bir çalışma kopyası açtıysanız `example.env` dosyasını `.env` adıyla kopyalayıp geliştirme ayarlarınızı girin. Mevcut ayarlarınız varsa koruyun. `npm run dev` ile sunucuyu başlatabilirsiniz.

`node scripts/check-email.js` komutu sunucuyu başlatmadan da çalışır. Geliştirme bağlantısının `movie_verification_test` veritabanına yazabilmesi gerekir. Deneme yalnızca kendi oluşturduğu hesap ve belirteçler üzerinde çalışır.
