# Veri ve işletme bilgilerini güncelleme

## İşletme bilgileri

İşletme bilgileri, iletişim değerleri, ürünler ve site metinleri yönetim panelinden (`/yonetim`, bkz. [ADMIN.md](ADMIN.md)) düzenlenir ve hemen yayına girer. Başlangıç değerleri `src/lib/content/seed.ts` dosyasındadır; `src/lib/config.ts` yalnızca demo modu, site adresi, indeksleme ve `customProductionVerified` gibi ortam ayarlarını tutar. Görünür tam marka adı `fullName`, büyük harfli marka satırı `brandLabel` ve logo `logoPath` alanlarındadır. Telefon, e-posta, adres ve saat alanlarını yalnızca işletme tarafından doğrulanınca doldurun. WhatsApp numarası panelde uluslararası biçimde, ülke koduyla girilir; boş numara WhatsApp düğmesi oluşturmaz. `.env.example` dosyasını `.env.local` olarak kopyalayın; `SITE_URL` gerçek HTTPS adresidir.

Arama motoru erişimi demo modundan ayrıdır ve kullanıcının isteğiyle 13 Eylül 2026 tarihinde açıldı. `SITE_URL` boşsa Vercel'in `VERCEL_PROJECT_PRODUCTION_URL` değeri kullanılır. `indexable` yalnızca site adresi bilindiğinde, Vercel'de production ortamında ve `ALLOW_INDEXING=false` verilmediğinde açılır; bu durumda robots izin verir, sitemap sayfa ve ürün adreslerini listeler, sayfalar `index,follow` olur. Kullanıcının isteğiyle robots hiçbir yolu engellemez; katalog, kategori, 45°/90°, teklif, konsept galerisi, favoriler ve karşılaştırma sayfaları da indekslenebilir. Katalog sayfalarının canonical adresi yalnızca kategori ve 45°/90° seçeneğini içerir; arama, sıralama ve fiyat filtresi parametreleri bu adrese bağlanır. Yerel geliştirmede ve preview dağıtımlarında site `noindex` kalır.

Google'da görünen site adı kullanıcı isteğiyle 15 Eylül 2026 tarihinde `DSN Akvaryum` olarak ayarlandı. Ana sayfa başlığı yalnızca `name` değeridir, diğer sayfalar `Başlık | DSN Akvaryum` biçimini kullanır. Ana sayfada `WebSite` yapılandırılmış verisi (`name`, `alternateName`), tüm sayfalarda `og:site_name` ve Organization verisinde `alternateName` bulunur. Ana sayfa açıklaması slogan yerine işletme, konum ve ürün bilgisini içerir; sayfadaki hero sloganı değişmedi. Site adı ve site bağlantıları (sitelinks) Google tarafından otomatik belirlenir, garanti edilemez.

Doğrulanmış iletişim değerleri `phone: "0545 389 71 47"`, `phoneHref: "tel:+905453897147"`, `whatsapp: "+905453897147"`, `address: "Mamak Hüseyin Gazi, Ekin, Su Sk. No:17, 06160 Mamak/Ankara"` ve `socialHandle: "Dursun.belgic"` olarak tutulur. Kullanıcı, telefon numarasının WhatsApp sipariş hattı olarak da kullanılacağını 13 Eylül 2026 tarihinde doğruladı. Ekranda yerel telefon biçimi gösterilir; arama bağlantısı ve Organization yapılandırılmış verisindeki `telephone`, `+905453897147` E.164 değerini kullanır. E-posta, alan adı ile sosyal hesabın platformu ve profil URL'si henüz doğrulanmamıştır.

Doğrulanmış işletme bilgisi: DSN Akvaryum, akvaryumlarını üretirken DIAMOND cam kullanır. Bu bilgi tek kaynak olarak `aquariumGlass` ayarında tutulur. Fiyat listesiyle sağlanan DSN akvaryum kayıtlarında `Cam` alanına uygulanır. Gelecekte eklenen gerçek veya üçüncü taraf ürünlerde bu alan ürün bazında ayrıca doğrulanmalıdır. Özel ölçü üretimi ayrıca doğrulanmadığı için `customProductionVerified` bağımsız olarak `false` kalır.

