# 52. bölüm — Uygulama adımları

`src/db/models/user.js` dosyasında `userSchema` içindeki `name` alanından hemen sonra şu alanı ekleyin.

```js
bio: {
  type: String,
  trim: true,
  maxlength: 300,
  default: "",
},
```

Bir profil formunda yalnızca iki kutu görünse bile sunucuya başka alanlar gönderilebilir. Sunucunun kabul edeceği alanları açıkça tanımlayalım. `src/validation/users.js` dosyasını oluşturun.

```js
import Joi from "joi";

export const updateProfileSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .max(80),

  bio: Joi.string()
    .trim()
    .max(300)
    .allow(""),
}).min(1).required();
```

`src/services/users.js` içindeki `disableAccount` fonksiyonunu koruyun. Dosyanın sonuna şu yardımcı fonksiyonu ekleyin.

```js
const buildProfileUpdate = (payload) => {
  const update = {};

  if (payload.name !== undefined) {
    update.name = payload.name;
  }

  if (payload.bio !== undefined) {
    update.bio = payload.bio;
  }

  return update;
};
```

Aynı dosyaya aşağıdaki fonksiyonu ekleyin. `User` modeli zaten dosyanın başında bulunuyor.

```js
export const updateMyProfile = async (
  userId,
  payload,
) => {
  const update = buildProfileUpdate(payload);

  const user = await User.findOneAndUpdate(
    { _id: userId, isActive: { $ne: false } },
    { $set: update },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );
  if (!user) {
    const error = new Error("Etkin hesap bulunamadı.");
    error.status = 401;
    throw error;
  }
  return user;
};
```

`src/utils/toPublicUser.js` dosyasındaki fonksiyonu aşağıdakiyle değiştirin. `bio` alanı bulunmayan eski kayıtlarda `?? ""` ile boş metin döndürüyoruz.

```js
export const toPublicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  bio: user.bio ?? "",
  createdAt: user.createdAt,
});
```

`src/controllers/users.js` dosyasının sonuna aşağıdaki fonksiyonu ekleyin. `usersService` ve `toPublicUser` dosyada zaten var. Güncellenecek hesabı `authenticate` ara katmanının belirlediği `req.user._id` ile seçiyoruz.

```js
export const updateCurrentUser = async (req, res) => {
  const user = await usersService.updateMyProfile(
    req.user._id,
    req.body,
  );

  res.status(200).json({
    data: toPublicUser(user),
  });
};
```

`src/routers/users.js` dosyasında `getCurrentUser` ve `disableCurrentUser` ile aynı import listesine `updateCurrentUser` ekleyin. Dosyanın başına şu satırları da ekleyin.

```js
import { validateBody } from "../middlewares/validateBody.js";
import { updateProfileSchema } from "../validation/users.js";
```

`export default router;` satırından önce aşağıdaki yolu tanımlayın.

```js
router.patch(
  "/me",
  authenticate,
  validateBody(updateProfileSchema, { convert: true }),
  updateCurrentUser,
);
```

`src/db/models/accountToken.js` dosyasında `type` alanının mevcut `enum` satırını değiştirin.

```js
enum: ["email_verify", "password_reset", "email_change"],
```

Aynı şemada `tokenHash` alanından önce şu üç alanı ekleyin.

```js
emailBeforeChange: {
  type: String,
  trim: true,
  lowercase: true,
},
newEmail: {
  type: String,
  trim: true,
  lowercase: true,
},
authVersionAtIssue: {
  type: Number,
},
```

`src/validation/users.js` dosyasının sonuna iki şemayı ekleyin.

```js
export const requestEmailChangeSchema = Joi.object({
  newEmail: Joi.string().trim().lowercase().email().required(),
  password: Joi.string().required(),
}).required();

export const confirmEmailChangeSchema = Joi.object({
  token: Joi.string().trim().required(),
}).required();
```

`src/services/accountEmails.js` dosyasına şu fonksiyonu ekleyin. `sendEmail` zaten bu dosyada kullanılıyor.

```js
export const sendEmailChangeCode = (to, rawToken) =>
  sendEmail({
    to,
    subject: "Yeni e-posta adresini doğrula",
    text: [
      "Movie API hesabınızın e-posta adresi için değişiklik istendi.",
      "Doğrulama kodunuz:",
      rawToken,
      "Bu kodu e-posta değişikliği onay isteğinde kullanın.",
      "İsteği siz yapmadıysanız bu mesajı yok sayın.",
    ].join("\n"),
  });
```

`src/services/users.js` dosyasının başına aşağıdaki import satırlarını ekleyin. `User`, `AccountToken`, `RefreshToken` ve `mongoose` 51. bölümden beri dosyada var.

```js
import { createOpaqueToken, hashToken } from "../utils/token.js";
import { verifyPassword } from "../utils/password.js";
import { sendEmailChangeCode } from "./accountEmails.js";
```

Şimdi dosyanın sonuna hata oluşturacak yardımcıyı ve adres değişikliği isteğini başlatacak fonksiyonu ekleyin.

