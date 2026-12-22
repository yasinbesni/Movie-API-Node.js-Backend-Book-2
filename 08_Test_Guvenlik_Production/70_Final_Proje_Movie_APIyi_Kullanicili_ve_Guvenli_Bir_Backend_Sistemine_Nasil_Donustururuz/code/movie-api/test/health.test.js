import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { startTestApp } from "./helpers/testApp.js";

test("Uygulama sağlık isteğine yanıt verir", async (t) => {
  const app = await startTestApp(t);
  const response = await request(app).get("/health");
  assert.equal(response.status, 200);
  assert.equal(response.body.status, "ok");
});
