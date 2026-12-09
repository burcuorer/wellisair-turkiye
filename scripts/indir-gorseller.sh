#!/usr/bin/env bash
# Üretici görsel ve videolarını assets/ altına indirir.
# Kaynak: wellisairpure.com (Wellis USA) ve airtecnics.com (Avrupa üreticisi).
# Distribütör izni var (Intrafarma). Kullanım listesi: assets/KAYNAKLAR.md
# Çalıştırma: repo kökünde  bash scripts/indir-gorseller.sh
set -euo pipefail
cd "$(dirname "$0")/.."
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 Safari/605.1.15"
get() { mkdir -p "$(dirname "$2")"; [ -s "$2" ] && { echo "var: $2"; return; }; echo "indir: $2"; curl -fsSL -A "$UA" -o "$2" "$1" || echo "HATA: $1"; }

W="https://wellisairpure.com/cdn/shop/t/22/assets"
# --- Wellisair: hero / CGI sahneleri (yazısız) ---
get "$W/wellisair-slide1.webp" assets/wellisair/hero-urun-mavi.webp
get "$W/wellisair-slide2.webp" assets/wellisair/cgi-orman-hidroksil.webp
get "$W/wellisair-slide3.webp" assets/wellisair/cgi-salon-hidroksil.webp
get "$W/wellisair-slide4.webp" assets/wellisair/cgi-molekul-parcalama.webp
get "$W/wellisair-slide5.webp" assets/wellisair/mutfak.webp
get "$W/wellisair-slide6.webp" assets/wellisair/kartus-takma.webp
get "$W/wellisair-slide7.webp" assets/wellisair/aile-mutfak.webp
get "$W/wellisair-reviews-product-panel.webp" assets/wellisair/urun-mavi-zemin.webp
get "$W/wellisair-hepa-vs-hydroxyl-chart.webp" assets/wellisair/_ref-hepa-karsilastirma-ingilizce.webp
# Panel ışıkları (Türkçe etiketle yeniden kullanılacak)
for p in power-button voc-meter night-mode fan-light night-mode-light cartridge-soon cartridge-change; do
  get "$W/wellisair-panel-$p.webp" "assets/wellisair/panel/$p.webp"
done

# --- Wellisair: videolar (1080p mp4) ---
V="https://wellisairpure.com/cdn/shop/videos/c/vp"
get "$V/4faaa59afa214f27b67879bb2bbc8495/4faaa59afa214f27b67879bb2bbc8495.HD-1080p-4.8Mbps-103217364.mp4" assets/video/hepa-vs-wellisair.mp4
get "$V/08af7e1ad2e5414ab9504ac45093d229/08af7e1ad2e5414ab9504ac45093d229.HD-1080p-7.2Mbps-103217362.mp4" assets/video/kuf.mp4
get "$V/bcf3eba80b354c9abcb5439b68b60989/bcf3eba80b354c9abcb5439b68b60989.HD-1080p-7.2Mbps-103217363.mp4" assets/video/yeni-ev.mp4
get "$V/7a5b29b1bc054b94990f61b0bc783067/7a5b29b1bc054b94990f61b0bc783067.HD-1080p-3.3Mbps-103217365.mp4" assets/video/yurt-odasi.mp4
get "$V/2e1d1c6642cc44d3a7d3727655acc2b6/2e1d1c6642cc44d3a7d3727655acc2b6.HD-1080p-4.8Mbps-103217366.mp4" assets/video/evcil-hayvan.mp4

# --- Airtècnics: ürün fotoğrafları (tam boy) ---
A="https://www.airtecnics.com/media"
for i in 1 2 3 4 5; do get "$A/$((9075+i))/wellisair-$i.jpg" "assets/wellisair/airtecnics-$i.jpg"; done
for i in 1 2 3 4 5; do get "$A/$((11925+i))/nuvohla-room-$i.jpg" "assets/nuvohla-room/$i.jpg"; done
for i in 1 2 3 4; do get "$A/$((11930+i))/nuvohla-lift-$i.jpg" "assets/nuvohla-lift/$i.jpg"; done
get "$A/11935/NUVOHLA-ROOM.svg" assets/nuvohla-room/olculer.svg
get "$A/11936/NUVOHLA-LIFT.svg" assets/nuvohla-lift/olculer.svg
get "https://www.airtecnics.com/download/file/10335/Nuvohla%20Room/Lift%20%20-%20Catalogue" assets/belgeler/nuvohla-katalog.pdf

echo "Bitti. Boş/HATA satırı varsa assets/KAYNAKLAR.md'ye not düş."
