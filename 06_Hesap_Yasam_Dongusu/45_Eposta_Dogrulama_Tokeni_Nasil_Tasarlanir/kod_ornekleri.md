# Bölüm 45 — Kod örnekleri

## accountToken.js

```js
import mongoose from "mongoose";

const accountTokenSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["email_verify", "password_reset"],
      required: true,
      index: true,
    },
    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: true,
    },
    usedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

export const AccountToken =
  mongoose.models.AccountToken ||
  mongoose.model("AccountToken", accountTokenSchema);
```

## token.js dosyasına eklenecek fonksiyon

```js
export const createOpaqueToken = () =>
  randomBytes(32).toString("base64url");
```

## Yalnızca açıklama için, dosyaya eklemeyin

```js
const rawToken = createOpaqueToken();
const tokenHash = hashToken(rawToken);
```
