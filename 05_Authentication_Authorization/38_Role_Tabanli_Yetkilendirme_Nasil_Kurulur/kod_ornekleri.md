# 38. Bölüm — Rol Tabanlı Yetkilendirme (Role-Based Authorization) Nasıl Kurulur?

Yönetim yolunu `/users` kaydından hemen sonra bağlayın. Test hesabıyla 401, 403 ve 200 sonuçlarını karşılaştırın.

## Deniz'in Yönetim Yolunu Ayıralım

```text
user  → normal kullanıcı
admin → yönetici
```


## User Modeline Rol Ekleyelim

```js
role: {
  type: String,
  enum: ["user", "admin"],
  default: "user",
},
```


## Bir Ara Katmanla Kontrol Edelim

```js
export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      const error = new Error("Kimlik doğrulaması gerekli.");
      error.status = 401;
      return next(error);
    }

    if (!allowedRoles.includes(req.user.role)) {
      const error = new Error("Bu işlem için yetkiniz yok.");
      error.status = 403;
      return next(error);
    }

    return next();
  };
};
```


## İlk Yönetim Yolumuzu Gerçekten Oluşturalım

```js
import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { requireRole } from "../middlewares/requireRole.js";

const router = Router();

router.get(
  "/access-check",
  authenticate,
  requireRole("admin"),
  (req, res) => {
    res.status(200).json({ data: { message: "Yönetici erişimi doğrulandı." } });
  },
);

export default router;
```

```js
import adminRouter from "./routers/admin.js";
```

```js
app.use("/admin", adminRouter);
```


## Ada ve Deniz ile Deneyelim

```text
authenticate → req.user → requireRole("admin") → yanıt
```
