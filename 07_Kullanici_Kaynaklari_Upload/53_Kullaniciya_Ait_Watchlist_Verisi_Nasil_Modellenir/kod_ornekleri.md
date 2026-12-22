# 53. bölüm — Uygulama adımları

`src/db/models/watchlistItem.js` dosyasını oluşturun.

```js
import mongoose from "mongoose";

const watchlistItemSchema = new mongoose.Schema(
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
  },
  { timestamps: true },
);

export const WatchlistItem =
  mongoose.models.WatchlistItem ||
  mongoose.model("WatchlistItem", watchlistItemSchema);
```

`ref: "Movie"` tek başına ilgili filmin veritabanında bulunduğunu doğrulamaz. Bu nedenle önce filmi arayacağız. `src/services/watchlist.js` dosyasını oluşturun.

```js
import { WatchlistItem } from "../db/models/watchlistItem.js";
import { Movie } from "../db/models/movie.js";

export const addToWatchlist = async (
  userId,
  movieId,
) => {
  const movieExists = await Movie.exists({
    _id: movieId,
  });

  if (!movieExists) {
    const error = new Error("Film bulunamadı.");
    error.status = 404;
    throw error;
  }

  return WatchlistItem.create({
    userId,
    movieId,
  });
};
```

Aynı servis dosyasına listeleme fonksiyonunu ekleyin.

```js
export const getMyWatchlist = async (
  userId,
  { page = 1, limit = 20 },
) => {
  const skip = (page - 1) * limit;

  const filter = { userId };

  const [items, total] = await Promise.all([
    WatchlistItem.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .populate("movieId", "title releaseYear"),
    WatchlistItem.countDocuments(filter),
  ]);

  return { items, total };
};
```

`src/services/watchlist.js` dosyasının sonuna aşağıdaki fonksiyonu ekleyin.

```js
export const removeFromWatchlist = async (
  userId,
  movieId,
) => {
  return WatchlistItem.findOneAndDelete({
    userId,
    movieId,
  });
};
```

Projenin ana klasöründe iki dosyanın sözdizimini kontrol edin.

```bash
node --check src/db/models/watchlistItem.js
node --check src/services/watchlist.js
```
