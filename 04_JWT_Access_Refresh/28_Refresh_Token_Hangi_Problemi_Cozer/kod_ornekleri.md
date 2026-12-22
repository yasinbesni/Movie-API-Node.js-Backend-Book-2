# 28. Bölüm — Refresh Token (Yenileme Belirteci) Hangi Problemi Çözer?

Mevcut erişim belirteci fonksiyonlarını koruyarak yenileme belirteci yardımcılarını ekleyin.

## Access Token ile Refresh Token Neyi Kanıtlar?

```text
Access token: Film API'sine kısa süreli erişim
Refresh token: Yeni access token isteme
```

## Yenileme Belirteci de JWT Olmak Zorunda mı?

```js
import { randomBytes, createHash } from "node:crypto";

export const createRefreshToken = () =>
  randomBytes(48).toString("base64url");

export const hashToken = (token) =>
  createHash("sha256")
    .update(token)
    .digest("hex");
```

## Raw Token'ı Neden Veritabanına Kaydetmiyoruz?

```text
Ada'nın tarayıcısı: ham yenileme belirteci
                     ↓
Sunucu: SHA-256 hash değerini hesapla
                     ↓
MongoDB: yalnız tokenHash
```
