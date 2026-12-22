# Bölüm 20 — Kitaptaki örnekler

Aşağıdaki örnekler kitap metnindeki sırayla verilmiştir. Tam dosyalar varsa `code/` altında bulunur; geçici debug yolları yalnızca yerel test içindir.

## Örnek 1

```js
cookie: {
  httpOnly: true,
}
```

## Örnek 2

```js
cookie: {
  secure: true,
}
```

## Örnek 3

```js
nodeEnv: process.env.NODE_ENV ?? "development",
```

## Örnek 4

```js
const isProduction = env.nodeEnv === "production";

app.use(
  session({
    name: isProduction ? "__Host-sid" : "sid",
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: env.mongodbUrl,
    }),
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 1000 * 60 * 60 * 8,
    },
  }),
);
```

## Örnek 5

```text
Ada'nın tarayıcısı         Reverse proxy             Movie API (Node.js)
       |                        |                            |
       |---- HTTPS isteği ----->|                            |
       |                        |---- HTTP isteği ---------->|
       |                        |    (iç ağda olabilir)      |
       |                        |                            |
```

## Örnek 6

```js
app.set("trust proxy", env.trustProxyHops);
```
