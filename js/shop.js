/* ==========================================================================
   DOMBRA COFFEE ROASTERS — Bilingual Shop (RU/EN), Chroma Cards, Quick View & Cart
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'dombra_cart_v2';
  const cfg = window.DOMBRA_CONFIG || {};
  const products = window.DOMBRA_PRODUCTS || [];

  const state = {
    category: 'all',
    brewMatch: null,
    flavorMatch: null,
    selectedVariantById: {},
    deliveryIdx: 0,
    cart: loadCart(),
    quickViewProduct: null,
    quickViewVariantIdx: 0,
    quickViewGrindIdx: 0
  };

  function lang() {
    return window.DOMBRA_I18N ? window.DOMBRA_I18N.getLang() : 'ru';
  }

  function loc(val) {
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      return val[lang()] || val.ru || '';
    }
    return val;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (_) {}
  }

  function formatKZT(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸';
  }

  function showToast(message) {
    let wrap = document.getElementById('toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toast-container';
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast__dot"></span><span>${message}</span>`;
    wrap.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 280);
    }, 2600);
  }

  /* --- СЦЕНА КАРТОЧКИ С ЧИСТЫМ GPU CHROMA-HOVER --- */
  function buildPackMarkup(product, variant) {
    const pos = product.imgPos || '50% 50%';
    if (product.useFullPhoto) {
      return `
        <div class="chroma-frame" style="--chroma-a:${product.chromaA || product.color}; --chroma-b:${product.chromaB || '#38bdf8'};">
          <img class="chroma-layer chroma-layer--a" src="${product.photo}" alt="" style="object-position:${pos}" aria-hidden="true" loading="lazy">
          <img class="chroma-layer chroma-layer--b" src="${product.photo}" alt="" style="object-position:${pos}" aria-hidden="true" loading="lazy">
          <img class="chroma-layer chroma-layer--main" src="${product.photo}" alt="${product.name}" style="object-position:${pos}" loading="lazy">
        </div>
      `;
    }

    const themeClass = product.packTheme === 'light' ? 'dombra-pack--light' : '';
    const sizeClass = variant.isLarge ? 'dombra-pack--large' : '';
    const waveStroke = product.packTheme === 'light' ? '#e0a96d' : product.color;
    return `
      <div class="chroma-aura" style="--chroma-a:${product.chromaA || product.color}; --chroma-b:${product.chromaB || '#38bdf8'};"></div>
      <img class="product-card__bg-photo" src="${product.photo}" alt="" style="object-position:${pos}" loading="lazy">
      <div class="dombra-pack-wrap" style="--chroma-a:${product.chromaA || product.color}; --chroma-b:${product.chromaB || '#38bdf8'};">
        <div class="dombra-pack ${themeClass} ${sizeClass}">
          <div class="dombra-pack__sheen"></div>
          <div class="dombra-pack__label">
            <div>
              <div class="dombra-pack__label-head">
                <span class="dombra-pack__origin">${loc(product.origin)}</span>
                <span class="dombra-pack__mini-logo">DOM<br>BRA</span>
              </div>
              <span class="dombra-pack__sub">${product.region}</span>
            </div>

            <svg class="dombra-pack__wave" viewBox="0 0 180 44" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-8 34 C 30 34, 48 8, 92 14 C 132 20, 148 36, 188 10" stroke="${waveStroke}" stroke-width="5.5" stroke-linecap="round"/>
              <path d="M-8 42 C 36 42, 54 18, 98 24 C 136 29, 154 42, 188 20" stroke="${product.packTheme === 'light' ? '#ffffff' : '#111111'}" stroke-width="4" stroke-linecap="round" opacity="0.88"/>
            </svg>

            <div>
              <div class="dombra-pack__rhythm">FIND YOUR<br>RHYTHM</div>
              <div class="dombra-pack__foot">
                <span>${loc(product.roast)}</span>
                <strong>${variant.weightCode}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function getFilteredProducts() {
    let list = products.filter((p) => state.category === 'all' || p.category === state.category);
    list = list.map((p) => {
      let score = 0;
      if (state.brewMatch && p.brewMethods.includes(state.brewMatch)) score += 2;
      if (state.flavorMatch && p.flavorProfile === state.flavorMatch) score += 2;
      return { product: p, matchScore: score };
    });
    if (state.brewMatch || state.flavorMatch) {
      list.sort((a, b) => b.matchScore - a.matchScore);
    }
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const l = lang();
    const meta = document.getElementById('catalog-meta');
    const items = getFilteredProducts();
    const hasMatcher = Boolean(state.brewMatch || state.flavorMatch);
    const maxScore = hasMatcher ? Math.max(...items.map((x) => x.matchScore)) : 0;

    if (meta) {
      if (l === 'en') {
        meta.textContent = hasMatcher
          ? `Matched to your taste · ${items.length} lots`
          : `Freshly roasted in Almaty · ${items.length} lots`;
      } else if (l === 'kk') {
        meta.textContent = hasMatcher
          ? `Дәміңізге сай таңдалды · ${items.length} сорт`
          : `Алматыда жаңа қуырылған · ${items.length} сорт`;
      } else {
        meta.textContent = hasMatcher
          ? `Подобрали по вашему вкусу · ${items.length} лотов`
          : `Свежая обжарка в Алматы · ${items.length} лотов`;
      }
    }

    const lblAcid = l === 'en' ? 'Acidity' : l === 'kk' ? 'Қышқылдық' : 'Кислотность';
    const lblSweet = l === 'en' ? 'Sweetness' : l === 'kk' ? 'Тәттілік' : 'Сладость';
    const lblBody = l === 'en' ? 'Body' : l === 'kk' ? 'Тығыздық' : 'Плотность';
    const lblMatch = l === 'en' ? 'Best match' : l === 'kk' ? 'Сізге сай' : 'Подходит вам';
    const lblDetails = l === 'en' ? 'Recipe & details →' : l === 'kk' ? 'Рецепт және толығырақ →' : 'Рецепт и детали →';
    const lblAdd = l === 'en' ? 'Add +' : l === 'kk' ? 'Себетке +' : 'В корзину +';

    grid.innerHTML = items.map(({ product, matchScore }) => {
      const vIdx = state.selectedVariantById[product.id] ?? 0;
      const variant = product.variants[vIdx];
      const isRec = hasMatcher && matchScore > 0 && matchScore === maxScore;
      const notes = loc(product.notes) || [];

      return `
        <article class="product-card ${isRec ? 'is-recommended' : ''}" data-product-id="${product.id}">
          <div class="product-card__stage ${product.packTheme === 'dark' ? 'product-card__stage--dark' : ''}" data-action="quick-view">
            <span class="product-card__tag">${loc(product.badge)}</span>
            ${isRec ? `<span class="product-card__match-ribbon">${lblMatch}</span>` : ''}
            ${buildPackMarkup(product, variant)}
            <div class="product-card__hover-bar">
              <span>${lblDetails}</span>
            </div>
          </div>

          <div class="product-card__body">
            <div class="product-card__top">
              <div>
                <h3 class="product-card__title" data-action="quick-view">${product.name}</h3>
                <div class="product-card__process">${product.region} · ${loc(product.process)}</div>
              </div>
              <span class="product-card__score">${loc(product.score)}</span>
            </div>

            <div class="flavor-tags">
              ${notes.map((n) => `<span class="flavor-tag">${n}</span>`).join('')}
            </div>

            <div class="taste-bars">
              <div>
                <div class="taste-bar__label">${lblAcid}</div>
                <div class="taste-bar__track"><div class="taste-bar__fill" style="width:${product.taste.acidity}%; background:${product.color}"></div></div>
              </div>
              <div>
                <div class="taste-bar__label">${lblSweet}</div>
                <div class="taste-bar__track"><div class="taste-bar__fill" style="width:${product.taste.sweetness}%"></div></div>
              </div>
              <div>
                <div class="taste-bar__label">${lblBody}</div>
                <div class="taste-bar__track"><div class="taste-bar__fill" style="width:${product.taste.body}%"></div></div>
              </div>
            </div>

            <div class="variant-switcher">
              ${product.variants.map((v, idx) => `
                <button type="button" class="variant-btn ${idx === vIdx ? 'is-active' : ''}" data-action="select-variant" data-variant="${idx}">
                  ${loc(v.label)}
                </button>
              `).join('')}
            </div>

            <div class="product-card__footer">
              <div class="product-card__price">${formatKZT(variant.price)}</div>
              <button type="button" class="product-card__add" data-action="add-to-cart">
                ${lblAdd}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function initCatalogControls() {
    const grid = document.getElementById('products-grid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        if (!card) return;
        const id = card.getAttribute('data-product-id');
        const product = products.find((p) => p.id === id);
        if (!product) return;

        const variantBtn = e.target.closest('[data-action="select-variant"]');
        if (variantBtn) {
          state.selectedVariantById[id] = Number(variantBtn.getAttribute('data-variant'));
          renderCatalog();
          return;
        }

        const addBtn = e.target.closest('[data-action="add-to-cart"]');
        if (addBtn) {
          const vIdx = state.selectedVariantById[id] ?? 0;
          addToCart(product, vIdx, 0);
          return;
        }

        const quickBtn = e.target.closest('[data-action="quick-view"]');
        if (quickBtn) {
          openQuickView(product, state.selectedVariantById[id] ?? 0);
        }
      });
    }

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.category = tab.getAttribute('data-category');
        document.querySelectorAll('.filter-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
        renderCatalog();
      });
    });

    document.querySelectorAll('[data-match-brew]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-match-brew');
        state.brewMatch = state.brewMatch === val ? null : val;
        document.querySelectorAll('[data-match-brew]').forEach((b) =>
          b.classList.toggle('is-active', b.getAttribute('data-match-brew') === state.brewMatch)
        );
        state.category = 'all';
        document.querySelectorAll('.filter-tab').forEach((t) =>
          t.classList.toggle('is-active', t.getAttribute('data-category') === 'all')
        );
        renderCatalog();
      });
    });

    document.querySelectorAll('[data-match-flavor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-match-flavor');
        state.flavorMatch = state.flavorMatch === val ? null : val;
        document.querySelectorAll('[data-match-flavor]').forEach((b) =>
          b.classList.toggle('is-active', b.getAttribute('data-match-flavor') === state.flavorMatch)
        );
        state.category = 'all';
        document.querySelectorAll('.filter-tab').forEach((t) =>
          t.classList.toggle('is-active', t.getAttribute('data-category') === 'all')
        );
        renderCatalog();
      });
    });

    document.getElementById('matcher-reset')?.addEventListener('click', () => {
      state.brewMatch = null;
      state.flavorMatch = null;
      document.querySelectorAll('.matcher-pill').forEach((b) => b.classList.remove('is-active'));
      renderCatalog();
    });

    // Делегирование для кнопок быстрого добавления (включая 3D-пачку с динамическим data-quick-add)
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-add]');
      if (!btn) return;
      const id = btn.getAttribute('data-quick-add');
      const product = products.find((p) => p.id === id);
      if (product) addToCart(product, 0, 0);
    });
  }

  /* --- QUICK VIEW --- */
  function openQuickView(product, vIdx = 0) {
    const backdrop = document.getElementById('quickview-modal');
    if (!backdrop) return;
    state.quickViewProduct = product;
    state.quickViewVariantIdx = vIdx;
    state.quickViewGrindIdx = 0;
    renderQuickViewContent();
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    document.getElementById('quickview-modal')?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function renderQuickViewContent() {
    const p = state.quickViewProduct;
    if (!p) return;
    const l = lang();
    const v = p.variants[state.quickViewVariantIdx];
    const grinds = loc(p.grinds) || [];
    const notes = loc(p.notes) || [];

    const mediaEl = document.getElementById('qv-media');
    const bodyEl = document.getElementById('qv-body');
    if (!mediaEl || !bodyEl) return;

    mediaEl.innerHTML = `
      <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; position:relative; min-height:320px;">
        ${p.useFullPhoto
          ? `<img src="${p.photo}" alt="${p.name}" style="width:100%; height:100%; max-height:460px; object-fit:cover; object-position:${p.imgPos || '50% 50%'}; border-radius:14px;">`
          : `<div class="dombra-pack ${p.packTheme === 'light' ? 'dombra-pack--light' : ''}" style="width:236px; transform:none;">
               <div class="dombra-pack__sheen"></div>
               <div class="dombra-pack__label">
                 <div>
                   <div class="dombra-pack__label-head"><span class="dombra-pack__origin">${loc(p.origin)}</span><span class="dombra-pack__mini-logo">DOM<br>BRA</span></div>
                   <span class="dombra-pack__sub">${p.region}</span>
                 </div>
                 <svg class="dombra-pack__wave" viewBox="0 0 180 44" fill="none" preserveAspectRatio="none"><path d="M-8 34 C 30 34, 48 8, 92 14 C 132 20, 148 36, 188 10" stroke="${p.color}" stroke-width="5.5" stroke-linecap="round"/><path d="M-8 42 C 36 42, 54 18, 98 24 C 136 29, 154 42, 188 20" stroke="#111" stroke-width="4" stroke-linecap="round" opacity="0.88"/></svg>
                 <div><div class="dombra-pack__rhythm">FIND YOUR<br>RHYTHM</div><div class="dombra-pack__foot"><span>${loc(p.roast)}</span><strong>${v.weightCode}</strong></div></div>
               </div>
             </div>`
        }
      </div>
    `;

    bodyEl.innerHTML = `
      <span class="eyebrow eyebrow--dark">${loc(p.categoryLabel)} · ${loc(p.score)}</span>
      <h3 class="display-font" style="font-size:clamp(1.6rem, 2.8vw, 2.3rem); margin-top:4px;">${p.name}</h3>
      <p style="font-size:0.9rem; color:#4a4742; line-height:1.6;">${loc(p.description)}</p>

      <div class="modal-specs">
        <div><span>${l === 'en' ? 'Origin / Farm' : l === 'kk' ? 'Аймақ / Ферма' : 'Происхождение'}</span><strong>${p.region}</strong></div>
        <div><span>${l === 'en' ? 'Process' : l === 'kk' ? 'Өңдеу' : 'Обработка'}</span><strong>${loc(p.process)}</strong></div>
        <div><span>${l === 'en' ? 'Roasting' : l === 'kk' ? 'Қуыру' : 'Обжарка'}</span><strong>${loc(p.roast)}</strong></div>
        <div><span>${l === 'en' ? 'Tasting Notes' : l === 'kk' ? 'Дәмі' : 'Вкус'}</span><strong>${notes.join(', ')}</strong></div>
      </div>

      <div class="modal-recipe">
        <strong>${l === 'en' ? 'Roaster’s Brew Recipe' : l === 'kk' ? 'Дайындау рецепті' : 'Рецепт от обжарщика'}</strong>
        ${loc(p.recipe)}
      </div>

      <div>
        <div style="font-size:0.7rem; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:#666; margin-bottom:8px;">${l === 'en' ? 'Bag Size' : l === 'kk' ? 'Салмағы / Формат' : 'Вес / Формат'}</div>
        <div class="variant-switcher">
          ${p.variants.map((item, idx) => `
            <button type="button" class="variant-btn ${idx === state.quickViewVariantIdx ? 'is-active' : ''}" data-qv-variant="${idx}">
              ${loc(item.label)} · ${formatKZT(item.price)}
            </button>
          `).join('')}
        </div>
      </div>

      <div>
        <div style="font-size:0.7rem; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:#666; margin-bottom:8px;">${l === 'en' ? 'Grind (Free upon request)' : l === 'kk' ? 'Тарту (жөнелтер алдында тегін)' : 'Помол (бесплатно перед отправкой)'}</div>
        <div class="grind-grid">
          ${grinds.map((g, idx) => `
            <button type="button" class="grind-chip ${idx === state.quickViewGrindIdx ? 'is-active' : ''}" data-qv-grind="${idx}">${g}</button>
          `).join('')}
        </div>
      </div>

      <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; padding-top:12px; border-top:1px solid rgba(0,0,0,0.1); margin-top:4px;">
        <div>
          <div style="font-size:0.7rem; color:#777; text-transform:uppercase; letter-spacing:0.1em;">${l === 'en' ? 'Total' : l === 'kk' ? 'Барлығы' : 'Итого'}</div>
          <strong style="font-size:1.5rem; font-weight:800;">${formatKZT(v.price)}</strong>
        </div>
        <button type="button" class="btn btn--dark" id="qv-add-btn">
          ${l === 'en' ? 'Add to Cart' : l === 'kk' ? 'Себетке салу' : 'Добавить в корзину'} <span class="btn__arrow">→</span>
        </button>
      </div>
    `;

    bodyEl.querySelectorAll('[data-qv-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quickViewVariantIdx = Number(btn.getAttribute('data-qv-variant'));
        renderQuickViewContent();
      });
    });

    bodyEl.querySelectorAll('[data-qv-grind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quickViewGrindIdx = Number(btn.getAttribute('data-qv-grind'));
        renderQuickViewContent();
      });
    });

    document.getElementById('qv-add-btn')?.addEventListener('click', () => {
      addToCart(p, state.quickViewVariantIdx, state.quickViewGrindIdx);
      closeQuickView();
      openCart();
    });
  }

  /* --- КОРЗИНА --- */
  function addToCart(product, variantIdx, grindIdx) {
    const variant = product.variants[variantIdx];
    const grindsRu = product.grinds.ru || [];
    const grindsKk = product.grinds.kk || grindsRu;
    const grindsEn = product.grinds.en || [];
    const key = `${product.id}__${variant.weightCode}__${grindIdx}`;
    const existing = state.cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        color: product.color,
        variantLabel: variant.label,
        price: variant.price,
        grind: { ru: grindsRu[grindIdx] || 'В зёрнах', kk: grindsKk[grindIdx] || 'Дән күйінде', en: grindsEn[grindIdx] || 'Whole Bean' },
        qty: 1
      });
    }

    saveCart();
    renderCart();
    bumpCartBadge();
    const prefix = lang() === 'en' ? 'Added:' : lang() === 'kk' ? 'Қосылды:' : 'Добавлено:';
    showToast(`${prefix} ${product.name} (${loc(variant.label)})`);
  }

  function bumpCartBadge() {
    document.querySelectorAll('.cart-trigger').forEach((btn) => {
      btn.classList.remove('is-bumped');
      void btn.offsetWidth;
      btn.classList.add('is-bumped');
      setTimeout(() => btn.classList.remove('is-bumped'), 400);
    });
  }

  function updateCartQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((i) => i.key !== key);
    saveCart();
    renderCart();
  }

  function openCart() {
    document.getElementById('cart-backdrop')?.classList.add('is-open');
    document.getElementById('cart-drawer')?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    document.getElementById('cart-backdrop')?.classList.remove('is-open');
    document.getElementById('cart-drawer')?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function renderCart() {
    const l = lang();
    const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);

    document.querySelectorAll('.cart-trigger__count').forEach((el) => {
      el.textContent = String(totalCount);
    });

    const itemsWrap = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const shipText = document.getElementById('shipping-text');
    const shipFill = document.getElementById('shipping-fill');
    const checkoutBtn = document.getElementById('cart-checkout-btn');

    if (shipText && shipFill) {
      const thresh = cfg.freeShippingThreshold || 15000;
      const pct = Math.min(100, (subtotal / thresh) * 100);
      shipFill.style.width = pct + '%';
      if (subtotal >= thresh) {
        shipText.innerHTML = l === 'en'
          ? '<strong>Free Almaty delivery</strong> unlocked!'
          : l === 'kk'
            ? '<strong>Алматы бойынша тегін жеткізу</strong> қосылды!'
            : '<strong>Бесплатная доставка по Алматы</strong> активирована!';
      } else {
        shipText.innerHTML = l === 'en'
          ? `Add <strong>${formatKZT(thresh - subtotal)}</strong> for free Almaty delivery`
          : l === 'kk'
            ? `Алматы бойынша тегін жеткізуге дейін: <strong>${formatKZT(thresh - subtotal)}</strong>`
            : `До бесплатной доставки по Алматы: <strong>${formatKZT(thresh - subtotal)}</strong>`;
      }
    }

    if (totalEl) totalEl.textContent = formatKZT(subtotal);
    if (checkoutBtn) checkoutBtn.disabled = state.cart.length === 0;
    if (!itemsWrap) return;

    if (!state.cart.length) {
      itemsWrap.innerHTML = `
        <div class="cart-empty">
          <p class="display-font" style="font-size:1.3rem; color:#111; margin-bottom:8px;">${l === 'en' ? 'Your cart is empty' : l === 'kk' ? 'Себет бос' : 'Пока пусто'}</p>
          <p style="font-size:0.86rem; margin-bottom:20px;">${l === 'en' ? 'Pick a fresh 250g/1kg roast or Dombra Drips — small-batch roasted in Almaty.' : l === 'kk' ? 'Жаңа қуырылған 250 г / 1 кг дән немесе Dombra Drip таңдаңыз.' : 'Добавьте пачку свежего зерна или дрипы — жарим малыми партиями в Алматы.'}</p>
          <a href="#catalog" class="btn btn--dark btn--sm" id="cart-empty-cta">${l === 'en' ? 'Browse Coffee' : l === 'kk' ? 'Каталогқа өту' : 'К каталогу'}</a>
        </div>
      `;
      document.getElementById('cart-empty-cta')?.addEventListener('click', closeCart);
      return;
    }

    itemsWrap.innerHTML = state.cart.map((item) => `
      <div class="cart-item">
        <div class="cart-item__swatch" style="--item-color:${item.color}">DOM<br>BRA</div>
        <div>
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__meta">${loc(item.variantLabel)} · ${loc(item.grind)}</div>
          <div class="cart-qty">
            <button type="button" data-qty-key="${item.key}" data-delta="-1" aria-label="−">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-key="${item.key}" data-delta="1" aria-label="+">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <strong style="font-size:0.95rem;">${formatKZT(item.price * item.qty)}</strong>
        </div>
      </div>
    `).join('');

    itemsWrap.querySelectorAll('[data-qty-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateCartQty(btn.getAttribute('data-qty-key'), Number(btn.getAttribute('data-delta')));
      });
    });
  }

  function checkoutViaWhatsApp() {
    if (!state.cart.length) return;
    const l = lang();
    const deliveryLabels = l === 'en'
      ? ['Almaty Courier', 'Kazakhstan Shipping', 'Speaking Club Pickup']
      : l === 'kk'
        ? ['Алматы курьер', 'Қазақстан бойынша', 'Speaking Club-тан алу']
        : ['Курьер Алматы', 'Доставка по РК', 'На встрече Speaking Club'];

    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const lines = l === 'en'
      ? [
          'Hi Dombra Coffee Roasters! I’d like to order:',
          '',
          ...state.cart.map((i, idx) => `${idx + 1}. ${i.name} (${loc(i.variantLabel)}, grind: ${loc(i.grind)}) × ${i.qty} = ${formatKZT(i.price * i.qty)}`),
          '',
          `Delivery: ${deliveryLabels[state.deliveryIdx]}`,
          `Total: ${formatKZT(subtotal)}`,
          '',
          '#FindYourRhythm'
        ]
      : l === 'kk'
        ? [
            'Сәлеметсіз бе, Dombra Coffee Roasters! Тапсырыс бергім келеді:',
            '',
            ...state.cart.map((i, idx) => `${idx + 1}. ${i.name} (${loc(i.variantLabel)}, тарту: ${loc(i.grind)}) × ${i.qty} = ${formatKZT(i.price * i.qty)}`),
            '',
            `Алу тәсілі: ${deliveryLabels[state.deliveryIdx]}`,
            `Барлығы: ${formatKZT(subtotal)}`,
            '',
            '#FindYourRhythm'
          ]
        : [
            'Здравствуйте, Dombra Coffee Roasters! Хочу оформить заказ:',
            '',
            ...state.cart.map((i, idx) => `${idx + 1}. ${i.name} (${loc(i.variantLabel)}, помол: ${loc(i.grind)}) × ${i.qty} = ${formatKZT(i.price * i.qty)}`),
            '',
            `Способ получения: ${deliveryLabels[state.deliveryIdx]}`,
            `Итого: ${formatKZT(subtotal)}`,
            '',
            '#FindYourRhythm'
          ];

    window.open(`https://wa.me/${cfg.whatsappPhone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    showToast(l === 'en' ? 'Opening WhatsApp with your order!' : l === 'kk' ? 'Тапсырыс дайын — WhatsApp ашылуда.' : 'Заказ сформирован — открываем WhatsApp.');
  }

  /* --- B2B КАЛЬКУЛЯТОР --- */
  function initB2BCalc() {
    const slider = document.getElementById('b2b-kg-slider');
    const kgOut = document.getElementById('b2b-kg-val');
    const priceOut = document.getElementById('b2b-price-kg');
    const cupsOut = document.getElementById('b2b-cups-val');
    const discountOut = document.getElementById('b2b-discount-val');
    const form = document.getElementById('b2b-form');

    function updateCalc() {
      if (!slider) return;
      const kg = Number(slider.value);
      let pricePerKg = 14800, discount = '15%';
      if (kg >= 30 && kg < 70) { pricePerKg = 13600; discount = '22%'; }
      if (kg >= 70 && kg < 120) { pricePerKg = 12800; discount = '27%'; }
      if (kg >= 120) { pricePerKg = 11900; discount = '32%'; }

      if (kgOut) kgOut.textContent = `${kg} ${lang() === 'en' ? 'kg' : 'кг'}`;
      if (priceOut) priceOut.textContent = formatKZT(pricePerKg);
      if (cupsOut) cupsOut.textContent = `~${(kg * 55).toLocaleString('ru-RU')}`;
      if (discountOut) discountOut.textContent = discount;
    }

    if (slider) {
      slider.addEventListener('input', updateCalc);
      window.addEventListener('dombra:langchange', updateCalc);
      updateCalc();
    }

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="company"]')?.value.trim() || 'Partner';
      const phone = form.querySelector('[name="phone"]')?.value.trim() || '';
      const kg = slider ? slider.value : '40';
      const msg = lang() === 'en'
        ? `Hi Dombra Coffee Roasters! Interested in wholesale roasting.\nCafe/Office: ${name}\nContact: ${phone}\nEst. volume: ${kg} kg/mo.\nWe’d love to try a free sample box.`
        : `Здравствуйте, Dombra Coffee Roasters! Интересует оптовая обжарка.\nЗаведение/офис: ${name}\nКонтакт: ${phone}\nОбъём: ~${kg} кг/мес.\nХотим заказать бесплатные образцы на пробу.`;
      window.open(`https://wa.me/${cfg.whatsappPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      form.reset();
    });
  }

  /* --- ЗАПИСЬ НА SPEAKING CLUB --- */
  function initClubForm() {
    const form = document.getElementById('club-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]')?.value.trim() || 'Guest';
      const slot = form.querySelector('[name="slot"]')?.value || 'Sunday 15:00';
      const level = form.querySelector('[name="level"]')?.value || 'Intermediate';
      const msg = lang() === 'en'
        ? `Hi Dombra Speaking Club! I’d love to join at Do. Star Coffee (163 Kunaev St).\nName: ${name}\nDay: ${slot}\nEnglish level: ${level}`
        : `Привет, Dombra Speaking Club! Хочу записаться на встречу в Do. Star Coffee (ул. Кунаева, 163).\nИмя: ${name}\nДень: ${slot}\nУровень: ${level}`;
      window.open(`https://wa.me/${cfg.whatsappPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      form.reset();
    });
  }

  function initOverlays() {
    document.querySelectorAll('[data-open-cart]').forEach((btn) => btn.addEventListener('click', openCart));
    document.getElementById('cart-close')?.addEventListener('click', closeCart);
    document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);
    document.getElementById('cart-checkout-btn')?.addEventListener('click', checkoutViaWhatsApp);

    document.querySelectorAll('.delivery-opt').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        state.deliveryIdx = idx;
        document.querySelectorAll('.delivery-opt').forEach((b, i) => b.classList.toggle('is-active', i === idx));
      });
    });

    document.getElementById('qv-close')?.addEventListener('click', closeQuickView);
    document.getElementById('quickview-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'quickview-modal') closeQuickView();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeQuickView(); closeCart(); }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    initCatalogControls();
    initOverlays();
    renderCart();
    initB2BCalc();
    initClubForm();

    window.addEventListener('dombra:langchange', () => {
      renderCatalog();
      renderCart();
      if (document.getElementById('quickview-modal')?.classList.contains('is-open')) {
        renderQuickViewContent();
      }
    });
  });
})();
