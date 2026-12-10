/* Odanı tara — oda tipi, m² ve kaynaklara göre cihaz önerisi (BRIEF-03)
   Hesap kuralları ÖRNEKTİR; müşteri onayıyla değişecek (bkz. KURAL). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const form = $('#scanForm'); if (!form) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tl = n => new Intl.NumberFormat('tr-TR').format(Math.round(n)) + ' ₺';

  /* ---- Ürünler ve örnek kurallar ---- */
  const P = {
    wadu: { id: 'wadu', name: 'Wellisair WADU-02', price: 18900, cov: 50, img: 'assets/wellisair/urun-1.webp' },
    room: { id: 'room', name: 'Nuvohla Room', price: 24900, cov: 40, img: 'assets/nuvohla-room/1.webp' },
    lift: { id: 'lift', name: 'Nuvohla Lift', price: null, cov: null, img: 'assets/nuvohla-lift/1.webp' }
  };
  const CART = { price: 1350, perYear: 4 }; // abonelik fiyatı (örnek), 90 günde bir
  const KURAL = { ev: 'wadu', cocuk: 'wadu', ofis: 'wadu', klinik: 'room', veteriner: 'room', asansor: 'lift' };
  const NOT = {
    pet: 'Evcil hayvan: cihazı hayvanın en çok vakit geçirdiği alana yakın konumlandırın.',
    duman: 'Duman: cihaz kokuyu azaltır; düzenli havalandırmayı yine de sürdürün.',
    kuf: 'Nem ve küf: görünür küfte önce kaynağın temizlenmesi gerekir; cihaz bu süreci destekler.',
    yemek: 'Yemek kokusu: cihazı mutfağa açılan ortak alana yerleştirin.',
    kalabalik: 'Kalabalık alan: kapsama sınırdaysa bir cihaz daha eklemeyi değerlendirin.',
    hassas: 'Hassas biri varsa yattığı odada ayrı bir cihaz düşünebilirsiniz; sağlıkla ilgili konularda hekiminize danışın.'
  };

  const m2 = $('#m2'), m2n = $('#m2n'), rooms = $('#rooms'), cab = $('#cab');
  const state = { alan: 'ev', m2: 25, rooms: 1, cab: 1, k: [] };

  const read = () => {
    state.alan = form.alan.value;
    state.m2 = Math.min(300, Math.max(10, +m2.value || 25));
    state.k = $$('input[name="k"]:checked').map(i => i.value);
  };

  const calc = () => {
    const p = P[KURAL[state.alan]];
    if (p.id === 'lift') return { p, n: state.cab, quote: true };
    let n = Math.ceil(state.m2 / p.cov);
    if (state.alan === 'ev') n = Math.max(n, state.rooms);
    return { p, n, quote: p.id === 'room' || n >= 3 };
  };

  /* ---- Oda planı (SVG) ---- */
  const svg = $('#plan'), NS = 'http://www.w3.org/2000/svg';
  const el = (t, a = {}, parent = svg) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); parent.append(e); return e; };
  const SRC_PATHS = {
    pet: 'M-5 2a5 4 0 1 0 10 0a5 4 0 1 0-10 0M-7-4a2 2 0 1 0 0 .1M-2-7a2 2 0 1 0 0 .1M3-7a2 2 0 1 0 0 .1M8-4a2 2 0 1 0 0 .1',
    duman: 'M-6 6c4-3-3-6 1-9s-2-6 2-8M0 6c4-3-3-6 1-9s-2-6 2-8',
    kuf: 'M0-8C4-3 6 0 6 3a6 6 0 0 1-12 0C-6 0-4-3 0-8z',
    yemek: 'M-8-1h16v6a3 3 0 0 1-3 3h-10a3 3 0 0 1-3-3zM-10-1h20M-3-6c0-2 2-2 2-4M3-6c0-2 2-2 2-4',
    kalabalik: 'M-7 6a4 4 0 0 1 8 0M-3-1a2.5 2.5 0 1 0 0 .1M1 6a4 4 0 0 1 8 0M5-1a2.5 2.5 0 1 0 0 .1',
    hassas: 'M0-7a3 3 0 0 1 0 6a3 3 0 0 1 0-6M-7 0a3 3 0 0 1 6 0M1 0a3 3 0 0 1 6 0M0 1a3 3 0 0 1 0 6'
  };
  const SRC_POS = [[.22, .72], [.78, .22], [.7, .78], [.28, .25], [.5, .5], [.85, .55]];

  /* İzometrik 3B oda: x → sağ-arka, y → sol-ön, z → yukarı (metre) */
  const VW = 420, VH = 300, C = Math.cos(Math.PI / 6), H = .5;
  let sweep = 0;
  const draw = r => {
    cancelAnimationFrame(sweep);
    svg.innerHTML = '';
    const lift = r.p.id === 'lift';
    const w = lift ? 1.6 : Math.sqrt(state.m2 * 1.45), d = lift ? 1.4 : Math.sqrt(state.m2 / 1.45), Hh = lift ? 2.3 : 2.7;

    // ölçek: odayı kutuya sığdır; küçük alan biraz daha küçük görünsün
    const raw = (x, y, z) => [(x - y) * C, (x + y) * H - z];
    const cs = [[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0], [0, 0, Hh], [w, 0, Hh], [0, d, Hh]].map(p => raw(...p));
    const bx = [Math.min(...cs.map(p => p[0])), Math.max(...cs.map(p => p[0]))], by = [Math.min(...cs.map(p => p[1])), Math.max(...cs.map(p => p[1]))];
    const fit = Math.min((VW - 90) / (bx[1] - bx[0]), (VH - 70) / (by[1] - by[0]));
    const S = lift ? fit * .8 : Math.min(fit, fit * (.8 + .2 * Math.min(1, state.m2 / 100)));
    const ox = VW / 2 - (bx[0] + bx[1]) / 2 * S, oy = VH / 2 + 8 - (by[0] + by[1]) / 2 * S;
    const P = (x, y, z = 0) => { const [a, b] = raw(x, y, z); return [ox + a * S, oy + b * S]; };
    const pts = arr => arr.map(p => P(...p).map(v => v.toFixed(1)).join(',')).join(' ');

    /* tanımlar */
    const defs = el('defs');
    const grad = (id, stops, attrs = {}, tag = 'linearGradient') => { const g = el(tag, { id, ...attrs }, defs); stops.forEach(([o, c, a]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g)); };
    grad('gFloor', [[0, '#5FE3F0', .14], [1, '#5FE3F0', .02]], { x1: 0, y1: 0, x2: 1, y2: 1 });
    grad('gWall', [[0, '#5FE3F0', 0], [1, '#5FE3F0', .12]], { x1: 0, y1: 0, x2: 0, y2: 1 });
    grad('gDome', [[0, '#5FE3F0', .42], [.65, '#5FE3F0', .14], [1, '#5FE3F0', .03]], { cx: .5, cy: 1, r: 1 }, 'radialGradient');
    grad('gPool', [[0, '#5FE3F0', .45], [1, '#5FE3F0', 0]], {}, 'radialGradient');
    grad('gHaze', [[0, '#F2B14A', .32], [1, '#F2B14A', 0]], {}, 'radialGradient');
    grad('gSweep', [[0, '#5FE3F0', 0], [.6, '#5FE3F0', .22], [1, '#BFF7FC', .55]], { x1: 0, y1: 0, x2: 0, y2: 1 });
    const f = el('filter', { id: 'fGlow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
    el('feGaussianBlur', { stdDeviation: 2.2, result: 'b' }, f);
    const m = el('feMerge', {}, f); el('feMergeNode', { in: 'b' }, m); el('feMergeNode', { in: 'SourceGraphic' }, m);
    // odanın hacmi (görünür silüet) — kapsama bununla kırpılır
    const clip = el('clipPath', { id: 'cRoom' }, defs);
    el('polygon', { points: pts([[0, 0, Hh], [w, 0, Hh], [w, 0, 0], [w, d, 0], [0, d, 0], [0, d, Hh]]) }, clip);
    const clipF = el('clipPath', { id: 'cFloor' }, defs);
    el('polygon', { points: pts([[0, 0], [w, 0], [w, d], [0, d]]) }, clipF);

    /* duvarlar ve zemin */
    el('polygon', { class: 'iso-wall', points: pts([[0, 0, 0], [0, d, 0], [0, d, Hh], [0, 0, Hh]]) });
    el('polygon', { class: 'iso-wall', points: pts([[0, 0, 0], [w, 0, 0], [w, 0, Hh], [0, 0, Hh]]) });
    el('polygon', { class: 'iso-floor', points: pts([[0, 0], [w, 0], [w, d], [0, d]]) });
    const grid = el('g', { class: 'iso-grid', 'clip-path': 'url(#cFloor)' });
    const stepM = lift ? .4 : w > 14 ? 2 : 1;
    for (let i = stepM; i < w; i += stepM) el('polyline', { points: pts([[i, 0], [i, d]]) }, grid);
    for (let j = stepM; j < d; j += stepM) el('polyline', { points: pts([[0, j], [w, j]]) }, grid);
    // duvar çizgileri: arka kenarlar dolu, ön dikmeler hayalet
    el('polyline', { class: 'iso-edge', points: pts([[0, d, Hh], [0, 0, Hh], [w, 0, Hh]]) });
    el('polyline', { class: 'iso-edge', points: pts([[0, 0, 0], [0, 0, Hh]]) });
    el('polyline', { class: 'iso-ghost', points: pts([[w, 0, 0], [w, 0, Hh]]) });
    el('polyline', { class: 'iso-ghost', points: pts([[0, d, 0], [0, d, Hh]]) });
    el('polygon', { class: 'iso-rim', points: pts([[0, 0], [w, 0], [w, d], [0, d]]) });

    /* ölçüler (ön kenarlar boyunca) */
    const fmt = v => v.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
    const dim = (a, b, txt, ang, off) => {
      const [x1, y1] = P(...a), [x2, y2] = P(...b), mx = (x1 + x2) / 2 + off[0], my = (y1 + y2) / 2 + off[1];
      el('line', { class: 'iso-dimline', x1: x1 + off[0] * .55, y1: y1 + off[1] * .55, x2: x2 + off[0] * .55, y2: y2 + off[1] * .55 });
      el('text', { class: 'iso-dim', x: mx, y: my, 'text-anchor': 'middle', transform: `rotate(${ang} ${mx} ${my})` }).textContent = txt;
    };
    dim([0, d, 0], [w, d, 0], fmt(w) + ' m', 30, [-8, 15]);
    dim([w, 0, 0], [w, d, 0], fmt(d) + ' m', -30, [8, 15]);

    /* kaynaklar: yerde turuncu sis + havada hologram rozet */
    const srcLayer = el('g');
    state.k.forEach((k, i) => {
      const [fx, fy] = SRC_POS[i % SRC_POS.length], sx = w * fx, sy = d * fy;
      const [fx0, fy0] = P(sx, sy, 0), [bx0, by0] = P(sx, sy, lift ? 1.2 : 1.5);
      el('ellipse', { cx: fx0, cy: fy0, rx: 26, ry: 15, fill: 'url(#gHaze)', 'clip-path': 'url(#cFloor)' }, srcLayer);
      el('line', { class: 'iso-tether', x1: fx0, y1: fy0, x2: bx0, y2: by0 + 11 }, srcLayer);
      el('circle', { class: 'iso-badge', cx: bx0, cy: by0, r: 11 }, srcLayer);
      el('path', { class: 'iso-src', d: SRC_PATHS[k], transform: `translate(${bx0} ${by0}) scale(.78)` }, srcLayer);
    });

    /* cihazlar, kapsama kubbeleri, partiküller */
    const n = r.n;
    const devs = [];
    if (lift) devs.push([w * .5, .05, 1.55]);
    else {
      const cols = Math.max(1, Math.round(Math.sqrt(n * w / d))), rows = Math.ceil(n / cols);
      for (let i = 0; i < n; i++) {
        const c = i % cols, rr = Math.floor(i / cols), inRow = Math.min(cols, n - rr * cols);
        devs.push([w * (c + .5 + (cols - inRow) / 2) / cols, d * (rr + .5) / rows, 0]);
      }
    }
    const rad = lift ? 1.5 : Math.sqrt(r.p.cov / Math.PI);
    const cov = el('g', { 'clip-path': 'url(#cRoom)' });
    devs.forEach(([x, y], i) => {
      const [cx, cy] = P(x, y, 0), rx = rad * Math.SQRT2 * C * S, ry = rad * Math.SQRT2 * H * S, dh = Math.min(rad, Hh * .92) * S;
      const g = el('g', { class: 'iso-cov' }, cov); if (!reduced) g.style.animationDelay = i * 120 + 'ms';
      el('path', { class: 'iso-dome', d: `M${cx - rx} ${cy} A${rx} ${dh} 0 0 1 ${cx + rx} ${cy} A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}Z` }, g);
      el('ellipse', { class: 'iso-ring', cx, cy, rx, ry }, g);
      if (!reduced) { const rp = el('ellipse', { class: 'iso-ripple', cx, cy, rx, ry }, g); rp.style.animationDelay = (i * .4) + 's'; }
    });
    // cihaz kutuları: sabit piksel boyutu (küçük ölçekte de okunur)
    const bw = 13 / S, bd = 9 / S, bh = (lift || r.p.id === 'room' ? 20 : 26) / S;
    const ptsLayer = el('g', { class: 'iso-pts' });
    devs.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1])).forEach(([x, y, z0], i) => {
      const x0 = x - bw / 2, x1 = x + bw / 2, y0 = y - bd / 2, y1 = y + bd / 2, z1 = z0 + bh;
      const [px, py] = P(x, y, 0);
      el('ellipse', { cx: px, cy: py, rx: 22, ry: 12, fill: 'url(#gPool)' });
      if (z0 > 0) el('polygon', { class: 'iso-mount', points: pts([[x0 - bw * .3, 0, z0 - bh * .15], [x1 + bw * .3, 0, z0 - bh * .15], [x1 + bw * .3, 0, z1 + bh * .15], [x0 - bw * .3, 0, z1 + bh * .15]]) });
      el('polygon', { class: 'iso-dev-r', points: pts([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]) });
      el('polygon', { class: 'iso-dev-l', points: pts([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]) });
      el('polygon', { class: 'iso-dev-t', points: pts([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]) });
      el('polyline', { class: 'iso-led', filter: 'url(#fGlow)', points: pts([[x0 + bw * .2, y1, z1 - bh * .16], [x1 - bw * .2, y1, z1 - bh * .16]]) });
      if (!reduced) {
        const [tx, ty] = P(x, y, z1);
        for (let k = 0; k < 7; k++) {
          const c = el('circle', { cx: tx, cy: ty, r: k % 3 ? 1.3 : 2, class: 'iso-pt' }, ptsLayer);
          c.style.setProperty('--dx', ((k % 2 ? 1 : -1) * (6 + k * 4)) + 'px');
          c.style.setProperty('--dy', -(34 + (k * 7) % 24) + 'px');
          c.style.animationDelay = (k * .42 + i * .2) + 's';
        }
      }
    });
    svg.append(srcLayer, ptsLayer);

    /* HUD */
    el('text', { class: 'iso-hud', x: 16, y: 22 }).textContent = lift ? `TARAMA · KABİN ${state.cab}` : `TARAMA · ${state.m2} m² · ${fmt(w * d * Hh)} m³`;
    el('text', { class: 'iso-hud dim2', x: 16, y: 39 }).textContent = `${r.p.name.toUpperCase()} × ${r.n}`;

    /* tarama düzlemi: odayı bir kez boydan boya geçer */
    if (!reduced) {
      const plane = el('polygon', { fill: 'url(#gSweep)', 'clip-path': 'url(#cRoom)' });
      const line = el('polyline', { class: 'iso-scan', filter: 'url(#fGlow)' });
      const t0 = performance.now(), dur = 1200;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), x = w * e;
        plane.setAttribute('points', pts([[x, 0, 0], [x, d, 0], [x, d, Hh * .85], [x, 0, Hh * .85]]));
        line.setAttribute('points', pts([[x, 0, 0], [x, d, 0]]));
        plane.style.opacity = line.style.opacity = k < .85 ? 1 : (1 - k) / .15;
        if (k < 1) sweep = requestAnimationFrame(step); else { plane.remove(); line.remove(); }
      };
      sweep = requestAnimationFrame(step);
    }

    // kapsama etiketi
    const tag = $('#planTag');
    if (lift) { tag.textContent = `KABİN × ${state.cab} · TEKLİFLE`; tag.classList.add('ok'); }
    else {
      const pct = Math.min(100, Math.round(n * r.p.cov / state.m2 * 100));
      tag.textContent = pct >= 100 ? 'KAPSAMA %100 ✓' : `KAPSAMA %${pct}`;
      tag.classList.toggle('ok', pct >= 100);
    }
  };

  /* ---- Sonuç ---- */
  const render = (scroll) => {
    read();
    const lift = state.alan === 'asansor';
    $('#stepSize').hidden = lift; $('#stepCab').hidden = !lift;
    $('#roomsRow').hidden = state.alan !== 'ev';
    m2n.value = state.m2; rooms.textContent = state.rooms; cab.textContent = state.cab;

    const r = calc();
    $('#rImg').src = r.p.img;
    $('#rTitle').textContent = `${r.n} × ${r.p.name}`;
    let notes = state.k.map(k => [NOT[k], k === 'kuf' || k === 'hassas']);
    if (lift) {
      $('#rData').textContent = `KABİN ${state.cab} · CİHAZ ${r.n} · FİYAT TEKLİFLE`;
      $('#rPrice').textContent = 'Projeye göre';
      $('#rPriceNote').textContent = 'Montaj ve asansör firmasıyla koordinasyon teklife dahil edilir.';
      $('#sbTitle').textContent = `${r.n} kabin`; $('#sbPrice').textContent = 'teklifle';
    } else {
      const yearly = r.n * CART.perYear * CART.price, total = r.n * r.p.price + yearly;
      $('#rData').textContent = `ALAN ${state.m2} m² · CİHAZ ${r.n} · KARTUŞ/YIL ${r.n * CART.perYear}`;
      $('#rPrice').textContent = tl(total);
      $('#rPriceNote').textContent = `${r.n} cihaz ${tl(r.n * r.p.price)} + 1 yıllık kartuş aboneliği ${tl(yearly)} (örnek)`;
      $('#sbTitle').textContent = `${r.n} cihaz · ${r.p.name.split(' ')[0]}`; $('#sbPrice').textContent = '~' + tl(total);
      if (state.alan === 'ev' && state.rooms > Math.ceil(state.m2 / r.p.cov)) notes.unshift([`${state.rooms} oda için her odaya bir cihaz önerdik.`, false]);
    }
    if (r.quote && !lift) notes.unshift(['Bu büyüklükte kurumsal teklif daha avantajlı olabilir.', false]);
    $('#rNotes').innerHTML = '';
    notes.forEach(([t, w]) => { const li = document.createElement('li'); li.textContent = t; if (w) li.className = 'warn'; $('#rNotes').append(li); });
    $('#rAdd').hidden = lift;
    $('#rFine').textContent = lift ? 'Kabin ölçüsü ve kullanım yoğunluğuna göre size özel teklif hazırlanır.' : 'Hesap yaklaşık bir öneridir. Sepete cihaz ve ilk kartuş eklenir; abonelik 90 günde bir yenilenir.';
    $('#rQuote').textContent = r.quote ? 'Kurumsal teklif al' : 'Teklif iste';
    draw(r);
    const res = $('#scanResult'); res.classList.remove('flash'); void res.offsetWidth; if (!reduced) res.classList.add('flash');

    // paylaşılabilir adres (sayfa zıplamadan)
    const q = new URLSearchParams({ alan: state.alan, ...(lift ? { kabin: state.cab } : { m2: state.m2 }), ...(state.alan === 'ev' ? { oda: state.rooms } : {}), ...(state.k.length ? { k: state.k.join(',') } : {}) });
    history.replaceState(null, '', '#odani-tara?' + q.toString());
    if (scroll) $('#odani-tara').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  /* ---- Olaylar ---- */
  form.addEventListener('change', e => { if (e.target !== m2n) render(); });
  $('.plan__src')?.addEventListener('change', () => render());
  m2.addEventListener('input', () => { m2n.value = m2.value; render(); });
  m2n.addEventListener('change', () => { const v = Math.min(300, Math.max(10, Math.round((+m2n.value || 25) / 5) * 5)); m2.value = v; render(); });
  $$('.stepper button', form).forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.t, max = t === 'cab' ? 20 : 6;
    state[t] = Math.min(max, Math.max(1, state[t] + +b.dataset.d)); render();
  }));
  $('#rAdd').addEventListener('click', () => {
    const r = calc(); if (!window.waCart) return;
    waCart.add(r.p.id, r.p.name, r.p.price, r.n);
    waCart.add('kartus-sub', 'Wellisair kartuş · abonelik', CART.price, r.n);
    waCart.open();
  });
  $('#rQuote').addEventListener('click', () => {
    const r = calc();
    const set = (id, v) => { const i = document.getElementById(id); if (i) i.value = v; };
    set('f-alan', state.alan === 'asansor' ? '' : state.m2);
    set('f-adet', r.n);
    $('#kurumsal').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setTimeout(() => $('#f-ad')?.focus({ preventScroll: true }), 600);
  });
  // "Kullanım alanları" kartlarından gelince alanı seç
  $$('[data-area]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const inp = form.querySelector(`input[name="alan"][value="${a.dataset.area}"]`); if (inp) inp.checked = true;
    if (a.dataset.src) { const s = document.querySelector(`input[name="k"][value="${a.dataset.src}"]`); if (s) s.checked = true; }
    render(true);
  }));

  // mobil özet çubuğu: bölüm görünürken ve sonuç kartı ekranda değilken
  const bar = $('#scanBar'); bar.hidden = false;
  let inSec = false, resVis = false;
  const upd = () => bar.classList.toggle('is-on', inSec && !resVis);
  new IntersectionObserver(([e]) => { inSec = e.isIntersecting; upd(); }, { threshold: .05 }).observe($('#odani-tara'));
  new IntersectionObserver(([e]) => { resVis = e.isIntersecting; upd(); }, { threshold: .3 }).observe($('#scanResult'));

  /* ---- Adresten başlangıç durumu ---- */
  const h = location.hash.split('?')[1];
  if (location.hash.startsWith('#odani-tara') && h) {
    const q = new URLSearchParams(h);
    const a = q.get('alan'); const inp = a && form.querySelector(`input[name="alan"][value="${a}"]`); if (inp) inp.checked = true;
    if (q.get('m2')) m2.value = q.get('m2');
    if (q.get('oda')) state.rooms = Math.min(6, Math.max(1, +q.get('oda')));
    if (q.get('kabin')) state.cab = Math.min(20, Math.max(1, +q.get('kabin')));
    (q.get('k') || '').split(',').forEach(k => { const c = document.querySelector(`input[name="k"][value="${k}"]`); if (c) c.checked = true; });
    render(true);
  } else render();
})();
