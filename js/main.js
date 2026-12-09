/* ==========================================================================
   Wellisair Türkiye — prototip etkileşimleri
   Menü · arama · sepet çekmecesi (sahte veri) · görünce belirme · sayaç
   Nasıl çalışır adımları · flip kartlar · abonelik · formlar · videolar
   Ağır kütüphane yok; CSS + IntersectionObserver.
   ========================================================================== */
(() => {
  "use strict";

  document.documentElement.classList.remove("no-js");
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tl = (n) => "₺ " + Math.round(n).toLocaleString("tr-TR");

  /* ---------- Header: kaydırınca incelir ---------- */
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Ürünler açılır menüsü (tıklama + klavye) ---------- */
  $$(".has-drop").forEach((item) => {
    const btn = $(".drop-toggle", item);
    const close = () => { item.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); };
    btn.addEventListener("click", () => {
      const open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    item.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); btn.focus(); } });
    item.addEventListener("focusout", (e) => { if (!item.contains(e.relatedTarget)) close(); });
    document.addEventListener("click", (e) => { if (!item.contains(e.target)) close(); });
    $$("a", item).forEach((a) => a.addEventListener("click", close));
  });

  /* ---------- Arama paneli ---------- */
  const searchBtn = $("[data-search-toggle]");
  const searchPanel = $("#arama");
  searchBtn.addEventListener("click", () => {
    const open = searchPanel.hidden;
    searchPanel.hidden = !open;
    searchBtn.setAttribute("aria-expanded", String(open));
    if (open) $("input", searchPanel).focus();
  });

  /* ---------- Mobil menü ---------- */
  const menuBtn = $("[data-menu-toggle]");
  const mobileMenu = $("#mobil-menu");
  const setMenu = (open) => {
    mobileMenu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    document.body.classList.toggle("menu-open", open);
  };
  menuBtn.addEventListener("click", () => setMenu(mobileMenu.hidden));
  $$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !mobileMenu.hidden) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  /* ---------- Sepet (sahte veri) ---------- */
  const cart = [
    { id: "kartus-tek", name: "Kartuş · tek alım", price: 1290, qty: 1, sample: true }
  ];
  const drawer = $("#sepet");
  const backdrop = $(".drawer-backdrop");
  const cartBtn = $("[data-cart-open]");
  const countEl = $("[data-cart-count]");
  const itemsEl = $("[data-cart-items]");
  const emptyEl = $("[data-cart-empty]");
  const totalEl = $("[data-cart-total]");
  let lastFocus = null;

  const renderCart = () => {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + i.qty * i.price, 0);
    countEl.textContent = count;
    countEl.dataset.empty = String(count === 0);
    cartBtn.setAttribute("aria-label", `Sepet, ${count} ürün`);
    totalEl.textContent = tl(total) + " (örnek)";
    emptyEl.hidden = count > 0;
    itemsEl.innerHTML = cart.map((i) => `
      <li class="cart-item" data-id="${i.id}">
        <div class="thumb" aria-hidden="true">görsel</div>
        <div>
          <h3>${i.name}</h3>
          <p class="meta">${tl(i.price)} · örnek</p>
          <div class="qty">
            <button type="button" data-dec aria-label="${i.name} adedini azalt">−</button>
            <span aria-live="polite">${i.qty}</span>
            <button type="button" data-inc aria-label="${i.name} adedini artır">+</button>
          </div>
        </div>
        <button type="button" class="remove" data-remove>Kaldır</button>
      </li>`).join("");
  };

  itemsEl.addEventListener("click", (e) => {
    const li = e.target.closest(".cart-item");
    if (!li) return;
    const idx = cart.findIndex((i) => i.id === li.dataset.id);
    if (idx < 0) return;
    if (e.target.closest("[data-inc]")) cart[idx].qty++;
    else if (e.target.closest("[data-dec]")) cart[idx].qty = Math.max(0, cart[idx].qty - 1);
    else if (e.target.closest("[data-remove]")) cart[idx].qty = 0;
    if (cart[idx].qty === 0) cart.splice(idx, 1);
    renderCart();
  });

  const openCart = () => {
    lastFocus = document.activeElement;
    backdrop.hidden = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    setTimeout(() => drawer.focus(), 50);
  };
  const closeCart = () => {
    backdrop.hidden = true;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (lastFocus) lastFocus.focus();
  };
  cartBtn.addEventListener("click", openCart);
  $$("[data-cart-close]").forEach((el) => el.addEventListener("click", closeCart));
  document.addEventListener("keydown", (e) => {
    if (!drawer.classList.contains("is-open")) return;
    if (e.key === "Escape") closeCart();
    if (e.key === "Tab") { // odak çekmecede kalsın
      const f = $$("button, a[href], input", drawer).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  const addToCart = (item) => {
    const found = cart.find((i) => i.id === item.id);
    if (found) found.qty++; else cart.push({ ...item, qty: 1 });
    renderCart();
    countEl.classList.add("bump");
    setTimeout(() => countEl.classList.remove("bump"), 250);
    openCart();
  };
  $$("[data-add-to-cart]").forEach((btn) => btn.addEventListener("click", () => {
    addToCart({ id: btn.dataset.id, name: btn.dataset.name, price: Number(btn.dataset.price) });
  }));
  renderCart();

  /* ---------- Kartuş aboneliği ---------- */
  const CARTRIDGE = 1290;          // örnek fiyat
  const SUB_DISCOUNT = 0.10;       // örnek %10
  const subToggle = $("[data-sub-toggle]");
  const subPrice = $("[data-sub-price]");
  const subPer = $("[data-sub-per]");
  const currentMode = () => $("input:checked", subToggle).value;
  const renderSub = () => {
    const sub = currentMode() === "abone";
    subPrice.textContent = tl(sub ? CARTRIDGE * (1 - SUB_DISCOUNT) : CARTRIDGE);
    subPer.textContent = sub ? "/ 3 ay" : "";
  };
  subToggle.addEventListener("change", renderSub);
  renderSub();
  $("[data-add-sub]").addEventListener("click", () => {
    const sub = currentMode() === "abone";
    addToCart(sub
      ? { id: "kartus-abone", name: "Kartuş · 3 ayda bir abonelik", price: CARTRIDGE * (1 - SUB_DISCOUNT) }
      : { id: "kartus-tek", name: "Kartuş · tek alım", price: CARTRIDGE });
  });

  /* ---------- Görünce belirme ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Sayaç: 8.000 litre ---------- */
  $$("[data-count-to]").forEach((el) => {
    const target = Number(el.dataset.countTo);
    const show = (n) => { el.textContent = Math.round(n).toLocaleString("tr-TR"); };
    if (reduceMotion || !("IntersectionObserver" in window)) { show(target); return; }
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const dur = 1800, t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        show(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
  });

  /* ---------- Nasıl çalışır: kaydırmalı adımlar ---------- */
  const stageSvg = $(".hiw-svg");
  const steps = $$(".hiw-step");
  const dots = $$(".hiw-dots li");
  const setStep = (n) => {
    stageSvg.dataset.frame = n;
    steps.forEach((s) => s.classList.toggle("is-active", s.dataset.step === String(n)));
    dots.forEach((d, i) => d.classList.toggle("is-on", i + 1 === Number(n)));
  };

  if (reduceMotion) {
    // Hareket hassasiyeti: her adımın altına statik kare
    $$("[data-static]").forEach((slot) => {
      const clone = stageSvg.cloneNode(true);
      clone.removeAttribute("class");
      clone.classList.add("hiw-svg");
      clone.dataset.frame = slot.dataset.static;
      clone.setAttribute("aria-hidden", "true");
      // tekrarlanan id'leri önle
      clone.querySelectorAll("[id]").forEach((n) => n.id = n.id + "-s" + slot.dataset.static);
      clone.querySelectorAll("use").forEach((u) => u.setAttribute("href", u.getAttribute("href") + "-s" + slot.dataset.static));
      clone.querySelector("rect").setAttribute("fill", `url(#hiwBg-s${slot.dataset.static})`);
      slot.appendChild(clone);
    });
  } else if ("IntersectionObserver" in window) {
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setStep(en.target.dataset.step); });
    }, { rootMargin: mobile ? "-62% 0px -30% 0px" : "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
  }

  /* ---------- Kullanım alanları: dokununca çevir ---------- */
  $$(".flip").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      card.classList.toggle("is-flipped");
    });
    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target === card) { e.preventDefault(); card.classList.toggle("is-flipped"); }
    });
  });

  /* ---------- Teklif al: formu doldur ---------- */
  $$("[data-quote]").forEach((a) => a.addEventListener("click", () => {
    setTimeout(() => $("#f-ad").focus({ preventScroll: true }), 600);
  }));

  /* ---------- Kurumsal form (sahte gönderim) ---------- */
  const corpForm = $("[data-corp-form]");
  const corpMsg = $("[data-form-msg]");
  corpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let firstBad = null;
    $$("input[required]", corpForm).forEach((inp) => {
      const bad = !inp.value.trim();
      inp.setAttribute("aria-invalid", String(bad));
      if (bad && !firstBad) firstBad = inp;
    });
    if (firstBad) {
      corpMsg.className = "form-msg";
      corpMsg.textContent = "Lütfen ad, kurum ve iletişim alanlarını doldurun.";
      firstBad.focus();
      return;
    }
    corpForm.reset();
    corpMsg.className = "form-msg is-ok";
    corpMsg.textContent = "Teşekkürler! Talebinizi aldık; en kısa sürede size dönüş yapacağız. (Prototip: form gönderilmedi.)";
  });

  /* ---------- Bülten (sahte) ---------- */
  const nlForm = $("[data-nl-form]");
  const nlMsg = $("[data-nl-msg]");
  nlForm.addEventListener("submit", (e) => {
    e.preventDefault();
    nlForm.reset();
    nlMsg.className = "form-msg is-ok";
    nlMsg.textContent = "Teşekkürler, kaydınız alındı. (Prototip)";
  });

  /* ---------- Videolar: tıklanınca yükle ---------- */
  $$(".video-card").forEach((card) => {
    const cover = $(".video-cover", card);
    cover.addEventListener("click", () => {
      const url = card.dataset.embed;
      if (url) {
        const f = document.createElement("iframe");
        f.src = url + (url.includes("?") ? "&" : "?") + "autoplay=1";
        f.allow = "autoplay; fullscreen; picture-in-picture";
        f.allowFullscreen = true;
        f.title = cover.getAttribute("aria-label").replace("Videoyu oynat: ", "");
        card.replaceChildren(f);
      } else {
        const p = document.createElement("div");
        p.className = "video-pending";
        p.setAttribute("role", "status");
        p.textContent = "Video bağlantısı yakında eklenecek.";
        cover.after(p);
      }
    });
  });

  /* ---------- Hero video: hareket hassasiyetinde durdur ---------- */
  const heroVideo = $(".hero-video");
  if (heroVideo && reduceMotion) { heroVideo.pause(); heroVideo.removeAttribute("autoplay"); }
})();
