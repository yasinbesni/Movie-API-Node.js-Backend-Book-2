# 51. bölüm — Uygulama adımları

`src/db/models/user.js` dosyasındaki `userSchema` tanımında `role` alanından önce şu iki alanı ekleyin.

```js
isActive: {
  type: Boolean,
  default: true,
},

deactivatedAt: {
  type: Date,
  default: null,
},
```

`src/services/users.js` dosyasını oluşturun. Fonksiyon kullanıcı kimliğini controller’dan alacak. 49. bölümde olduğu gibi transaction destekleyen bir MongoDB bağlantısı kullanın.

```js
import mongoose from "mongoose";
import { User } from "../db/models/user.js";
import { RefreshToken } from "../db/models/refreshToken.js";
import { AccountToken } from "../db/models/accountToken.js";

export const disableAccount = async (userId) => {
  await mongoose.connection.transaction(async (session) => {
    const now = new Date();
    const result = await User.updateOne(
      { _id: userId, isActive: { $ne: false } },
      {
        $set: { isActive: false, deactivatedAt: now },
        $inc: { authVersion: 1 },
      },
      { session },
    );
    if (!result.matchedCount) {
      const error = new Error("Etkin hesap bulunamadı.");
      error.status = 401;
      throw error;
    }
    await RefreshToken.updateMany(
      { userId, revokedAt: null },
      { $set: { revokedAt: now } },
      { session },
    );
    await AccountToken.updateMany(
      { userId, usedAt: null },
      { $set: { usedAt: now } },
      { session },
    );
  });
};
```

`src/middlewares/authenticate.js` içinde kullanıcıyı bulduktan sonraki `if (!user) return next(unauthorized());` satırını değiştirin. Hemen ardından gelen sürüm kontrolünü koruyun.

```js
if (!user || !user.isActive) return next(unauthorized());
```

`src/services/auth.js` içindeki `loginUser` fonksiyonunda parola karşılaştırmasından sonraki koşulu aşağıdakiyle değiştirin. Hem oturum hem JWT ile giriş bu fonksiyonu kullanıyor.

```js
if (!isPasswordValid || !user.isActive) {
  throw invalidCredentials();
}
```

Aynı dosyada `rotateRefreshToken` içinde `User.findById(previous.userId)` satırını izleyen kontrolü değiştirin.

```js
if (!user || !user.isActive) {
  throwUnauthorized();
}
```

Aynı dosyada `resetPassword` içindeki `User.findByIdAndUpdate` çağrısını ve ardından gelen `if (!user)` kontrolünü aşağıdakiyle değiştirin. `findOneAndUpdate` ile kimliğin yanında hesap durumunu da denetleyebiliriz. Alttaki `RefreshToken.updateMany` çağrısı kalsın.

```js
const user = await User.findOneAndUpdate(
  { _id: token.userId, isActive: { $ne: false } },
  {
    $set: { passwordHash },
    $inc: { authVersion: 1 },
  },
  { returnDocument: "after", session },
);
if (!user) {
  const error = new Error("Bağlantı geçersiz veya süresi dolmuş.");
  error.status = 400;
  throw error;
}
```

Son olarak `src/services/accountTokens.js` içinde `verifyEmailToken` fonksiyonundaki kullanıcı güncellemesini değiştirin. Bu çağrının altındaki `if (!user)` kontrolünü koruyun.

```js
const user = await User.findOneAndUpdate(
  { _id: token.userId, isActive: { $ne: false } },
  { $set: { isEmailVerified: true } },
);
```

`src/controllers/users.js` dosyasının başına şu satırları ekleyin.

```js
import * as usersService from "../services/users.js";
import { clearAuthCookies } from "../utils/authCookies.js";
```

Dosyanın sonuna aşağıdaki fonksiyonu ekleyin. Kimliği `req.user` üzerinden alıyoruz. İstek gövdesinde bir kullanıcı kimliği istemiyoruz.

```js
export const disableCurrentUser = async (req, res, next) => {
  await usersService.disableAccount(req.user._id);
  clearAuthCookies(res);
  req.session.destroy((error) => {
    if (error) return next(error);
    return res.status(204).send();
  });
};
```

`src/routers/users.js` dosyasında `getCurrentUser` ile aynı import listesine `disableCurrentUser` ekleyin. `export default router;` satırının önüne şu yolu yazın.

```js
router.delete("/me", authenticate, disableCurrentUser);
```
