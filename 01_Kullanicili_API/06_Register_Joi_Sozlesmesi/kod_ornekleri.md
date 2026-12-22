# Bölüm 6 — Kitaptaki örnekler

Kod ve istek örnekleri kitaptaki sıradadır. Tam dosyalar için bu bölümün README dosyasına bakın; örnek istekleri kaynak dosyalarına kopyalamayın.

## 1. Ada Hesap Oluşturmak İstiyor

```http
POST /auth/register
Content-Type: application/json
```

## 2. Ada Hesap Oluşturmak İstiyor

```json
{
  "name": "Ada",
  "email": "ADA@EXAMPLE.COM",
  "password": "uzun-bir-deneme-parolasi"
}
```

## 3. Ada Hesap Oluşturmak İstiyor

```json
{
  "name": "Ada",
  "email": "ada@example.com",
  "password": "uzun-bir-deneme-parolasi",
  "role": "admin"
}
```

## 4. Model ile Gelen İsteğin Görevi Aynı Değil

```text
Kayıt isteğinde:          Veritabanındaki User kaydında:
name                      name
email                     email
password                  passwordHash
                          createdAt
                          updatedAt
```

## 5. Register Sözleşmesini Yazalım

```text
src/validation/auth.js
```

## 6. Register Sözleşmesini Yazalım

```js
import Joi from "joi";

export const registerUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80).required(),
  email: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().min(15).max(128).required(),
}).required();
```

## 7. Register Sözleşmesini Yazalım

```text
1 büyük harf + 1 rakam + 1 özel karakter
```

## 8. `role: "admin"` Gönderilirse Ne Olacak?

```js
export const validateBody = (schema, { convert = false } = {}) => {
  return (req, res, next) => {
    const {
      error,
      value,
    } = schema.validate(
      req.body,
      {
        abortEarly: false,
        convert,
      },
    );

    if (error !== undefined) {
      return res.status(400).json({
        message: "Geçersiz Request Body.",
        errors: error.details.map(
          (detail) => detail.message,
        ),
      });
    }

    req.body = value;

    next();
  };
};
```

## 9. Üç İsteğin Üç Farklı Sonucu

```json
{
  "name": "Ada",
  "email": "ADA@EXAMPLE.COM",
  "password": "uzun-bir-deneme-parolasi"
}
```

## 10. Üç İsteğin Üç Farklı Sonucu

```json
{
  "name": "A",
  "email": "yanlis",
  "password": "123"
}
```

## 11. Üç İsteğin Üç Farklı Sonucu

```json
{
  "name": "Ada",
  "email": "ada@example.com",
  "password": "uzun-bir-deneme-parolasi",
  "role": "admin"
}
```
