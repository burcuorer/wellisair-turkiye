/* Wellisair Türkiye — prototip etkileşimleri (kütüphane yok) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tl = n => new Intl.NumberFormat('tr-TR').format(n) + ' ₺';

  /* Header: kaydırınca incel */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Mobil menü */
  const burger = $('#burger'), nav = $('#nav');
  const setNav = open => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  $$('.nav a').forEach(a => a.addEventListener('click', e => {
    const li = a.parentElement;
    // Mobilde "Ürünler" ilk dokunuşta alt menüyü açar
    if (li.classList.contains('has-sub') && innerWidth <= 980 && !li.classList.contains('is-open')) {
      e.preventDefault(); li.classList.add('is-open'); a.setAttribute('aria-expanded', 'true'); return;
    }
    setNav(false);
  }));
  // Masaüstü klavye: Esc alt menüyü kapatır
  $$('.has-sub').forEach(li => li.addEventListener('keydown', e => {
    if (e.key === 'Escape') { li.classList.remove('is-open'); $('.nav__link', li).focus(); }
  }));

  /* Hero videosu: yalnızca hareket izni varsa ve dosya varsa yükle */
  const video = $('.hero__video');
  if (video && !reduced) {
    const src = $('source', video);
    fetch(src.dataset.src, { method: 'HEAD' }).then(r => {
      if (!r.ok) return;
      src.src = src.dataset.src; video.load();
      video.addEventListener('playing', () => video.classList.add('is-playing'), { once: true });
      video.play().catch(() => {});
    }).catch(() => {});
  }

  /* Görünme animasyonu */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  /* Sayaçlar */
  const fmt = (v, dec) => v.toLocaleString('tr-TR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
    countIO.unobserve(el);
    if (reduced) { el.textContent = fmt(to, dec); return; }
    const t0 = performance.now(), dur = 1600;
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(to * eased, dec);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('.count').forEach(el => countIO.observe(el));

  /* Nasıl çalışır: kaydırdıkça adım */
  const mol = $('#mol'), dots = $$('.how__dots li'), steps = $$('.step');
  const stepIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const n = e.target.dataset.step;
    steps.forEach(s => s.classList.toggle('is-active', s === e.target));
    dots.forEach((d, i) => d.classList.toggle('on', i === n - 1));
    mol.dataset.step = n;
  }), { rootMargin: '-45% 0px -45% 0px' });
  if (reduced) { mol.dataset.step = 3; steps.forEach(s => s.classList.add('is-active')); }
  else steps.forEach(s => stepIO.observe(s));

  /* Kullanım alanı kartları: dokununca çevir */
  $$('.flip__in').forEach(b => b.addEventListener('click', () =>
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));

  /* Kartuş: tek alım / abonelik */
  const BASE = 1500, subBtn = $('#abonelik .add');
  $$('.toggle button').forEach(b => b.addEventListener('click', () => {
    $$('.toggle button').forEach(x => x.setAttribute('aria-checked', x === b));
    const sub = b.dataset.mode === 'sub', price = sub ? BASE * .9 : BASE;
    $('#subPrice').textContent = tl(price);
    $('#subNote').textContent = sub ? '3 ayda bir, ücretsiz kargo (örnek)' : 'Tek seferlik alım (örnek)';
    subBtn.dataset.price = price;
    subBtn.dataset.name = sub ? 'Wellisair kartuş · abonelik' : 'Wellisair kartuş';
    subBtn.dataset.id = sub ? 'kartus-sub' : 'kartus';
  }));

  /* Sepet (sahte veri, sayfa içinde) */
  const cart = new Map();
  const drawer = $('#cart'), scrim = $('#scrim'), cartBtn = $('#cartBtn');
  const openCart = open => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', !open);
    cartBtn.setAttribute('aria-expanded', open);
    if (open) { scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on')); $('#cartClose').focus(); }
    else { scrim.classList.remove('is-on'); setTimeout(() => scrim.hidden = true, 300); cartBtn.focus(); }
  };
  const render = () => {
    const list = $('#cartList'); let total = 0, count = 0;
    list.innerHTML = '';
    if (!cart.size) list.innerHTML = '<li class="cart__empty">Sepetiniz boş.</li>';
    cart.forEach((it, id) => {
      total += it.price * it.qty; count += it.qty;
      const li = document.createElement('li'); li.className = 'cart__item';
      li.innerHTML = `<b>${it.name}</b><span>${tl(it.price * it.qty)}</span>
        <div class="qty"><button aria-label="Azalt" data-d="-1">−</button><output>${it.qty}</output><button aria-label="Artır" data-d="1">+</button></div>`;
      $$('.qty button', li).forEach(b => b.addEventListener('click', () => {
        it.qty += +b.dataset.d; if (it.qty < 1) cart.delete(id); render();
      }));
      list.append(li);
    });
    $('#cartTotal').textContent = tl(total);
    const badge = $('#cartCount');
    badge.textContent = count; badge.classList.toggle('has', count > 0);
    badge.classList.remove('bump'); void badge.offsetWidth; if (count) badge.classList.add('bump');
  };
  $$('.add').forEach(btn => btn.addEventListener('click', () => {
    const src = btn.dataset.id ? btn : btn.closest('[data-id]');
    const { id, name, price } = src.dataset;
    const it = cart.get(id) || { name, price: +price, qty: 0 };
    it.qty++; cart.set(id, it); render();
    const label = btn.textContent;
    btn.classList.add('is-added'); btn.textContent = 'Sepete eklendi';
    setTimeout(() => { btn.classList.remove('is-added'); btn.textContent = label; }, 1400);
  }));
  cartBtn.addEventListener('click', () => openCart(true));
  $('#cartClose').addEventListener('click', () => openCart(false));
  scrim.addEventListener('click', () => openCart(false));
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (drawer.classList.contains('is-open')) openCart(false);
    else if (nav.classList.contains('is-open')) setNav(false);
  });

  /* Kurumsal form (gönderim yok) */
  $('#corpForm').addEventListener('submit', e => {
    e.preventDefault();
    const req = $$('[required]', e.target); let ok = true;
    req.forEach(i => { const bad = !i.value.trim(); i.classList.toggle('is-invalid', bad); i.setAttribute('aria-invalid', bad); if (bad) ok = false; });
    if (!ok) { req.find(i => !i.value.trim()).focus(); return; }
    $('#formOk').hidden = false; e.target.reset();
  });

  /* Videolar: tıklanınca yükle; link yoksa bekleniyor notu */
  $$('.vcard').forEach(v => v.addEventListener('click', () => {
    const url = v.dataset.video;
    if (!url) { v.classList.add('is-pending'); return; }
    const f = document.createElement('iframe');
    Object.assign(f, { src: url + (url.includes('?') ? '&' : '?') + 'autoplay=1', allow: 'autoplay; fullscreen; picture-in-picture', title: $('b', v).textContent });
    f.style.cssText = 'width:100%;aspect-ratio:16/9;border:0;display:block';
    $('img', v).replaceWith(f); $('.play', v).remove();
  }));
})();
