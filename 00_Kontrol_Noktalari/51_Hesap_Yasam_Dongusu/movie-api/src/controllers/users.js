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
