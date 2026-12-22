# 41. Bölüm — 403 Forbidden (Erişim Yasak) ile 404 Not Found (Bulunamadı) Arasında Nasıl Karar Veririz?

Yönetim yolundaki rol denetimiyle bir kaydın sahibini arayan sorguyu karşılaştırın. Bu sorguyu 42. bölümde ekleyeceksiniz.

## Önce 401'i Ayıralım

```http
401 Unauthorized
```


## 403 Ne Zaman Anlamlı?

```http
GET /admin/access-check
```

```http
403 Forbidden
```


## 404 Ne Zaman Daha Uygun?

```js
const movie = await Movie.findOne({
  _id: movieId,
  owner: req.user._id,
});
```

```text
Kayıt gerçekten yok.
Kayıt var ama bu kullanıcıya ait değil.
```
