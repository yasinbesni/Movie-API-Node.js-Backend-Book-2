# Bölüm 44 — Kod örnekleri

## Kullanıcı şemasına eklenecek alan

```js
isEmailVerified: {
  type: Boolean,
  default: false,
},
```

## requireVerifiedEmail.js

```js
export const requireVerifiedEmail = (req, res, next) => {
  if (req.user?.isEmailVerified !== true) {
    const error = new Error(
      "Bu işlem için e-posta doğrulaması gerekli.",
    );
    error.status = 403;
    return next(error);
  }

  return next();
};
```

## Geçici import

```js
import { requireVerifiedEmail } from "../middlewares/requireVerifiedEmail.js";
```

## Geçici deneme yolu

```js
router.get(
  "/me/verification-check",
  authenticate,
  requireVerifiedEmail,
  (req, res) => res.status(200).json({ message: "E-posta doğrulandı." }),
);
```
