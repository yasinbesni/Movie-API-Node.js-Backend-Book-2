import { authenticate } from "../middlewares/authenticate.js";
import { Router } from "express";
import {
  forgotPasswordController,
  resetPasswordController,
  sendVerificationController,
  verifyEmailController,
  registerUser,
  loginUser,
  logoutUser,
  loginUserWithToken,
  refreshSession,
} from "../controllers/auth.js";
import { validateBody } from "../middlewares/validateBody.js";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyEmailSchema,
  registerUserSchema,
  loginUserSchema,
} from "../validation/auth.js";

const router = Router();

router.post(
  "/register",
  validateBody(registerUserSchema, { convert: true }),
  registerUser,
);

router.post(
  "/login",
  validateBody(loginUserSchema, { convert: true }),
  loginUser,
);

router.post("/logout", logoutUser);

router.post(
  "/jwt/login",
  validateBody(loginUserSchema, { convert: true }),
  loginUserWithToken,
);

router.post("/refresh", refreshSession);

router.post(
  "/verify-email",
  validateBody(verifyEmailSchema),
  verifyEmailController,
);

router.post(
  "/forgot-password",
  validateBody(forgotPasswordSchema, { convert: true }),
  forgotPasswordController,
);
router.post(
  "/reset-password",
  validateBody(resetPasswordSchema),
  resetPasswordController,
);
router.post(
  "/send-verification-email",
  authenticate,
  sendVerificationController,
);

export default router;
