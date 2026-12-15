/* ==========================================================================
   VARNYA — THE FINEST TOUCH
   Interactive Application Logic (Collection Spotlight, AM/PM Ritual, Bag Drawer)
   ========================================================================== */

import { BRAND, PRODUCTS, COMPLETE_SET, JOURNAL_ARTICLES, TESTIMONIALS, FAQS } from './data.js';

const state = {
  activeProductId: PRODUCTS[0].id,
  inciExpanded: false,
  activeRitual: 'AM',
  formMode: 'customer',
  bag: {} // { itemId: quantity }
};

const formatIDR = (num) => `Rp${num.toLocaleString('en-US')}`;

/* --------------------------------------------------------------------------
   1. HEADER SCROLL & MOBILE MENU
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById('site-header');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  mobileBtn.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    mobileBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   2. COLLECTION SPOTLIGHT & SKU LIST
   -------------------------------------------------------------------------- */
function renderSkuList() {
  const container = document.getElementById('sku-list');
  container.innerHTML = PRODUCTS.map((p) => {
    const active = p.id === state.activeProductId;
    return `
      <button type="button"
              class="sku-row ${active ? 'is-active' : ''}"
              data-product-id="${p.id}"
              role="tab"
              aria-selected="${active}">
        <span class="sku-step">${p.step}</span>
        <img src="${p.image}" alt="" class="sku-thumb" width="44" height="52" loading="lazy">
        <span>
          <span class="sku-title" style="display:block;">${p.name}</span>
          <span class="sku-sub" style="display:block;">${p.subtitle}</span>
        </span>
        <span class="sku-right">
          <span class="font-mono-label tabular" style="color:var(--ink-primary);">${p.priceFormatted}</span>
          <span class="font-mono-label" style="font-size:0.62rem;color:var(--ink-tertiary);">${p.time.join(' · ')}</span>
        </span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.sku-row').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeProductId = btn.dataset.productId;
      state.inciExpanded = false;
      renderSkuList();
      renderSpotlight();
    });
  });
}

function renderSpotlight() {
  const product = PRODUCTS.find((p) => p.id === state.activeProductId) || PRODUCTS[0];
  const container = document.getElementById('product-spotlight');
  const spotlightImg = document.getElementById('collection-spotlight-img');
  if (spotlightImg && product.image) {
    spotlightImg.src = product.image;
    spotlightImg.alt = `Varnya ${product.name} — ${product.subtitle}`;
  }

  container.innerHTML = `
    <div class="spotlight-top">
      <h3 class="spotlight-name">${product.name}</h3>
      <span class="spotlight-price tabular">${product.priceFormatted}</span>
    </div>
    <div class="spotlight-meta font-mono-label">
      <span>Step ${product.step}</span>
      <span>${product.volume}</span>
      <span>${product.time.join(' / ')}</span>
    </div>
    <p style="color:var(--ink-secondary);margin-bottom:0.85rem;">${product.summary}</p>
    <p style="font-size:var(--text-sm);color:var(--ink-tertiary);"><strong>Texture:</strong> ${product.texture}</p>

    <div class="actives-strip">
      ${product.keyActives.map((a) => `<span class="active-tag">${a}</span>`).join('')}
    </div>

    <div>
      <button type="button" class="inci-toggle" id="toggle-inci-btn" aria-expanded="${state.inciExpanded}">
        <span>${state.inciExpanded ? 'Hide Full INCI List −' : 'View Full INCI List +'}</span>
      </button>
      ${state.inciExpanded ? `<div class="inci-box">${product.inci}</div>` : ''}
    </div>

    <button type="button" class="btn-pill btn-primary" id="spotlight-add-btn">
      Add ${product.name} to Bag — ${product.priceFormatted}
    </button>
  `;

  document.getElementById('toggle-inci-btn').addEventListener('click', () => {
    state.inciExpanded = !state.inciExpanded;
    renderSpotlight();
  });

  document.getElementById('spotlight-add-btn').addEventListener('click', () => {
    addToBag(product.id);
    openDrawer();
  });
}

/* --------------------------------------------------------------------------
   3. AM / PM RITUAL ARCHITECTURE
   -------------------------------------------------------------------------- */
function renderRitual() {
  const grid = document.getElementById('ritual-steps-grid');
  const ritualProducts = PRODUCTS.filter((p) => p.time.includes(state.activeRitual));

  grid.innerHTML = ritualProducts.map((p, idx) => `
    <article class="ritual-step-cell">
      <span class="ritual-step-num">STEP 0${idx + 1} · ${state.activeRitual}</span>
      <h3 class="ritual-step-name">${p.name}</h3>
      <p class="ritual-step-tip">${p.usageTip}</p>
    </article>
  `).join('');
}

function initRitualSwitcher() {
  document.querySelectorAll('.ritual-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeRitual = tab.dataset.ritual;
      document.querySelectorAll('.ritual-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderRitual();
    });
  });
}

/* --------------------------------------------------------------------------
   4. TESTIMONIALS, JOURNAL & FAQ
   -------------------------------------------------------------------------- */
function renderStories() {
  const container = document.getElementById('stories-grid');
  container.innerHTML = TESTIMONIALS.map((t) => `
    <blockquote class="story-block">
      <p class="story-quote">“${t.quote}”</p>
      <footer class="story-meta">
        <div>
          <div style="font-weight:600;">${t.author}</div>
          <div class="font-mono-label" style="color:var(--ink-tertiary);font-size:0.65rem;">${t.role}</div>
        </div>
        <span class="font-mono-label" style="color:var(--accent-bronze);">Verified Ritual</span>
      </footer>
    </blockquote>
  `).join('');
}

function renderJournal() {
  const container = document.getElementById('journal-list');
  container.innerHTML = JOURNAL_ARTICLES.map((a) => `
    <article class="journal-row">
      <div class="font-mono-label" style="color:var(--accent-bronze);">${a.category}</div>
      <h3 class="journal-title">${a.title}</h3>
      <p class="journal-excerpt">${a.excerpt}</p>
      <div style="text-align:right;">
        <button type="button" class="font-mono-label read-article-btn" data-article-id="${a.id}" style="text-decoration:underline;text-underline-offset:4px;">
          Read (${a.readTime})
        </button>
      </div>
    </article>
  `).join('');

  container.querySelectorAll('.read-article-btn').forEach((btn) => {
    btn.addEventListener('click', () => openJournalModal(btn.dataset.articleId));
  });
}

function openJournalModal(articleId) {
  const article = JOURNAL_ARTICLES.find((a) => a.id === articleId);
  if (!article) return;

  const modal = document.getElementById('journal-modal');
  const backdrop = document.getElementById('journal-modal-backdrop');
  document.getElementById('journal-modal-meta').textContent = `${article.category} · ${article.date} · ${article.readTime}`;
  document.getElementById('journal-modal-title').textContent = article.title;
  document.getElementById('journal-modal-body').innerHTML = `
    <p style="margin-bottom:1rem;">${article.excerpt}</p>
    <p>At Varnya, we believe skincare should never feel like a chore or a guessing game. By focusing on five purposeful formulas—Pure Cleanser, Essence Toner, Active Serum, Day Guard Cream, and Night Repair Cream—your skin receives steady nourishment morning and night.</p>
  `;

  modal.hidden = false;
  backdrop.classList.add('is-open');
}

function initJournalModal() {
  const modal = document.getElementById('journal-modal');
  const backdrop = document.getElementById('journal-modal-backdrop');
  const close = () => {
    modal.hidden = true;
    backdrop.classList.remove('is-open');
  };
  document.getElementById('close-journal-btn').addEventListener('click', close);
  backdrop.addEventListener('click', close);
}

function renderFaq() {
  const container = document.getElementById('faq-list');
  container.innerHTML = FAQS.map((item, idx) => `
    <details class="faq-item" ${idx === 0 ? 'open' : ''}>
      <summary class="faq-trigger" style="list-style:none;">
        <span>${item.q}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </summary>
      <div class="faq-answer">${item.a}</div>
    </details>
  `).join('');
}

/* --------------------------------------------------------------------------
   5. CONCIERGE & RESELLER FORM
   -------------------------------------------------------------------------- */
function initConciergeForm() {
  const tabs = document.querySelectorAll('.form-tab');
  const regionGroup = document.getElementById('reseller-location-group');
  const intro = document.getElementById('form-intro');
  const submitLabel = document.getElementById('form-submit-label');
  const form = document.getElementById('concierge-form');
  const feedback = document.getElementById('form-feedback');

  const setMode = (mode) => {
    state.formMode = mode;
    tabs.forEach((t) => {
      const active = t.dataset.formMode === mode;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    const isReseller = mode === 'reseller';
    regionGroup.hidden = !isReseller;
    intro.textContent = isReseller
      ? 'Grow with Varnya. We welcome domestic (Indonesia) and international retail or online partners. Share your region and channel below.'
      : 'Have a question about our formulas, your skin type, or an existing order? Fill out the form below and we will get back to you promptly.';
    submitLabel.textContent = isReseller ? 'Submit Reseller Inquiry' : 'Send Inquiry via WhatsApp / Email';
    feedback.textContent = '';
  };

  tabs.forEach((t) => t.addEventListener('click', () => setMode(t.dataset.formMode)));

  document.getElementById('footer-reseller-link').addEventListener('click', () => {
    setMode('reseller');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const region = document.getElementById('c-region').value.trim();
    const message = document.getElementById('c-message').value.trim();

    if (!name || !email || !message) {
      feedback.style.color = 'var(--error)';
      feedback.textContent = 'Please complete all required fields before sending.';
      return;
    }

    const prefix = state.formMode === 'reseller' ? '[Varnya Reseller Inquiry]' : '[Varnya Concierge Inquiry]';
    const text = `${prefix}\nName: ${name}\nEmail: ${email}${region ? `\nRegion/Channel: ${region}` : ''}\nMessage: ${message}`;
    const waUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;

    feedback.style.color = 'var(--success)';
    feedback.textContent = 'Inquiry prepared. Opening WhatsApp concierge…';
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

/* --------------------------------------------------------------------------
   6. SLIDE-OVER ORDER BAG DRAWER
   -------------------------------------------------------------------------- */
function getCatalogMap() {
  const map = { [COMPLETE_SET.id]: COMPLETE_SET };
  PRODUCTS.forEach((p) => { map[p.id] = p; });
  return map;
}

function addToBag(id) {
  state.bag[id] = (state.bag[id] || 0) + 1;
  renderBag();
}

function updateQty(id, delta) {
  const next = (state.bag[id] || 0) + delta;
  if (next <= 0) {
    delete state.bag[id];
  } else {
    state.bag[id] = next;
  }
  renderBag();
}

function renderBag() {
  const catalog = getCatalogMap();
  const entries = Object.entries(state.bag);
  const totalCount = entries.reduce((sum, [, q]) => sum + q, 0);
  const subtotal = entries.reduce((sum, [id, q]) => sum + (catalog[id]?.price || 0) * q, 0);

  document.getElementById('bag-count').textContent = String(totalCount);
  document.getElementById('drawer-subtotal').textContent = formatIDR(subtotal);

  const body = document.getElementById('drawer-body');
  if (entries.length === 0) {
    body.innerHTML = `
      <div style="padding-block:3rem;text-align:center;">
        <p class="font-display" style="font-size:1.65rem;margin-bottom:0.5rem;">Your ritual bag is empty</p>
        <p style="font-size:var(--text-sm);color:var(--ink-secondary);margin-bottom:1.5rem;">Begin with the 5-piece Complete Ritual Set or select individual steps from the collection.</p>
        <button type="button" class="btn-pill btn-outline" id="empty-add-set-btn">Add Complete Set (Rp450,000)</button>
      </div>
    `;
    document.getElementById('empty-add-set-btn').addEventListener('click', () => addToBag(COMPLETE_SET.id));
    return;
  }

  body.innerHTML = entries.map(([id, qty]) => {
    const item = catalog[id];
    if (!item) return '';
    return `
      <div class="drawer-item">
        <div>
          <div style="font-weight:600;">${item.name}</div>
          <div class="font-mono-label tabular" style="color:var(--ink-tertiary);margin-top:0.2rem;">${item.priceFormatted}</div>
        </div>
        <div class="qty-control">
          <button type="button" class="qty-btn" data-qty-id="${id}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span class="qty-val tabular">${qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `;
  }).join('');

  body.querySelectorAll('.qty-btn').forEach((btn) => {
    btn.addEventListener('click', () => updateQty(btn.dataset.qtyId, Number(btn.dataset.delta)));
  });
}

