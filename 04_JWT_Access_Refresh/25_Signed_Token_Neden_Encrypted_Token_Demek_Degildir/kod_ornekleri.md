# 25. Bölüm — İmzalı Token (Belirteç) Neden Şifrelenmiş Token Değildir?

İmzalanan verinin kimler tarafından okunabildiğini inceleyin. Günlük örneğini çalıştırmayın.

## Ada'nın E-Postası Token'a Eklenirse Ne Olur?

```json
{
  "sub": "66f123...",
  "email": "ada@example.com"
}
```

## `HttpOnly` Kullanınca Token Her Yerden Gizlenir mi?

```js
// Sakıncalı örnek. Bu satırı uygulamanıza eklemeyin.
// console.log(req.cookies.accessToken);
```
