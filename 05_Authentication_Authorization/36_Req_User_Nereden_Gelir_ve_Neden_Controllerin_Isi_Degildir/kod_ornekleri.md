# 36. Bölüm — `req.user` Nereden Gelir? Kimlik Kontrolü Neden Controller'ın İşi Değildir?

35. bölümün profil yolunu izleyin. Son örnekteki `req.auth` alternatif bir tasarımdır. Uygulamanızda `req.user` kalır.

## Ada'nın İsteğini Kim Tanıdı?

```js
export const getCurrentUser = (req, res) => {
  res.status(200).json({ data: toPublicUser(req.user) });
};
```


## Aynı İstek, Birkaç Sorumluluk

```js
req.user = user;
```

```text
GET /users/me
      ↓
authenticate — kimlik doğrulama
      ↓
req.user = Ada'nın kullanıcı kaydı
      ↓
getCurrentUser — yanıtı hazırlama
```


## Controller'ın Yapması Gereken İş

```js
router.get("/me", authenticate, getCurrentUser);
```


## Kullanıcı Bilgisinin Tamamına İhtiyacımız Var mı?

```js
res.status(200).json({ data: toPublicUser(req.user) });
```

```js
req.auth = {
  userId: user._id.toString(),
  role: user.role,
};
```
