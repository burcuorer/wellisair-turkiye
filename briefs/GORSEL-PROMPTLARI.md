# Yerel yaşam görselleri · yapay zekâ promptları

Amaç: ABD evlerinin yerine Türkiye'de geçen, sitenin renk diliyle (Cloud Dancer zemin, buz mavisi, doğal ışık) uyumlu sahneler.
Her sahnede beyaz, dikdörtgen, ön üst kısmında koyu panel şeridi ve mavi ışık çizgisi olan bir hava cihazı var (Wellisair WADU-02 ya da duvara monte Nuvohla). Ürünün kendisini yapay zekâya çizdirme riskine karşı iki yol:
1. Sahneyi **cihazsız** üret, cihazı Photoshop/Blender'da gerçek ürün fotoğrafından (Drive › 01 Üretici orijinalleri › at-wellisair-1.jpg, room-1.jpg, lift-1.jpg) yerleştir. **Önerilen.**
2. Ürün fotoğrafını referans görsel olarak ver (image-to-image), sonra logo/panel ayrıntılarını kontrol et.

Ortak ek (her promptun sonuna): `photorealistic interior photography, soft natural daylight, airy and clean, color palette of warm white (#F0EEE9) and pale ice blue (#E3F1F6), subtle cool tones, shallow depth of field, 35mm lens, no text, no logos, no people looking at camera, 16:9`

Önemli (önceki deneyim): Aynı sohbette "aynı stil" demek mekânı da kilitliyor; her sahne için yeni sohbet aç, yalnızca ortak eki tekrar et.

## 1. Salon (hero sahne 3 ve "Ev")
`Modern Istanbul apartment living room, light oak parquet floor, off-white linen sofa, a small kilim rug with faded blue tones, large window with sheer curtains and a view of apartment blocks and a distant Bosphorus glimpse, a few indoor plants, tea glasses on a tray on the coffee table, empty clear space on the floor beside the sofa for a small appliance`

## 2. Çocuk odası
`Calm Turkish child's bedroom at dusk, white crib with soft blue knitted blanket, a plush toy, warm bedside lamp, nazar boncuğu hanging subtly near the window, pastel ice-blue wall, empty space on the dresser for a small white device`

## 3. Mutfak
`Bright modern Turkish kitchen, white cabinets with light wood countertop, steam rising softly from a copper cezve and a pot on the stove, fresh herbs and lemons, morning light, empty counter corner for a small appliance`

## 4. Klinik / muayenehane
`Clean minimalist dental or dermatology clinic examination room in Turkey, white and pale blue surfaces, treatment chair, frosted glass door, calm daylight, an empty white wall area at head height for a wall-mounted device`

## 5. Veteriner bekleme salonu
`Small modern veterinary clinic waiting area in Istanbul, light wood bench, a calm golden retriever lying on the floor, pet carrier on the bench, plants, pale ice-blue accent wall with empty space for a wall-mounted device`

## 6. Ofis / toplantı odası
`Small modern meeting room in an Istanbul office, glass walls, light wood table, laptops and notebooks, city view of Maslak towers through the window, soft daylight, empty sideboard for a small white device`

## 7. Asansör kabini
`Interior of a modern residential elevator cabin in Turkey, brushed stainless steel and light stone panels, soft LED ceiling light, mirror on the back wall, clean and quiet, the upper corner of the ceiling clearly visible for a small wall-mounted unit`

## Video (isteğe bağlı, ComfyUI / Wan image-to-video)
Salon görselinden 5–6 sn: `slow dolly-in towards the empty spot beside the sofa, curtains moving gently, dust particles in sunlight slowly fading away, calm`. Bu döngü hero'da "Evinizde" sahnesinin videosu olabilir (yazısız, 1–2 MB hedef).

## Teslim
Dosyaları Drive › Biyo-dekontaminasyon Satış Sitesi › Görseller ve videolar içine `03 Yerel sahneler` klasörüne koy. Adlar: `salon`, `cocuk-odasi`, `mutfak`, `klinik`, `veteriner`, `ofis`, `asansor` (PNG/JPG fark etmez; web için WebP'ye çevrilip `assets/tr/` altına alınacak).
