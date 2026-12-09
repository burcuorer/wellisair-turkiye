# CLAUDE.md — Wellisair Türkiye satış sitesi

Bu dosya her Claude Code oturumunun başında okunur. Buradaki kurallar sabittir.

## Proje
- Müşteri: Intrafarma (Wellisair ve Airtècnics Nuvohla ürünlerinin Türkiye distribütörü).
- Site: **wellisairturkiye.com**. Biyo-dekontaminasyon (hava + yüzey) ürünleri satan, sepetli bir e-ticaret sitesi.
- Ürünler: Wellisair WADU-02 · Nuvohla Room · Nuvohla Lift · Kartuş (tek alım + 3 ayda bir abonelik).
- Hedef kitle: ev kullanıcısı ve kurumlar (klinik, ofis, okul, veteriner, asansör). Bilinçli, öğrenmeye açık, kaliteyi anlayan biri. Ton öğretici, sakin ve kanıta dayalı olur; bağırmaz, abartmaz.
- Referanslar: wellisairpure.com (ABD resmi satış sitesi, içerik zenginliği) · airtecnics.com Nuvohla sayfaları (teknik dil) · Intrafarma sitesi (yapı ve sakin klinik estetik).

## İş akışı (değişmez)
1. Prototip: bu repoda saf HTML/CSS/JS → GitHub Pages: `https://burcuorer.github.io/wellisair-turkiye/`
2. Burcu ve müşteri onayı.
3. Sonra WordPress + WooCommerce'e taşınır (ayrı aşama, bu repoda değil).
- Her revizyon bir `briefs/BRIEF-NN.md` dosyasıyla gelir. Brief'te yazmayanı yapma; belirsizse sor.
- Her işin sonunda `KARARLAR.md`'ye "ne yaptık, neden" satırı ekle (müşteriye anlatılacak dil, kısa).
- Commit mesajları Türkçe ve açıklayıcı.

## Tasarım dili
- Açık tonlu, havadar, minimal, klinik. Koyu tema YOK (Intrafarma'nın koyu header'ı burada kullanılmaz).
- Renk sistemi `css/tokens.css` içinde; renkleri koda gömme, hep değişkenle kullan.
  - `--cloud` #F0EEE9 → Pantone 2026 Yılın Rengi *Cloud Dancer* (11-4201). Ana zemin.
  - `--ice-50` #F3F9FB · `--ice-100` #E3F1F6 · `--ice-200` #C9E4EE · `--ice-300` #A6D2E2 → buz mavisi alanlar, kartlar, gradyanlar.
  - `--air-600` #2C7A9B · `--air-700` #1F5F7A → buton, link, vurgu (beyaz/cloud üstünde AA kontrast sağlar).
  - `--ink-900` #10242E · `--ink-600` #4A5E68 → metin. Saf siyah kullanma.
  - Başarı/onay için yalnızca `--leaf` #3E8E7E (az kullan).
- Tipografi: başlıklar "Manrope" (600–700), metin "Inter" (400–500). Google Fonts, `display=swap`.
- Bol boşluk, 12–20px köşe yuvarlaklığı, çok yumuşak gölge. Cam (glass) efekti yalnızca hero üzerindeki küçük kartlarda.
- Türkçe başlıklarda Title Case kullanma; cümle düzeni ("Doğanın temizleme yöntemi").

## Performans ve erişilebilirlik (Intrafarma ile aynı)
- Videolar: `autoplay muted loop playsinline`, poster görseli zorunlu, `prefers-reduced-motion` açıksa video yerine poster.
- YouTube/Vimeo gömmeleri tıklanınca yüklenir (önce kapak görseli + oynat düğmesi).
- Görseller `loading="lazy"`, WebP tercih, genişlik/yükseklik verilir.
- Animasyonlar CSS + IntersectionObserver; ağır kütüphane yok. GSAP gerekirse önce sor.
- Klavye ile gezilebilir, odak halkası görünür, alt metinler Türkçe.
- Mobil öncelikli; 375 / 768 / 1280 / 1600 kırılımlarında kontrol et.

## İçerik ve iddia kuralları
- Sağlık/etki iddiaları test raporuna bağlı olmalı. Rapor bağlantısı yoksa metnin yanına görünür bir `[RAPOR]` etiketi koy (prototipte kalır, yayında kalkar).
- ABD sitesindeki iddiaları birebir çevirme (ör. "evler için onaylı tek cihaz", CARB değerleri, 1.000 sq ft). Kullanılacak doğrulanmış rakamlar:
  - Ozon < 0,05 ppm · H₂O₂ < 1 ppm (bağımsız test, Airtècnics) [RAPOR]
  - 3,6 W tüketim · 30 dB altı ses
  - Kartuş ömrü ~3 ay · filtre yok
  - %99,9'a varan azalma (laboratuvar koşulları) [RAPOR]
- "Virüsü öldürür / hastalığı önler" gibi tedavi iddiası yok. "Azaltır, parçalar, laboratuvar testlerinde" dili.
- Fiyatlar müşteri onayına kadar `₺ —` veya örnek fiyat + "örnek" etiketi.

## Görseller
- Distribütör izni var: Wellis ve Airtècnics görselleri/videoları kullanılabilir. Dosyaları Burcu `assets/` içine koyar; internetten kendin indirme.
- Dosya yoksa: `assets/placeholder/` altında aynı oranda, üzerinde ne geleceği yazan yer tutucu kullan (ör. "WADU-02 ön görünüş 4:5").

## Asla yapma
- Repoya şifre, erişim bilgisi, müşteri iletişim bilgisi, fiyat listesi PDF'i koyma (repo herkese açık).
- Brief dışı büyük yapı değişikliği yapma; önce plan yaz, onay bekle.
- Koyu tema, neon, agresif "SATIN AL" bombardımanı.
