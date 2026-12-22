# 33. Bölüm — Çalınmış Yenileme Belirteci Tekrar Kullanılırsa Ne Yapmalıyız?

Aynı girişe bağlı yenileme kayıtlarının birlikte iptal edilmesini inceleyin.

## Ada R1'i Önce Kullanırsa

```text
Ada:       R1 ──► R2
Başka istek: R1 ──► daha önce kullanılmış
```

## Eski R1 Yüzünden R2'yi Nasıl İptal Ederiz?

```text
R1 yeniden sunuldu
        ↓
R1'in familyId değeri bulundu
        ↓
Aynı kimliğe bağlı yenileme kayıtları iptal edildi
        ↓
Bu kayıtlarla artık yeni access token alınamaz
```

## İptal İşlemini Koda Ekleyelim

```js
export const revokeTokenFamily = async (familyId) => {
  await RefreshToken.updateMany(
    { familyId, revokedAt: null },
    { $set: { revokedAt: new Date() } },
  );
};
```

```js
if (!previous) {
  const knownToken = await RefreshToken.findOne({ tokenHash });

  if (knownToken?.usedAt && !knownToken.revokedAt) {
    await revokeTokenFamily(knownToken.familyId);
    // Güvenlik olayını burada ham token olmadan kaydedebiliriz.
  }

  throwUnauthorized();
}
```
