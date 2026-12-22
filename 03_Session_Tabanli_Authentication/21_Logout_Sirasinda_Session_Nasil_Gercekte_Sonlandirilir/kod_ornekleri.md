# Bölüm 21 — Kitaptaki örnekler

Aşağıdaki örnekler kitap metnindeki sırayla verilmiştir. Tam dosyalar varsa `code/` altında bulunur; geçici debug yolları yalnızca yerel test içindir.

## Örnek 1

```js
import { env } from "../config/env.js";

export const isProduction = env.nodeEnv === "production";

export const sessionCookieName = isProduction
  ? "__Host-sid"
  : "sid";
```

## Örnek 2

```js
import {
  isProduction,
  sessionCookieName,
} from "./utils/sessionCookie.js";
```

## Örnek 3

```js
import {
  isProduction,
  sessionCookieName,
} from "../utils/sessionCookie.js";
```

## Örnek 4

```js
export const logoutUser = (req, res, next) => {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie(sessionCookieName, {
      path: "/",
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
    });

    return res.status(204).send();
  });
};
```

## Örnek 5

```js
router.post("/logout", logoutUser);
```

## Örnek 6

```js
app.get("/debug/only-logged-in", (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({
      message: "Önce giriş yapmalısınız.",
    });
  }

  return res.status(200).json({
    message: "Oturum geçerli.",
  });
});
```
