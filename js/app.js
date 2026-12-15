/* ==========================================================================
   VARNYA — THE FINEST TOUCH
   Interactive Application Logic (Collection Spotlight, AM/PM Ritual, Bag Drawer)
   ========================================================================== */

import { BRAND, PRODUCTS, COMPLETE_SET, JOURNAL_ARTICLES, TESTIMONIALS, FAQS } from './data.js';

const state = {
  activeProductId: PRODUCTS[0].id,
  spotlightTab: 'overview',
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
      state.spotlightTab = 'overview';
      renderSkuList();
      renderSpotlight();
    });
  });
}

function renderSpotlight() {
  const product = PRODUCTS.find((p) => p.id === state.activeProductId) || PRODUCTS[0];
  const container = document.getElementById('product-spotlight');

  let tabContent = '';
  if (state.spotlightTab === 'overview') {
    tabContent = `
      <p style="margin-bottom:0.85rem;">${product.description}</p>
      <div class="font-mono-label" style="color:var(--accent-bronze);margin-top:1rem;">Key Benefits</div>
      <ul class="benefit-list">
        ${product.keyBenefits.map((b) => `<li><span>${b}</span></li>`).join('')}
      </ul>
    `;
  } else if (state.spotlightTab === 'actives') {
    tabContent = `
      <div class="ingredient-list">
        ${product.keyIngredients.map((ing) => `
          <div class="ingredient-item">
            <div class="font-mono-label" style="color:var(--ink-primary);margin-bottom:0.25rem;">${ing.name}</div>
            <div>${ing.detail}</div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (state.spotlightTab === 'usage') {
    tabContent = `
      <p style="margin-bottom:0.75rem;"><strong>Texture (${product.textureHeadline}):</strong> ${product.texture}</p>
      <p style="margin-bottom:0.85rem;"><strong>How to Use:</strong> ${product.howToUse}</p>
      <div class="font-mono-label" style="color:var(--accent-bronze);margin-top:0.75rem;">Usage Tips</div>
      <ul class="benefit-list">
        ${product.usageTipsList.map((t) => `<li><span>${t}</span></li>`).join('')}
      </ul>
    `;
  } else {
    tabContent = `<div class="inci-box" style="margin-bottom:0;">${product.inci}</div>`;
  }

  container.innerHTML = `
    <div class="spotlight-top">
      <h3 class="spotlight-name">${product.name}</h3>
      <span class="spotlight-price tabular" style="font-size:0.82rem;color:var(--accent-bronze);">${product.priceFormatted}</span>
    </div>
    <div class="spotlight-meta font-mono-label">
      <span>Step ${product.step}</span>
      <span>${product.volume}</span>
      <span>${product.time.join(' / ')}</span>
      <span>${product.tagline}</span>
    </div>

    <div class="spotlight-tabs" role="tablist" aria-label="Product details">
      <button type="button" class="spotlight-tab ${state.spotlightTab === 'overview' ? 'is-active' : ''}" data-tab="overview">Overview</button>
      <button type="button" class="spotlight-tab ${state.spotlightTab === 'actives' ? 'is-active' : ''}" data-tab="actives">Key Ingredients</button>
      <button type="button" class="spotlight-tab ${state.spotlightTab === 'usage' ? 'is-active' : ''}" data-tab="usage">Texture &amp; Use</button>
      <button type="button" class="spotlight-tab ${state.spotlightTab === 'inci' ? 'is-active' : ''}" data-tab="inci">Full INCI</button>
    </div>

    <div class="spotlight-tab-panel">${tabContent}</div>

    <div class="spotlight-actions">
      <button type="button" class="btn-pill btn-primary" id="spotlight-add-btn">
        Add ${product.name} to Cart
      </button>
      <button type="button" class="btn-pill btn-outline" id="view-product-dossier-btn">
        View Product Dossier
      </button>
    </div>
  `;

  container.querySelectorAll('.spotlight-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.spotlightTab = tab.dataset.tab;
      renderSpotlight();
    });
  });

  document.getElementById('spotlight-add-btn').addEventListener('click', () => {
    addToBag(product.id);
    openDrawer();
  });

  document.getElementById('view-product-dossier-btn').addEventListener('click', () => {
    openProductModal(product.id);
  });
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('product-modal');
  const backdrop = document.getElementById('product-modal-backdrop');
  document.getElementById('product-modal-eyebrow').textContent = `STEP ${product.step} · ${product.volume} · ${product.time.join(' & ')}`;
  document.getElementById('product-modal-title').textContent = `${product.name} — ${product.tagline}`;

  document.getElementById('product-modal-body').innerHTML = `
    <div class="product-modal-grid">
      <div>
        <div class="product-modal-photo">
          <img src="${product.image}" alt="Varnya ${product.name}">
        </div>
        <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--border-hairline);">
          <div class="font-mono-label" style="color:var(--accent-bronze);margin-bottom:0.35rem;">The Varnya Difference</div>
          <div style="font-size:var(--text-sm);color:var(--ink-secondary);margin-bottom:1rem;">${product.difference}</div>
          <div class="font-mono-label" style="color:var(--ink-tertiary);margin-bottom:0.85rem;">Price: ${product.priceFormatted}</div>
          <button type="button" class="btn-pill btn-primary" id="modal-add-bag-btn" style="width:100%;">Add to Cart</button>
        </div>
      </div>

      <div>
        <div class="dossier-section" style="padding-top:0;">
          <div class="font-mono-label" style="color:var(--accent-bronze);margin-bottom:0.5rem;">Description</div>
          <p style="font-size:var(--text-sm);color:var(--ink-secondary);line-height:1.7;">${product.description}</p>
        </div>

        <div class="dossier-section">
          <div class="font-mono-label" style="color:var(--accent-bronze);margin-bottom:0.5rem;">Key Benefits</div>
          <ul class="benefit-list" style="font-size:var(--text-sm);color:var(--ink-secondary);">
            ${product.keyBenefits.map((b) => `<li><span>${b}</span></li>`).join('')}
          </ul>
        </div>

        <div class="dossier-section">
          <div class="font-mono-label" style="color:var(--accent-bronze);margin-bottom:0.75rem;">Key Ingredients</div>
          <div class="ingredient-list" style="font-size:var(--text-sm);color:var(--ink-secondary);">
            ${product.keyIngredients.map((ing) => `
              <div class="ingredient-item">
                <div class="font-mono-label" style="color:var(--ink-primary);margin-bottom:0.2rem;">${ing.name}</div>
                <div>${ing.detail}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="dossier-section">
          <div class="font-mono-label" style="color:var(--accent-bronze);margin-bottom:0.5rem;">Texture &amp; Finish — ${product.textureHeadline}</div>
          <p style="font-size:var(--text-sm);color:var(--ink-secondary);margin-bottom:0.75rem;">${product.texture}</p>
          <div class="font-mono-label" style="color:var(--accent-bronze);margin-bottom:0.5rem;">How to Use &amp; Tips</div>
          <p style="font-size:var(--text-sm);color:var(--ink-secondary);margin-bottom:0.65rem;">${product.howToUse}</p>
          <ul class="benefit-list" style="font-size:var(--text-sm);color:var(--ink-secondary);">
            ${product.usageTipsList.map((t) => `<li><span>${t}</span></li>`).join('')}
          </ul>
        </div>

        <div class="dossier-section">
          <div class="font-mono-label" style="color:var(--accent-bronze);margin-bottom:0.5rem;">Full Ingredients (INCI)</div>
          <p style="font-size:var(--text-xs);color:var(--ink-secondary);line-height:1.65;">${product.inci}</p>
        </div>
      </div>
    </div>
  `;

  document.getElementById('modal-add-bag-btn').addEventListener('click', () => {
    addToBag(product.id);
    modal.hidden = true;
    backdrop.classList.remove('is-open');
    openDrawer();
  });

  modal.hidden = false;
  backdrop.classList.add('is-open');
}

function initProductModal() {
  const modal = document.getElementById('product-modal');
  const backdrop = document.getElementById('product-modal-backdrop');
  const close = () => {
    modal.hidden = true;
    backdrop.classList.remove('is-open');
  };
  document.getElementById('close-product-modal-btn').addEventListener('click', close);
  backdrop.addEventListener('click', close);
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

function renderJournal(filterQuery = '') {
  const container = document.getElementById('journal-list');
  const q = filterQuery.trim().toLowerCase();
  const filtered = q
    ? JOURNAL_ARTICLES.filter((a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q)
      )
    : JOURNAL_ARTICLES;

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color:var(--ink-secondary);grid-column:1/-1;padding-block:2rem;">No journal essays match “${filterQuery}”.</p>`;
    return;
  }

  container.innerHTML = filtered.map((a) => `
    <article class="journal-card">
      <div>
        <button type="button" class="journal-card-thumb read-article-btn" data-article-id="${a.id}" aria-label="Read ${a.title}">
          <img src="${a.image}" alt="${a.title}" width="600" height="360" loading="lazy">
        </button>
        <div class="font-mono-label" style="color:var(--accent-bronze);font-size:0.65rem;">${a.category}</div>
        <h3 class="journal-title">
          <button type="button" class="read-article-btn" data-article-id="${a.id}" style="text-align:left;">${a.title}</button>
        </h3>
        <p class="journal-excerpt">${a.excerpt}</p>
      </div>
      <div class="journal-card-meta">
        <span>${a.author}</span>
        <span>${a.date} · ${a.readTime}</span>
        <button type="button" class="font-mono-label read-article-btn" data-article-id="${a.id}" style="text-align:left;margin-top:0.45rem;color:var(--ink-primary);text-decoration:underline;text-underline-offset:4px;">
          Read Essay →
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
  document.getElementById('journal-modal-meta').textContent = `${article.category} · ${article.author} · ${article.date} · ${article.readTime}`;
  document.getElementById('journal-modal-title').textContent = article.title;

  const coverImg = document.getElementById('journal-modal-cover');
  coverImg.src = article.image;
  coverImg.alt = article.title;

  document.getElementById('journal-modal-body').innerHTML = article.contentHtml;

  modal.hidden = false;
  backdrop.classList.add('is-open');
}

function initJournalModal() {
  const modal = document.getElementById('journal-modal');
  const backdrop = document.getElementById('journal-modal-backdrop');
  const searchInput = document.getElementById('journal-search');
  const featuredBtn = document.getElementById('featured-journal-btn');

  const close = () => {
    modal.hidden = true;
    backdrop.classList.remove('is-open');
  };
  document.getElementById('close-journal-btn').addEventListener('click', close);
  backdrop.addEventListener('click', close);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderJournal(e.target.value));
  }
  if (featuredBtn) {
    featuredBtn.addEventListener('click', () => openJournalModal(JOURNAL_ARTICLES[0].id));
  }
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
  document.getElementById('bag-count').textContent = String(totalCount);
  document.getElementById('drawer-subtotal').textContent = 'To Be Announced Soon';

  const body = document.getElementById('drawer-body');
  if (entries.length === 0) {
    body.innerHTML = `
      <div style="padding-block:3rem;text-align:center;">
        <p class="font-display" style="font-size:1.65rem;margin-bottom:0.5rem;">Your ritual cart is empty</p>
        <p style="font-size:var(--text-sm);color:var(--ink-secondary);margin-bottom:1.5rem;">Begin with the 5-piece Complete Ritual Set or select individual steps from the collection.</p>
        <button type="button" class="btn-pill btn-outline" id="empty-add-set-btn">Add Complete Set</button>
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
    const lines = entries.map(([id, qty]) => `- ${catalog[id].name} × ${qty} (Price: ${catalog[id].priceFormatted})`);
    const msg = `Hello Varnya Concierge, I am interested in:\n${lines.join('\n')}\n\nPricing: To Be Announced Soon\nPreferred Payment: ${payment}`;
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
  initProductModal();
  renderFaq();
  initConciergeForm();
  renderBag();
  initDrawer();
  initScrollReveal();
});
