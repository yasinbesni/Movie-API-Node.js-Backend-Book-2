# Bölüm 46 — Kod örnekleri

## accountTokens.js dosyasının başlangıcı

```js
import { User } from "../db/models/user.js";
import { AccountToken } from "../db/models/accountToken.js";
import {
  createOpaqueToken,
  hashToken,
} from "../utils/token.js";

const EMAIL_TOKEN_LIFETIME_MS = 30 * 60 * 1000;

export const issueEmailVerificationToken = async (userId) => {
  await AccountToken.updateMany(
    { userId, type: "email_verify", usedAt: null },
    { $set: { usedAt: new Date() } },
  );

  const rawToken = createOpaqueToken();
  await AccountToken.create({
    userId,
    type: "email_verify",
    tokenHash: hashToken(rawToken),
    expiresAt: new Date(Date.now() + EMAIL_TOKEN_LIFETIME_MS),
  });

  return rawToken;
};
```

## Aynı dosyanın devamı

```js
export const verifyEmailToken = async (rawToken) => {
  const token = await AccountToken.findOneAndUpdate(
    {
      tokenHash: hashToken(rawToken),
      type: "email_verify",
      usedAt: null,
      expiresAt: { $gt: new Date() },
    },
    { $set: { usedAt: new Date() } },
    { returnDocument: "before" },
  );

  if (!token) {
    const error = new Error("Doğrulama bağlantısı geçersiz veya süresi dolmuş.");
    error.status = 400;
    throw error;
  }

  const user = await User.findByIdAndUpdate(token.userId, {
    $set: { isEmailVerified: true },
  });

  if (!user) {
    const error = new Error("Doğrulama bağlantısı geçersiz veya süresi dolmuş.");
    error.status = 400;
    throw error;
  }
};
```

## Örnek HTTP isteği

```http
POST /auth/verify-email
Content-Type: application/json

{ "token": "baglantidaki-deger" }
```

## validation/auth.js

```js
export const verifyEmailSchema = Joi.object({
  token: Joi.string().trim().required(),
}).required();
```

## controllers/auth.js için import

```js
import { verifyEmailToken } from "../services/accountTokens.js";
```

## controllers/auth.js dosyasının devamı

```js
export const verifyEmailController = async (req, res) => {
  await verifyEmailToken(req.body.token);
  res.status(200).json({ message: "E-posta adresi doğrulandı." });
};
```

## routers/auth.js

```js
router.post(
  "/verify-email",
  validateBody(verifyEmailSchema),
  verifyEmailController,
);
```

## Deneme komutu

```bash
node scripts/check-email.js
```
