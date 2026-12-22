# Bölüm 17 — Kitaptaki örnekler

Aşağıdaki örnekler kitap metnindeki sırayla verilmiştir. Tam dosyalar varsa `code/` altında bulunur; geçici debug yolları yalnızca yerel test içindir.

## Örnek 1

```bash
npm install --save-exact express-session@1.19.0
```

9. bölümde olduğu gibi `--save-exact` ile sürümü sabitliyoruz. Kurulumdan sonra `package.json` dosyasının `dependencies` bölümünde `"express-session": "1.19.0"` satırını görebilirsiniz.

## Örnek 2

```js
sessionSecret: getRequiredEnv("SESSION_SECRET"),
```

## Örnek 3

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## Örnek 4

```js
import session from "express-session";
```

## Örnek 5

```js
app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true,
  }),
);
```

## Örnek 6

```js
app.use(
  session({
    name: "sid",
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
    },
  }),
);
```

## Örnek 7

```js
export const loginUser = async (req, res) => {
  const user = await authService.loginUser(req.body);

  req.session.userId = user._id.toString();

  return res.status(200).json({
    message: "Giriş başarılı.",
    data: toPublicUser(user),
  });
};
```

## Örnek 8

```http
Set-Cookie: sid=...; Path=/; HttpOnly; SameSite=Lax
```

## Örnek 9

```js
app.get("/debug/session", (req, res) => {
  res.json({
    userId: req.session.userId ?? null,
  });
});
```
