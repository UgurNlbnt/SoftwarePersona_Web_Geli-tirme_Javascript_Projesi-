<div align="center">
  <img src="src/logo.svg" width="56" alt="" />
  <h1>Sırada</h1>
  <p>Günlük görevlerini tek ekranda planla, bitirdiklerini işaretle ve sırada ne kaldığını gör.</p>
  <p><strong><a href="https://ugurnlbnt.github.io/SoftwarePersona_Web_Geli-tirme_Javascript_Projesi-/">Sırada’yı aç ↗</a></strong></p>
  <p><strong>React</strong> · JavaScript · Vite · CSS · LocalStorage</p>
  <p><a href="#kullanim">Kullanım</a> · <a href="#ekranlar">Ekran görüntüleri</a> · <a href="#kurulum">Kurulum</a> · <a href="#testler">Testler</a></p>
</div>

![Sırada ana ekranında altı görev, dört kategori ve tamamlanma oranı](screenshots/01_listeleme.png)

<a id="kullanim"></a>
## Nasıl kullanılır?

Diyelim ki projenin mobil görünümünü kontrol edeceksin. **Yeni görev** ile bir kayıt aç, adını yaz ve kategorisini seç. Sonradan tablet görünümünü de kontrol etmen gerekirse kalem simgesinden aynı görevi düzenleyebilirsin. Bitirdiğinde soldaki kutucuğu işaretle. Yanlışlıkla işaretlediysen tekrar tıklaman yeterli.

| İşlem | Uygulamada ne olur? |
| --- | --- |
| Ekleme | Yeni görev listenin başına gelir. Boş veya yalnızca boşluk içeren bir ad kabul edilmez. |
| Listeleme | Tüm görevleri görebilir, bekleyenleri veya tamamlananları seçebilirsin. Arama seçili liste içinde çalışır. |
| Güncelleme | Görev adı, kategori ve tamamlanma durumu değiştirilebilir. Aynı isimli görevler kimlikleriyle birbirinden ayrılır. |
| Silme | Çöp kutusuna tıklayınca silinecek görevin adı gösterilir. **Vazgeç** veya **Esc** ile işlem iptal edilir. |

İlerleme çubuğu tüm listeyi esas alır. Örneğin altı görevden ikisini bitirdiysen yalnızca tamamlananları görüntülediğinde de oran %33 kalır.

<a id="ekranlar"></a>
## Bir görevin baştan sona takibi

| 1 · Yeni görev | 2 · Ad ve kategori değişikliği |
| --- | --- |
| ![Görevi İş kategorisine ekleme](screenshots/02_ekleme.png) | ![Görevi düzenleyip Eğitim kategorisine taşıma](screenshots/03_guncelleme.png) |
| **3 · Tamamlandı olarak işaretleme** | **4 · Silmeden önce onay** |
| ![Tamamlanan görevin sayaca yansıması](screenshots/04_tamamlama.png) | ![Görevin adını gösteren silme onayı](screenshots/05_silme.png) |

<details>
<summary><strong>Arama, filtreler ve diğer görünümler</strong></summary>

| Boş başlık uyarısı | Ekleme sonrası liste |
| --- | --- |
| ![Başlık doğrulama](screenshots/06_dogrulama.png) | ![Yeni görev en üstte](screenshots/07_eklendi.png) |
| **Tamamlananlar** | **Görev adına göre arama** |
| ![Durum filtresi](screenshots/08_filtreleme.png) | ![Arama sonucu](screenshots/09_arama.png) |
| **Koyu tema** | **Boş liste** |
| ![Koyu görünüm](screenshots/10_koyu_tema.png) | ![Son görevi sildikten sonra](screenshots/12_bos_liste.png) |

<p align="center"><img src="screenshots/11_mobil.png" alt="Telefonda görev listesi" width="310" /></p>
</details>

## Görevler nerede tutuluyor?

İlk açılışta altı örnek görev var. Bunları düzenleyebilir veya silebilirsin. Son görevi de silersen uygulama boş listeyi kaydeder. Sayfayı yenilediğinde örnekler geri gelmez.

Görevler tarayıcının `localStorage` alanındaki `sirada.tasks.v1` anahtarında tutulur. Veriler başka bir cihazla eşitlenmez. Site verilerini temizlersen liste de silinir. Tarayıcı kaydı okuyamazsa eski veriyi korumak için kaydetmeyi durdurur ve ekranda bir uyarı gösterir.

<a id="kurulum"></a>
## Bilgisayarında çalıştır

Node.js 22 veya 24 ve npm kurulu olmalı. Terminalde aşağıdaki komutları çalıştır.

```bash
git clone https://github.com/UgurNlbnt/SoftwarePersona_Web_Geli-tirme_Javascript_Projesi-.git sirada
cd sirada
npm ci
npm run dev
```

Terminalde görünen yerel adresi tarayıcıda aç. Uygulama için API anahtarı, sunucu hesabı veya veritabanı kurulumu gerekmiyor.

| Dosya veya klasör | Görevi |
| --- | --- |
| [src/Pages](src/Pages) | Ana sayfa, ilerleme oranı, filtreler ve görev işlemleri |
| [src/Components](src/Components) | Görev satırı, form, silme onayı ve simgeler |
| [src/Interfaces/task.js](src/Interfaces/task.js) | JSDoc ile görev tipi, doğrulama, filtreleme ve tarayıcı kaydı |
| [src/style.css](src/style.css) | Masaüstü ve mobil yerleşim, açık ve koyu tema |
| [tests](tests) | Node.js ile çalışan birim testleri |
| [screenshots](screenshots) | Uygulamadan alınan 12 ekran görüntüsü |

<a id="testler"></a>
## Testler ve yayın

```bash
npm test
npm run build
npm run preview
```

Birim testleri başlık sınırlarını, aynı isimli görevlerin ayrı güncellenmesini, Türkçe aramayı, boş listenin korunmasını ve kayıt hatalarını kapsar.

Tarayıcıda kontrol etmek için bir görev ekle, adını değiştir, tamamlandı olarak işaretle ve sayfayı yenile. Görev **Tamamlanan** sekmesinde görünmeli. Silme penceresinde önce **Vazgeç** ile kaydın korunduğunu, ardından **Sil** ile kaldırıldığını kontrol et.

Üretim dosyaları `dist` klasöründe oluşur. GitHub Pages için [gh-pages](https://github.com/UgurNlbnt/SoftwarePersona_Web_Geli-tirme_Javascript_Projesi-/tree/gh-pages) dalının kök dizini kullanılır. Kaynak kod değiştiğinde yeni derleme çıktısı bu dala ayrıca aktarılmalıdır.

---

**Uğur Nalbant** · Software Persona Web Geliştirme ve JavaScript Projesi
