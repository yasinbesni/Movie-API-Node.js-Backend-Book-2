# 58. bölüm — Örnekler

57. bölümdeki geçici controller bu adımda değişir. Kurulum ve ortam ayarları için kitapta verilen sırayı izleyin. Karşılaştırma projesi `00_Kontrol_Noktalari/58_Yorumlar_ve_Dosyalar/movie-api` klasöründedir. Mevcut .env dosyanızı koruyun.

## 1. Dosya Servisi: Fotoğrafı Aç, WebP Oluştur ve Diske Yaz

```bash
npm install --save-exact sharp@0.35.5
```

## 2. Dosya Servisi: Fotoğrafı Aç, WebP Oluştur ve Diske Yaz

```js
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const avatarDirectory = path.join(
  process.cwd(), "uploads", "avatars",
);

// İki saklama yönteminde de kullanılacak görsel hazırlama adımı.
const prepareAvatarWebp = async (buffer) => {
  try {
    const image = sharp(buffer, {
      limitInputPixels: 16_000_000,
      failOn: "error",
    });
    const info = await image.metadata();
    if (!["jpeg", "png", "webp"].includes(info.format)) {
      throw new Error("Desteklenmeyen görsel biçimi.");
    }

    return await image
      .rotate()
      .resize(512, 512, { fit: "cover" })
      .webp({ quality: 80 })
      .toBuffer();
  } catch {
    const error = new Error("Geçerli bir görsel yükleyin.");
    error.status = 400;
    throw error;
  }
};

const saveAvatarToDisk = async ({ userId, webp }) => {
  await mkdir(avatarDirectory, { recursive: true });
  const filename = `${userId.toString()}-${randomUUID()}.webp`;
  await writeFile(path.join(avatarDirectory, filename), webp, {
    flag: "wx",
  });

  return `/uploads/avatars/${filename}`;
};

export const saveAvatar = async ({ userId, buffer }) => {
  const webp = await prepareAvatarWebp(buffer);
  return saveAvatarToDisk({ userId, webp });
};
```

## 3. MongoDB Dosyanın Kendisini Değil, Erişim Yolunu Tutar

```js
avatarUrl: { type: String, default: null },
```

## 4. MongoDB Dosyanın Kendisini Değil, Erişim Yolunu Tutar

```js
avatarUrl: user.avatarUrl ?? null,
```

## 5. Express Kaydedilmiş Fotoğrafı Nasıl Gösterir?

```js
import * as filesService from "../services/files.js";
import { User } from "../db/models/user.js";
```

## 6. Express Kaydedilmiş Fotoğrafı Nasıl Gösterir?

```js
export const updateAvatar = async (req, res) => {
  if (!req.file) {
    const error = new Error("Avatar dosyası gerekli.");
    error.status = 400;
    throw error;
  }

  const avatarUrl = await filesService.saveAvatar({
    userId: req.user._id,
    buffer: req.file.buffer,
  });

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: { avatarUrl } },
    { returnDocument: "after" },
  );

  if (!user) {
    const error = new Error("Kullanıcı bulunamadı.");
    error.status = 404;
    throw error;
  }

  res.status(200).json({
    data: toPublicUser(user),
  });
};
```

## 7. Express Kaydedilmiş Fotoğrafı Nasıl Gösterir?

```js
import { avatarDirectory } from "./services/files.js";

app.use(
  "/uploads/avatars",
  express.static(avatarDirectory),
);
```

## 8. Geçici Diskte Dosya Neden Kaybolabilir?

```text
Ada'nın fotoğrafı → Sunucu A'nın diskine kaydedildi
Deniz'in isteği → Sunucu B'ye ulaştı
Sunucu B'nin diskinde Ada'nın fotoğrafı yok
```

## 9. 1. Cloudinary Paketini ve Ayarlarını Ekleyelim

```bash
npm install --save-exact cloudinary@2.11.0
```

## 10. 1. Cloudinary Paketini ve Ayarlarını Ekleyelim

```dotenv
# Yerel yöntem için: local  |  Bulut için: cloudinary
AVATAR_STORAGE=cloudinary
CLOUDINARY_CLOUD_NAME=ornek-cloud
CLOUDINARY_API_KEY=ornek-api-key
CLOUDINARY_API_SECRET=ornek-gizli-anahtar
```

