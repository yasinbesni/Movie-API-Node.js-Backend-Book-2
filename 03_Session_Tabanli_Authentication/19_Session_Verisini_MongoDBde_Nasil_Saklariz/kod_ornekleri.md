# Bölüm 19 — Kitaptaki örnekler

Aşağıdaki örnekler kitap metnindeki sırayla verilmiştir. Tam dosyalar varsa `code/` altında bulunur; geçici debug yolları yalnızca yerel test içindir.

## Örnek 1

```text
ADA'NIN TARAYICISI            MOVIE API (Node.js)                MONGODB

sid çerezi                    express-session
    |                               |                             
    |---- Cookie: sid=... --------->|                             
    |                               |---- Oturumu bul ------------> sessions
    |                               |<--- userId içeren kayıt -----|
    |                               |
    |                               '---- req.session.userId hazır
    |
    '--- Tarayıcıdaki sid, kullanıcı profilinin tamamı değildir.

MongoDB'deki users koleksiyonu: Ada'nın kalıcı hesabı
MongoDB'deki sessions koleksiyonu: Ada'nın mevcut oturum kaydı
```

## Örnek 2

```bash
npm install --save-exact connect-mongo@5.1.0
```

9. bölümde olduğu gibi `--save-exact` ile sürümü sabitliyoruz. Kurulumdan sonra `package.json` dosyasının `dependencies` bölümünde `"connect-mongo": "5.1.0"` satırını görebilirsiniz.

## Örnek 3

```js
import MongoStore from "connect-mongo";
```

## Örnek 4

```js
app.use(
  session({
    name: "sid",
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: env.mongodbUrl,
    }),
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 8,
    },
  }),
);
```

## Örnek 5

```js
req.session.userId = user._id.toString();
```
