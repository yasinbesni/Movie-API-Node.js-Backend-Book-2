# 43. Bölüm — Kullanıcı Kapsamı (User Scope) ile Listeleme Sorgularını Nasıl Sınırlandırırız?

Kullanıcının kendi filmlerini listelemek için hem sorguda hem sayımda aynı sahiplik filtresini kullanın.

## Ada Kendi Eklediği Filmleri Görmek İstiyor

```http
GET /movies
GET /users/me/movies
```


## Veriyi Sorgularken Sahibi Unutmayalım

```js
import { parsePaginationParams } from "../utils/parsePaginationParams.js";
```

```js
export const getMyMoviesService = async (userId, query) => {
  const { page, limit } = parsePaginationParams(query);
  const filter = { owner: userId };
  const skip = (page - 1) * limit;

  const [totalItems, movies] = await Promise.all([
    Movie.countDocuments(filter).exec(),
    Movie.find(filter)
      .forMovieList()
      .skip(skip)
      .limit(limit)
      .lean()
      .exec(),
  ]);

  const pagination = calculatePaginationData(totalItems, limit, page);

  return {
    movies,
    meta: { page, limit, totalItems, ...pagination },
  };
};
```

```js
const filter = { owner: userId };
```


## Controller ve Router'ı Bağlayalım

```js
export const getMyMovies = async (req, res) => {
  const { movies, meta } = await getMyMoviesService(
    req.user._id,
    req.query,
  );

  return res.status(200).json({
    message: "Eklediğiniz filmler getirildi.",
    data: movies,
    meta,
  });
};
```

```js
import { getMyMovies } from "../controllers/movies.js";
```

```js
router.get("/me/movies", authenticate, getMyMovies);
```


## Ya Ada Başka Bir Owner Gönderirse?

```http
GET /users/me/movies?owner=deniz-id&page=1
```

Hatalı kullanım örneği. Uygulamanıza eklemeyin.

```js
const filter = { owner: userId, ...req.query };
```


## Filtreleme ve Sayfalama İleride Büyürse

```text
GET /movies
  → herkesin görebildiği film kataloğu

GET /users/me/movies
  → owner = doğrulanmış kullanıcı
  → aynı owner filtresiyle liste ve toplam sayı
```
