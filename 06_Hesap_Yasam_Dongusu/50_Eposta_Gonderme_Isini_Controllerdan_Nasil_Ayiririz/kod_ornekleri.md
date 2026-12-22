# 50. bölüm — Uygulama adımları

Proje klasöründe şu komutu çalıştırın.

```bash
npm install --save-exact nodemailer@10.5.0
```

Mevcut `.env` dosyanıza aşağıdaki alanları ekleyin. Sunucu, kullanıcı, parola ve adresler örnektir. SMTP hizmetinizin verdiği değerleri ve izin verdiği gönderici adresini kullanın. Gerçek parolayı `example.env` dosyasına veya Git deposuna eklemeyin.

```dotenv
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=ornek-kullanici
SMTP_PASS=ornek-sifre
EMAIL_FROM=no-reply@example.com
APP_BASE_URL=http://localhost:5173
SUPPORT_EMAIL_TO=destek@example.com
```

`src/config/env.js` dosyasındaki `env` nesnesine şu alanları ekleyin.

```js
smtpHost: getRequiredEnv("SMTP_HOST"),
smtpPort: getPositiveIntegerEnv("SMTP_PORT", 65535),
smtpUser: getRequiredEnv("SMTP_USER"),
smtpPass: getRequiredEnv("SMTP_PASS"),
emailFrom: getRequiredEnv("EMAIL_FROM"),
appBaseUrl: getRequiredEnv("APP_BASE_URL"),
supportEmailTo: process.env.SUPPORT_EMAIL_TO?.trim() || null,
```

Mevcut `getRequiredEnv` boş değerleri reddeder. `getPositiveIntegerEnv` ikinci parametreyi üst sınır olarak kullanır. Böylece SMTP portu 1–65535 aralığında kalır. `env` nesnesini kapatan `};` satırından sonra adresi kontrol edin.

```js
const appUrl = new URL(env.appBaseUrl);
if (!["http:", "https:"].includes(appUrl.protocol)) {
  throw new Error("APP_BASE_URL HTTP(S) adresi olmalı.");
}
```

`src/services/email.js` dosyasını oluşturun.

```js
import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const transporter = nodemailer.createTransport({
  host: env.smtpHost,
  port: env.smtpPort,
  secure: env.smtpPort === 465,
  auth: { user: env.smtpUser, pass: env.smtpPass },
});

export const sendEmail = ({ to, subject, text, html, replyTo }) =>
  transporter.sendMail({
    from: env.emailFrom,
    to,
    subject,
    text,
    html,
    ...(replyTo ? { replyTo } : {}),
  });
```

`src/utils/accountEmails.js` dosyasını oluşturun.

```js
import { env } from "../config/env.js";

const makeLink = (path, token) => {
  const url = new URL(path, env.appBaseUrl);
  url.searchParams.set("token", token);
  return url.toString();
};

export const verificationLink = (token) =>
  makeLink("/verify-email", token);

export const passwordResetLink = (token) =>
  makeLink("/reset-password", token);
```

`src/services/accountEmails.js` dosyasını oluşturun. Bir önceki dosyayla aynı adı taşıyor. Bu kez `services` klasöründeyiz.

```js
import { sendEmail } from "./email.js";
import { verificationLink, passwordResetLink } from "../utils/accountEmails.js";

export const sendVerificationEmail = (to, rawToken) =>
  sendEmail({
    to,
    subject: "E-posta adresini doğrula",
    text: `Adresini doğrulamak için: ${verificationLink(rawToken)}`,
  });

export const sendPasswordResetEmail = (to, rawToken) =>
  sendEmail({
    to,
    subject: "Parolanı yenile",
    text: `Yeni parola belirlemek için: ${passwordResetLink(rawToken)}`,
  });
```

`src/services/auth.js` dosyasının başına bu iki satırı ekleyin. `AccountToken` ve `hashToken` bu dosyada zaten var.

```js
import { issuePasswordResetToken, issueEmailVerificationToken } from "./accountTokens.js";
import { sendPasswordResetEmail, sendVerificationEmail } from "./accountEmails.js";
```

Aynı dosyanın sonuna iki fonksiyon ekleyin.

```js
export const requestPasswordReset = async (email) => {
  const user = await User.findOne({
    email,
    isEmailVerified: true,
  });
  if (!user) return;

  const rawToken = await issuePasswordResetToken(user._id);
  try {
    await sendPasswordResetEmail(user.email, rawToken);
  } catch {
    await AccountToken.updateOne(
      { tokenHash: hashToken(rawToken), usedAt: null },
      { $set: { usedAt: new Date() } },
    );
    // Hesap varlığını SMTP hatasıyla da açığa çıkarmıyoruz.
  }
};

export const requestEmailVerification = async (user) => {
  if (user.isEmailVerified) return;
  const rawToken = await issueEmailVerificationToken(user._id);
  try {
    await sendVerificationEmail(user.email, rawToken);
  } catch (error) {
    await AccountToken.updateOne(
      { tokenHash: hashToken(rawToken), usedAt: null },
      { $set: { usedAt: new Date() } },
    );
    throw error;
  }
};
```

`src/controllers/auth.js` dosyasının sonuna aşağıdaki fonksiyonları ekleyin. Dosyanın başındaki `authService` import’unu kullanıyoruz.

```js
export const forgotPasswordController = async (req, res) => {
  await authService.requestPasswordReset(req.body.email);
  res.status(202).json({
    message: "Adres uygunsa parola yenileme bağlantısı gönderilecektir.",
  });
};

export const sendVerificationController = async (req, res) => {
  await authService.requestEmailVerification(req.user);
  res.status(202).json({ message: "Doğrulama isteği alındı." });
};
```

