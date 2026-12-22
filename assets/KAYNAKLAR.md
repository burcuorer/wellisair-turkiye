# Görsel ve video kaynakları

Intrafarma, Wellisair ve Airtècnics ürünlerinin Türkiye distribütörüdür; üretici görsel ve videolarını kullanma izni vardır.
Dosyalar 09.12.2026'da tarayıcı üzerinden indirildi, web için işlendi ve bu klasöre kondu. (Bulut ve terminal ortamı bu sitelere erişemiyor; `scripts/indir-gorseller.sh` erişimi olan bir makinede çalışır.)

| Dosya | Kaynak | İşlem | Nerede |
|---|---|---|---|
| `wellisair/hero-urun-mavi.webp` | wellisairpure.com slide1 | Sağdaki İngilizce yazı ve buton kırpıldı | Hero |
| `wellisair/cgi-orman-hidroksil.webp` | slide2 | Soldaki yazı kutusu kırpıldı | Hero sahne 2, "Doğanın yöntemi" |
| `wellisair/cgi-salon-hidroksil.webp` | slide3 | Yazı ve buton kırpıldı | Hero sahne 3 |
| `wellisair/cgi-molekul-parcalama.webp` | slide4 | Yazı kırpıldı | Yedek (laboratuvar) |
| `wellisair/mutfak.webp`, `aile-mutfak.webp` | slide5, slide7 | Yazı ve buton kırpıldı | Kullanım alanları |
| `wellisair/kartus-takma.webp` | slide6 | Yazı kırpıldı | Hero sahne 4, abonelik, menü |
| `wellisair/urun-1..5.webp` | airtecnics.com | WebP | Ürün kartı, menü |
| `wellisair/wadu-urun.webp` (22.12.2026, Burcu: wellisair-urun-gorseli.webp; eski `wadu-3b.webp` kullanılmıyor), `nuvohla-room/room-3b.webp`, `nuvohla-lift/lift-3b.webp` | urun-1, room/1, lift/1 | Beyaz arka plan temizlendi (şeffaf WebP) | Laboratuvar 3B ürün, molekül sahnesi, ürün kartları |
| `video/hidroksil-film.mp4` (+ .webp poster) | Gemini/Veo ile üretildi, 10.12.2026 · parçalar Drive "04 Video" | 3 parça birleştirildi, 1280×720, sessiz, CRF 30 | Doğa bölümü arka plan filmi |
| `tr/salon, cocuk-odasi, mutfak, ofis, klinik, veteriner, asansor.webp` | Gemini ile üretildi (gerçek ürün görseli referans verildi), 09.12.2026 · orijinaller Drive "03 Yerel sahneler" | 1800 px WebP | Hero sahne 3, Kullanım alanları, Odanı tara · **yayın öncesi logo kontrolü; veteriner sahnesinde küçük İngilizce tabela var** |
| `nuvohla-room/1..5.webp`, `olculer.svg` | airtecnics.com | WebP | Ürün kartı, alanlar, kurumsal |
| `nuvohla-lift/1..4.webp`, `olculer.svg` | airtecnics.com | WebP | Ürün kartı, alanlar, menü |
| `video/lab-loop.mp4` + poster | wellisairpure.com "Dorm Room" 0–9,5 sn | Yazısız bölüm, köşe filigranları kırpıldı, kesintisiz döngü, 176 KB | Laboratuvar bandı |
| `video/*.mp4` + `*-kapak.jpg` | wellisairpure.com | 720p, CRF 28; kapaklar yazısız karelerden | Karşılaştırma, video şeridi |

## Kullanılmayanlar
- Müşteri yorum fotoğrafları (ABD'deki gerçek kişiler) ve kurucu videosu.
- İngilizce yazılı bilgi kartları, çevirme kartları ve panel görselleri; panel Türkçe olarak SVG ile yeniden çizildi.
- "Evler için onaylı tek patentli cihaz" gibi ABD'ye özgü iddialar.

## Not
Videoların içinde İngilizce ekran yazıları var (ör. "HEPA Filter", "Kills up to 99.9%"). Yayından önce Türkçe altyazı ya da üreticiden yazısız ham video istenmeli; "99.9%" iddiası RAPOR kuralına tabidir.
