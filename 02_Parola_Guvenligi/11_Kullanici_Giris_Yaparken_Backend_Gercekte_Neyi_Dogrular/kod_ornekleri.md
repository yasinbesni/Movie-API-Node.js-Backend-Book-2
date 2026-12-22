# Bölüm 11 — Kitaptaki örnekler

Kod ve istek örnekleri kitaptaki sıradadır. Tam dosyalar için bu bölümün README dosyasına bakın; örnek istekleri kaynak dosyalarına kopyalamayın.

## 1. Hesabı Bulmak Başlangıç, Doğrulamak Ayrı Bir İş

```json
{
  "_id": "...",
  "name": "Ada",
  "email": "ada@example.com",
  "passwordHash": "$argon2id$..."
}
```

## 2. Hesabı Bulmak Başlangıç, Doğrulamak Ayrı Bir İş

```json
{
  "email": "ADA@EXAMPLE.COM",
  "password": "uzun-bir-deneme-parolasi"
}
```

## 3. Hesabı Bulmak Başlangıç, Doğrulamak Ayrı Bir İş

```js
const user = await User.findOne({ email });
```

## 4. Hesabı Bulmak Başlangıç, Doğrulamak Ayrı Bir İş

```js
passwordHash: {
  type: String,
  required: true,
  select: false,
},
```

## 5. Hesabı Bulmak Başlangıç, Doğrulamak Ayrı Bir İş

```js
const user = await User.findOne({ email })
  .select("+passwordHash");
```

## 6. Parolayı Karşılaştırmak İçin Onu Geri Açmıyoruz

```js
const isPasswordValid = await verifyPassword(
  user.passwordHash,
  password,
);
```

## 7. Parolayı Karşılaştırmak İçin Onu Geri Açmıyoruz

```text
Hesap bulundu + parola doğru → kimlik doğrulandı
Hesap bulunamadı veya parola yanlış → giriş başarısız
```

## 8. Kullanıcıyı Doğruladık; Her Bilgisini Gönderecek miyiz?

```js
const publicUser = {
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
};
```

## 9. Kayıt Formuyla Giriş Formu Aynı Değil

```js
export const loginUserSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required(),
}).required();
```

## 10. Şimdi Neyi Bildiğimizi Görelim

```text
E-posta aynı biçime getirilir
            ↓
User bulunur (hash yalnızca burada istenir)
            ↓
Gönderilen parola Argon2 ile doğrulanır
            ↓
        Başarılı mı?
```
