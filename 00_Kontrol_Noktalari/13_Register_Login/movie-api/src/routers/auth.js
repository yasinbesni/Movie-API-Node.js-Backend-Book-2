import { Router } from "express";
import {
  registerUser,
  loginUser,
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

export default router;
