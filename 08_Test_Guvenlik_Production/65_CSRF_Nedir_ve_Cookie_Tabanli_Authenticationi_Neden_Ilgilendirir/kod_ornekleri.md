# 65. bölüm — Örnekler

Finalde src/middlewares/csrf.js ve test/helpers/testApp.js birlikte okunur.

## 1. `SameSite` Güçlü Bir Savunma Katmanıdır

```js
sameSite: "lax"
```

## 2. Movie API hangi iki değeri birlikte bekliyor?

```js
app.use(cookieParser());
app.get("/auth/csrf", issueCsrf);
app.use(csrf);
```

## 3. Doğrulama Değerini Neden Ayrı Bir HTTP Başlığında Gönderiyoruz?

```http
X-CSRF-Token
```

## 4. İsteğin Hangi Siteden Başlatıldığını da Denetleyebiliriz

```text
Origin
```

## 5. İsteğin Hangi Siteden Başlatıldığını da Denetleyebiliriz

```text
SameSite
+
CSRF token
+
sıkı CORS
+
Origin/Fetch Metadata değerlendirmesi
```

## 6. Hangi İsteklerde CSRF Koruması Gereklidir?

```text
POST
PUT
PATCH
DELETE
```
