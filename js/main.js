/* Wellisair Türkiye — BRIEF-02 etkileşimleri (kütüphane yok) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tl = n => new Intl.NumberFormat('tr-TR').format(Math.round(n)) + ' ₺';

  /* Duyuru şeridi */
  $('.announce__x')?.addEventListener('click', () => $('#announce').classList.add('is-hidden'));

  /* Header */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Menü: masaüstünde başlık tıklanınca bölüme gider, üzerine gelince mega menü açılır.
     Mobilde ilk dokunuş alt menüyü açar. */
  const burger = $('#burger'), nav = $('#nav');
  const mobile = () => innerWidth <= 1020;
  const setNav = open => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  $$('.nav a').forEach(a => a.addEventListener('click', e => {
    const li = a.closest('.has-mega');
    if (li && a.classList.contains('nav__a') && mobile() && !li.classList.contains('is-open')) {
      e.preventDefault();
      $$('.has-mega').forEach(x => { x.classList.remove('is-open'); $('.nav__a', x).setAttribute('aria-expanded', 'false'); });
      li.classList.add('is-open'); a.setAttribute('aria-expanded', 'true'); return;
    }
    setNav(false);
  }));
  $$('.has-mega').forEach(li => {
    li.addEventListener('mouseenter', () => !mobile() && $('.nav__a', li).setAttribute('aria-expanded', 'true'));
    li.addEventListener('mouseleave', () => !mobile() && $('.nav__a', li).setAttribute('aria-expanded', 'false'));
  });

  /* Görünme */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });

  /* Hero: HUD etiketleri */
  requestAnimationFrame(() => setTimeout(() => $('.hero__stage').classList.add('is-ready'), 300));

  /* Hero sahne geçişi */
  const scenes = $$('.scene'), tabs = $$('.scenes [role="tab"]'), bar = $('.scenes'), pauseBtn = $('.scenes__pause');
  const DUR = 6000; let cur = 0, timer = null, paused = reduced;
  bar.style.setProperty('--dur', DUR + 'ms');
  const show = i => {
    cur = (i + scenes.length) % scenes.length;
    scenes.forEach((s, k) => s.classList.toggle('is-on', k === cur));
    tabs.forEach((t, k) => {
      t.setAttribute('aria-selected', k === cur);
      const fill = $('i', t); fill.replaceWith(fill.cloneNode()); // animasyonu yeniden başlat
    });
  };
  const play = () => { clearInterval(timer); if (!paused) timer = setInterval(() => show(cur + 1), DUR); };
  tabs.forEach((t, k) => t.addEventListener('click', () => { show(k); play(); }));
  const setPause = p => {
    paused = p; bar.classList.toggle('is-paused', p);
    pauseBtn.setAttribute('aria-pressed', p);
    pauseBtn.setAttribute('aria-label', p ? 'Sahne geçişini başlat' : 'Sahne geçişini durdur');
    pauseBtn.innerHTML = p
      ? '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M5 3l8 5-8 5z" fill="currentColor"/></svg>'
      : '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M5 3v10M11 3v10" stroke="currentColor" stroke-width="2"/></svg>';
    play();
  };
  pauseBtn.addEventListener('click', () => setPause(!paused));
  setPause(paused);
  document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(timer) : play());

  /* Parçacık alanları (hero açık, laboratuvar koyu) */
  if (!reduced) $$('canvas.particles').forEach(cv => {
    const ctx = cv.getContext('2d'), dark = cv.dataset.tone === 'dark';
    let w, h, dpr, pts = [], run = false, raf;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, w * h / (dark ? 9000 : 16000)));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .6, vx: (Math.random() - .5) * .18, vy: -Math.random() * .25 - .05, a: Math.random() * .5 + .25 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fillStyle = dark ? `rgba(95,227,240,${p.a})` : `rgba(31,127,166,${p.a * .45})`;
        ctx.fill();
      }
      if (dark) { // yakın parçacıklar arasında ince bağ çizgileri
        ctx.lineWidth = .5;
        for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = dx * dx + dy * dy;
          if (d < 3600) { ctx.strokeStyle = `rgba(95,227,240,${.12 * (1 - d / 3600)})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
        }
      }
      if (run) raf = requestAnimationFrame(draw);
    };
    new ResizeObserver(size).observe(cv); size();
    new IntersectionObserver(([e]) => { run = e.isIntersecting; cancelAnimationFrame(raf); if (run) draw(); }).observe(cv);
  });

  /* Doğanın yöntemi: kaydırınca yakınlaşma */
  /* Doğa bölümü: hidroksil filmi. Otomatik oynatma engellenirse (Safari düşük güç modu vb.)
     ya da hareket azaltma açıksa filmin karesi görünür, "Filmi izle" düğmesiyle oynatılır. */
  const nv = $('.nature__video'), npb = $('.nature__play');
  if (nv) {
    nv.classList.add('is-on');
    const setBtn = () => {
      npb.hidden = false;
      npb.setAttribute('aria-label', nv.paused ? 'Filmi oynat' : 'Filmi durdur');
      npb.innerHTML = nv.paused
        ? '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M5 3l8 5-8 5z" fill="currentColor"/></svg><span>Filmi izle</span>'
        : '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M5 3v10M11 3v10" stroke="currentColor" stroke-width="2"/></svg><span>Durdur</span>';
    };
    nv.addEventListener('play', setBtn); nv.addEventListener('pause', setBtn);
    npb.addEventListener('click', () => { nv.paused ? nv.play().catch(() => {}) : nv.pause(); });
    if (reduced) { nv.removeAttribute('autoplay'); nv.pause(); setBtn(); }
    else {
      let userPaused = false;
      npb.addEventListener('click', () => { userPaused = !nv.paused; });
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { if (!userPaused) nv.play().catch(setBtn); } else nv.pause();
      }, { rootMargin: '100px 0px' }).observe(nv);
    }
  }

  const nature = $('.nature');
  if (nature && !reduced) {
    const img = $('.nature__img img');
    const zoom = () => {
      const r = nature.getBoundingClientRect(), p = Math.min(Math.max(1 - (r.top + r.height) / (innerHeight + r.height), 0), 1);
      img.style.setProperty('--zoom', (1.14 - p * .14).toFixed(3));
    };
    addEventListener('scroll', zoom, { passive: true }); zoom();
  }

  /* Laboratuvar videosu: görünürken yükle ve oynat */
  const lv = $('.lab__video');
  if (lv && !reduced) {
    let loaded = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!loaded) { const s = $('source', lv); s.src = s.dataset.src; lv.load(); loaded = true; }
        lv.play().catch(() => {});
      } else lv.pause();
    }, { threshold: .2 }).observe(lv);
  }

  /* 3B Wellisair: imleç ve kaydırmayla hafif eğim */
  const d3 = $('.dev3d__stage');
  if (d3 && !reduced) {
    const host = $('.lab__band');
    host.addEventListener('pointermove', e => {
      const r = host.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      d3.style.setProperty('--ry', (-14 + x * 26).toFixed(1) + 'deg'); d3.style.setProperty('--rx', (4 - y * 10).toFixed(1) + 'deg');
    });
    host.addEventListener('pointerleave', () => { d3.style.removeProperty('--ry'); d3.style.removeProperty('--rx'); });
    addEventListener('scroll', () => {
      const r = host.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (innerHeight - r.top) / (innerHeight + r.height);
      if (!host.matches(':hover')) d3.style.setProperty('--ry', (-26 + p * 24).toFixed(1) + 'deg');
    }, { passive: true });
  }

  /* Laboratuvar adımları */
  const mol = $('#mol'), steps = $$('.lstep'), ind = $('#stepInd');
  const setStep = n => {
    mol.dataset.step = n; ind.textContent = `ADIM 0${n} / 0${steps.length}`;
    steps.forEach(s => s.classList.toggle('is-on', s.dataset.step == n));
  };
  if (reduced) { setStep(steps.length); steps.forEach(s => s.classList.add('is-on')); }
  else {
    const sio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setStep(e.target.dataset.step)), { rootMargin: matchMedia('(max-width: 860px)').matches ? '-50% 0px -35% 0px' : '-22% 0px -62% 0px' });
    steps.forEach(s => sio.observe(s));
  }

  /* Sayaçlar */
  const fmt = (v, d) => v.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, d = +(el.dataset.dec || 0); cio.unobserve(el);
    if (reduced) { el.textContent = fmt(to, d); return; }
    const t0 = performance.now();
    const tick = t => { const p = Math.min((t - t0) / 1600, 1); el.textContent = fmt(to * (1 - (1 - p) ** 3), d); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('.count').forEach(el => cio.observe(el));

  /* Paneli tanıyın */
  const pnl = $('#pnl'), lbl = $('#pnlLbl');
  const LBL = { power: 'GÜÇ · AÇIK', fan: 'FAN · ÇALIŞIYOR', voc: 'VOC · İYİ', night: 'GECE MODU', soon: 'KARTUŞ · ~10 GÜN', change: 'KARTUŞU DEĞİŞTİRİN' };
  const keys = $$('.pkeys button');
  const setKey = k => {
    pnl.dataset.k = k; lbl.textContent = LBL[k];
    keys.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  };
  keys.forEach(b => { b.addEventListener('click', () => setKey(b.dataset.k)); b.addEventListener('mouseenter', () => matchMedia('(hover:hover)').matches && setKey(b.dataset.k)); });

  /* Kullanım alanları şeridi */
  const strip = $('#strip');
  $$('.areas__nav button').forEach(b => b.addEventListener('click', () => {
    const card = $('.ac', strip); strip.scrollBy({ left: +b.dataset.dir * (card.offsetWidth + 16), behavior: reduced ? 'auto' : 'smooth' });
  }));

  /* Kartuş: tek alım / abonelik + döngü halkası */
  const BASE = 1500, subAdd = $('#subAdd'), fg = $('#cycleFg');
  const ring = full => fg.style.strokeDashoffset = full ? 0 : 327;
  $$('.toggle button').forEach(b => b.addEventListener('click', () => {
    $$('.toggle button').forEach(x => x.setAttribute('aria-checked', x === b));
    const sub = b.dataset.mode === 'sub', price = sub ? BASE * .9 : BASE;
    $('#subPrice').textContent = tl(price);
    $('#subNote').textContent = sub ? '90 günde bir, ücretsiz kargo · istediğiniz zaman iptal' : 'Tek seferlik alım · kargo ödeme adımında';
    Object.assign(subAdd.dataset, { price, name: sub ? 'Wellisair kartuş · abonelik' : 'Wellisair kartuş', id: sub ? 'kartus-sub' : 'kartus' });
    ring(sub);
  }));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ring(true); o.disconnect(); } }, { threshold: .5 }).observe($('.cycle'));

  /* Sepet */
  const cart = new Map(), drawer = $('#cart'), scrim = $('#scrim'), cartBtn = $('#cartBtn');
  const openCart = open => {
    drawer.classList.toggle('is-open', open); drawer.setAttribute('aria-hidden', !open); cartBtn.setAttribute('aria-expanded', open);
    if (open) { scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on')); $('#cartClose').focus(); }
    else { scrim.classList.remove('is-on'); setTimeout(() => (scrim.hidden = true), 300); cartBtn.focus(); }
  };
  const render = () => {
    const list = $('#cartList'); let total = 0, count = 0; list.innerHTML = '';
    if (!cart.size) list.innerHTML = '<li class="cart__empty">Sepetiniz boş.</li>';
    cart.forEach((it, id) => {
      total += it.price * it.qty; count += it.qty;
      const li = document.createElement('li'); li.className = 'cart__item';
      li.innerHTML = `<b></b><span>${tl(it.price * it.qty)}</span><div class="qty"><button type="button" aria-label="Azalt" data-d="-1">−</button><output>${it.qty}</output><button type="button" aria-label="Artır" data-d="1">+</button></div>`;
      $('b', li).textContent = it.name;
      $$('.qty button', li).forEach(b => b.addEventListener('click', () => { it.qty += +b.dataset.d; if (it.qty < 1) cart.delete(id); render(); }));
      list.append(li);
    });
    $('#cartTotal').textContent = tl(total);
    const badge = $('#cartCount'); badge.textContent = count; badge.classList.toggle('has', count > 0);
  };
  render();
  const addItem = (id, name, price, qty = 1) => {
    const it = cart.get(id) || { name, price: +price, qty: 0 }; it.qty += qty; cart.set(id, it); render();
  };
  window.waCart = { add: addItem, open: () => openCart(true) };
  $$('.add').forEach(btn => btn.addEventListener('click', () => {
    const src = btn.dataset.id ? btn : btn.closest('[data-id]');
    const { id, name, price } = src.dataset;
    addItem(id, name, price);
    const label = btn.textContent; btn.classList.add('is-added'); btn.textContent = 'Sepete eklendi ✓';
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

  /* Video penceresi */
  const dlg = $('#vmodal'), dv = $('video', dlg);
  $$('.vplay').forEach(b => b.addEventListener('click', () => {
    dv.src = b.dataset.video; dlg.setAttribute('aria-label', b.dataset.title);
    dlg.showModal(); dv.play().catch(() => {});
  }));
  const closeV = () => { dv.pause(); dv.removeAttribute('src'); dv.load(); if (dlg.open) dlg.close(); };
  $('.vmodal__x').addEventListener('click', closeV);
  dlg.addEventListener('close', () => { dv.pause(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) closeV(); });

  /* Kurumsal form */
  $('#corpForm').addEventListener('submit', e => {
    e.preventDefault();
    const req = $$('[required]', e.target); let first = null;
    req.forEach(i => { const bad = !i.value.trim(); i.setAttribute('aria-invalid', bad); if (bad && !first) first = i; });
    $('#f-err').hidden = !first;
    if (first) { first.focus(); return; }
    $('#formOk').hidden = false; e.target.reset();
  });
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); const b = $('button', e.target); b.textContent = 'Kaydedildi'; b.disabled = true; });

  /* SSS sekmeleri (ok tuşlarıyla gezilebilir) */
  const qs = $$('.faq__q [role="tab"]');
  const pick = q => {
    qs.forEach(x => { const on = x === q; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
  };
  qs.forEach((q, i) => {
    q.addEventListener('click', () => pick(q));
    q.addEventListener('keydown', e => {
      const n = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
      if (n) { e.preventDefault(); const t = qs[(i + n + qs.length) % qs.length]; pick(t); t.focus(); }
    });
  });
})();
