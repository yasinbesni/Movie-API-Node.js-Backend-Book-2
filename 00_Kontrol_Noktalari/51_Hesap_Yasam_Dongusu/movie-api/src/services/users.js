import mongoose from "mongoose";
import { User } from "../db/models/user.js";
import { RefreshToken } from "../db/models/refreshToken.js";
import { AccountToken } from "../db/models/accountToken.js";

export const disableAccount = async (userId) => {
  await mongoose.connection.transaction(async (session) => {
    const now = new Date();
    const result = await User.updateOne(
      { _id: userId, isActive: { $ne: false } },
      {
        $set: { isActive: false, deactivatedAt: now },
        $inc: { authVersion: 1 },
      },
      { session },
    );
    if (!result.matchedCount) {
      const error = new Error("Etkin hesap bulunamadı.");
      error.status = 401;
      throw error;
    }
    await RefreshToken.updateMany(
      { userId, revokedAt: null },
      { $set: { revokedAt: now } },
      { session },
    );
    await AccountToken.updateMany(
      { userId, usedAt: null },
      { $set: { usedAt: now } },
      { session },
    );
  });
};
