# 68. bölüm — Örnekler

Dosyalar final uygulamasından alınmıştır. Denetim kayıtlarını test/api.test.js içindeki son senaryoyla birlikte inceleyin.

## 1. Uygulama Günlüğü ve Denetim Kaydı Farklı Soruları Yanıtlar

```text
Uygulama günlüğü → Sistem neden hata verdi?
Denetim kaydı    → Hangi önemli işlem, ne zaman ve hangi hesapta oldu?
```

## 2. Olayın adı

```js
export const AUDIT_EVENTS = Object.freeze({
  LOGIN_SUCCESS: "LOGIN_SUCCESS",
  LOGIN_FAILURE: "LOGIN_FAILURE",
  REFRESH_REJECTED: "REFRESH_REJECTED",
  LOGOUT: "LOGOUT",
  ACCOUNT_DISABLED: "ACCOUNT_DISABLED",
});
```

## 3. Kimin hangi kaydı etkilediği

```js
import mongoose from "mongoose";
import { AUDIT_EVENTS } from "../../constants/auditEvents.js";

const schema = new mongoose.Schema(
  {
    action: { type: String, required: true, enum: Object.values(AUDIT_EVENTS) },
    actorId: mongoose.Schema.Types.ObjectId,
    targetId: mongoose.Schema.Types.ObjectId,
    outcome: { type: String, required: true, enum: ["success", "rejected"] },
  },
  { timestamps: true },
);

export const AuditEvent =
  mongoose.models.AuditEvent || mongoose.model("AuditEvent", schema);
```

## 4. Kayda girecek alanlar

```js
import { AuditEvent } from "../db/models/auditEvent.js";

export const writeAuditEvent = ({ action, actorId, targetId, outcome }) =>
  AuditEvent.create({ action, actorId, targetId, outcome });
```

## 5. Bir işlemin ardından hangi kayıt kalıyor?

```js
await writeAuditEvent({
  action: AUDIT_EVENTS.ACCOUNT_DISABLED,
  actorId: userId,
  targetId: userId,
  outcome: "success",
});
```
