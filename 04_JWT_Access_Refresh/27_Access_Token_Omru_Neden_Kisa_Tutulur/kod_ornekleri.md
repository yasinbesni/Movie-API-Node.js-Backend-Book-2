# 27. Bölüm — Access Token (Erişim Belirteci) Ömrü Neden Kısa Tutulur?

26. bölümdeki `expiresIn` ayarını inceleyin. Aynı satırı ikinci kez eklemeyin.

## Geçerlilik Süresini Kısaltmak Neyi Değiştirir?

```text
Uzun süre geçerli belirteç
→ ele geçirilirse uzun risk süresi

Kısa süre geçerli belirteç
→ risk süresi daralır
```

## Neden 15 Dakika?

```js
expiresIn: "15m",
```

## Bir Deneme Yapalım

```text
Belirteç üretildi → geçerli
Süre doldu        → doğrulama reddedildi
```
