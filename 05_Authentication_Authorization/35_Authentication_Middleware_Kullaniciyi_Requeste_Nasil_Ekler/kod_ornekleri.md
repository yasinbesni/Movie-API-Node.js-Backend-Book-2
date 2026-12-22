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

`src/server.js` dosyasında `app.use("/auth", authRouter);` satırını bulun. Hemen altına `app.use("/users", usersRouter);` satırını ekleyin. **Yalnızca bu satır yeni.** Dosyanın son kısmı aşağıdaki gibi görünmeli.

```js
app.use("/movies", moviesRouter);
app.use("/auth", authRouter);
app.use("/users", usersRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "İstenen kaynak bulunamadı.",
  });
});

app.use(errorHandler);
```

**Neden `usersRouter` satırını doğrudan `app.use(errorHandler);` satırının üstüne eklemiyoruz?**

Ada’nın tarayıcısı `GET /users/me` isteğini gönderdiğinde Express, ara katmanları dosyadaki sırayla çalıştırır. `usersRouter` satırını `res.status(404)` içeren bloğun altına koyarsak bu blok önce çalışır ve “İstenen kaynak bulunamadı.” yanıtını gönderir. İstek `usersRouter`’a hiç ulaşmaz.

En sondaki `errorHandler` ise `next(error)` ile iletilen hataları işler. Örneğin `authenticate` geçerli bir erişim belirteci bulamazsa hatayı `errorHandler`’a iletir ve Ada `401` yanıtı alır.