```js
const emailChangeError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

export const requestEmailChange = async (userId, newEmail, password) => {
  const user = await User.findById(userId).select("+passwordHash");

  if (!user || user.isActive === false ||
      !(await verifyPassword(user.passwordHash, password))) {
    throw emailChangeError("Kimlik bilgileri doğrulanamadı.", 401);
  }
  if (user.email === newEmail) {
    throw emailChangeError("Bu adres zaten hesabınızda kayıtlı.", 400);
  }
  if (await User.exists({ email: newEmail })) {
    throw emailChangeError("Bu adres kullanılamıyor.", 409);
  }

  await AccountToken.updateMany(
    { userId, type: "email_change", usedAt: null },
    { $set: { usedAt: new Date() } },
  );

  const rawToken = createOpaqueToken();
  const token = await AccountToken.create({
    userId,
    type: "email_change",
    tokenHash: hashToken(rawToken),
    emailBeforeChange: user.email,
    newEmail,
    authVersionAtIssue: user.authVersion ?? 0,
    expiresAt: new Date(Date.now() + 30 * 60 * 1000),
  });

  try {
    await sendEmailChangeCode(newEmail, rawToken);
  } catch (error) {
    await AccountToken.updateOne(
      { _id: token._id, usedAt: null },
      { $set: { usedAt: new Date() } },
    );
    throw error;
  }
};
```

Ada iki cihazda aynı hesapla giriş yapmış olabilir. Onay kodu hangi cihazdan gelirse gelsin giriş yapılan hesapla kodun ait olduğu hesap eşleşmeli. `src/services/users.js` dosyasının sonuna şu fonksiyonu ekleyin.

```js
export const confirmEmailChange = async (userId, rawToken) => {
  try {
    await mongoose.connection.transaction(async (session) => {
      const now = new Date();
      const token = await AccountToken.findOneAndUpdate(
        {
          userId,
          tokenHash: hashToken(rawToken),
          type: "email_change",
          usedAt: null,
          expiresAt: { $gt: now },
        },
        { $set: { usedAt: now } },
        { returnDocument: "before", session },
      );

      if (!token) {
        throw emailChangeError("Kod geçersiz veya süresi dolmuş.", 400);
      }

      const user = await User.findOneAndUpdate(
        {
          _id: token.userId,
          email: token.emailBeforeChange,
          isActive: { $ne: false },
          $expr: {
            $eq: [
              { $ifNull: ["$authVersion", 0] },
              token.authVersionAtIssue,
            ],
          },
        },
        {
          $set: { email: token.newEmail, isEmailVerified: true },
          $inc: { authVersion: 1 },
        },
        { returnDocument: "after", runValidators: true, session },
      );

      if (!user) {
        throw emailChangeError("Hesap veya eski adres artık eşleşmiyor.", 400);
      }

      await RefreshToken.updateMany(
        { userId: token.userId, revokedAt: null },
        { $set: { revokedAt: now } },
        { session },
      );
      await AccountToken.updateMany(
        { userId: token.userId, usedAt: null },
        { $set: { usedAt: now } },
        { session },
      );
    });
  } catch (error) {
    if (error.code === 11000) {
      throw emailChangeError("Yeni e-posta adresi kullanılamıyor.", 409);
    }
    throw error;
  }
};
```

`src/controllers/users.js` dosyasına şu iki fonksiyonu ekleyin. `clearAuthCookies` 51. bölümde eklenmişti.

```js
export const requestEmailChangeController = async (req, res) => {
  await usersService.requestEmailChange(
    req.user._id,
    req.body.newEmail,
    req.body.password,
  );
  res.status(202).json({
    message: "Yeni adrese doğrulama kodu gönderilmesi istendi.",
  });
};

export const confirmEmailChangeController = async (req, res) => {
  await usersService.confirmEmailChange(req.user._id, req.body.token);
  clearAuthCookies(res);
  res.status(200).json({
    message: "E-posta adresi değiştirildi. Yeniden giriş yapın.",
  });
};
```

Mevcut yolları koruyarak `export default router;` satırının önüne aşağıdaki iki yolu ekleyin.

```js
router.post(
  "/me/email-change",
  authenticate,
  validateBody(requestEmailChangeSchema, { convert: true }),
  requestEmailChangeController,
);

router.post(
  "/me/email-change/confirm",
  authenticate,
  validateBody(confirmEmailChangeSchema),
  confirmEmailChangeController,
);
```

Örnekteki adres ve parola yer tutucudur. Test posta kutunuzda okuyabileceğiniz, başka bir hesapta kullanılmayan bir adres seçin. Ada’nın etkin hesabıyla giriş yapın. İlk isteği gönderin.

```http
POST /users/me/email-change
Content-Type: application/json

{
  "newEmail": "ada.yeni@example.com",
  "password": "Ada'nin-mevcut-parolasi"
}
```

`202` aldıktan sonra `GET /users/me` isteğiyle **eski adresin hâlâ kayıtlı olduğunu** kontrol edin. Yeni posta kutusuna gelen kodu 30 dakika içinde aynı hesapla gönderin. Erişim çerezi daha önce sona ererse eski adresle tekrar giriş yapın.

```http
POST /users/me/email-change/confirm
Content-Type: application/json

{
  "token": "epostada-gelen-uzun-onay-kodu"
}
```