function openDrawer() {
  const drawer = document.getElementById('order-drawer');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  drawer.removeAttribute('inert');
  document.getElementById('drawer-backdrop').classList.add('is-open');
}

function closeDrawer() {
  const drawer = document.getElementById('order-drawer');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  drawer.setAttribute('inert', '');
  document.getElementById('drawer-backdrop').classList.remove('is-open');
}

function initDrawer() {
  document.getElementById('open-bag-btn').addEventListener('click', openDrawer);
  document.getElementById('close-bag-btn').addEventListener('click', closeDrawer);
  document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);

  document.getElementById('hero-complete-set-btn').addEventListener('click', () => {
    addToBag(COMPLETE_SET.id);
    openDrawer();
  });

  document.getElementById('add-complete-set-btn').addEventListener('click', () => {
    addToBag(COMPLETE_SET.id);
    openDrawer();
  });

  document.getElementById('checkout-wa-btn').addEventListener('click', () => {
    const catalog = getCatalogMap();
    const entries = Object.entries(state.bag);
    if (entries.length === 0) return;

    const payment = document.getElementById('payment-method').value;
    const lines = entries.map(([id, qty]) => `- ${catalog[id].name} × ${qty} (${formatIDR(catalog[id].price * qty)})`);
    const subtotal = entries.reduce((sum, [id, q]) => sum + catalog[id].price * q, 0);
    const msg = `Hello Varnya Concierge, I would like to order:\n${lines.join('\n')}\n\nSubtotal: ${formatIDR(subtotal)}\nPayment: ${payment}`;
    window.open(`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });
}

/* --------------------------------------------------------------------------
   7. SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-anim-ready');

  const revealAllVisible = () => {
    document.querySelectorAll('.reveal-up:not(.is-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 160) {
        el.classList.add('is-visible');
      }
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.02, rootMargin: '0px 0px 140px 0px' });

  document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
  window.addEventListener('hashchange', () => setTimeout(revealAllVisible, 50));
  revealAllVisible();
}

/* --------------------------------------------------------------------------
   INIT
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  renderSkuList();
  renderSpotlight();
  initRitualSwitcher();
  renderRitual();
  renderStories();
  renderJournal();
  initJournalModal();
  renderFaq();
  initConciergeForm();
  renderBag();
  initDrawer();
  initScrollReveal();
});
