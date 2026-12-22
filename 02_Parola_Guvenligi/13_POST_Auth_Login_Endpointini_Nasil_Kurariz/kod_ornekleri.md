# Bölüm 13 — Kitaptaki örnekler

Kod ve istek örnekleri kitaptaki sıradadır. Tam dosyalar için bu bölümün README dosyasına bakın; örnek istekleri kaynak dosyalarına kopyalamayın.

## 1. Ada'nın Giriş Düğmesi Artık Bir Yere Ulaşmalı

```http
POST /auth/login
Content-Type: application/json
```

## 2. Ada'nın Giriş Düğmesi Artık Bir Yere Ulaşmalı

```json
{
  "email": "ADA@EXAMPLE.COM",
  "password": "uzun-bir-deneme-parolasi"
}
```

## 3. Service: Kullanıcıyı Bul ve Parolasını Doğrula

```js
import { User } from "../db/models/user.js";
import {
  hashPassword,
  verifyPassword,
} from "../utils/password.js";

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("Bu e-posta adresiyle bir hesap zaten var.");
    error.status = 409;
    throw error;
  }

  const passwordHash = await hashPassword(password);
  return User.create({ name, email, passwordHash });
};

const invalidCredentials = () => {
  const error = new Error("E-posta veya parola hatalı.");
  error.status = 401;
  return error;
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email })
    .select("+passwordHash");

  if (!user) {
    throw invalidCredentials();
  }

  const isPasswordValid = await verifyPassword(
    user.passwordHash,
    password,
  );

  if (!isPasswordValid) {
    throw invalidCredentials();
  }

  return user;
};
```

## 4. Kullanıcı Verisini Dışarıya Tek Bir Yerden Açalım

```js
export const toPublicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
});
```

## 5. Controller: HTTP Yanıtını Hazırla

```js
import * as authService from "../services/auth.js";
import { toPublicUser } from "../utils/toPublicUser.js";

export const registerUser = async (req, res) => {
  const user = await authService.registerUser(req.body);

  return res.status(201).json({
    message: "Kullanıcı oluşturuldu.",
    data: toPublicUser(user),
  });
};

export const loginUser = async (req, res) => {
  const user = await authService.loginUser(req.body);

  return res.status(200).json({
    message: "Giriş başarılı.",
    data: toPublicUser(user),
  });
};
```

## 6. Router: `/auth/login` Yolunu Aç

```js
import { Router } from "express";
import {
  registerUser,
  loginUser,
} from "../controllers/auth.js";
import { validateBody } from "../middlewares/validateBody.js";
import {
  registerUserSchema,
  loginUserSchema,
} from "../validation/auth.js";

const router = Router();

router.post(
  "/register",
  validateBody(registerUserSchema, { convert: true }),
  registerUser,
);

router.post(
  "/login",
  validateBody(loginUserSchema, { convert: true }),
  loginUser,
);

export default router;
```

## 7. Router: `/auth/login` Yolunu Aç

```js
app.use("/auth", authRouter);
```

## 8. Ada'nın Girişi Çalışıyor mu?

```json
{
  "message": "Giriş başarılı.",
  "data": {
    "id": "...",
    "name": "Ada",
    "email": "ada@example.com",
    "createdAt": "..."
  }
}
```

## 9. Ada'nın Girişi Çalışıyor mu?

```json
{
  "message": "E-posta veya parola hatalı."
}
```
