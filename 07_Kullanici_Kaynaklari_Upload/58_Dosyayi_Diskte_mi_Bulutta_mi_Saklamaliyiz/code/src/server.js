import { avatarDirectory } from "./services/files.js";
import watchlistRouter from "./routers/watchlist.js";
import supportRouter from "./routers/support.js";
import adminRouter from "./routers/admin.js";
import usersRouter from "./routers/users.js";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import { openApiDocument } from "./docs/openapi.js";
import cors from "cors";
import express from "express";
import session from "express-session";
import MongoStore from "connect-mongo";
import helmet from "helmet";

import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { apiRateLimiter } from "./middlewares/rateLimiter.js";
import { requestLogger } from "./middlewares/requestLogger.js";
import moviesRouter from "./routers/movies.js";
import authRouter from "./routers/auth.js";
import { isProduction, sessionCookieName } from "./utils/sessionCookie.js";

export const app = express();

app.set("trust proxy", env.trustProxyHops);

app.use(requestLogger);
app.use(helmet());

app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true,
  }),
);

app.use(
  "/docs",
  helmet.contentSecurityPolicy({
    directives: {
      "upgrade-insecure-requests":
        app.get("env") === "development" ? null : [],
    },
  }),
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument),
);

app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
  });
});

app.use(apiRateLimiter);
app.use(express.json());
app.use(cookieParser());

app.use(
  session({
    name: sessionCookieName,
    secret: env.sessionSecret,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: env.mongodbUrl,
    }),
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 1000 * 60 * 60 * 8,
    },
  }),
);

app.use(
  "/uploads/avatars",
  express.static(avatarDirectory),
);

app.use("/movies", moviesRouter);
app.use("/auth", authRouter);
app.use("/users", usersRouter);
app.use("/admin", adminRouter);
app.use("/support", supportRouter);
app.use("/watchlist", watchlistRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "İstenen kaynak bulunamadı.",
  });
});

app.use(errorHandler);
