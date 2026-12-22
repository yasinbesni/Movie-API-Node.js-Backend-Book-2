# 40. Bölüm — Sahiplik (Ownership): Kullanıcı Yalnızca Kendi Verisini Nasıl Değiştirir?

Örnekteki kişisel kayıt ve filtre, sahiplik ilişkisini gösterir. Modeli 42. bölümde değiştireceksiniz.

## Kimlik ve Kayıt Birlikte Kontrol Edilir

```json
{
  "_id": "liste-kaydi-1",
  "movieId": "film-123",
  "owner": "ada-kullanici-id"
}
```

```text
İstenen kayıt kimliği
          +
Kimliği doğrulanmış kullanıcı kimliği
          ↓
      Sahiplik kontrolü
```


## Denetim Neden Sorguya Yakın Olmalı?

```js
const filter = {
  _id: requestedId,
  owner: req.user._id,
};
```
