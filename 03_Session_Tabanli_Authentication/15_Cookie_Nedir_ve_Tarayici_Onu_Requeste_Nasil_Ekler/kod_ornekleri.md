# Bölüm 15 — Kitaptaki örnekler

Aşağıdaki örnekler kitap metnindeki sırayla verilmiştir. Tam dosyalar varsa `code/` altında bulunur; geçici debug yolları yalnızca yerel test içindir.

## Örnek 1

```http
Set-Cookie: sid=ornekOturumDegeri; Path=/; HttpOnly; SameSite=Lax
```

## Örnek 2

```http
Cookie: sid=ornekOturumDegeri
```

## Örnek 3

```text
Ada giriş yapar
  → Sunucu yanıtla Set-Cookie gönderir
  → Tarayıcı sid değerini saklar

Ada kişisel listesini açar
  → Tarayıcı uygun isteğe Cookie başlığını ekler
  → Sunucu sid değerinin geçerli bir oturum kaydı olup olmadığına bakar
```

## Örnek 4

```text
Sayfadaki JavaScript cookie değerini okuyamaz.

Tarayıcı uygun HTTP isteğine cookie'yi yine ekleyebilir.
```
