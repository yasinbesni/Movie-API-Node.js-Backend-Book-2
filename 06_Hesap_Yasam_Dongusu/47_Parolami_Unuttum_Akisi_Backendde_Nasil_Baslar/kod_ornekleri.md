# 47. bölüm — Uygulama adımları

50. bölümde bağlayacağımız yolun nasıl kullanılacağını şimdiden görelim. Bu aşamada isteği göndermeyin.

```http
POST /auth/forgot-password
Content-Type: application/json

{ "email": "ada@example.com" }
```

Birisi başka birinin adresini de yazabilir. “Bu adrese ait hesap yok” dersek o kişinin uygulamaya üye olup olmadığını açıklamış oluruz. Bu nedenle biçimi geçerli bir adres geldiğinde normal akışta aynı `202 Accepted` yanıtını vereceğiz.

```json
{
  "message": "Adres uygunsa parola yenileme bağlantısı gönderilecektir."
}
```

`src/validation/auth.js` dosyasının sonuna aşağıdaki şemayı ekleyin. Dosyada `Joi` zaten var.

```js
export const forgotPasswordSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required(),
}).required();
```

`package.json` dosyasının bulunduğu klasörde `node` komutuyla etkileşimli konsolu açın. Aşağıdaki satırları sırayla çalıştırın.

```js
const { forgotPasswordSchema } = await import("./src/validation/auth.js");
forgotPasswordSchema.validate({ email: " Ada@Example.com " }, { convert: true }).value
forgotPasswordSchema.validate({ email: "ada" }).error !== undefined
```
