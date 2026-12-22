# Kontrol noktası — 43. bölüm sonrası yetki ve sahiplik

35. bölümün Session/JWT uygulaması korunmuştur. 38. bölümde role kontrolü, 42. bölümde Movie sahibi, 43. bölümde kullanıcının kendi eklediği film kayıtları bu birleştirilmiş sürüme eklendi.

- `GET /movies` ve `GET /movies/:movieId` ortak film kataloğu olarak herkese açıktır.
- `POST /movies`, `PATCH /movies/:movieId` ve `DELETE /movies/:movieId` kimlik doğrulaması ister; değişiklik/silme Service sorguları `owner` filtresi uygular.
- `GET /users/me/movies` yalnız giriş yapan kullanıcının eklediği kayıtları listeler.
- `GET /admin/access-check` role tabanlı erişim kontrolünü gösterir.

**Önemli:** Sahiplik özelliği eklenmeden önce oluşturduğunuz film kayıtlarında `owner` alanı bulunmayabilir. Bu filmler katalogda listelenebilir. Güncelleme ve silme işlemleri için kaydın `owner` değeri oturum açan kullanıcının kimliğiyle eşleşmelidir.