## 11. 1. Cloudinary Paketini ve Ayarlarını Ekleyelim

```js
avatarStorage: process.env.AVATAR_STORAGE?.trim() || "local",
cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME?.trim() || "",
cloudinaryApiKey: process.env.CLOUDINARY_API_KEY?.trim() || "",
cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET?.trim() || "",
```

## 12. 1. Cloudinary Paketini ve Ayarlarını Ekleyelim

```js
if (!["local", "cloudinary"].includes(env.avatarStorage)) {
  throw new Error("AVATAR_STORAGE local veya cloudinary olmalı.");
}

if (env.avatarStorage === "cloudinary" &&
    (!env.cloudinaryCloudName || !env.cloudinaryApiKey ||
     !env.cloudinaryApiSecret)) {
  throw new Error("Cloudinary ortam ayarları eksik.");
}
```

## 13. 2. Buluta Yükleme İşlevini Oluşturalım

```js
import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env.js";

export const uploadAvatarToCloudinary = (webpBuffer) => {
  cloudinary.config({
    cloud_name: env.cloudinaryCloudName,
    api_key: env.cloudinaryApiKey,
    api_secret: env.cloudinaryApiSecret,
    secure: true,
  });

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "movie-api/avatars",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        if (!result?.secure_url) {
          return reject(new Error("Cloudinary adres döndürmedi."));
        }
        resolve(result.secure_url);
      },
    );

    stream.on("error", reject);
    stream.end(webpBuffer);
  });
};
```

## 14. 3. Yerel ve Bulut Yöntemini Tek `saveAvatar()` Üzerinden Seçelim

```js
import { env } from "../config/env.js";
import { uploadAvatarToCloudinary } from "./cloudinary.js";
```

## 15. 3. Yerel ve Bulut Yöntemini Tek `saveAvatar()` Üzerinden Seçelim

```js
export const saveAvatar = async ({ userId, buffer }) => {
  const webp = await prepareAvatarWebp(buffer);

  if (env.avatarStorage === "cloudinary") {
    try {
      return await uploadAvatarToCloudinary(webp);
    } catch {
      const error = new Error("Fotoğraf buluta yüklenemedi.");
      error.status = 502;
      throw error;
    }
  }

  return saveAvatarToDisk({ userId, webp });
};
```

## 16. Dış hizmet kullanılamazsa

```js
if ([502, 503, 504].includes(error.status)) {
    return res.status(error.status).json({
      message: "Hizmet şu anda kullanılamıyor.",
    });
  }
```

## 17. Eski Avatarı Değiştirince Ne Olacak?

```text
Yeni dosyayı sakla
↓
MongoDB’de fotoğrafın erişim yolunu güncelle
↓
Eski dosyayı güvenli biçimde silmeyi dene
```

## 18. Fotoğraf Neden Hâlâ Eski Hâliyle Görünebilir?

```text
avatars/user-id/uuid.webp
```

## 19. Yardım Talebine Güvenli Dosya Eki Ekleyelim

```text
Ada: “Fotoğrafımı güncelleyemiyorum.” + isteğe bağlı ekran görüntüsü
     ↓
POST /support/requests (mesaj + varsa attachment alanı)
     ↓
Kimlik doğrulama → e-posta doğrulama → istek sınırı → Multer
     ↓
Gerçek dosya türü ve boyutu → zararlı yazılım taraması
     ↓
Resimse yeniden WebP oluşturma; PDF ise ek belge kontrolü
     ↓
Nodemailer → destek adresine mesaj + temizlenmiş/taranmış ek
     ↓
Ada'ya ayrı alındı e-postası (dosya eklenmez)
```

## 20. 1. Dosya türünü ve sınırlarını belirleyelim

```bash
npm install --save-exact file-type@22.3.0
```

## 21. 1. Dosya türünü ve sınırlarını belirleyelim

```js
import multer from "multer";

const allowed = new Set([
  "image/jpeg", "image/png", "image/webp", "application/pdf",
]);

const accept = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 2 * 1024 * 1024, // En fazla 2 MiB
    files: 1, fields: 1, parts: 2,
    fieldSize: 8 * 1024,
  },
  fileFilter(req, file, callback) {
    // Bu erken kontrol yalnızca istemcinin bildirdiği türü inceler.
    if (!allowed.has(file.mimetype)) {
      const error = new Error("Yalnızca JPG, PNG, WebP veya PDF kabul edilir.");
      error.status = 415;
      return callback(error);
    }
    callback(null, true);
  },
}).single("attachment");

export const uploadSupportAttachment = (req, res, next) => {
  accept(req, res, (error) => {
    if (!error) return next();
    if (error instanceof multer.MulterError) {
      error.status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    }
    next(error);
  });
};
```