Akvaryum fiyatlarına arka fon ve zemin matının dahil olduğu bilgisi kullanıcı tarafından 13 Eylül 2026 tarihinde iletildi. Metin tek kaynak olarak `aquariumPriceIncludes` ayarında tutulur; akvaryum kartlarında, ürün detayındaki fiyat seçeneklerinde, akvaryum kataloğu girişinde ve akvaryum kayıtlarının açıklama ile paket içeriği alanlarında gösterilir.

Menü yapısı kullanıcı isteğiyle 13 Eylül 2026 tarihinde güncellendi: `Ultra Clear Akvaryumlar` başlığı altında tüm akvaryumlar, `45° Akvaryumlar` ve `90° Akvaryumlar`; `Teraryumlar` başlığı altında tüm teraryumlar ve `Paludaryumlar` yer alır. 45° ve 90° sayfaları `/urunler?kategori=akvaryumlar&secenek=45` biçimindedir; kartlar yalnızca seçilen seçeneğin fiyatını gösterir, fiyat filtresi ve sıralama bu fiyata göre çalışır. "Ultra Clear" menü ve kategori adıdır; doğrulanmış cam bilgisi `aquariumGlass` (DIAMOND cam) olarak kalır.

Hazır ölçü akvaryumların mevcut olduğu kullanıcı tarafından 13 Eylül 2026 tarihinde doğrulandı. Arayüz bu bilgiyi ana sayfa, üst duyuru alanı ve akvaryum kataloğunda gösterir; güncel ölçü ve stok doğrulaması WhatsApp görüşmesinde yapılır.

## Akvaryum fiyat listesi

Kullanıcının sağladığı 18.04.2026 tarihli fiyat listesindeki 14 ölçü, `src/lib/content/seed.ts` içindeki DSN akvaryum kayıtlarına aktarılmıştır. Kullanıcının 30.10.2026 tarihli talebiyle fiyatı bulunan tüm ürün seçenekleri %10 artırılmış ve arayüzdeki fiyat listesi tarihi bu güncelleme tarihine alınmıştır. Canlı veritabanında 18.04.2026 tarihiyle saklanan ürünler de okunurken aynı artışa yalnız bir kez taşınır; 30.10.2026 tarihli kayıtlar yeniden artırılmaz. Tutarlar TL olarak yorumlanıp uygulamada tam sayı kuruş saklanır. Kaynaktaki `90` ve `45` sütun başlıkları arayüzde `90°` ve `45°` olarak korunur; teknik karşılıkları doğrulanmış bir üretim iddiasına dönüştürülmez. Görünen brüt hacim, dış ölçülerin geometrik çarpımıdır. Stok, hazırlık süresi, cam kalınlığı, paket içeriği ve teslimat sağlanmadığı için bu alanlar bilgi alınmalı olarak kalır. Akvaryum görseli kategori düzeyindedir ve ölçüye özel fotoğraf olduğu iddia edilmez.

| Ölçü (cm)     |       90° |       45° |
| ------------- | --------: | --------: |
| 30 × 20 × 15  |  1.100 TL |  1.320 TL |
| 30 × 30 × 30  |  1.760 TL |  2.420 TL |
| 35 × 35 × 35  |  2.090 TL |  2.640 TL |
| 40 × 40 × 40  |  2.640 TL |  3.355 TL |
| 50 × 30 × 30  |  2.640 TL |  3.355 TL |
| 60 × 40 × 40  |  4.070 TL |  4.620 TL |
| 40 × 40 × 30  |  2.475 TL |  2.860 TL |
| 40 × 30 × 20  |  1.815 TL |  2.310 TL |
| 70 × 40 × 40  |  5.500 TL |  6.765 TL |
| 80 × 40 × 40  |  5.720 TL |  6.930 TL |
| 90 × 45 × 45  |  8.745 TL | 10.890 TL |
| 100 × 50 × 45 |  9.240 TL | 11.550 TL |
| 120 × 50 × 45 | 10.010 TL | 11.880 TL |
| 150 × 50 × 40 | 13.200 TL | 14.410 TL |

