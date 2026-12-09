# wellisair-turkiye

Wellisair Türkiye (wellisairturkiye.com) satış sitesinin HTML/CSS/JS prototipi. Distribütör: Intrafarma.

**Canlı önizleme:** https://burcuorer.github.io/wellisair-turkiye/

> Prototiptir. Fiyatlar örnektir, `[RAPOR]` etiketleri test raporu bağlantısı bekleyen iddiaları gösterir ve yayında kalkar. Sepet, formlar ve bülten sahte veriyle çalışır.

## Nasıl önizlenir

Derleme adımı yok. Repoyu indirip klasörde basit bir sunucu açmak yeterli:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini açın. (`index.html` dosyasını doğrudan açmak da çalışır.)

## Yapı

```
index.html
css/tokens.css      renk, font, boşluk değişkenleri
css/main.css        stiller
js/main.js          menü, sepet çekmecesi, animasyon tetikleyicileri
assets/placeholder/ yer tutucu görseller (gerçek görseller assets/ altına gelecek)
briefs/             revizyon brief'leri
KARARLAR.md         ne yaptık, neden
CLAUDE.md           proje kuralları
```