## 22. 2. Zararlı yazılım taraması gerçekten çalışıyor mu?

```bash
docker run -d --name movie-api-clamav -p 127.0.0.1:3310:3310 clamav/clamav:stable
```

## 23. 2. Zararlı yazılım taraması gerçekten çalışıyor mu?

```dotenv
CLAMAV_HOST=127.0.0.1
CLAMAV_PORT=3310
```

## 24. 2. Zararlı yazılım taraması gerçekten çalışıyor mu?

```js
import { createConnection } from "node:net";

export const scanSupportAttachment = async (buffer) => {
  const host = process.env.CLAMAV_HOST?.trim();
  const port = Number(process.env.CLAMAV_PORT || 3310);
  const unavailable = () => {
    const error = new Error("Dosya güvenlik taraması şu anda kullanılamıyor.");
    error.status = 503;
    return error;
  };

  if (!host || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw unavailable();
  }

  // ClamAV INSTREAM: komut, 4 baytlık uzunluk, veri, sıfır uzunluk.
  let answer;
  try {
    answer = await new Promise((resolve, reject) => {
      const socket = createConnection({ host, port });
      let settled = false;
      let received = Buffer.alloc(0);

      const finish = (error, value) => {
        if (settled) return;
        settled = true;
        socket.destroy();
        if (error) reject(error);
        else resolve(value);
      };

      socket.setTimeout(15000, () => finish(new Error("Tarama zaman aşımı")));
      socket.on("error", (error) => finish(error));
      socket.on("close", () => finish(new Error("Tarama bağlantısı kapandı")));
      socket.on("connect", () => {
        const size = Buffer.alloc(4);
        size.writeUInt32BE(buffer.length);
        socket.write(Buffer.concat([
          Buffer.from("zINSTREAM\0"), size, buffer, Buffer.alloc(4),
        ]));
      });
      socket.on("data", (chunk) => {
        received = Buffer.concat([received, chunk]);
        if (received.length > 1024) {
          return finish(new Error("Beklenmeyen tarama yanıtı"));
        }
        const end = received.indexOf(0);
        if (end !== -1) finish(null, received.subarray(0, end).toString());
      });
    });
  } catch {
    throw unavailable();
  }

  if (answer === "stream: OK") return;
  if (answer.startsWith("stream: ") && answer.endsWith(" FOUND")) {
    const error = new Error("Dosya güvenlik kontrolünden geçemedi.");
    error.status = 422;
    throw error;
  }
  // Tarama tamamlanmadıysa dosyayı 'temiz' saymıyoruz.
  throw unavailable();
};
```

## 25. 3. Gerçek dosya türünü inceleyip güvenilir eki hazırlayalım

```js
import { randomUUID } from "node:crypto";
import { fileTypeFromBuffer } from "file-type";
import sharp from "sharp";
import { scanSupportAttachment } from "./scanSupportAttachment.js";

const allowed = new Set([
  "image/jpeg", "image/png", "image/webp", "application/pdf",
]);

const invalidType = () => {
  const error = new Error("Dosya türü veya içeriği desteklenmiyor.");
  error.status = 415;
  return error;
};

export const prepareSupportAttachment = async (file) => {
  if (!file) return []; // Yalnız mesaj gönderen Ada'yı engellemiyoruz.

  const detected = await fileTypeFromBuffer(file.buffer);
  if (!detected || !allowed.has(detected.mime) ||
      detected.mime !== file.mimetype) {
    throw invalidType();
  }

  // Özgün dosya zararlıysa hiçbir e-postaya ekleme.
  await scanSupportAttachment(file.buffer);

  if (detected.mime === "application/pdf") {
    return [{
      filename: `destek-${randomUUID()}.pdf`,
      content: file.buffer,
      contentType: "application/pdf",
      contentDisposition: "attachment",
    }];
  }

  let safeImage;
  try {
    safeImage = await sharp(file.buffer, {
      limitInputPixels: 16_000_000,
      failOn: "error",
    })
      .rotate()
      .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
  } catch {
    throw invalidType();
  }

  // Yeniden kodlanmış baytlar da tarama denetiminden geçsin.
  await scanSupportAttachment(safeImage);
  return [{
    filename: `destek-${randomUUID()}.webp`,
    content: safeImage,
    contentType: "image/webp",
    contentDisposition: "attachment",
  }];
};
```

