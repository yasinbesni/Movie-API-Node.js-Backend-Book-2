# 31. Bölüm — POST /auth/refresh ile Yeni Erişim Belirteci Nasıl Üretilir?

`POST /auth/refresh` yolunu ekleyin. Bu aşamada yalnızca erişim çerezi yenilenir.

## Ada Filmlerine Geri Döndüğünde

```http
POST /auth/refresh
```

## Service: Kaydı Bulalım, Hakkı Doğrulayalım

```js
const throwUnauthorized = () => {
  const error = new Error("Oturum yenilenemedi.");
  error.status = 401;
  throw error;
};

export const refreshAccessToken = async (rawToken) => {
  const tokenHash = hashToken(rawToken);

  const storedToken = await RefreshToken.findOne({ tokenHash });
  if (
    !storedToken ||
    storedToken.revokedAt ||
    storedToken.expiresAt <= new Date()
  ) {
    throwUnauthorized();
  }

  const user = await User.findById(storedToken.userId);
  if (!user) {
    throwUnauthorized();
  }

  return {
    accessToken: createAccessToken(user._id.toString()),
    user,
  };
};
```

## Controller: Çereze Yeni Değeri Yazalım

```js
import { accessCookieOptions } from "../utils/authCookies.js";

export const refreshSession = async (req, res) => {
  const rawToken = req.cookies?.refreshToken;
  if (!rawToken) {
    const error = new Error("Oturum yenilenemedi.");
    error.status = 401;
    throw error;
  }

  const { accessToken, user } =
    await authService.refreshAccessToken(rawToken);

  res.cookie("accessToken", accessToken, accessCookieOptions);
  res.status(200).json({ data: toPublicUser(user) });
};
```

```js
router.post("/refresh", refreshSession);
```
