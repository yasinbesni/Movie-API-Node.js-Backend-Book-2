# 34. Bölüm — Session (Oturum) mı JWT mi? İki Mimariyi Karşılaştıralım

İki giriş yöntemini karşılaştırın. Uygulama dosyalarınız 33. bölümdeki hâliyle kalır.

## Ada'nın Aynı Sorununa İki Ayrı Çözüm

```text
Oturum yöntemi:
çerez → oturum kimliği → sunucudaki oturum kaydı → kullanıcı

JWT + yenileme yöntemi:
erişim JWT'si → imza ve süre doğrulaması → kullanıcı kimliği
yenileme belirteci → veritabanındaki kayıt → yenileme / iptal
```
