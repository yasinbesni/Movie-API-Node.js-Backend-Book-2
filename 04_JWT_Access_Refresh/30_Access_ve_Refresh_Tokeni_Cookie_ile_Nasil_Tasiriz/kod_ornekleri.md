# 30. Bölüm — Access ve Refresh Token'ı Cookie (Çerez) ile Nasıl Taşırız?

Proje kökünde `npm install --save-exact cookie-parser@1.4.7` çalıştırın. Oturum girişini koruyup `POST /auth/jwt/login` yolunu ekleyin.

## Cookie Ayarlarını Tek Yerde Tutalım

```js
import { env } from "../config/env.js";

const isProduction = env.nodeEnv === "production";

const baseOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax",
};

export const accessCookieOptions = {
  ...baseOptions,
  path: "/",
  maxAge: 15 * 60 * 1000,
};

export const refreshCookieOptions = {
  ...baseOptions,
  path: "/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const setAuthCookies = (
  res,
  accessToken,
  refreshToken,
) => {
  res.cookie("accessToken", accessToken, accessCookieOptions);
  res.cookie("refreshToken", refreshToken, refreshCookieOptions);
};

export const clearAuthCookies = (res) => {
  const { maxAge: _a, ...accessClear } = accessCookieOptions;
  const { maxAge: _r, ...refreshClear } = refreshCookieOptions;

  res.clearCookie("accessToken", accessClear);
  res.clearCookie("refreshToken", refreshClear);
};
```

```js
const { maxAge: _a, ...accessClear } = accessCookieOptions;
const { maxAge: _r, ...refreshClear } = refreshCookieOptions;
```

## Çalışan Login'i Silmeyeceğiz

```js
import { createAccessToken } from "../utils/token.js";
import { setAuthCookies } from "../utils/authCookies.js";

export const loginUserWithToken = async (req, res) => {
  const user = await authService.loginUser(req.body);

  const accessToken = createAccessToken(
    user._id.toString(),
  );
  const refreshToken = await authService.issueRefreshToken(
    user._id,
  );

  setAuthCookies(res, accessToken, refreshToken);

  res.status(200).json({
    message: "Giriş başarılı.",
    data: toPublicUser(user),
  });
};
```

```js
router.post(
  "/jwt/login",
  validateBody(loginUserSchema, { convert: true }),
  loginUserWithToken,
);
```

## Gelen Cookie'yi Nasıl Okuyacağız?

```bash
npm install --save-exact cookie-parser@1.4.7
```

```js
import cookieParser from "cookie-parser";

app.use(cookieParser());
```

## İki Çerezi Nasıl Kontrol Ederiz?

```text
accessToken  → Path=/      → yaklaşık 15 dakika
refreshToken → Path=/auth  → yaklaşık 7 gün
```
