import test from "node:test";
import assert from "node:assert/strict";
import { startTestApp, newClient } from "./helpers/testApp.js";

test("Ada kayıt olur, giriş yapar ve çıkıştan sonra hesabına erişemez", async (t) => {
  const app = await startTestApp(t);
  const { agent, post } = await newClient(app);
  const email = "ada@example.com";
  const password = "yalnizca-yerel-deneme-2026";
  const account = { name: "Ada", email, password };

  const created = await post("/auth/register", account).expect(201);
  assert.equal(created.body.data.email, email);
  assert.equal(Object.hasOwn(created.body.data, "passwordHash"), false);
  await post("/auth/register", account).expect(409);
  await agent.get("/users/me").expect(401);

  await post("/auth/jwt/login", { email, password }).expect(200);
  const profile = await agent.get("/users/me").expect(200);
  assert.equal(profile.body.data.id, created.body.data.id);

  await post("/auth/logout").expect(204);
  await agent.get("/users/me").expect(401);
  await post("/auth/refresh").expect(401);
});
