# 26. Bölüm — Access Token (Erişim Belirteci) Nasıl Üretilir ve Doğrulanır?

Proje kökünde `npm install --save-exact jsonwebtoken@9.0.3` çalıştırın. `.env` dosyasına ayrı bir `JWT_ACCESS_SECRET` ekleyin. Geçici denemeyi `package.json` ile aynı klasörde çalıştırın.

## Paketi ve Gizli Anahtarı Hazırlayalım

```bash
npm install --save-exact jsonwebtoken@9.0.3
```

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

```dotenv
JWT_ACCESS_SECRET=
```

```js
jwtAccessSecret: getRequiredEnv("JWT_ACCESS_SECRET"),
```

## İmzayı Controller Değil, Yardımcı Fonksiyon Üretsin

```js
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const createAccessToken = (userId) =>
  jwt.sign(
    { sub: userId },
    env.jwtAccessSecret,
    {
      algorithm: "HS256",
      expiresIn: "15m",
    },
  );

export const verifyAccessToken = (token) => {
  const payload = jwt.verify(
    token,
    env.jwtAccessSecret,
    { algorithms: ["HS256"] },
  );

  if (
    !payload ||
    typeof payload !== "object" ||
    typeof payload.sub !== "string" ||
    !payload.sub
  ) {
    throw new Error("Geçersiz erişim belirteci.");
  }

  return payload;
};
```

## İlk Token'ı Deneyelim

```js
import {
  createAccessToken,
  verifyAccessToken,
} from "./src/utils/token.js";

const token = createAccessToken("ornek-user-id");
const payload = verifyAccessToken(token);

console.log(payload.sub); // ornek-user-id
```

```bash
node tryAccessToken.js
```
