# Bölüm 18 — Kitaptaki örnekler

Aşağıdaki örnekler kitap metnindeki sırayla verilmiştir. Tam dosyalar varsa `code/` altında bulunur; geçici debug yolları yalnızca yerel test içindir.

## Örnek 1

```text
Node.js çalışırken:
  sid=A1 → Ada

Node.js yeniden başladığında:
  bellek boş
  sid=A1 → kayıt bulunamadı
```

## Örnek 2

```text
İlk istek:     Ada → Sunucu A → oturum var
Sonraki istek: Ada → Sunucu B → oturum yok
```
