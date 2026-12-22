# 66. bölüm — Örnekler

Finalde test/api.test.js dosyasını baştan sona çalıştırın. İzleme listesi denemesi daha önce eklenen film kaydını kullanır.

## 1. Kod Sırayla Yazılmış Olsa da İstekler Birbirine Karışabilir

```js
const existing = await WatchlistItem.findOne({
  userId,
  movieId,
});

if (!existing) {
  await WatchlistItem.create({
    userId,
    movieId,
  });
}
```

## 2. İki İsteğin Birbirinin Sonucunu Görmediği An

```text
Request A: findOne → yok
Request B: findOne → yok
Request A: create
Request B: create
```

## 3. Benzersiz İndeks Hangi Sorunu Çözer?

```js
{ userId: 1, movieId: 1 }
```

## 4. Tek Bir Kaydı Bölünmez Biçimde Güncellemek

```js
await Movie.findByIdAndUpdate(movieId, {
  $inc: { ratingCount: 1 },
});
```

## 5. Tek Bir Kaydı Bölünmez Biçimde Güncellemek

```js
movie.ratingCount += 1;
await movie.save();
```

## 6. Aynı Kaydı İki Kişi Değiştirirse: İyimser Eşzamanlılık Denetimi

```text
Aynı kaydı engellemek için benzersiz indeks yeterli mi?
Tek kaydı koşullu ve atomik güncelleyebilir miyiz?
Bir başkasının arada kaydı değiştirdiğini kontrol etmeli miyiz?
Birden fazla kaydın değişmesini birlikte güvenceye almak şart mı?
```

## 7. Bu Sorunu Testte Nasıl Görünür Kılarız?

```js
const count = await WatchlistItem.countDocuments({
  userId,
  movieId,
});

assert.equal(count, 1);
```
