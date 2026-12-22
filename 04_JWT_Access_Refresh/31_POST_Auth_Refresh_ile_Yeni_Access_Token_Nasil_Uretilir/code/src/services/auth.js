import { RefreshToken } from "../db/models/refreshToken.js";
import {
  createAccessToken,
  createRefreshToken,
  hashToken,
} from "../utils/token.js";
import { User } from "../db/models/user.js";
import {
  hashPassword,
  verifyPassword,
} from "../utils/password.js";

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("Bu e-posta adresiyle bir hesap zaten var.");
    error.status = 409;
    throw error;
  }

  const passwordHash = await hashPassword(password);
  return User.create({ name, email, passwordHash });
};

const invalidCredentials = () => {
  const error = new Error("E-posta veya parola hatalı.");
  error.status = 401;
  return error;
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email })
    .select("+passwordHash");

  if (!user) {
    throw invalidCredentials();
  }

  const isPasswordValid = await verifyPassword(
    user.passwordHash,
    password,
  );

  if (!isPasswordValid) {
    throw invalidCredentials();
  }

  return user;
};

export const issueRefreshToken = async (userId) => {
  const rawToken = createRefreshToken();

  await RefreshToken.create({
    userId,
    tokenHash: hashToken(rawToken),
    expiresAt: new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000,
    ),
  });

  return rawToken;
};

const throwUnauthorized = () => {
  const error = new Error("Oturum yenilenemedi.");
  error.status = 401;
  throw error;
};

export const refreshAccessToken = async (rawToken) => {
  const tokenHash = hashToken(rawToken);

  const storedToken = await RefreshToken.findOne({ tokenHash });
  if (
    !storedToken ||
    storedToken.revokedAt ||
    storedToken.expiresAt <= new Date()
  ) {
    throwUnauthorized();
  }

  const user = await User.findById(storedToken.userId);
  if (!user) {
    throwUnauthorized();
  }

  return {
    accessToken: createAccessToken(user._id.toString()),
    user,
  };
};
