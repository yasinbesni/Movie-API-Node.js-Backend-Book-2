import * as filesService from "../services/files.js";
import { User } from "../db/models/user.js";
import * as usersService from "../services/users.js";
import { clearAuthCookies } from "../utils/authCookies.js";
import { toPublicUser } from "../utils/toPublicUser.js";

export const getCurrentUser = (req, res) => {
  res.status(200).json({ data: toPublicUser(req.user) });
};

export const disableCurrentUser = async (req, res, next) => {
  await usersService.disableAccount(req.user._id);
  clearAuthCookies(res);
  req.session.destroy((error) => {
    if (error) return next(error);
    return res.status(204).send();
  });
};

export const updateCurrentUser = async (req, res) => {
  const user = await usersService.updateMyProfile(
    req.user._id,
    req.body,
  );

  res.status(200).json({
    data: toPublicUser(user),
  });
};

export const requestEmailChangeController = async (req, res) => {
  await usersService.requestEmailChange(
    req.user._id,
    req.body.newEmail,
    req.body.password,
  );
  res.status(202).json({
    message: "Yeni adrese doğrulama kodu gönderilmesi istendi.",
  });
};

export const confirmEmailChangeController = async (req, res) => {
  await usersService.confirmEmailChange(req.user._id, req.body.token);
  clearAuthCookies(res);
  res.status(200).json({
    message: "E-posta adresi değiştirildi. Yeniden giriş yapın.",
  });
};

export const updateAvatar = async (req, res) => {
  if (!req.file) {
    const error = new Error("Avatar dosyası gerekli.");
    error.status = 400;
    throw error;
  }

  const avatarUrl = await filesService.saveAvatar({
    userId: req.user._id,
    buffer: req.file.buffer,
  });

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: { avatarUrl } },
    { returnDocument: "after" },
  );

  if (!user) {
    const error = new Error("Kullanıcı bulunamadı.");
    error.status = 404;
    throw error;
  }

  res.status(200).json({
    data: toPublicUser(user),
  });
};
