# 42. Bölüm — Movie Kaynaklarına Sahiplik (`owner`) Alanı Nasıl Eklenir?

Film ekleme, güncelleme ve silme işlemlerini Service katmanına taşıyın. Film yazma yollarını JWT ile koruyun. Eski kayıtlara otomatik sahip atamayın.

## Movie Modeline Sahiplik Bilgisini Ekleyelim

```js
owner: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  index: true,
},
```


## Filmi ekleyen kişi değişirse katalog kuralı değişir mi?

Başlangıç projesindeki `src/db/models/movie.js` dosyasında `title` ve `releaseYear` için tanımlanmış bileşik benzersiz indeks zaten var. **Bu tanımı olduğu gibi bırakın.** İndeks, yılı sayısal olarak kaydedilmiş filmleri kapsıyor.

Ada *Arrival* (2016) kaydını oluşturduktan sonra Deniz aynı ad ve yılla yeni bir kayıt açmak isterse `409 Conflict` alır. İndekse `owner` alanını da ekleseydik Ada ile Deniz’in kullanıcı kimlikleri farklı olduğu için aynı film katalogda iki kez yer alabilirdi.

Burada iki ayrı soruyu yanıtlıyoruz. **Katalogda bu ad ve yılla bir kayıt var mı?** Bunu mevcut bileşik indeks denetler. **Bu kaydı kim değiştirebilir?** Birazdan güncelleme ve silme sorgularında `owner` alanına bakacağız.

`owner` tanımındaki `index: true` ise bir kullanıcının eklediği filmleri aramayı kolaylaştırır. Aynı kişinin birden fazla film eklemesine engel olmaz.

## Sahip Kimliğini Kim Belirlemeli?

Hatalı kullanım örneği. Uygulamanıza eklemeyin.

```json
{
  "title": "Arrival",
  "releaseYear": 2016,
  "voteAverage": 7.9,
  "owner": "baska-bir-kullanicinin-id-degeri"
}
```

```js
export const createMovieService = async (payload, userId) => {
  const movie = new Movie({
    title: payload.title,
    releaseYear: payload.releaseYear,
    voteAverage: payload.voteAverage,
    owner: userId,
  });

  await movie.save();
  return movie;
};
```

```js
const movie = await createMovieService(
  req.body,
  req.user._id,
);
```


## Deniz Aynı Film Kimliğiyle Güncelleme İsterse?

```js
export const updateMovieByIdService = async (
  movieId,
  userId,
  payload,
) => {
  return Movie.findOneAndUpdate(
    { _id: movieId, owner: userId },
    { $set: payload },
    { returnDocument: "after", runValidators: true },
  ).exec();
};

export const deleteMovieByIdService = async (
  movieId,
  userId,
) => {
  return Movie.findOneAndDelete({
    _id: movieId,
    owner: userId,
  }).exec();
};
```

```js
import {
  getMoviesService,
  getMovieByIdService,
  createMovieService,
  updateMovieByIdService,
  deleteMovieByIdService,
} from "../services/movies.js";
```

```js
const updatedMovie = await updateMovieByIdService(
  movieId,
  req.user._id,
  fieldsToSet,
);
```

```js
const deletedMovie = await deleteMovieByIdService(
  movieId,
  req.user._id,
);
```


## Router İstekleri Doğru Sırayla Denetlemeli

```js
import { authenticate } from "../middlewares/authenticate.js";
```

```js
router.get("/", getMovies);
router.get("/:movieId", getMovieById);

router.post("/", authenticate, validateBody(createMovieSchema), createMovie);
router.patch("/:movieId", authenticate, validateBody(updateMovieSchema), updateMovieById);
router.delete("/:movieId", authenticate, deleteMovieById);
```


## Ada ve Deniz ile Uygulayalım

```json
{
  "title": "Arrival",
  "releaseYear": 2016,
  "voteAverage": 7.9
}
```
