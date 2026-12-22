# Bölüm 16 — Kitaptaki örnekler

Aşağıdaki örnekler kitap metnindeki sırayla verilmiştir. Tam dosyalar varsa `code/` altında bulunur; geçici debug yolları yalnızca yerel test içindir.

## Örnek 1

```http
Cookie: sid=abc123
```

## Örnek 2

```text
ADA'NIN TARAYICISI              MOVIE API / OTURUM KAYDI

Cookie: sid=abc123   ────────►  abc123 kaydını ara
                                │
                                ├─ kayıt yok / süresi dolmuş → oturum geçersiz
                                │
                                └─ kayıt var → userId: 66f...
                                                ↓
                                             User kaydı: Ada
```

## Örnek 3

```text
Telefon      sid=A1 ────┐
                        ├──► Ada'nın kullanıcı hesabı
Bilgisayar   sid=B2 ────┘
```
