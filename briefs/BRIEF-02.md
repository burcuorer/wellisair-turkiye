# BRIEF-02 — Ana sayfanın yeniden tasarımı

Önce `CLAUDE.md`'yi (tasarım dili güncellendi) ve `assets/KAYNAKLAR.md`'yi oku.

## Neden yeniden yapıyoruz
BRIEF-01 prototipi müşterinin ve Burcu'nun beklentisini karşılamadı:
- Ürün hiç görünmüyordu; e-ticaret sitesi ama ilk ekranda cihaz yoktu.
- Her yer yer tutucuydu; palet çok soluktu, tutunacak koyu bir renk yoktu.
- Hazır şablon kalıpları vardı (büyük harfli etiketler, eşit kart ızgaraları, akordeon).
- Wellisair'in kendi sitesinden alınan konu başlıkları doğruydu ama o sitenin görünüşü eski. İstenen: **modern, CGI ağırlıklı, hafif cyberpunk.**

**Bu bir yeniden yazımdır.** `index.html`, `css/main.css`, `js/main.js` baştan kurulabilir. Korunacaklar: `tokens.css` mantığı (değerler yeni), erişilebilirlik ve performans kuralları, sepet/abonelik/form davranışları, iddia dili ve RAPOR etiketleri.

## Ruh hali
Apple ürün sayfası netliği + Dyson'ın mühendislik anlatımı + çok hafif bir "Blade Runner laboratuvarı" ışığı. Açık, ferah, buz gibi temiz; ama ürün ve molekül sahnelerinde ışıyan, hologram hissi veren ince detaylar.

## Önce kur
- Fontlar: Space Grotesk, Inter, JetBrains Mono.
- Görseller `assets/` içinde değilse `scripts/indir-gorseller.sh` çalıştırmayı dene. Erişim yoksa dur, Burcu'ya söyle; o kendi bilgisayarında indirip repoya ekleyecek. Bu arada aynı dosya adlarıyla yer tutucu kullan.
- Videoları web için sıkıştır (CLAUDE.md).

## Bölümler (sırayla)

### 1. Duyuru şeridi
İnce şerit: "Türkiye distribütörü Intrafarma güvencesiyle · 2 yıl garanti (örnek) · 14 gün iade". Sağda kapatma.

