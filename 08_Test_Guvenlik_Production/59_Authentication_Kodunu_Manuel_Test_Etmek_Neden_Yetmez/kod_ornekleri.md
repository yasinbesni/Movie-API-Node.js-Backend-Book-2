# 59. bölüm — Örnekler

58. bölümün projesinde gözlemlediğiniz sonuçları test beklentilerine dönüştürün.

## 1. Dosya Yüklemeyi Geliştirirken Giriş Neden Bozulabilir?

```text
access token yok
access token expired
access token invalid
User silinmiş
User inactive
authVersion değişmiş
normal user admin route'a gidiyor
owner başka kullanıcı
```

## 2. Authentication Kodu Özellikle Regresyona Hassastır

```text
cookie adı değişti
↓
her protected route 401
```

## 3. Authentication Kodu Özellikle Regresyona Hassastır

```text
role kontrolünde hata
↓
normal user admin işlemi yapabiliyor
```

## 4. Test Piramidini Basit Tutalım

```text
unit test
→ küçük fonksiyon

integration test
→ Express + middleware + database

end-to-end
→ gerçek deployment + frontend + dış servisler
```

## 5. E-posta ve dosya hizmetlerini nasıl sınayacağız?

```text
sendEmail()
saveAvatar()
```
