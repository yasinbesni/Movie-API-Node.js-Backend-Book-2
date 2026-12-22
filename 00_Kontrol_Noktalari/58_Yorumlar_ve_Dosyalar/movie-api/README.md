# 58. bölüm — Yorumlar, profil fotoğrafı ve destek ekleri

Node.js 24 ile `npm ci` çalıştırın. Yeni çalışma kopyasında `example.env` dosyasını `.env` adıyla kopyalayın. 51–54. bölümlerdeki geliştirme ayarlarını ve test SMTP bağlantısını tamamlayın. Kullanıcı bilgilerinin ve yeni dosyaların kaybolmaması için önceki projenizi ayrı tutun.

`npm run dev` ile başlatın. E-posta adresi doğrulanmış test hesabıyla JWT girişi yapın. 55. bölüm için önce ortak katalogdan bir film seçin. 58. bölümde yüklenen fotoğrafın adresini `GET /users/me` ile okuyun.

- Yerel disk varsayılandır. Cloudinary hesabına gerek yoktur.
- Eklentili destek isteği için çalışan bir ClamAV hizmeti gerekir. Dosyasız mesajda tarama yapılmaz.
- Bu aşamada CSRF ara katmanı henüz bağlı değildir. Projeyi yerel deneme ortamında tutun.
- 60. bölümün birim testini bu kopyada çalıştırabilirsiniz. 61. bölümden itibaren HTTP testleri için 70. bölümdeki ayrı projeyi kullanın.
