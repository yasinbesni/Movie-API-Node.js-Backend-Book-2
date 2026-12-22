# 56. bölüm — Örnekler

Bu bölümde istek biçimini inceliyoruz. HTTP yolunu 57. bölümde bağlayacağız.

## 1. Dosyanın Adı, Dosyanın Kendisi Değildir

```json
{
  "avatar": "...binary image..."
}
```

## 2. Dosyanın Adı, Dosyanın Kendisi Değildir

```text
multipart/form-data
```

## 3. Bir İstekte Birden Çok Parça

```text
Part 1
name = Ada

Part 2
avatar = profile.png
Content-Type: image/png
(binary bytes)
```

## 4. Tarayıcıda `FormData` ile Dosya Göndermek

```js
const formData = new FormData();
formData.append("avatar", file);

await fetch("http://localhost:3000/users/me/avatar", {
  method: "POST",
  body: formData,
  credentials: "include",
});
```

## 5. `express.json()` Neden Yetmez?

```js
app.use(express.json());
```

## 6. `express.json()` Neden Yetmez?

```text
req.file
req.files
req.body
```

## 7. Profil Bilgisi ile Fotoğrafı Ayrı Yollardan Göndermek

```http
PATCH /users/me
Content-Type: application/json
```

## 8. Profil Bilgisi ile Fotoğrafı Ayrı Yollardan Göndermek

```http
POST /users/me/avatar
Content-Type: multipart/form-data
```
