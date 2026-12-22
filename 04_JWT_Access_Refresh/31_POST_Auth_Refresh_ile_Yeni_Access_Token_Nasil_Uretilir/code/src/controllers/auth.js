import { accessCookieOptions } from "../utils/authCookies.js";
import { createAccessToken } from "../utils/token.js";
import { setAuthCookies } from "../utils/authCookies.js";
import * as authService from "../services/auth.js";
import { toPublicUser } from "../utils/toPublicUser.js";
import { isProduction, sessionCookieName } from "../utils/sessionCookie.js";

export const registerUser = async (req, res) => {
  const user = await authService.registerUser(req.body);

  return res.status(201).json({
    message: "Kullanıcı oluşturuldu.",
    data: toPublicUser(user),
  });
};

export const loginUser = async (req, res, next) => {
  const user = await authService.loginUser(req.body);

  req.session.regenerate((error) => {
    if (error) {
      return next(error);
    }

    req.session.userId = user._id.toString();

    req.session.save((saveError) => {
      if (saveError) {
        return next(saveError);
      }

      return res.status(200).json({
        message: "Giriş başarılı.",
        data: toPublicUser(user),
      });
    });
  });
};

export const logoutUser = (req, res, next) => {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie(sessionCookieName, {
      path: "/",
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
    });

    return res.status(204).send();
  });
};

export const loginUserWithToken = async (req, res) => {
  const user = await authService.loginUser(req.body);

  const accessToken = createAccessToken(
    user._id.toString(),
  );
  const refreshToken = await authService.issueRefreshToken(
    user._id,
  );

  setAuthCookies(res, accessToken, refreshToken);

  res.status(200).json({
    message: "Giriş başarılı.",
    data: toPublicUser(user),
  });
};

export const refreshSession = async (req, res) => {
  const rawToken = req.cookies?.refreshToken;
  if (!rawToken) {
    const error = new Error("Oturum yenilenemedi.");
    error.status = 401;
    throw error;
  }

  const { accessToken, user } =
    await authService.refreshAccessToken(rawToken);

  res.cookie("accessToken", accessToken, accessCookieOptions);
  res.status(200).json({ data: toPublicUser(user) });
};
