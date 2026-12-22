import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  loginUserWithToken,
} from "../controllers/auth.js";
import { validateBody } from "../middlewares/validateBody.js";
import {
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

export default router;