Ayrıca dosyanın başına şu satırı ekleyin.

```js
import { authenticate } from "../middlewares/authenticate.js";
```

`export default router;` satırının önüne şu üç yolu ekleyin. 46. bölümde eklediğiniz `/verify-email` yolu kalsın.

```js
router.post(
  "/forgot-password",
  validateBody(forgotPasswordSchema, { convert: true }),
  forgotPasswordController,
);
router.post(
  "/reset-password",
  validateBody(resetPasswordSchema),
  resetPasswordController,
);
router.post(
  "/send-verification-email",
  authenticate,
  sendVerificationController,
);
```

Ada’nın yazdığı mesajı destek ekibine göndereceğiz. Alıcıyı sunucu ayarından, yanıt adresini Ada’nın doğrulanmış hesabından alacağız. İstek gövdesinde yalnızca `message` kabul edeceğiz.
Mesajın başındaki ve sonundaki boşlukları temizledikten sonra 10–2000 karakter aralığını denetleyelim. `src/validation/support.js` dosyasını oluşturun.

```js
import Joi from "joi";

export const supportRequestSchema = Joi.object({
  message: Joi.string().trim().min(10).max(2000).required(),
}).unknown(false).required();
```

Önce destek ekibine yazalım. Bu işlem başarılı olursa Ada’ya bir alındı bildirimi göndermeyi deneyelim. İkinci gönderim başarısız olursa destek ekibine aynı mesajı tekrar göndermeyelim. `src/services/support.js` dosyasını oluşturun.

```js
import { env } from "../config/env.js";
import { sendEmail } from "./email.js";

export const submitSupportRequest = async ({ user, message }) => {
  if (!env.supportEmailTo) {
    const error = new Error("Destek e-posta hizmeti şu anda kullanılamıyor.");
    error.status = 503;
    throw error;
  }

  // Önce destek posta kutusuna ilet. Başarısızsa istek hata verir.
  await sendEmail({
    to: env.supportEmailTo,
    replyTo: user.email,
    subject: "Movie API | Yeni yardım talebi",
    text: [
      "Yeni yardım talebi",
      `Kullanıcı kimliği: ${user._id}`,
      `Kayıtlı e-posta: ${user.email}`,
      "",
      "Kullanıcının mesajı:",
      message,
    ].join("\n"),
  });

  // Destek ekibine bildirim gitti; Ada'ya alındı e-postası dene.
  try {
    await sendEmail({
      to: user.email,
      subject: "Movie API | Yardım talebiniz alındı",
      text: [
        "Merhaba,",
        "",
        "Yardım talebiniz alınmıştır. İnceleme gerektiğinde",
        "kayıtlı e-posta adresiniz üzerinden iletişime geçebiliriz.",
        "Bu otomatik bildirim, sorunun çözüldüğü anlamına gelmez.",
      ].join("\n"),
    });
  } catch (error) {
    // Alındı bildirimi başarısız diye ilk e-postayı yeniden yollamayız.
    console.error("Destek alındı e-postası gönderilemedi:", {
      code: error?.code ?? "unknown",
    });
  }
};
```

Controller, kullanıcıyı ve denetlenmiş mesajı servise iletsin. `src/controllers/support.js` dosyasını oluşturun.

```js
import { submitSupportRequest } from "../services/support.js";

export const submitSupportRequestController = async (req, res) => {
  await submitSupportRequest({
    user: req.user,
    message: req.body.message,
  });

  res.status(200).json({
    message: "Yardım talebiniz e-posta hizmetine iletildi.",
  });
};
```

Projede `express-rate-limit` zaten kurulu. Kullanıcı başına bir saatte üç istek kabul edelim. `src/middlewares/supportRateLimit.js` dosyasını oluşturun.

```js
import { rateLimit } from "express-rate-limit";

export const supportRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 3,
  keyGenerator: (req) => req.user._id.toString(),
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Çok sık yardım talebi gönderildi. Daha sonra deneyin." },
});
```

Önce kullanıcıyı ve adresini doğrulayalım. İstek sınırını gövde denetiminden önce uyguladığımız için hatalı mesajlar da kotadan düşer. `src/routers/support.js` dosyasını oluşturun.

```js
import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { requireVerifiedEmail } from "../middlewares/requireVerifiedEmail.js";
import { validateBody } from "../middlewares/validateBody.js";
import { supportRateLimit } from "../middlewares/supportRateLimit.js";
import { supportRequestSchema } from "../validation/support.js";
import { submitSupportRequestController } from "../controllers/support.js";

const router = Router();

router.post(
  "/requests",
  authenticate,
  requireVerifiedEmail,
  supportRateLimit,
  validateBody(supportRequestSchema),
  submitSupportRequestController,
);

export default router;
```

`src/server.js` dosyasının başına şu satırı ekleyin.

```js
import supportRouter from "./routers/support.js";
```

`app.use("/admin", adminRouter);` satırının hemen altına, genel `404` yanıtından önce şu satırı ekleyin.

```js
app.use("/support", supportRouter);
```

Doğrulanmış hesapla giriş yaptıktan sonra Postman’in erişim çerezini gönderdiğinden emin olun. Aşağıdaki isteği deneyin.

```http
POST /support/requests
Content-Type: application/json

{ "message": "Film listemi açarken sayfa boş görünüyor." }
```
