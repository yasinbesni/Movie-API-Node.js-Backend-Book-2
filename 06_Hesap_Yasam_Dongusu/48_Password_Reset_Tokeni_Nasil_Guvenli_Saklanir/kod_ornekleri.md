# 48. bölüm — Uygulama adımları

45. bölümde `AccountToken` modelinde iki işlem türü tanımlamıştık. Şimdi `password_reset` türünü kullanacağız. `src/services/accountTokens.js` dosyasındaki e-posta doğrulama fonksiyonlarını koruyun. Aynı dosyanın sonuna şu kodu ekleyin.

```js
const RESET_TOKEN_LIFETIME_MS = 20 * 60 * 1000;

export const issuePasswordResetToken = async (userId) => {
  await AccountToken.updateMany(
    { userId, type: "password_reset", usedAt: null },
    { $set: { usedAt: new Date() } },
  );

  const rawToken = createOpaqueToken();
  await AccountToken.create({
    userId,
    type: "password_reset",
    tokenHash: hashToken(rawToken),
    expiresAt: new Date(Date.now() + RESET_TOKEN_LIFETIME_MS),
  });

  return rawToken;
};
```

Ada yeni parolasını seçtiğinde uygulama şu isteği gönderecek. Aşağıdaki değerler isteğin biçimini gösterir. Yolu 50. bölümde bağlayacağız.

```http
POST /auth/reset-password
Content-Type: application/json

{
  "token": "epostadaki-ham-deger",
  "password": "yeni-uzun-bir-parola"
}
```

Şimdi `src/validation/auth.js` dosyasının sonuna şu şemayı ekleyin.

```js
export const resetPasswordSchema = Joi.object({
  token: Joi.string().trim().required(),
  password: Joi.string().min(15).max(128).required(),
}).required();
```