Yukarıdaki tablo 30.10.2026 güncellemesini gösterir. 08.12.2026 tarihinde 60 × 40 × 40 ve 120 × 50 × 45 cm kayıtları yeni fiyat ve cam kalınlığıyla güncellendi. 50 × 50 × 50, 180 × 60 × 60, 150 × 60 × 60 ve 150 × 50 × 50 cm ölçüleri eklendi. Son fiyatlar ve cam kalınlıkları `src/lib/content/seed.ts` dosyasındadır.

Fiyat ve ölçü kaynağı bulunan kayıtlar, ürün fotoğrafı ve stok bilgileri tamamlanmadığı için `isDemo: true` kalır. Fiyat listesinin güncelliği teklif öncesinde yeniden teyit edilmelidir.

## Teraryum ve paludaryum

`teraryumlar` ve `paludaryumlar` ayrı kategori kimlikleridir. Her kategoride tek bir tasarım ve bilgi talebi kaydı bulunur; ölçü, kapak, havalandırma, drenaj, su bölümü, cam tipi ve canlı uyumu WhatsApp görüşmesinde netleştirilir. Dikey/yatay, standart/geniş gibi onaylanmamış modeller üretilmez. Kullanıcının DIAMOND cam doğrulaması yalnız akvaryumlar için olduğundan bu özellik teraryum ve paludaryum kayıtlarına uygulanmaz. Kategori ve talep görselleri sırasıyla `/images/terrarium.webp` ve `/images/paludarium.webp` dosyalarını kullanır.

Ekipman kategorilerindeki kayıtlar model kataloğu değildir. Doğrulanmış marka, model, debi, güç, ölçü ve stok değeri verilmediği için yalnızca kategori bazlı WhatsApp bilgi talebi sunulur; kesin teknik değer gösterilmez.

`NEXT_PUBLIC_DEMO_MODE=true` yerel önizlemedir. Kapatmak için değer tam olarak `false` olmalıdır. Örnek ürünler kapatıldığında gizlenir; gerçek kayıtlar `src/data/products.json` dosyasından okunur. Gerçek veri eksikken demo modunu kapatmak içerik oluşturmaz.

## Ürün kaydı

`src/lib/catalog.ts` tipler, Zod şeması, Türkçe arama ve filtreleme fonksiyonlarını; `src/lib/repository.ts` veri erişimini ve ayrı demo ürünleri içerir. `src/data/products.json` şu anda boş bir dizidir. Veriler bileşenlerin içinde tutulmaz. Onaylı kayıtları bu diziye ekleyin; her kayıt `productSchema` ile doğrulanır.

Örnek alan yapısı (kopyalandığında hâlâ demo sayılır):

```json
{
  "id": "ornek-kayit",
  "slug": "ornek-kayit",
  "name": "Örnek kayıt",
  "categoryId": "akvaryumlar",
  "brand": "İşletmeden alınacak",
  "sku": "ORNEK-001",
  "gtin": null,
  "description": "Onaylı açıklama ile değiştirilecek örnek.",
  "images": ["/images/products.webp"],
  "imageAlt": "Temsili akvaryum görseli",
  "image": 0,
  "specifications": {
    "Cam": "DIAMOND cam",
    "Ölçü": "60 × 30 × 36 cm"
  },
  "variants": [],
  "price": null,
  "currency": "TRY",
  "stockStatus": "bilgi",
  "stockQuantity": null,
  "leadTime": null,
  "priceListDate": null,
  "deliveryType": "bilgi",
  "saleMode": "quote",
  "published": false,
  "isDemo": true,
  "addedAt": 0,
  "packageContents": "Doğrulanmalı."
}
```

Alan kuralları:

