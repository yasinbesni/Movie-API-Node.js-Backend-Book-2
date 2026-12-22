import { uploadAvatar } from "../middlewares/uploadAvatar.js";
import { validateBody } from "../middlewares/validateBody.js";
import {
  updateProfileSchema,
  requestEmailChangeSchema,
  confirmEmailChangeSchema,
} from "../validation/users.js";
import { getMyMovies } from "../controllers/movies.js";
import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import {
  getCurrentUser,
  updateAvatar,
  disableCurrentUser,
  updateCurrentUser,
  requestEmailChangeController,
  confirmEmailChangeController,
} from "../controllers/users.js";

const router = Router();
router.get("/me", authenticate, getCurrentUser);

router.get("/me/movies", authenticate, getMyMovies);

router.delete("/me", authenticate, disableCurrentUser);

router.patch(
  "/me",
  authenticate,
  validateBody(updateProfileSchema, { convert: true }),
  updateCurrentUser,
);

router.post(
  "/me/email-change",
  authenticate,
  validateBody(requestEmailChangeSchema, { convert: true }),
  requestEmailChangeController,
);

router.post(
  "/me/email-change/confirm",
  authenticate,
  validateBody(confirmEmailChangeSchema),
  confirmEmailChangeController,
);

router.post(
  "/me/avatar",
  authenticate,
  uploadAvatar,
  updateAvatar,
);

export default router;