### 2. Header
Açık, cam efektli, yapışkan. Logo solda. Menü: Wellisair · Nuvohla · Nasıl çalışır · Kullanım alanları · Kurumsal · Destek. Sağda arama, hesap, sepet. "Wellisair" ve "Nuvohla" üzerine gelince ürün görselli mega menü açılır (Intrafarma'daki mega menü mantığı: başlık tıklanınca sayfaya gider, üzerine gelince menü açılır, mobilde ayrı davranır).

### 3. Hero: ürün kahraman
- İki kolon. Sol: kısa başlık **"Havayı doğanın yöntemiyle temizler."** Altında tek cümle, fiyat (örnek), "Sepete ekle" ve metin bağlantısı "Nasıl çalışır →".
- Sağ: `wellisair/hero-urun-mavi.webp` büyük. Ürünün arkasında yavaş dönen ince ışık halkası (`--holo`), etrafında süzülen parçacıklar (canvas, düşük yoğunluk).
- Ürün çevresinde 3 HUD etiketi (monospace, ince çizgiyle ürüne bağlı): `30 dB ALTI` · `3,6 W` · `FİLTRE YOK`. Hafif hareketle belirir.
- Altta ince ilerleme çubuklu 3–4 sahnelik geçiş (Wellisair'in hero carousel'ı gibi, ama modern): ürün → orman (`cgi-orman`) → salon (`cgi-salon`) → kartuş. Otomatik ilerler, durdurulabilir, hareket azaltmada sabit.

### 4. "Doğanın yöntemi": açılış sahnesi
Tam genişlik `cgi-orman-hidroksil.webp`. Üstüne büyük tipografi: "Atmosfer her gün kendini temizler. Bunu yapan molekül hidroksil." Kaydırınca görsel hafifçe yakınlaşır (parallax/scale).

### 5. Laboratuvar sahnesi: nasıl çalışır (derin lacivert)
- Sayfanın tek koyu bölümü (`--deep-900`), grain dokusu, ince ızgara çizgileri.
- Solda sabit sahne: OH molekül animasyonu (BRIEF-01'deki fikir, ama ışıyan `--glow` çizgiler, bağ çizgileri, kirletici molekülün parçalanması). İsteğe bağlı olarak `cgi-molekul-parcalama.webp` arka planda düşük opaklıkta.
- Sağda 3 adım (Üret / Yayıl / Parçala). Kaydırdıkça değişir. **Boşluk olmayacak**: adımlar 50–60vh, sahne ortalı.
- Altta monospace veri satırı: `OH· ÖMRÜ: SANİYELER · KALINTI: H₂O + O₂ · O₃ < 0,05 PPM [RAPOR]`

### 6. Filtre ile hidroksil
- Solda `video/hepa-vs-wellisair.mp4` (tıklanınca oynar, kapak görselli; altyazı yoksa "İngilizce" notu).
- Sağda kısa, 4 satırlık karşılaştırma. Tablo değil: iki sütunlu, ince çizgili, HUD görünümlü liste.

### 7. Kanıt
Dört rakam, büyük ve monospace etiketli: `%99,9` · `< 0,05 ppm` · `3,6 W` · `90 gün`. Kartsız; ince dikey çizgilerle ayrılmış. "Test raporlarını inceleyin →". RAPOR etiketleri kalır.

### 8. Ürünler
- Üç eşit kart YOK. Asimetrik düzen: WADU-02 büyük (ev kullanıcısı ana hedef), yanında Room ve Lift daha küçük, üst üste.
- Her kartta gerçek ürün fotoğrafı, kime uygun, 3 kısa özellik, fiyat ya da "Teklif al".
- Fotoğrafa gelince ışık halkası ve ince tarama çizgisi efekti.

### 9. Paneli tanıyın
`wellisair/panel/*.webp` görselleriyle: ürünün ön paneli ortada, ışıklar etrafında Türkçe etiketlerle (Güç, VOC göstergesi, Gece modu, Fan, Kartuş yakında bitiyor, Kartuş değişmeli). Üzerine gelince ilgili ışık parlar. Bu, alıcıya "akıllı cihaz" hissini verir.

### 10. Kullanım alanları
İkon kartları YOK. Yatay kaydırmalı büyük fotoğraf şeridi: Ev (`mutfak`, `aile-mutfak`), Klinik (`nuvohla-room` fotoğrafı), Asansör (`nuvohla-lift` fotoğrafı), Ofis/okul, Evcil hayvan (`video/evcil-hayvan.mp4` kapak), Küf ve nem (`video/kuf.mp4` kapak). Her kartta 1 cümle + önerilen ürün.

### 11. Kartuş aboneliği
`kartus-takma.webp` ile. Tek alım/abonelik seçimi, "90 günde bir kapınızda", geri sayan döngü grafiği (dairesel, monospace gün sayısı).

### 12. Videolar
Yatay şerit: yeni ev, yurt odası, küf, evcil hayvan. Tıklanınca oynar (lightbox). İngilizce videolarda "Türkçe altyazı hazırlanıyor" notu.

### 13. Kurumsal
Açık zemin, solda Room/Lift fotoğrafı, sağda kısa teklif formu (BRIEF-01'deki alanlar).

### 14. SSS
Akordeon yerine iki kolon: solda soru listesi, sağda seçili sorunun cevabı (mobilde açılır liste). Aynı 6 soru.

### 15. Footer
Derin lacivert (`--deep-900`), laboratuvar sahnesiyle aynı dil. Bülten, kısa link grupları, yasal linkler, ödeme, "Wellisair Türkiye distribütörü Intrafarma".

## Hareket
- Lenis gibi kütüphane yok; CSS + IntersectionObserver + gerekirse küçük bir canvas.
- Belirme animasyonları kademeli, 600–800 ms, yumuşak.
- `prefers-reduced-motion`: carousel durur, parçacıklar kapanır, video yerine poster.

## Bitince
1. 375, 768, 1440 genişliklerde ekran görüntüsü al, kendin kontrol et: yer tutucu metni başlık arkasında görünmesin, yatay taşma olmasın, boş bölüm kalmasın.
2. `KARARLAR.md`'ye "BRIEF-02" başlığıyla müşteri diliyle neden-maddeleri ekle.
3. Canlı linki ver ve emin olmadığın noktaları listele.
