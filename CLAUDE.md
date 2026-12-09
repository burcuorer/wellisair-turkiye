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

## Tasarım dili (BRIEF-02 ile güncellendi)
- Yön: **"Temiz biyo-teknoloji"** — modern, CGI ağırlıklı, **hafif cyberpunk**. Ürün bir laboratuvar cihazı gibi değil, geleceğin ev aleti gibi sunulur. Sakin ama teknolojik; neon bombardımanı yok.
- Ürün her zaman kahramandır: ilk ekranda büyük ürün görseli, fiyat ve sepete ekle.
- Zemin açık (Cloud Dancer + buz mavisi). Hikâyenin "laboratuvar" bölümü (nasıl çalışır) tek parça, bilinçli bir **derin lacivert sahne** olabilir; rastgele koyu bölüm serpiştirme.
- Renk sistemi `css/tokens.css` içinde; renkleri koda gömme, hep değişkenle kullan.
  - `--cloud` #F0EEE9 → Pantone 2026 *Cloud Dancer* (11-4201). Ana zemin.
  - `--ice-50` #F3F9FB · `--ice-100` #E3F1F6 · `--ice-200` #C9E4EE · `--ice-300` #A6D2E2 → buz mavisi.
  - `--deep-900` #071A26 · `--deep-800` #0C2636 → laboratuvar sahnesi zemini, footer. (Intrafarma lacivertine yakın)
  - `--air-600` #1F7FA6 → buton zemini (üstünde beyaz metin, 4,5:1) · `--air-700` #155F80 → açık zeminde link ve vurgu metni (Cloud Dancer üstünde 6:1). air-600 düz metin rengi olarak kullanılmaz.
  - `--glow` #5FE3F0 → yalnızca koyu zeminde ışıma, çizgi, veri etiketi. Açık zeminde metin rengi olarak KULLANMA (kontrast yetmez).
  - `--holo` → buz mavisi → camgöbeği → çok soluk lila gradyanı; yalnızca ince kenarlar ve vurgu çizgileri.
  - `--ink-900` #0E202A · `--ink-600` #4A5E68 → metin.
- Tipografi: başlıklar **"Space Grotesk"** (500–700, sıkı harf aralığı), metin **"Inter"** (400–500), veri/etiket **"JetBrains Mono"** (400, büyük harf, geniş aralık). Google Fonts, `display=swap`.
- Cyberpunk dokunuşları (az ve yerinde): ince HUD çizgileri ve köşe işaretleri, monospace ölçüm etiketleri ("O₃ < 0,05 ppm"), ürün etrafında ışıyan halka, parçacık alanı, hafif grain dokusu, cam paneller (1px iç kenar + iç gölge), tarama çizgisi hover efekti.
- Yasak kalıplar: her bölümde büyük harfli küçük etiket, üç eşit kart sırası, ikonlu altı kart ızgarası, hap buton + hayalet buton ikilisinin her yerde tekrarı, mor-mavi "AI gradyanı", boş düz bölümler.
- Türkçe başlıklarda Title Case yok; cümle düzeni.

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
- Distribütör izni var: Wellis ve Airtècnics görselleri/videoları kullanılır. Liste ve yerleri: `assets/KAYNAKLAR.md`.
- Dosyalar `scripts/indir-gorseller.sh` ile indirilir (bulut ortamı bu sitelere erişemeyebilir; Burcu'nun bilgisayarında çalıştırılıp repoya eklenir).
- Üzerinde İngilizce yazı olan görselleri kullanma; aynı içeriği Türkçe olarak kodla kur.
- Videolar web için sıkıştırılır (ffmpeg, libx264, crf ~27, faststart; hero döngüsü 2–4 MB).
- Dosya eksikse yer tutucu kullan ama yer tutucu metni asla başlığın arkasında görünmesin.

## Asla yapma
- Repoya şifre, erişim bilgisi, müşteri iletişim bilgisi, fiyat listesi PDF'i koyma (repo herkese açık).
- Brief dışı büyük yapı değişikliği yapma; önce plan yaz, onay bekle.
- Tamamen koyu tema, aşırı neon, agresif "SATIN AL" bombardımanı.
