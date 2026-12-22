# 69. bölüm — Örnekler

Finaldeki example.env ile src/config/env.js dosyasını karşılaştırın. Canlıya geçiş listesini kendi ortamınıza göre değerlendirin.

## 1. 1. Gizli Anahtarlar

```text
JWT_ACCESS_SECRET
SESSION_SECRET
CSRF_SECRET
SMTP_PASS
MongoDB credential
storage API key
```

## 2. 2. HTTPS ve Çerez Güvenliği

```text
HttpOnly
Secure
uygun SameSite
mümkünse dar Path
```

## 3. 3. CORS

```js
cors({
  origin: env.corsOrigin,
  credentials: true,
});
```

## 4. 3. CORS

```js
fetch("https://api.example.com/users/me/movies", {
  credentials: "include",
});
```

## 5. 3. CORS

```js
axios.get("https://api.example.com/users/me/movies", {
  withCredentials: true,
});
```

## 6. 4. CSRF

```text
SameSite
CSRF token
Origin politikası
sıkı CORS
```

## 7. 5. İstek Hızı Sınırları

```text
/auth/login
/auth/register
/auth/forgot-password
/auth/resend-verification
/auth/refresh
```

## 8. 7. Belirteçlerin ve Oturumların Yaşam Döngüsü

```text
access token kısa ömürlü
refresh token süreli
rotation çalışıyor
reuse detection family revoke ediyor
logout refresh'i revoke ediyor
password reset authVersion artırıyor
inactive User authentication'dan geçmiyor
```

## 9. 9. Hata Yanıtları

```text
stack trace
MongoDB connection string
JWT secret detail
SMTP error credential
filesystem path
```

## 10. 10. Günlükler ve Denetim Kayıtları

```text
login failure rate
refresh reuse
5xx artışı
SMTP failure
session/token store failure
DB latency
rate-limit hit
```

## 11. 11. E-posta ve Hesap Kurtarma

```text
HTTPS frontend URL
süreli
tek kullanımlık
raw token DB'de yok
```

## 12. 12. Dosya Yükleme

```text
file size limit
file count limit
type allowlist
gerçek içerik doğrulama stratejisi
server-generated object key
private/public storage permission
orphan cleanup
```

## 13. 14. Bağımlılıklar ve Node.js Sürümü

```bash
npm audit
```
