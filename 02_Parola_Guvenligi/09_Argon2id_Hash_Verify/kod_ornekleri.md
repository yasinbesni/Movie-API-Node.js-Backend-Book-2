# Bölüm 9 — Kitaptaki örnekler

Kod ve istek örnekleri kitaptaki sıradadır. Tam dosyalar için bu bölümün README dosyasına bakın; örnek istekleri kaynak dosyalarına kopyalamayın.

## 1. Argon2 Paketini Ekleyelim

```bash
npm install --save-exact argon2@0.45.2
```

`@0.45.2` kurulacak sürümü seçer. `--save-exact` (kısaca `-E`) bu sürümü `package.json` içindeki `dependencies` bölümüne `"argon2": "0.45.2"` olarak kaydeder.

## 2. Parolayla Çalışan Kodun Tek Bir Yeri Olsun

```text
src/utils/password.js
```

## 3. Parolayla Çalışan Kodun Tek Bir Yeri Olsun

```js
import argon2 from "argon2";

const HASH_OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
};

export const hashPassword = async (password) => {
  return argon2.hash(password, HASH_OPTIONS);
};

export const verifyPassword = async (passwordHash, password) => {
  return argon2.verify(passwordHash, password);
};
```

## 4. Aynı Parolayı İki Kez Hash'leyelim

```js
import {
  hashPassword,
  verifyPassword,
} from "../utils/password.js";

const password = "uzun-bir-deneme-parolasi";

const firstHash = await hashPassword(password);
const secondHash = await hashPassword(password);

console.log("Hash'ler eşit mi?", firstHash === secondHash);
console.log("Doğru parola:", await verifyPassword(firstHash, password));
console.log(
  "Yanlış parola:",
  await verifyPassword(firstHash, "yanlis-deneme-parolasi"),
);
```

## 5. Aynı Parolayı İki Kez Hash'leyelim

```bash
node src/scripts/tryPasswords.js
```

## 6. Aynı Parolayı İki Kez Hash'leyelim

```text
Hash'ler eşit mi? false
Doğru parola: true
Yanlış parola: false
```
