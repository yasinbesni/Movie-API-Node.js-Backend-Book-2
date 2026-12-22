# 35. Bölüm — Authentication Middleware (Kimlik Doğrulama Ara Katmanı) Kullanıcıyı İsteğe Nasıl Ekler?

`GET /users/me` yolunu ekleyin. Bölüm sonundaki yedi adımı izleyerek giriş, yenileme ve profil isteklerini karşılaştırın.

## Ada'nın Her İsteğinde Aynı Kontrolleri Tekrarlamayalım

```text
İstek (Request)
    ↓
Erişim çerezi var mı?
    ↓
JWT imzası ve süresi geçerli mi?
    ↓
Veritabanında kullanıcı bulunuyor mu?
    ↓
req.user = kullanıcı
    ↓
Controller
```

## `authenticate` Ara Katmanını Yazalım

```js
import { User } from "../db/models/user.js";
import { verifyAccessToken } from "../utils/token.js";

const unauthorized = () => {
  const error = new Error("Kimlik doğrulaması gerekli.");
  error.status = 401;
  return error;
};

export const authenticate = async (req, res, next) => {
  const token = req.cookies?.accessToken;
  if (!token) return next(unauthorized());

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch {
    return next(unauthorized());
  }

  const user = await User.findById(payload.sub);
  if (!user) return next(unauthorized());

  req.user = user;
  return next();
};
```

## İlk Gerçek Korumalı Yolu Açalım

```js
import { toPublicUser } from "../utils/toPublicUser.js";

export const getCurrentUser = (req, res) => {
  res.status(200).json({ data: toPublicUser(req.user) });
};
```

```js
import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { getCurrentUser } from "../controllers/users.js";

const router = Router();
router.get("/me", authenticate, getCurrentUser);

export default router;
```

```js
import usersRouter from "./routers/users.js";
```

```js
app.use("/users", usersRouter);
```
