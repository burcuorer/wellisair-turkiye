# BRIEF-03 — "Odanı tara" ve yerel görseller

Önce `CLAUDE.md`'yi oku. Tasarım dili BRIEF-02 ile aynı.
Analiz: proje dokümanı `tasarim-analizi-02-yenilikci.md`. Burcu'nun seçimi: **C · Odanı tara** + **Türk mekânlarıyla yapay zekâ görselleri**.

## 1. Neden
Bilinçli alıcının ilk sorusu: "Benim odama kaç cihaz lazım, kaça mal olur?" Şu an cevap yok; ziyaretçi ya tahmin ediyor ya da çıkıp gidiyor. Bu araç hem kararı kolaylaştırır hem doğrudan sepete ya da teklife bağlar. Siteye ait, başka bir siteden kopyalanmış gibi durmayan bir etkileşim olur.

## 2. Yer
- Ana sayfada "Kullanım alanları" şeridinin hemen ardından, kendi bölümü olarak: `#odani-tara`.
- Hero'daki "Nasıl çalışır →" bağlantısının yanına ikinci metin bağlantısı: "Odama kaç cihaz? →".
- Header'da sepet ikonunun soluna küçük bir "Odanı tara" butonu (yalnızca masaüstü).

## 3. Akış (3 adım, tek ekran, sayfa yenilenmez)
Sol tarafta adımlar, sağ tarafta canlı "oda tarama" görseli.

**Adım 1 · Alan**
Kart seçimi (tek seçim): Ev · Çocuk odası · Ofis · Klinik / muayenehane · Veteriner · Asansör.
Asansör seçilirse 2. adım atlanır, sonuç doğrudan Nuvohla Lift + "Teklif al" olur.

**Adım 2 · Büyüklük**
- Kaydırıcı: 10–300 m² (adım 5). Yanında sayı girişi. Varsayılan 25 m².
- İsteğe bağlı oda sayısı (ev için): 1–6.

**Adım 3 · Kaynaklar** (çoklu seçim, isteğe bağlı)
Evcil hayvan · Sigara / duman · Nem ve küf · Yemek kokusu · Kalabalık / sık giriş-çıkış · Alerjiye hassas biri.
Not: Bu seçimler cihaz sayısını değiştirmez; sonuçtaki açıklama metnini ve "dikkat" notlarını değiştirir (ör. küf: "Görünür küfte önce kaynağın temizlenmesi gerekir; cihaz destekler." Bu ABD sitesindeki dürüst ifadeye paraleldir).

**Sonuç kartı**
- Önerilen ürün ve adet. Kural (prototip, müşteri onayına kadar `[ÖRNEK HESAP]` etiketi görünür):
  - Ev / çocuk odası / ofis: WADU-02, her 50 m² için 1 cihaz (yukarı yuvarla). Ev için oda sayısı daha büyükse oda sayısı kadar.
  - Klinik / veteriner: Nuvohla Room, her 40 m² için 1 cihaz.
  - Asansör: Nuvohla Lift, kabin başına 1, fiyat teklifle.
  - 3 cihaz ve üzeri, ya da Room/Lift: "Kurumsal teklif önerilir" vurgusu.
- Fiyat (örnek): cihaz toplamı + 1 yıllık kartuş maliyeti (abonelik indirimiyle). Mono veri satırı: `ALAN 45 m² · CİHAZ 1 · KARTUŞ/YIL 4 · TOPLAM ~23.760 ₺ (örnek)`.
- Butonlar: "Sepete ekle" (cihazlar + abonelik birlikte eklenir) · "Kurumsal teklif al" (formu bu değerlerle doldurup kurumsal bölüme kaydırır).
- Küçük not: "Hesap yaklaşık bir öneridir; alanınızı birlikte değerlendirelim."

## 4. Canlı görsel (bölümün imzası)
- Sağda üstten (izometrik değil, düz plan) bir oda çizimi: SVG, ince `--air-700` çizgiler, köşe işaretleri. Alan büyüdükçe oda dikdörtgeni orantılı büyür; mono ölçü etiketleri (`6,7 m × 6,7 m`).
- Cihaz adedi kadar cihaz simgesi odaya yerleşir; her birinden yayılan yumuşak dairesel "kapsama" halkası (`--holo` kenar, düşük opaklık). Halkalar odayı kaplayınca köşe etiketi `KAPSAMA ✓` olur.
- Kaynak seçimleri odada küçük, soluk simgeler olarak belirir (pati, duman, damla). Tarama çizgisi (scan) seçimler değiştiğinde bir kez odanın üstünden geçer.
- Koyu sahne değil; açık zemin üzerinde HUD dili. `prefers-reduced-motion` ise tarama ve halka animasyonu yok.

## 5. Erişilebilirlik ve davranış
- Tüm seçimler gerçek `input` (radio/checkbox/range) ve `label`; klavyeyle tamamen kullanılabilir.
- Sonuç kartı `aria-live="polite"`.
- Mobilde: görsel üstte küçük (yükseklik ~240px), adımlar altta; sonuç kartı alta yapışkan bir çubuk olarak özetlenir ("1 cihaz · ~23.760 ₺ · Gör").
- Seçimler URL hash'ine yazılır (`#odani-tara?alan=ev&m2=45&k=pet,kuf`) ki paylaşılabilsin.

## 6. Yerel görseller (yer tutucuyla başla)
Görseller Burcu tarafından yapay zekâ ile üretilecek (prompt listesi: `briefs/GORSEL-PROMPTLARI.md`). Gelene kadar mevcut görselleri kullan, dosya adlarını şimdiden şu şekilde bağla ki gelince sadece dosya değişsin:
- `assets/tr/salon.webp` → Kullanım alanları "Ev"
- `assets/tr/cocuk-odasi.webp` → "Çocuk odası"
- `assets/tr/klinik.webp` → "Klinik"
- `assets/tr/asansor.webp` → "Asansör"
- `assets/tr/ofis.webp` → "Ofis"
- `assets/tr/hero-salon.webp` → Hero sahne 3 ("Evinizde")
Dosyalar gelene kadar HTML'de mevcut üretici görselleri kalsın; her birinin yanına `<!-- TR: assets/tr/salon.webp -->` gibi bir yorum ekle ki dosyalar gelince yalnızca yol değişsin.

## 7. Bitince
- 375 / 768 / 1440 ekran görüntüsü; aracı en az 3 senaryoyla dene (ev 25 m², klinik 120 m² + evcil hayvan, asansör).
- `KARARLAR.md`'ye "BRIEF-03" başlığıyla neden-maddeleri.
- Emin olmadığın hesap kurallarını listele (müşteriye sorulacak).