## 26. 4. Var olan destek yolunu dosya ekini anlayacak biçimde güncelleyelim

```js
import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const transporter = nodemailer.createTransport({
  host: env.smtpHost,
  port: env.smtpPort,
  secure: env.smtpPort === 465,
  auth: { user: env.smtpUser, pass: env.smtpPass },
});

export const sendEmail = ({ to, subject, text, html, replyTo, attachments }) =>
  transporter.sendMail({
    from: env.emailFrom,
    to,
    subject,
    text,
    html,
    ...(replyTo ? { replyTo } : {}),
    ...(attachments?.length ? { attachments } : {}),
  });
```

## 27. 4. Var olan destek yolunu dosya ekini anlayacak biçimde güncelleyelim

```js
import { env } from "../config/env.js";
import { sendEmail } from "./email.js";
import { prepareSupportAttachment } from "./prepareSupportAttachment.js";

export const submitSupportRequest = async ({ user, message, file }) => {
  if (!env.supportEmailTo) {
    const error = new Error("Destek e-posta hizmeti şu anda kullanılamıyor.");
    error.status = 503;
    throw error;
  }

  const attachments = await prepareSupportAttachment(file);

  await sendEmail({
    to: env.supportEmailTo,
    replyTo: user.email,
    subject: "Movie API | Yeni yardım talebi",
    text: [
      "Yeni yardım talebi",
      `Kullanıcı kimliği: ${user._id}`,
      `Kayıtlı e-posta: ${user.email}`,
      "",
      "Kullanıcının mesajı:", message,
    ].join("\n"),
    attachments, // Sadece destek ekibine giden e-postada var.
  });

  try {
    await sendEmail({
      to: user.email,
      subject: "Movie API | Yardım talebiniz alındı",
      text: [
        "Merhaba,", "",
        "Yardım talebiniz alınmıştır. İnceleme gerektiğinde",
        "kayıtlı e-posta adresiniz üzerinden iletişime geçebiliriz.",
        "Bu otomatik bildirim, sorunun çözüldüğü anlamına gelmez.",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Destek alındı e-postası gönderilemedi:", {
      code: error?.code ?? "unknown",
    });
  }
};
```

## 28. 4. Var olan destek yolunu dosya ekini anlayacak biçimde güncelleyelim

```js
import { submitSupportRequest } from "../services/support.js";

export const submitSupportRequestController = async (req, res) => {
  await submitSupportRequest({
    user: req.user,
    message: req.body.message,
    file: req.file, // Dosya yoksa undefined; bu geçerlidir.
  });
  res.status(200).json({
    message: "Yardım talebiniz e-posta hizmetine iletildi.",
  });
};
```

## 29. 4. Var olan destek yolunu dosya ekini anlayacak biçimde güncelleyelim

```js
import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { requireVerifiedEmail } from "../middlewares/requireVerifiedEmail.js";
import { validateBody } from "../middlewares/validateBody.js";
import { supportRateLimit } from "../middlewares/supportRateLimit.js";
import { uploadSupportAttachment } from "../middlewares/uploadSupportAttachment.js";
import { supportRequestSchema } from "../validation/support.js";
import { submitSupportRequestController } from "../controllers/support.js";

const router = Router();
router.post(
  "/requests",
  authenticate,
  requireVerifiedEmail,
  supportRateLimit,
  uploadSupportAttachment,
  validateBody(supportRequestSchema),
  submitSupportRequestController,
);
export default router;
```

## 30. 5. Ada'nın denemesinde hangi sonuçları görmeliyiz?

```http
POST /support/requests
Content-Type: application/json

{"message":"Profil fotoğrafımı güncellerken hata alıyorum."}
```

## 31. 5. Ada'nın denemesinde hangi sonuçları görmeliyiz?

```text
POST /support/requests
message     (Text)  Profil fotoğrafımı güncellerken hata alıyorum.
attachment  (File)  hata-ekrani.png
```
