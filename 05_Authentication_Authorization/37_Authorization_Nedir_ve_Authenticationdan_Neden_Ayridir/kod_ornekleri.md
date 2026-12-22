# 37. Bölüm — Yetkilendirme (Authorization) Nedir ve Kimlik Doğrulamadan Neden Farklıdır?

Yönetim yoluna kimin erişebileceğini düşünün. Bu yol 38. bölümde eklenecek.

## İki Kullanıcı, Aynı İstek

```http
GET /admin/access-check
```


## Yetki Kararı Sadece Rol Değildir

```text
Yönetim alanına girme
→ rol kontrolü

Kişisel bir kaydı değiştirme
→ kaynak sahipliği kontrolü
```
