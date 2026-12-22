# 63. bölüm — Örnekler

İki bağımsız istemci aynı test veritabanını kullanır. Komut `node --test test/profiles.test.js`.

## 1. İki ayrı kullanıcı için iki ayrı istemci

```bash
node --test test/profiles.test.js
```

## 2. Yetki kontrolünü ve veri ayrımını birlikte okuyalım

```js
import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { startTestApp, newClient } from "./helpers/testApp.js";

test("Aynı uygulamada iki kişinin profil değişiklikleri ayrı kalır", async (t) => {
  const app = await startTestApp(t);
  const ada = await newClient(app);
  const deniz = await newClient(app);
  const password = "yerel-profil-denemesi-2026";
  for (const [client, name] of [[ada, "Ada"], [deniz, "Deniz"]]) {
    const email = name.toLowerCase() + "@example.com";
    await client.post("/auth/register", { name, email, password }).expect(201);
    await client.post("/auth/jwt/login", { email, password }).expect(200);
  }

  await request(app).get("/users/me").expect(401);
  await ada.agent.get("/admin/access-check").expect(403);
  await ada.agent.patch("/users/me")
    .set("X-CSRF-Token", ada.token)
    .send({ bio: "Bilim kurgu" }).expect(200);

  const first = await ada.agent.get("/users/me").expect(200);
  const second = await deniz.agent.get("/users/me").expect(200);
  assert.equal(first.body.data.bio, "Bilim kurgu");
  assert.equal(second.body.data.bio, "");
  assert.notEqual(first.body.data.id, second.body.data.id);
});
```
