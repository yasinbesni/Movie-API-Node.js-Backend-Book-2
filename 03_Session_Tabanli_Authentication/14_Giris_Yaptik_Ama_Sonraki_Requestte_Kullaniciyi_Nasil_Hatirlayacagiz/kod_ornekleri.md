# Bölüm 14 — Kitaptaki örnekler

Aşağıdaki örnekler kitap metnindeki sırayla verilmiştir. Tam dosyalar varsa `code/` altında bulunur; geçici debug yolları yalnızca yerel test içindir.

## Örnek 1

```text
1. Ada → POST /auth/login → 200 OK (giriş başarılı)

2. Ada → kişisel listesini açmak için yeni bir istek → ?
```

## Örnek 2

```text
İLK İSTEK — GİRİŞ
Ada parolasını gönderir
        ↓
Movie API parolayı doğrular
        ↓
Sunucuda Ada'ya bağlı oturum kaydı oluşur
        ↓
Tarayıcıya bu kaydın kimliği verilir

İKİNCİ İSTEK — KİŞİSEL LİSTE
Tarayıcı oturum kimliğini geri gönderir
        ↓
Sunucu kimliğe karşılık gelen kaydı bulur
        ↓
Kaydın geçerliliğini ve erişim iznini kontrol eder
        ↓
Ada'nın kişisel verisi gösterilebilir
```

## Örnek 3

```text
Cookie  → tarayıcının taşıdığı bilgi (örneğimizde oturum kimliği)
Session → sunucunun yönettiği oturum kaydı
```
