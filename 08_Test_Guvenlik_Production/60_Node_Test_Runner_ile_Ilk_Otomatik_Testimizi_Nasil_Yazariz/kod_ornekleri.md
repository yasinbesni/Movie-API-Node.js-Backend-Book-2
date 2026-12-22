# 60. bölüm — Örnekler

Dosyayı 58. bölüm projesinde test klasörüne ekleyin. Aynı dosya finalde hazırdır. Komut `node --test test/password.test.js`.

## 1. İlk Test Dosyası

```text
test/password.test.js
```

## 2. İlk Test Dosyası

```js
import test from "node:test";
import assert from "node:assert/strict";

import {
  hashPassword,
  verifyPassword,
} from "../src/utils/password.js";

test("hashlenen parola doğrulanabilir", async () => {
  const password = "uzun-bir-test-parolasi";

  const hash = await hashPassword(password);

  const result = await verifyPassword(
    hash,
    password,
  );

  assert.equal(result, true);
});
```

## 3. İlk Test Dosyası

```js
test("yanlış parola doğrulanmaz", async () => {
  const hash = await hashPassword(
    "dogru-parola-123",
  );

  const result = await verifyPassword(
    hash,
    "yanlis-parola-123",
  );

  assert.equal(result, false);
});
```

## 4. Testleri Çalıştırmak

```json
{
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js",
    "test": "node --test"
  }
}
```

## 5. Testleri Çalıştırmak

```bash
npm test
```

## 6. Testleri Çalıştırmak

```text
*.test.js
```

## 7. `assert` Ne Yapıyor?

```js
assert.equal(result, true);
```

## 8. `assert` Ne Yapıyor?

```js
assert.equal(actual, expected);
assert.deepEqual(actualObject, expectedObject);
assert.ok(value);
await assert.rejects(asyncFn);
```

## 9. İki testi bir başlıkta toplamak istersek

```js
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { hashPassword, verifyPassword } from "../src/utils/password.js";

describe("Parola doğrulama", () => {
  it("doğru parolayı kabul eder", async () => {
    const password = "yerel-test-parolasi";
    const hash = await hashPassword(password);
    assert.equal(await verifyPassword(hash, password), true);
  });
});
```

## 10. Testten Önce Hazırlık, Testten Sonra Temizlik

```js
before()
after()
beforeEach()
afterEach()
```

## 11. Testten Önce Hazırlık, Testten Sonra Temizlik

```js
import {
  before,
  after,
  beforeEach,
} from "node:test";
```

## 12. Tek Bir Fonksiyonun Testi Neyi Kanıtlar?

```text
POST /auth/login
↓
Joi
↓
service
↓
cookie
↓
Response
```
