# 23. Bölüm — Oturum Sistemi Çalışıyorsa Neden JWT Var?

22. bölümdeki oturum akışını JWT ile karşılaştırın. Mevcut uygulamayı koruyun.

## Kimlik Bilgisini Nereden Alıyoruz?

```text
Session: İstemci → sid → Sunucudaki oturum kaydı → userId
JWT:     İstemci → imzalı token → Doğrulama → sub (kullanıcı kimliği)
```
