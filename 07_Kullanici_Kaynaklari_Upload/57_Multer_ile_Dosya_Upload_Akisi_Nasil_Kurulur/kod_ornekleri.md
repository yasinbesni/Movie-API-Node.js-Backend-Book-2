# 57. bölüm — Örnekler

Multer kurulumundan sonra geçici controller dosyanın boyutunu döndürür. Bu aşamada fotoğraf saklanmaz.

## 1. Ada Fotoğrafını Seçti. Peki Movie API Onu Nasıl Alacak?

```bash
npm install --save-exact multer@2.5.0
```

## 2. Ada Fotoğrafını Seçti. Peki Movie API Onu Nasıl Alacak?

```http
POST /users/me/avatar
```

## 3. Ada Fotoğrafını Seçti. Peki Movie API Onu Nasıl Alacak?

```text
avatar
```

## 4. Multer Ara Katmanı

```text
src/middlewares/uploadAvatar.js
```

## 5. Multer Ara Katmanı

```js
import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, callback) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.mimetype)) {
    const error = new Error("Desteklenmeyen dosya türü.");
    error.status = 415;
    return callback(error);
  }

  callback(null, true);
};

const acceptAvatar = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
    files: 1,
  },
}).single("avatar");

export const uploadAvatar = (req, res, next) => {
  acceptAvatar(req, res, (error) => {
    if (!error) return next();
    if (error instanceof multer.MulterError) {
      error.status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    }
    return next(error);
  });
};
```

## 6. Fotoğrafı Neden Geçici Olarak Bellekte Tutuyoruz?

```text
1. Ada "Fotoğraf yükle" düğmesine basar.
2. POST /users/me/avatar isteği Movie API'ye ulaşır.
3. Multer, en fazla 2 MiB'lık dosyayı geçici olarak RAM'e alır: req.file.buffer.
4. 58. bölümde kuracağımız dosya servisi görüntüyü açıp WebP olarak yeniden oluşturur.
5. 58. bölümde fotoğrafı önce yerel `uploads/avatars/` klasöründe saklarız; sonra Cloudinary seçeneğini kurarız.
6. `User.avatarUrl`, seçilen yönteme göre yerel `/uploads/avatars/...` yolunu ya da Cloudinary’nin HTTPS adresini tutar.
```

## 7. Dosya sunucuya ulaştı mı?

```js
export const updateAvatar = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Avatar dosyası gerekli." });
  }
  res.status(200).json({
    data: { field: req.file.fieldname, size: req.file.size },
  });
};
```

## 8. Dosya sunucuya ulaştı mı?

```js
import { uploadAvatar } from "../middlewares/uploadAvatar.js";
```

## 9. Dosya sunucuya ulaştı mı?

```js
router.post(
  "/me/avatar",
  authenticate,
  uploadAvatar,
  updateAvatar,
);
```

## 10. Kullanıcının Gönderdiği Dosya Adını Neden Aynen Saklamıyoruz?

```text
../../avatar.png
```

## 11. Kullanıcının Gönderdiği Dosya Adını Neden Aynen Saklamıyoruz?

```text
avatars/<userId>/<random-id>.webp
```

## 12. Multer Hatalarını Tutarlı API Yanıtlarına Dönüştürelim

```text
LIMIT_FILE_SIZE
→ 413 Payload Too Large
```

## 13. Multer Hatalarını Tutarlı API Yanıtlarına Dönüştürelim

```text
400 Bad Request
```
