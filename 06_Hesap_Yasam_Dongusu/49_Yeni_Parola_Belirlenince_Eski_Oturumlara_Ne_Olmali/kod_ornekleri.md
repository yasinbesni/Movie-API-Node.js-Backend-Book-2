# 49. bölüm — Uygulama adımları

Önce `src/db/models/user.js` dosyasındaki mevcut User şemasına bu alanı ekleyelim. Yeni bir hesapta sayaç `0` ile başlar:

```js
authVersion: {
  type: Number,
  default: 0,
},
```

`src/utils/token.js` içindeki **mevcut** `createAccessToken` fonksiyonunu aşağıdaki kodla değiştirin. Aynı dosyada iki ayrı `createAccessToken` bırakmayın:

```js
export const createAccessToken = (user) =>
  jwt.sign(
    { sub: user._id.toString(), ver: user.authVersion ?? 0 },
    env.jwtAccessSecret,
    { algorithm: "HS256", expiresIn: "15m" },
  );
```

Peki **eski JWT'nin içindeki `ver: 0`** ile ne zaman karşılaştırma yapacağız? Ada giriş yaptıktan sonra film kaydı istemek gibi korumalı bir işlem gerçekleştirdiğinde. `src/middlewares/authenticate.js` dosyasında, JWT'nin imzası ve süresi denetlendikten ve User kaydı veritabanından bulunduktan sonra, `req.user` atamasının **önüne** şu kontrolü ekleyin:

```js
if (payload.ver !== (user.authVersion ?? 0)) {
  return next(unauthorized());
}
```

`src/services/auth.js` dosyasında `User`, `RefreshToken`, `hashToken` ve `hashPassword` zaten tanımlı. Dosyanın başına yalnızca `mongoose` ve `AccountToken` için aşağıdaki iki import satırını, sonuna da `resetPassword` fonksiyonunu ekleyin.

```js
import mongoose from "mongoose";
import { AccountToken } from "../db/models/accountToken.js";
```

Şimdi aynı dosyanın sonuna şu fonksiyonu ekleyin.

```js
export const resetPassword = async (rawToken, password) => {
  // Hash işlemini transaction başlamadan tamamlıyoruz.
  const passwordHash = await hashPassword(password);

  await mongoose.connection.transaction(async (session) => {
    const token = await AccountToken.findOneAndUpdate(
      {
        tokenHash: hashToken(rawToken),
        type: "password_reset",
        usedAt: null,
        expiresAt: { $gt: new Date() },
      },
      { $set: { usedAt: new Date() } },
      { returnDocument: "before", session },
    );

    if (!token) {
      const error = new Error("Bağlantı geçersiz veya süresi dolmuş.");
      error.status = 400;
      throw error;
    }

    const user = await User.findByIdAndUpdate(
      token.userId,
      {
        $set: { passwordHash },
        $inc: { authVersion: 1 },
      },
      { returnDocument: "after", session },
    );
    if (!user) throw new Error("Kullanıcı kaydı bulunamadı.");

    await RefreshToken.updateMany(
      { userId: token.userId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
      { session },
    );
  });
};
```

Şimdi Ada'nın parola sıfırlama isteğine yanıt veren Controller'ı ekleyelim. `src/controllers/auth.js` dosyasına:

```js
export const resetPasswordController = async (req, res) => {
  await authService.resetPassword(req.body.token, req.body.password);
  res.status(200).json({ message: "Parola güncellendi. Yeniden giriş yapın." });
};
```
