import { getMyMovies } from "../controllers/movies.js";
import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { getCurrentUser, disableCurrentUser } from "../controllers/users.js";

const router = Router();
router.get("/me", authenticate, getCurrentUser);

router.get("/me/movies", authenticate, getMyMovies);

router.delete("/me", authenticate, disableCurrentUser);

export default router;
