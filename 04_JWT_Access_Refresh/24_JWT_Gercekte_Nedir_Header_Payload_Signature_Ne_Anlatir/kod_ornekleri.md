# 24. Bölüm — JWT (JSON Web Token) İçinde Ne Var? Başlık, Veri ve İmza

Örnek JWT bölümlerini inceleyin. JSON parçalarını uygulamaya eklemeyin.

## Ada'nın Gönderdiği JWT'ye Nasıl Güveniriz?

```text
header.payload.signature
```

## Başlık (Header): Hangi İmza Algoritması Belirtiliyor?

```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

## İçerik (Payload): Kimin İçin Düzenlendi?

```json
{
  "sub": "66f123...",
  "iat": 1760000000,
  "exp": 1760000900
}
```
