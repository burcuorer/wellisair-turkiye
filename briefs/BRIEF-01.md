# BRIEF-01 — Repo iskeleti + ana sayfa prototipi

Önce `CLAUDE.md`'yi oku. Bu brief yalnızca ana sayfayı kapsar. Ürün sayfası BRIEF-02'de gelecek.

## 0. İskelet
```
index.html
css/tokens.css      (renk, font, boşluk değişkenleri — CLAUDE.md'deki değerler)
css/main.css
js/main.js          (menü, sepet çekmecesi, animasyon tetikleyicileri)
assets/placeholder/ (yer tutucular)
briefs/             (bu dosya)
KARARLAR.md         (ne yaptık, neden — müşteri dili)
README.md           (canlı link + nasıl önizlenir)
```
GitHub Pages: Settings → Pages → Branch `main` / root. Bitince canlı linki README'ye yaz.

## 1. Header (açık, yapışkan)
- Sol: "Wellisair Türkiye" yazı logosu (yer tutucu; gerçek logo gelince değişecek). Altında küçük: "Distribütör: Intrafarma".
- Menü: Ürünler (açılır: Wellisair WADU-02 · Nuvohla Room · Nuvohla Lift · Kartuş ve abonelik · Karşılaştır) · Nasıl çalışır · Kullanım alanları · Kurumsal · Destek
- Sağ: arama ikonu, hesap ikonu, sepet ikonu (rozetle adet). Sepet tıklanınca sağdan çekmece açılır (sahte veri).
- Kaydırınca header incelir ve `--cloud` %85 + blur zemine geçer.
- Mobil: hamburger, tam ekran açık menü.

## 2. Ana sayfa bölümleri (sırayla)

### 2.1 Hero
- Arka plan: tam genişlik loop video yer tutucusu (`assets/placeholder/hero-loop.mp4` yoksa poster). Üzerinde `--cloud` → şeffaf yumuşak gradyan, metin okunur kalsın.
- Başlık: **"Havayı filtrelemiyoruz. Doğanın yaptığı gibi temizliyoruz."**
- Alt metin: "Wellisair, atmosferdeki doğal temizleyici olan hidroksil radikallerini evinizde üretir; havayı ve yüzeyleri filtresiz, sessizce arındırır."
- Butonlar: "Ürünleri incele" (dolu, `--air-600`) · "Nasıl çalışır?" (çerçeveli, aşağı kaydırır)
- Sağ altta 3 küçük cam kart: "Filtre yok" · "30 dB altı" · "3,6 W"

### 2.2 Neden önemli
- Büyük sayaç (görünce sayar): "Günde yaklaşık **8.000 litre** hava solunur." (kaynak notu küçük yazı, [RAPOR] gerekmez; genel bilgi olarak "yaklaşık")
- Yan metin: iç ortam havası, kapalı alan, koku, küf, VOC kısa paragraf. Sakin, korkutmayan dil.

### 2.3 Nasıl çalışır — kaydırmalı 3 adım (sayfanın yıldız bölümü)
- Sol: yapışkan (sticky) çizim alanı; sağ: 3 metin adımı. Kaydırdıkça adım değişir, çizim de değişir.
  1. **Üret** — Cihaz, kartuştaki doğal çözeltiden ve havadaki nemden hidroksil (OH) radikalleri üretir.
  2. **Yayıl** — OH molekülleri odaya yayılır; havada ve yüzeylerde dolaşır.
  3. **Parçala** — Mikroorganizmaların ve kötü kokuların yapısındaki hidrojeni koparır; geriye su buharı ve oksijen kalır. [RAPOR]
- Çizim: SVG ile basit, zarif molekül animasyonu (O ve H küreleri, buz mavisi tonlar, ince çizgiler). Adım 3'te bir "kirletici" şekil OH ile temas edip dağılır. Video değil, kod animasyonu. `prefers-reduced-motion` → statik 3 kare.

### 2.4 Filtre ile hidroksil — karşılaştırma
- İki sütunlu sade tablo: "Filtreli temizleyici" / "Wellisair (hidroksil)".
  Satırlar: Çalışma şekli (havayı içine çeker / havaya ve yüzeye gider) · Yüzeyler (etkilemez / etki eder [RAPOR]) · Filtre değişimi (gerekir / yok, 3 ayda kartuş) · Ses · Enerji (3,6 W).
- Rakip marka adı yazma.

