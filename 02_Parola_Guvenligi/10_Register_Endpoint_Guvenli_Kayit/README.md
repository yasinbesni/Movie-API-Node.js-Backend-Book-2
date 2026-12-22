# 10. Bölüm — POST /auth/register: İlk Kullanıcı Hesabını Güvenli Biçimde Oluşturalım

**Kitaptaki bölüm:** `02_Parola_Guvenligi/10_Register_Endpoint_Guvenli_Kayit.md`

Kitaptaki 10. bölümü okuyup değişiklikleri kendi Movie API çalışma kopyanıza uygulayın. Kod ve HTTP örneklerini `kod_ornekleri.md` dosyasından karşılaştırabilirsiniz.

Bu bölümdeki tam dosya örnekleri:

- `code/src/services/auth.js`
- `code/src/controllers/auth.js`
- `code/src/routers/auth.js`
- `code/src/server.js`
- `code/src/middlewares/errorHandler.js`

Bu klasör, **aynı projede yaptığımız 10. adımı** gösterir. Uygulamanın bütünü veya baştan kurulacak farklı bir proje değildir. Başlangıç kopyasının nasıl hazırlanacağı kod deposunun ana README dosyasında anlatılıyor.

## Ortam ayarları

`code/example.env` bu bölümün çalışma kopyası için örnektir. Mevcut `.env` dosyanız yoksa şablonu `package.json` dosyasının yanına `.env` adıyla kopyalayın; varsa bağlantı bilgilerinizi koruyun. Bu klasörde yalnız değişen dosyalar varsa onları mevcut projenize uygulayın; parçaları tek başına başlatmayın.
