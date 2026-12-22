# 61. bölüm — Örnekler

70. bölümün code/movie-api klasöründe npm ci ile kurulum yapın. Örnekler finalde hazırdır. Komut `node --test test/health.test.js`.

## 1. Bu bölümden itibaren hangi projeyi açacağız?

```bash
npm ci
node --test test/health.test.js
```

## 2. İlk testi okuyalım

```js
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
```