### 2.5 Kanıt şeridi
- 4 büyük rakam yan yana (mobilde 2×2):
  `%99,9` azalma [RAPOR] · `< 0,05 ppm` ozon [RAPOR] · `3,6 W` · `3 ay` kartuş
- Altında: "Test raporlarını inceleyin" → `#raporlar` (şimdilik boş sayfa bağlantısı) + kısa not: "Tüm değerler bağımsız laboratuvar testlerine dayanır."

### 2.6 Ürünler
- 3 kart: Wellisair WADU-02 (ev ve ofis) · Nuvohla Room (klinik, oda) · Nuvohla Lift (asansör, küçük kapalı alan).
- Kartta: görsel yer tutucu (4:5), ad, tek satır kime uygun, 3 madde, fiyat "örnek", "Sepete ekle" + "İncele".
- Lift kartında sepet yerine "Teklif al" (kurumsal ürün).

### 2.7 Kullanım alanları
- 6 kart, üstüne gelince/dokununca çevrilir (flip): Ev · Klinik ve muayenehane · Veteriner · Ofis ve okul · Restoran ve otel · Asansör.
- Ön yüz: ikon + ad. Arka yüz: 2 cümle + önerilen ürün linki.

### 2.8 Kartuş aboneliği
- Sol: kartuş görseli yer tutucu. Sağ: "Kartuşunuz 3 ayda bir kapınızda." Tek alım / abonelik geçişi (toggle), abonelikte "örnek %10 indirim". Madde: istediğiniz zaman iptal · ücretsiz kargo (örnek).

### 2.9 Kurumsal
- `--ice-100` zemin. "Klinik, ofis ya da okulunuz için çoklu cihaz teklifi." Kısa form: Ad, kurum, alan (m²), cihaz adedi, telefon/e-posta, gönder (sahte, teşekkür mesajı gösterir).

### 2.10 Videolar
- 4 kapaklı video kartı (tıklayınca yükle): "Nasıl çalışır" · "Klinikte kullanım" · "Asansörde kullanım" · "Kartuş değişimi". Vimeo/YouTube linkleri sonra gelecek, şimdilik yer tutucu.

### 2.11 SSS
- Akordeon, 6 soru: Ozon üretir mi? · Çocuk ve evcil hayvan için uygun mu? · Kaç m²'ye yeter? · Kartuş ne zaman değişir? · Filtreli cihazla birlikte kullanılır mı? · Garanti ve iade süresi nedir? (cevaplar kısa, iddialar [RAPOR] kuralına uygun; garanti "2 yıl (örnek)", iade "14 gün")

### 2.12 Footer
- Bülten kaydı · Menü linkleri · Yasal: Mesafeli satış sözleşmesi, KVKK, Çerez politikası, İade koşulları (boş sayfa linkleri) · Ödeme logoları yer tutucu (iyzico, taksit) · "Wellisair Türkiye distribütörü Intrafarma" + Intrafarma sitesine link.

## 3. KARARLAR.md — ilk girişler (bu dilde yaz)
- **Renk:** Hava ve temizlik ürünü olduğu için koyu tema yerine buz mavisi ve Pantone'un 2026 rengi Cloud Dancer seçildi; ferahlık ve temizlik hissi verir, Intrafarma'nın klinik çizgisiyle uyumlu kalır.
- **Konum:** Ürün "bir başka hava temizleyici" değil, yeni bir kategori ("doğanın yöntemi") olarak anlatılıyor; filtreli rakiplerle fiyat savaşına girmemek için.
- **Nasıl çalışır animasyonu:** Hedef kitle öğrenmeye açık; teknolojiyi 3 adımda göstermek güveni ve satın alma kararını hızlandırır.
- **Kanıt şeridi:** Her rakam test raporuna bağlı; hem güven hem Reklam Kurulu uyumu için.
- **Ev için sepet, kurum için teklif:** İki farklı alıcı tek sitede, iki ayrı yol.
- **Kartuş aboneliği:** Tekrarlayan gelir ve müşterinin kartuş değişimini unutmaması.
- **Performans:** Videolar sessiz ve hafif, hareket hassasiyeti olanlara statik görünüm.

## 4. Bitince
- GitHub Pages linkini ver, 375 ve 1440 genişlikte ekran görüntüsü al.
- Brief'ten saptığın veya emin olmadığın her şeyi liste halinde yaz.
