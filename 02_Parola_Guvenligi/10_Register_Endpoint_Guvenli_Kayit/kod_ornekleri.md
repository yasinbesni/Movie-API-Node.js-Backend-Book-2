# Bölüm 10 — Kitaptaki örnekler

Kod ve istek örnekleri kitaptaki sıradadır. Tam dosyalar için bu bölümün README dosyasına bakın; örnek istekleri kaynak dosyalarına kopyalamayın.

## 1. Ada Yeniden “Kayıt Ol” Düğmesine Basıyor

```http
POST /auth/register
Content-Type: application/json
```

## 2. Ada Yeniden “Kayıt Ol” Düğmesine Basıyor

```json
{
  "name": "Ada",
  "email": "ADA@EXAMPLE.COM",
  "password": "uzun-bir-deneme-parolasi"
}
```

## 3. Var Olan Movie API'yi Genişletiyoruz

```text
POST /auth/register
       ↓
Joi doğrulaması
       ↓
Auth Controller
       ↓
Auth Service
       ↓
User Model + hashPassword()
       ↓
MongoDB
```

## 4. Önce Service: Kayıt İşlemini Gerçekleştirelim

```text
src/services/auth.js
```

## 5. Önce Service: Kayıt İşlemini Gerçekleştirelim

```js
import { User } from "../db/models/user.js";
import { hashPassword } from "../utils/password.js";

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("Bu e-posta adresiyle bir hesap zaten var.");
    error.status = 409;
    throw error;
  }

  const passwordHash = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    passwordHash,
  });

  return user;
};
```

## 6. Controller: Dışarıya Hangi Bilgiyi Göstereceğiz?

```text
src/controllers/auth.js
```

## 7. Controller: Dışarıya Hangi Bilgiyi Göstereceğiz?

```js
import * as authService from "../services/auth.js";

export const registerUser = async (req, res) => {
  const user = await authService.registerUser(req.body);

  return res.status(201).json({
    message: "Kullanıcı oluşturuldu.",
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
};
```

## 8. Router: Yeni Yolu Bağlayalım

```text
src/routers/auth.js
```

## 9. Router: Yeni Yolu Bağlayalım

```js
import { Router } from "express";

import { registerUser } from "../controllers/auth.js";
import { validateBody } from "../middlewares/validateBody.js";
import { registerUserSchema } from "../validation/auth.js";

const router = Router();

router.post(
  "/register",
  validateBody(registerUserSchema, { convert: true }),
  registerUser,
);

export default router;
```

## 10. Router: Yeni Yolu Bağlayalım

```js
import authRouter from "./routers/auth.js";
```

## 11. Router: Yeni Yolu Bağlayalım

```js
app.use("/auth", authRouter);
```

## 12. Kayıt Hatalarını Doğru HTTP Yanıtına Dönüştürelim

```js
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "İstek gövdesi geçerli JSON olmalıdır.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "İstek gövdesi izin verilen boyutu aşıyor.",
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      message: "Bu kayıt zaten mevcut.",
    });
  }

  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).map((item) => {
      if (item.name === "CastError") {
        return `${item.path} alanı için gönderilen değer uygun türde değil.`;
      }

      return item.message;
    });

    return res.status(400).json({
      message: "Gönderilen bilgiler geçersiz.",
      errors,
    });
  }

  if (Number.isInteger(error.status) && error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ message: error.message });
  }

  req.log?.error(
    { err: error },
    "Request işlenirken beklenmeyen hata oluştu.",
  );

  return res.status(500).json({
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
};
```

## 13. Ada'nın İlk Başarılı Kaydı

```http
POST http://localhost:3000/auth/register
Content-Type: application/json
```

## 14. Ada'nın İlk Başarılı Kaydı

```json
{
  "name": "Ada",
  "email": "ADA@EXAMPLE.COM",
  "password": "uzun-bir-deneme-parolasi"
}
```

## 15. Ada'nın İlk Başarılı Kaydı

```json
{
  "message": "Kullanıcı oluşturuldu.",
  "data": {
    "id": "...",
    "name": "Ada",
    "email": "ada@example.com",
    "createdAt": "..."
  }
}
```

## 16. Hesap Açıldı. Peki Ada Giriş Yapmış Sayılır mı?

```text
Kayıt isteği → User hesabı oluşturuldu
Sonraki istek → Hangi hesap gönderdi, hâlâ bilmiyoruz
```
