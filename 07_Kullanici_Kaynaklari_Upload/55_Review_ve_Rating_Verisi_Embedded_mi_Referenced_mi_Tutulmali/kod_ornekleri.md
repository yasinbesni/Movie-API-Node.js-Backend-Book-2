# 55. bölüm — Örnekler

54. bölümün projesine ekleyin. Yorum için doğrulanmış bir hesap kullanın. İstatistikleri giriş yapmadan okuyabilirsiniz.

## 1. Bir film binlerce yorum alırsa

Bu örnek yalnızca karşılaştırma içindir. Mevcut film modelini değiştirmeyin.

```js
const movieSchema = new mongoose.Schema({
  title: String,
  reviews: [
    {
      userId: ObjectId,
      rating: Number,
      text: String,
    },
  ],
});
```

## 2. Ada ve Deniz’in kayıtları nasıl görünecek?

```js
import mongoose from "mongoose";
const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true,
      index: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    text: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },
  },
  { timestamps: true },
);
reviewSchema.index(
  { userId: 1, movieId: 1 },
  { unique: true },
);
export const Review = mongoose.models.Review || mongoose.model("Review", reviewSchema);
```

## 3. Puan ve yorumu kim gönderiyor?

Postman’de yöntem olarak **POST** seçin. *Interstellar* kaydının `_id` değerinin `65f1a2b3c4d5e6f789012345` olduğunu varsayalım. Movie API yerel olarak 3000 numaralı portta çalışıyorsa adres şöyle görünür.

```text
http://localhost:3000/movies/65f1a2b3c4d5e6f789012345/reviews
```

Deneme sırasında örnekteki kimliği kendi kataloğunuzdaki filmin `_id` değeriyle değiştirin. Bölüm sonundaki tabloda bu değerin yerini `{movieId}` ile göstereceğiz.

**Body → raw → JSON** seçeneğini açın. Postman bu seçimle `Content-Type` başlığını `application/json` olarak ayarlar. Gövdeye yalnızca aşağıdaki JSON’u yazın.

```json
{
  "rating": 9,
  "text": "Görsel anlatımı çok güçlüydü."
}
```

## 4. Puan ve yorumu kim gönderiyor?

```js
import Joi from "joi";

export const createReviewSchema = Joi.object({
  rating: Joi.number().integer().min(1).max(10).required(),
  text: Joi.string().trim().max(2000).allow("").default(""),
}).required();
```

## 5. Birinci yöntem: Puanları gerektiğinde hesaplamak

```js
import { Movie } from "../db/models/movie.js";
import mongoose from "mongoose";
import { Review } from "../db/models/review.js";

export const getMovieRatingStats = async (movieId) => {
  if (!mongoose.isObjectIdOrHexString(movieId)) {
    const error = new Error("Geçersiz film kimliği.");
    error.status = 400;
    throw error;
  }

  if (!(await Movie.exists({ _id: movieId }))) {
    const error = new Error("Film bulunamadı.");
    error.status = 404;
    throw error;
  }

  const [result] = await Review.aggregate([
    { $match: { movieId: new mongoose.Types.ObjectId(movieId) } },
    {
      $group: {
        _id: "$movieId",
        ratingAverage: { $avg: "$rating" },
        ratingCount: { $sum: 1 },
      },
    },
  ]);

  return result
    ? { ratingAverage: result.ratingAverage, ratingCount: result.ratingCount }
    : { ratingAverage: null, ratingCount: 0 };
};

export const createReview = async (userId, movieId, payload) => {
  if (!(await Movie.exists({ _id: movieId }))) {
    const error = new Error("Film bulunamadı.");
    error.status = 404;
    throw error;
  }
  return Review.create({
    userId,
    movieId,
    rating: payload.rating,
    text: payload.text,
  });
};
```

## 6. Birinci yöntem: Puanları gerektiğinde hesaplamak

```json
{
  "ratingAverage": 8,
  "ratingCount": 2
}
```

## 7. Ada Yalnızca Kendi Yorumunu Nasıl Değiştirir?

```js
return Review.findOneAndUpdate(
  { _id: reviewId, userId },
  { $set: changes },
  { returnDocument: "after", runValidators: true },
);
```

## 8. İki yolu film yönlendiricisine bağlayalım

```js
import mongoose from "mongoose";
import { createReview, getMovieRatingStats } from "../services/reviews.js";

export const validateMovieId = (req, res, next) => {
  if (mongoose.isObjectIdOrHexString(req.params.movieId)) return next();
  const error = new Error("Geçersiz film kimliği.");
  error.status = 400;
  return next(error);
};

export const postReview = async (req, res) => {
  const data = await createReview(req.user._id, req.params.movieId, req.body);
  res.status(201).json({ data });
};

export const ratingStats = async (req, res) => {
  const data = await getMovieRatingStats(req.params.movieId);
  res.status(200).json({ data });
};
```

## 9. İki yolu film yönlendiricisine bağlayalım

```js
import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { requireVerifiedEmail } from "../middlewares/requireVerifiedEmail.js";
import { validateBody } from "../middlewares/validateBody.js";
import { createReviewSchema } from "../validation/reviews.js";
import { postReview, ratingStats, validateMovieId } from "../controllers/reviews.js";
const router = Router({ mergeParams: true });
router.use(validateMovieId);
router.get("/stats", ratingStats);
router.post(
  "/",
  authenticate,
  requireVerifiedEmail,
  validateBody(createReviewSchema),
  postReview,
);
export default router;
```

## 10. İki yolu film yönlendiricisine bağlayalım

```js
import reviewsRouter from "./reviews.js";
```

## 11. İki yolu film yönlendiricisine bağlayalım

```js
router.use("/:movieId/reviews", reviewsRouter);
```
