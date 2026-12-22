import { randomBytes } from "node:crypto";
import mongoose from "mongoose";
import { MongoMemoryReplSet } from "mongodb-memory-server";
import request from "supertest";

export async function startTestApp(t) {
  const repl = await MongoMemoryReplSet.create({
    replSet: {
      count: 1,
      args: process.platform === "win32" ? [] : ["--nounixsocket"],
    },
    binary: { version: "7.0.14" },
  });
  t.after(async () => {
    try {
      await mongoose.disconnect();
    } finally {
      await repl.stop();
    }
  });

  const secret = () => randomBytes(48).toString("hex");
  Object.assign(process.env, {
    NODE_ENV: "test",
    MONGODB_URL: repl.getUri(),
    CORS_ORIGIN: "http://localhost:5173",
    APP_BASE_URL: "http://localhost:5173",
    SESSION_SECRET: secret(),
    JWT_ACCESS_SECRET: secret(),
    CSRF_SECRET: secret(),
    AVATAR_STORAGE: "local",
    SMTP_HOST: "",
    SMTP_PORT: "1025",
    SMTP_USER: "",
    SMTP_PASS: "",
    LOG_LEVEL: "silent",
    PORT: "3000",
    TRUST_PROXY: "0",
    RATE_LIMIT_LIMIT: "1000",
    RATE_LIMIT_WINDOW_MS: "60000",
  });
  await mongoose.connect(process.env.MONGODB_URL, { dbName: "movie_chapter_test" });
  const { app } = await import("../../src/server.js");
  await Promise.all(Object.values(mongoose.models).map(model => model.init()));
  return app;
}

export async function newClient(app) {
  const agent = request.agent(app);
  const response = await agent.get("/auth/csrf").expect(200);
  const token = response.body.csrfToken;
  const post = (path, body = {}) =>
    agent.post(path).set("X-CSRF-Token", token).send(body);
  return { agent, post, token };
}
