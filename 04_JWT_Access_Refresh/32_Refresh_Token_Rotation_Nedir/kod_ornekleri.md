# 32. Bölüm — Refresh Token Rotation (Yenileme Belirteci Döndürme) Nedir?

Yenileme sırasında iki çerezi de güncelleyin. Yeni şemayı denemek için test hesabınızla yeniden JWT girişi yapın.

## Tek Kullanımlık Yenileme Zincirini Kuralım

```text
R1 ──yenile──► R2 ──yenile──► R3
   R1 biter      R2 biter
```

## Modelde İki Yeni Bilgi

```js
familyId: {
  type: String,
  required: true,
  index: true,
},
usedAt: {
  type: Date,
  default: null,
},
```

## Yenileme Zincirinin İlk Kaydını Oluşturalım

```js
import { randomUUID } from "node:crypto";

export const issueRefreshToken = async (
  userId,
  familyId = randomUUID(),
) => {
  const rawToken = createRefreshToken();

  await RefreshToken.create({
    userId,
    familyId,
    tokenHash: hashToken(rawToken),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return rawToken;
};
```

## İki İstek Aynı Belirteci Kullanırsa

```js
export const rotateRefreshToken = async (rawToken) => {
  const tokenHash = hashToken(rawToken);
  const previous = await RefreshToken.findOneAndUpdate(
    {
      tokenHash,
      usedAt: null,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    },
    { $set: { usedAt: new Date() } },
    { returnDocument: "before" },
  );

  if (!previous) {
    throwUnauthorized();
  }

  const user = await User.findById(previous.userId);
  if (!user) {
    throwUnauthorized();
  }

  const refreshToken = await issueRefreshToken(
    user._id,
    previous.familyId,
  );

  return {
    accessToken: createAccessToken(user._id.toString()),
    refreshToken,
    user,
  };
};
```

## Controller İki Çerezi Değiştirsin

```js
export const refreshSession = async (req, res) => {
  const rawToken = req.cookies?.refreshToken;
  if (!rawToken) {
    const error = new Error("Oturum yenilenemedi.");
    error.status = 401;
    throw error;
  }

  const { accessToken, refreshToken, user } =
    await authService.rotateRefreshToken(rawToken);

  setAuthCookies(res, accessToken, refreshToken);
  res.status(200).json({ data: toPublicUser(user) });
};
```