- Gerçek ürünlerde örnek metinleri, SKU ve görselleri değiştirin. İçerik onayından sonra `isDemo: false`, yayına alma kararıyla `published: true` kullanın. Demo kayıtlarını yalnızca işareti değiştirerek gerçek stoğa dönüştürmeyin.
- Fiyat **tam sayı kuruştur**: `325000` = 3.250 TL. Bilinmiyorsa `null`; sıfır ücretsiz demektir.
- Stok: `stokta`, `siparis`, `tukendi`, `bilgi`. Tükendi için adet `0` olmalıdır. Hazırlık süresi ayrı `leadTime` alanıdır.
- `priceListDate`, yalnızca kaynağı ve tarihi sağlanmış liste fiyatlarında `GG.AA.YYYY` olarak kullanılır; diğer ürünlerde `null` kalır. Akvaryum kartlarının iki fiyatlı görünümü bu açık kaynak alanına bağlıdır. Kaynağı sağlanmayan ekipman, teraryum ve paludaryum fiyatları `null` kalır ve WhatsApp üzerinden sorulur.
- Teslimat: `standart`, `ozel`, `magaza`, `bilgi`. Yöntem veya bedel doğrulanmadıysa `bilgi` kullanılır; ücretsiz yazılmaz.
- Kategoriler `catalog.ts` içinde tanımlıdır. Aynı kategoriden en fazla üç ürün karşılaştırılır.
- Varyant alanları: `id`, `name`, `sku`, `price`, `stockStatus`, `image`, `specifications`; isteğe bağlı `images` dizisi ana görsellerin yerine geçer. `image` alanı yalnızca demo kategori görselindeki 0–5 bölge indeksidir. Gerçek fotoğraflarda `images` dosya yolları kullanılır.
- Gerçek, izinli fotoğrafları `public/images/` içine koyun. `images` dizisindeki birden fazla görsel için küçük resimler ve klavye/dokunma düğmeleriyle galeri kullanılabilir. Varyantlara özgü gerçek fotoğraflar henüz sağlanmadığından demo aynı temsili kategori görselini kullanır.
- SKU, ürün kimliği ve slug benzersiz olmalıdır. GTIN yoksa `null` bırakın.

Ürün slug listesi derleme sırasında belirlenir. Ürün ekleyince `npm run build` gerekir; bilinmeyen slug gerçek HTTP 404 döner. Çok sık katalog güncellemesi gerekecekse aynı repository arayüzü kalıcı CMS/veritabanına bağlanmalıdır.

## İçerik ve proje yönetimi

Yönetilebilir rehberlerin başlangıç kayıtları `src/lib/content/seed.ts` dosyasındadır. Ankara'nın 25 ilçesi için ayrı yerel rehberler `src/lib/district-guides.ts`, sekiz ek akvaryum rehberi `src/lib/aquarium-guides.ts` ve Ankara odaklı 10 arama rehberi `src/lib/search-guides.ts` içinde kalıcı başlangıç içeriği olarak tutulur. Yönetim panelinden eklenen aynı adresli bir yazı varsa paneldeki sürüm kullanılır. Yazar veya tarih uydurulmaz. Galerinin başlangıç kayıtları `src/lib/content/seed.ts` içindeki açıkça işaretlenmiş konsept verisidir; gerçek projeler için başlık, tür, açıklama, görsel yolu ve yayın izni kaydı gereklidir. Mevcut konsept galerisini gerçek iş gibi yayımlamayın.

Teslimat/iade sözleşmesi ve başka hukuki politika metni üretilmedi. İşletmenin onaylı içerikleri gelmeden bu yollar menüye eklenmez.

## Yayın öncesi

`npm run release:check` demo modu, alan adı, iletişim kanalı, gerçek ürün ve demo görsel kontrolünü yapar. Bu sürümde eksik girdiler nedeniyle **bilerek başarısızdır**. Teknik derlemenin başarılı olması ticari yayına hazır olunduğu anlamına gelmez. Kontrol izin belgelerini veya işletme iddialarının doğruluğunu otomatik olarak doğrulayamaz.
