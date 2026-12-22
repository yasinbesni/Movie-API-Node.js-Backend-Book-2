import assert from "node:assert/strict";
import mongoose from "mongoose";
import { env } from "../src/config/env.js";
import { User } from "../src/db/models/user.js";
import { AccountToken } from "../src/db/models/accountToken.js";
import { hashPassword } from "../src/utils/password.js";
import { createOpaqueToken, hashToken } from "../src/utils/token.js";
import {
  issueEmailVerificationToken,
  verifyEmailToken,
} from "../src/services/accountTokens.js";

if (env.nodeEnv !== "development") {
  throw new Error("Bu deneme yalnızca geliştirme ortamında çalışır.");
}

const userId = new mongoose.Types.ObjectId();
const rejected = (value) =>
  assert.rejects(() => verifyEmailToken(value), { status: 400 });

try {
  await mongoose.connect(env.mongodbUrl, { dbName: "movie_verification_test" });
  await User.create({
    _id: userId,
    name: "Ada",
    email: `ada-${userId}@example.com`,
    passwordHash: await hashPassword(createOpaqueToken()),
  });
  try {
    const first = await issueEmailVerificationToken(userId);
    const second = await issueEmailVerificationToken(userId);
    await rejected(first);
    await AccountToken.updateOne(
      { userId, tokenHash: hashToken(second) },
      { $set: { expiresAt: new Date(0) } },
    );
    await rejected(second);
    const other = createOpaqueToken();
    await AccountToken.create({
      userId,
      type: "password_reset",
      tokenHash: hashToken(other),
      expiresAt: new Date(Date.now() + 60000),
    });
    await rejected(other);
    assert.equal((await User.findById(userId)).isEmailVerified, false);

    const valid = await issueEmailVerificationToken(userId);
    await verifyEmailToken(valid);
    assert.equal((await User.findById(userId)).isEmailVerified, true);
    await rejected(valid);
    console.log("E-posta doğrulama denemeleri başarılı.");
  } finally {
    await AccountToken.deleteMany({ userId });
    await User.deleteOne({ _id: userId });
  }
} finally {
  await mongoose.disconnect();
}
