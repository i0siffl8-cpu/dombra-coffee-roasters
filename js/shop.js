/* ==========================================================================
   DOMBRA COFFEE ROASTERS — Hybrid Catalog JS:
   - Mode 1: «Трек-лист обжарки» + мобильная лента + свайп
   - Mode 2: «Компас вкуса» (интерактивная 2D-карта с магнитным прицелом)
   - Живая витрина с 12-полосным аудио-эквалайзером вкуса, весом и помолом
   - Полная поддержка RU / KZ / EN + Корзина с localStorage и WhatsApp
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'dombra_cart_v2';
  const cfg = window.DOMBRA_CONFIG || {};
  const products = window.DOMBRA_PRODUCTS || [];

  const state = {
    mode: 'tracklist', // 'tracklist' | 'compass' | 'grid'
    category: 'all',
    activeId: products[0] ? products[0].id : null,
    selectedVariantById: {},
    selectedGrindById: {},
    compassCursor: { x: 84, y: 18 },
    compassMatchPct: 100,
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

  function getFiltered() {
    return products.filter((p) => state.category === 'all' || p.category === state.category);
  }

  function ensureActiveInList(list) {
    if (!list.length) return null;
    let found = list.find((p) => p.id === state.activeId);
    if (!found) {
      found = list[0];
      state.activeId = found.id;
    }
    return found;
  }

  /* --- ВСПОМОГАТЕЛЬНЫЙ МАКЕТ ПАЧКИ DOMBRA --- */
  function buildPackVisual(p, variant) {
    const pos = p.imgPos || '50% 50%';
    if (p.useFullPhoto) {
      return `<img class="showcase-stage__photo" src="${p.photo}" alt="${p.name}" style="object-position:${pos}">`;
    }
    const themeClass = p.packTheme === 'light' ? 'dombra-pack--light' : '';
    const waveStroke = p.packTheme === 'light' ? '#e0a96d' : p.color;
    return `
      <img class="showcase-stage__photo" src="${p.photo}" alt="" style="object-position:${pos}; opacity:0.35; filter:grayscale(80%) contrast(1.1);">
      <div class="showcase-pack-wrap">
        <div class="dombra-pack ${themeClass}">
          <div class="dombra-pack__sheen"></div>
          <div class="dombra-pack__label">
            <div>
              <div class="dombra-pack__label-head">
                <span class="dombra-pack__origin">${loc(p.origin)}</span>
                <span class="dombra-pack__mini-logo">DOM<br>BRA</span>
              </div>
              <span class="dombra-pack__sub">${p.region}</span>
            </div>
            <svg class="dombra-pack__wave" viewBox="0 0 180 44" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-8 34 C 30 34, 48 8, 92 14 C 132 20, 148 36, 188 10" stroke="${waveStroke}" stroke-width="5.5" stroke-linecap="round"/>
              <path d="M-8 42 C 36 42, 54 18, 98 24 C 136 29, 154 42, 188 20" stroke="${p.packTheme === 'light' ? '#ffffff' : '#111111'}" stroke-width="4" stroke-linecap="round" opacity="0.88"/>
            </svg>
            <div>
              <div class="dombra-pack__rhythm">FIND YOUR<br>RHYTHM</div>
              <div class="dombra-pack__foot">
                <span>${loc(p.roast)}</span>
                <strong>${variant.weightCode}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* 4 музыкальных столбика для одного параметра вкуса */
  function eqBarsMarkup(val, color) {
    const factors = [0.68, 1.0, 0.84, 0.56];
    return factors.map((f) => {
      const h = Math.max(18, Math.min(100, Math.round(val * f)));
      return `<span class="eq-bar" style="height:${h}%; --eq-color:${color};"></span>`;
    }).join('');
  }

  /* --- 1. РЕНДЕР ТРЕК-ЛИСТА + МОБИЛЬНОЙ ЛЕНТЫ --- */
  function renderTracklist(list) {
    const panel = document.getElementById('tracklist-panel');
    const mobileStrip = document.getElementById('mobile-track-strip');
    if (!panel) return;

    panel.innerHTML = list.map((p, idx) => {
      const isAct = p.id === state.activeId;
      const vIdx = state.selectedVariantById[p.id] ?? 0;
      const variant = p.variants[vIdx];
      const num = String(idx + 1).padStart(2, '0');
      const notes = (loc(p.notes) || []).join(' · ');

      return `
        <div class="track-row ${isAct ? 'is-active' : ''}" data-track-id="${p.id}" role="button" tabindex="0">
          <span class="track-row__num">${num}</span>
          <div class="track-row__main">
            <div class="track-row__head">
              <span class="track-row__dot" style="background:${p.color}"></span>
              <span class="track-row__name">${p.name}</span>
              <span class="track-row__pill">${loc(p.score)}</span>
            </div>
            <div class="track-row__notes">${notes}</div>
          </div>
          <span class="track-row__price">${formatKZT(variant.price)}</span>
          <button type="button" class="track-row__quick" data-track-add="${p.id}" aria-label="Add">+</button>
        </div>
      `;
    }).join('');

    if (mobileStrip) {
      mobileStrip.innerHTML = list.map((p, idx) => {
        const isAct = p.id === state.activeId;
        const num = String(idx + 1).padStart(2, '0');
        return `
          <button type="button" class="mobile-track-chip ${isAct ? 'is-active' : ''}" data-track-id="${p.id}">
            <span class="track-row__dot" style="background:${p.color}"></span>
            <span>${num} ${p.name}</span>
          </button>
        `;
      }).join('');
    }
  }

  /* --- ВСПОМОГАТЕЛЬНЫЙ МАКЕТ ПАЧКИ ДЛЯ КАРТОЧКИ ВИТРИНЫ --- */
  function buildCardVisual(p, variant) {
    const pos = p.imgPos || '50% 50%';
    if (p.useFullPhoto) {
      return `<img class="coffee-card__photo" src="${p.photo}" alt="${p.name}" loading="lazy" style="object-position:${pos}">`;
    }
    const themeClass = p.packTheme === 'light' ? 'dombra-pack--light' : '';
    const waveStroke = p.packTheme === 'light' ? '#e0a96d' : p.color;
    return `
      <img class="coffee-card__photo" src="${p.photo}" alt="" loading="lazy" style="object-position:${pos}; opacity:0.32; filter:grayscale(85%) contrast(1.1);">
      <div class="coffee-card__pack-wrap">
        <div class="dombra-pack ${themeClass}">
          <div class="dombra-pack__sheen"></div>
          <div class="dombra-pack__label">
            <div>
              <div class="dombra-pack__label-head">
                <span class="dombra-pack__origin">${loc(p.origin)}</span>
                <span class="dombra-pack__mini-logo">DOM<br>BRA</span>
              </div>
              <span class="dombra-pack__sub">${p.region}</span>
            </div>
            <svg class="dombra-pack__wave" viewBox="0 0 180 44" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-8 34 C 30 34, 48 8, 92 14 C 132 20, 148 36, 188 10" stroke="${waveStroke}" stroke-width="5.5" stroke-linecap="round"/>
              <path d="M-8 42 C 36 42, 54 18, 98 24 C 136 29, 154 42, 188 20" stroke="${p.packTheme === 'light' ? '#ffffff' : '#111111'}" stroke-width="4" stroke-linecap="round" opacity="0.88"/>
            </svg>
            <div>
              <div class="dombra-pack__rhythm">FIND YOUR<br>RHYTHM</div>
              <div class="dombra-pack__foot">
                <span>${loc(p.roast)}</span>
                <strong>${variant.weightCode}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* --- 2. РЕНДЕР 2D КОМПАСА ВКУСА (V13: 60 FPS без лишней перерисовки DOM) --- */
  function updateCompassVisuals(list) {
    const reticle = document.getElementById('compass-reticle');
    const spotlight = document.getElementById('compass-spotlight');
    const pathEl = document.getElementById('compass-link-path');
    const glowEl = document.getElementById('compass-link-glow');
    const matchText = document.getElementById('compass-match-text');
    const matchDot = document.getElementById('compass-match-dot');
    const nodesWrap = document.getElementById('compass-nodes');

    const activeProd = list.find((p) => p.id === state.activeId) || list[0];
    if (!activeProd) return;

    const rawColor = activeProd.color || '#e0a96d';
    const color = rawColor === '#111111' ? '#e0a96d' : rawColor;
    const cx = state.compassCursor.x;
    const cy = state.compassCursor.y;

    if (reticle) {
      reticle.style.left = cx + '%';
      reticle.style.top = cy + '%';
      reticle.style.setProperty('--reticle-color', color);
    }

    if (spotlight) {
      spotlight.style.left = cx + '%';
      spotlight.style.top = cy + '%';
      spotlight.style.setProperty('--spot-color', color);
    }

    if (activeProd.compass && (pathEl || glowEl)) {
      const x1 = cx * 4;
      const y1 = cy * 4;
      const x2 = activeProd.compass.x * 4;
      const y2 = activeProd.compass.y * 4;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      const bend = Math.min(32, dist * 0.22);
      const nx = dist > 1 ? (-dy / dist) * bend : 0;
      const ny = dist > 1 ? (dx / dist) * bend : 0;
      const dStr = `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;

      if (pathEl) {
        pathEl.setAttribute('d', dStr);
        pathEl.setAttribute('stroke', color);
      }
      if (glowEl) {
        glowEl.setAttribute('d', dStr);
        glowEl.setAttribute('stroke', color);
      }
    }

    if (matchText) {
      const l = lang();
      const word = l === 'en' ? 'match' : l === 'kk' ? 'сәйкестік' : 'совпадение';
      matchText.textContent = `${state.compassMatchPct}% ${word} · ${activeProd.name}`;
    }
    if (matchDot) {
      matchDot.style.background = color;
      matchDot.style.boxShadow = `0 0 10px ${color}`;
    }

    // Подсвечиваем активный квадрант настроения
    const activeQuad = (cy < 50 ? 't' : 'b') + (cx < 50 ? 'l' : 'r');
    document.querySelectorAll('.compass-quad[data-quad]').forEach((q) => {
      q.classList.toggle('is-lit', q.getAttribute('data-quad') === activeQuad);
    });

    // Обновляем класс активной точки без перестройки DOM
    if (nodesWrap) {
      nodesWrap.querySelectorAll('[data-compass-id]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-compass-id') === state.activeId);
      });
    }

    // Подсветка активного пресета
    document.querySelectorAll('[data-compass-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-compass-preset') === state.activeId);
    });
  }

  function renderCompass(list) {
    const nodesWrap = document.getElementById('compass-nodes');
    if (!nodesWrap) return;

    nodesWrap.innerHTML = list.map((p) => {
      const isAct = p.id === state.activeId;
      const cx = p.compass ? p.compass.x : 50;
      const cy = p.compass ? p.compass.y : 50;
      const nodeColor = p.color === '#111111' ? '#e0a96d' : p.color;
      const shortName = p.name
        .replace('Colombia ', '')
        .replace('Nicaragua ', '')
        .replace('Ethiopia ', 'Eth. ')
        .replace('Dombra Drip · Mix', 'Drip Mix');
      return `
        <button type="button" class="compass-node ${isAct ? 'is-active' : ''}" data-compass-id="${p.id}" style="left:${cx}%; top:${cy}%; --node-color:${nodeColor};">
          <span class="compass-node__dot"></span>
          <span class="compass-node__label">${shortName}</span>
        </button>
      `;
    }).join('');

    updateCompassVisuals(list);
  }

  /* --- 3. РЕЖИМ «ВИТРИНА»: КОМПАКТНЫЕ КАРТОЧКИ (V13) --- */
  function renderCardsGrid(list) {
    const grid = document.getElementById('cards-grid-panel');
    if (!grid) return;

    const l = lang();
    const lblAcid = l === 'en' ? 'Acid' : l === 'kk' ? 'Қышқ.' : 'Кисл.';
    const lblSweet = l === 'en' ? 'Sweet' : l === 'kk' ? 'Тәтті' : 'Слад.';
    const lblBody = l === 'en' ? 'Body' : l === 'kk' ? 'Тығыз.' : 'Плотн.';
    const lblAdd = l === 'en' ? 'Add' : l === 'kk' ? 'Қосу' : 'В корзину';
    const lblDetails = l === 'en' ? 'Details →' : l === 'kk' ? 'Толығырақ →' : 'Подробнее →';

    grid.innerHTML = list.map((p) => {
      const vIdx = state.selectedVariantById[p.id] ?? 0;
      const variant = p.variants[vIdx];
      const notes = (loc(p.notes) || []).slice(0, 3);

      return `
        <article class="coffee-card" style="--card-color:${p.color};">
          <div class="coffee-card__media" data-card-qv="${p.id}">
            ${buildCardVisual(p, variant)}
            <div class="coffee-card__shade"></div>
            <div class="coffee-card__top">
              <span class="coffee-card__badge">${loc(p.badge)}</span>
              <span class="coffee-card__score">${loc(p.score)}</span>
            </div>
            <span class="coffee-card__qv-hint">${lblDetails}</span>
          </div>

          <div class="coffee-card__body">
            <div>
              <h3 class="coffee-card__title" data-card-qv="${p.id}">${p.name}</h3>
              <div class="coffee-card__sub">${p.region} · ${loc(p.process)}</div>
            </div>

            <div class="coffee-card__notes">
              ${notes.map((n) => `<span class="coffee-card__note">${n}</span>`).join('')}
            </div>

            <div class="coffee-card__bars">
              <div>
                <div class="mini-meter__head"><span>${lblAcid}</span></div>
                <div class="mini-meter__track"><div class="mini-meter__fill" style="width:${p.taste.acidity}%; --bar-color:${p.color};"></div></div>
              </div>
              <div>
                <div class="mini-meter__head"><span>${lblSweet}</span></div>
                <div class="mini-meter__track"><div class="mini-meter__fill" style="width:${p.taste.sweetness}%; --bar-color:#141414;"></div></div>
              </div>
              <div>
                <div class="mini-meter__head"><span>${lblBody}</span></div>
                <div class="mini-meter__track"><div class="mini-meter__fill" style="width:${p.taste.body}%; --bar-color:#c87941;"></div></div>
              </div>
            </div>

            <div class="coffee-card__variants">
              ${p.variants.map((v, idx) => `
                <button type="button" class="coffee-card__var-btn ${idx === vIdx ? 'is-active' : ''}" data-card-var-id="${p.id}" data-card-var-idx="${idx}">
                  ${loc(v.label)}
                </button>
              `).join('')}
            </div>

            <div class="coffee-card__foot">
              <span class="coffee-card__price">${formatKZT(variant.price)}</span>
              <button type="button" class="coffee-card__add" data-card-add="${p.id}">
                <span>${lblAdd}</span> <span>+</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* --- 3. РЕНДЕР ПРАВОЙ ЖИВОЙ ВИТРИНЫ-ПОДИУМА --- */
  function renderShowcase(list) {
    const card = document.getElementById('showcase-card');
    if (!card) return;
    const p = ensureActiveInList(list);
    if (!p) return;

    const l = lang();
    const vIdx = state.selectedVariantById[p.id] ?? 0;
    const gIdx = state.selectedGrindById[p.id] ?? 0;
    const variant = p.variants[vIdx];
    const notes = loc(p.notes) || [];
    const grinds = loc(p.grinds) || [];

    const lblAcid = l === 'en' ? 'Acidity' : l === 'kk' ? 'Қышқылдық' : 'Кислотность';
    const lblSweet = l === 'en' ? 'Sweetness' : l === 'kk' ? 'Тәттілік' : 'Сладость';
    const lblBody = l === 'en' ? 'Body' : l === 'kk' ? 'Тығыздық' : 'Плотность';
    const lblGrind = l === 'en' ? 'Grind (free)' : l === 'kk' ? 'Тарту (тегін)' : 'Помол (бесплатно)';
    const lblRecipe = l === 'en' ? 'Brew recipe' : l === 'kk' ? 'Дайындау рецепті' : 'Рецепт заваривания';
    const lblAdd = l === 'en' ? 'Add to cart' : l === 'kk' ? 'Себетке салу' : 'В корзину';

    card.innerHTML = `
      <div class="showcase-stage" id="showcase-stage-swipe">
        ${buildPackVisual(p, variant)}
        <div class="showcase-stage__shade"></div>
        <div class="showcase-stage__top">
          <span class="showcase-badge">${loc(p.badge)}</span>
          <span class="showcase-score">${loc(p.score)}</span>
        </div>
        <div class="showcase-nav-arrows">
          <button type="button" class="showcase-arrow" data-step-dir="-1" aria-label="Prev">←</button>
          <button type="button" class="showcase-arrow" data-step-dir="1" aria-label="Next">→</button>
        </div>
      </div>

      <div class="showcase-body">
        <div class="showcase-head">
          <div>
            <h3 class="showcase-title">${p.name}</h3>
            <div class="showcase-sub">${p.region} · ${loc(p.process)}</div>
          </div>
        </div>

        <div class="flavor-tags">
          ${notes.map((n) => `<span class="flavor-tag">${n}</span>`).join('')}
        </div>

        <p class="showcase-desc">${loc(p.description)}</p>

        <!-- Аудио-эквалайзер вкуса -->
        <div class="taste-eq">
          <div class="eq-col">
            <div class="eq-bars">${eqBarsMarkup(p.taste.acidity, p.color)}</div>
            <div class="eq-label"><span>${lblAcid}</span><strong>${Math.round(p.taste.acidity / 10)}/10</strong></div>
          </div>
          <div class="eq-col">
            <div class="eq-bars">${eqBarsMarkup(p.taste.sweetness, '#141414')}</div>
            <div class="eq-label"><span>${lblSweet}</span><strong>${Math.round(p.taste.sweetness / 10)}/10</strong></div>
          </div>
          <div class="eq-col">
            <div class="eq-bars">${eqBarsMarkup(p.taste.body, '#c87941')}</div>
            <div class="eq-label"><span>${lblBody}</span><strong>${Math.round(p.taste.body / 10)}/10</strong></div>
          </div>
        </div>

        <!-- Выбор веса -->
        <div class="variant-switcher">
          ${p.variants.map((v, idx) => `
            <button type="button" class="variant-btn ${idx === vIdx ? 'is-active' : ''}" data-sc-variant="${idx}">
              ${loc(v.label)} · ${formatKZT(v.price)}
            </button>
          `).join('')}
        </div>

        <!-- Выбор помола -->
        <div>
          <div style="font-size:0.66rem; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#6b655c; margin-bottom:6px;">${lblGrind}</div>
          <div class="grind-grid">
            ${grinds.map((g, idx) => `
              <button type="button" class="grind-chip ${idx === gIdx ? 'is-active' : ''}" data-sc-grind="${idx}">${g}</button>
            `).join('')}
          </div>
        </div>

        <!-- Рецепт от обжарщика -->
        <div class="showcase-recipe">
          <strong>${lblRecipe}</strong>
          ${loc(p.recipe)}
        </div>

        <div class="showcase-buy-row">
          <div class="showcase-price">${formatKZT(variant.price)}</div>
          <button type="button" class="btn btn--dark" data-sc-add="${p.id}">
            ${lblAdd} <span class="btn__arrow">→</span>
          </button>
        </div>
      </div>
    `;
  }

  /* --- ОБЩИЙ РЕНДЕР КАТАЛОГА --- */
  function renderCatalog() {
    const list = getFiltered();
    ensureActiveInList(list);

    const meta = document.getElementById('catalog-meta');
    if (meta) {
      const l = lang();
      meta.textContent = l === 'en'
        ? `Freshly roasted in Almaty · ${list.length} lots`
        : l === 'kk'
          ? `Алматыда жаңа қуырылған · ${list.length} сорт`
          : `Свежая обжарка в Алматы · ${list.length} лотов`;
    }

    const stage = document.getElementById('catalog-stage');
    const trackPanel = document.getElementById('tracklist-panel');
    const compassPanel = document.getElementById('compass-panel');
    const mobileStrip = document.getElementById('mobile-track-strip');
    const cardsGrid = document.getElementById('cards-grid-panel');

    const isGrid = state.mode === 'grid';
    if (stage) stage.classList.toggle('is-hidden', isGrid);
    if (cardsGrid) cardsGrid.classList.toggle('is-hidden', !isGrid);
    if (trackPanel) trackPanel.classList.toggle('is-hidden', state.mode !== 'tracklist');
    if (compassPanel) compassPanel.classList.toggle('is-hidden', state.mode !== 'compass');
    if (mobileStrip) mobileStrip.classList.toggle('is-hidden', state.mode !== 'tracklist');

    document.querySelectorAll('[data-catalog-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-catalog-mode') === state.mode);
    });

    renderTracklist(list);
    renderCompass(list);
    renderShowcase(list);
    renderCardsGrid(list);
  }

  function selectProduct(id, syncCompass = true) {
    const list = getFiltered();
    const p = list.find((item) => item.id === id);
    if (!p) return;
    state.activeId = p.id;
    if (syncCompass && p.compass) {
      state.compassCursor = { x: p.compass.x, y: p.compass.y };
      state.compassMatchPct = 100;
    }
    renderTracklist(list);
    updateCompassVisuals(list);
    renderShowcase(list);
  }

  function stepProduct(delta) {
    const list = getFiltered();
    if (!list.length) return;
    const idx = list.findIndex((p) => p.id === state.activeId);
    const next = list[(idx + delta + list.length) % list.length];
    selectProduct(next.id, true);
  }

  /* --- ИНТЕРАКТИВ 2D КОМПАСА ВКУСА (60 FPS) --- */
  function handleCompassPointer(e) {
    const board = document.getElementById('compass-board');
    if (!board) return;
    const rect = board.getBoundingClientRect();
    const x = Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));

    state.compassCursor = { x, y };

    // Ищем ближайший лот по Евклидову расстоянию на карте вкуса
    const list = getFiltered();
    let best = list[0];
    let minDist = Infinity;
    for (const p of list) {
      if (!p.compass) continue;
      const d = Math.hypot(p.compass.x - x, p.compass.y - y);
      if (d < minDist) {
        minDist = d;
        best = p;
      }
    }

    state.compassMatchPct = Math.max(72, Math.min(100, Math.round(100 - minDist * 0.52)));
    const changed = best && best.id !== state.activeId;
    if (best) state.activeId = best.id;

    // Мгновенно двигаем прицел, прожектор и кривую без перестройки DOM
    updateCompassVisuals(list);
    if (changed) {
      renderShowcase(list);
      renderTracklist(list);
    }
  }

  function initCatalogControls() {
    // Переключатель режимов Трек-лист | Компас вкуса
    document.querySelectorAll('[data-catalog-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.getAttribute('data-catalog-mode');
        const active = products.find((p) => p.id === state.activeId);
        if (active && active.compass) {
          state.compassCursor = { x: active.compass.x, y: active.compass.y };
          state.compassMatchPct = 100;
        }
        renderCatalog();
      });
    });

    // Фильтры категорий
    document.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.category = tab.getAttribute('data-category');
        document.querySelectorAll('.filter-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
        renderCatalog();
      });
    });

    // Клики и плавное наведение в Трек-листе
    const trackPanel = document.getElementById('tracklist-panel');
    if (trackPanel) {
      trackPanel.addEventListener('click', (e) => {
        const quickAdd = e.target.closest('[data-track-add]');
        if (quickAdd) {
          e.stopPropagation();
          const id = quickAdd.getAttribute('data-track-add');
          const p = products.find((item) => item.id === id);
          if (p) addToCart(p, state.selectedVariantById[id] ?? 0, state.selectedGrindById[id] ?? 0);
          return;
        }
        const row = e.target.closest('[data-track-id]');
        if (row) selectProduct(row.getAttribute('data-track-id'), true);
      });

      // На десктопе — плавное переключение витрины по наведению на строку
      trackPanel.addEventListener('mouseenter', () => {}, true);
      trackPanel.addEventListener('mouseover', (e) => {
        if (window.matchMedia('(hover: none)').matches) return;
        const row = e.target.closest('[data-track-id]');
        if (!row) return;
        const id = row.getAttribute('data-track-id');
        if (id && id !== state.activeId) selectProduct(id, true);
      });
    }

    // Мобильная свайп-лента чипов
    document.getElementById('mobile-track-strip')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-track-id]');
      if (chip) selectProduct(chip.getAttribute('data-track-id'), true);
    });

    // События внутри правой Витрины (вес, помол, стрелки, купить, свайп)
    const showcase = document.getElementById('showcase-card');
    if (showcase) {
      showcase.addEventListener('click', (e) => {
        const stepBtn = e.target.closest('[data-step-dir]');
        if (stepBtn) {
          stepProduct(Number(stepBtn.getAttribute('data-step-dir')));
          return;
        }
        const varBtn = e.target.closest('[data-sc-variant]');
        if (varBtn) {
          state.selectedVariantById[state.activeId] = Number(varBtn.getAttribute('data-sc-variant'));
          renderCatalog();
          return;
        }
        const grindBtn = e.target.closest('[data-sc-grind]');
        if (grindBtn) {
          state.selectedGrindById[state.activeId] = Number(grindBtn.getAttribute('data-sc-grind'));
          renderCatalog();
          return;
        }
        const addBtn = e.target.closest('[data-sc-add]');
        if (addBtn) {
          const id = addBtn.getAttribute('data-sc-add');
          const p = products.find((item) => item.id === id);
          if (p) addToCart(p, state.selectedVariantById[id] ?? 0, state.selectedGrindById[id] ?? 0);
        }
      });

      // Тач-свайп влево/вправо по обложке витрины на телефоне
      let touchStartX = 0;
      showcase.addEventListener('touchstart', (e) => {
        if (e.target.closest('#showcase-stage-swipe')) touchStartX = e.touches[0].clientX;
      }, { passive: true });
      showcase.addEventListener('touchend', (e) => {
        if (!touchStartX) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = 0;
        if (Math.abs(dx) > 48) stepProduct(dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    // 2D Компас: плавное ведение курсора, клик и перетаскивание
    const board = document.getElementById('compass-board');
    if (board) {
      let dragging = false;
      board.addEventListener('pointerdown', (e) => {
        const node = e.target.closest('[data-compass-id]');
        if (node) {
          selectProduct(node.getAttribute('data-compass-id'), true);
          return;
        }
        dragging = true;
        handleCompassPointer(e);
      });
      board.addEventListener('pointermove', (e) => {
        if (dragging || e.pointerType === 'mouse') {
          if (!dragging && e.target.closest('[data-compass-id]')) {
            const nodeId = e.target.closest('[data-compass-id]').getAttribute('data-compass-id');
            if (nodeId && nodeId !== state.activeId) selectProduct(nodeId, true);
            return;
          }
          handleCompassPointer(e);
        }
      });
      const stop = () => { dragging = false; };
      window.addEventListener('pointerup', stop);
      window.addEventListener('pointercancel', stop);
    }

    // 3-й режим «Витрина»: переключение веса, быстрый + и открытие Quick View
    const cardsGrid = document.getElementById('cards-grid-panel');
    if (cardsGrid) {
      cardsGrid.addEventListener('click', (e) => {
        const varBtn = e.target.closest('[data-card-var-id]');
        if (varBtn) {
          const id = varBtn.getAttribute('data-card-var-id');
          state.selectedVariantById[id] = Number(varBtn.getAttribute('data-card-var-idx'));
          renderCardsGrid(getFiltered());
          if (id === state.activeId) renderShowcase(getFiltered());
          return;
        }
        const addBtn = e.target.closest('[data-card-add]');
        if (addBtn) {
          const id = addBtn.getAttribute('data-card-add');
          const p = products.find((item) => item.id === id);
          if (p) addToCart(p, state.selectedVariantById[id] ?? 0, state.selectedGrindById[id] ?? 0);
          return;
        }
        const qvTrigger = e.target.closest('[data-card-qv]');
        if (qvTrigger) {
          const id = qvTrigger.getAttribute('data-card-qv');
          const p = products.find((item) => item.id === id);
          if (p) openQuickView(p);
        }
      });
    }

    // 3 пресета под Компасом вкуса
    document.querySelectorAll('[data-compass-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = 'all';
        document.querySelectorAll('.filter-tab').forEach((t) =>
          t.classList.toggle('is-active', t.getAttribute('data-category') === 'all')
        );
        const id = btn.getAttribute('data-compass-preset');
        selectProduct(id, true);
      });
    });

    // Быстрые кнопки добавления вне каталога (Hero 3D-пачка, Dombra Drip)
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-add]');
      if (!btn) return;
      const id = btn.getAttribute('data-quick-add');
      const product = products.find((p) => p.id === id);
      if (product) addToCart(product, 0, 0);
    });
  }

  /* --- КОРЗИНА (CART DRAWER + WHATSAPP CHECKOUT) --- */
  function addToCart(product, variantIdx, grindIdx) {
    const variant = product.variants[variantIdx] || product.variants[0];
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
    document.querySelectorAll('.cart-trigger, .mobile-dock__cart').forEach((btn) => {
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

  /* --- ОПТОВЫЙ КАЛЬКУЛЯТОР --- */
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

  /* --- QUICK VIEW MODAL (ДЛЯ КАРТОЧЕК ВИТРИНЫ) --- */
  function openQuickView(product) {
    state.quickViewProduct = product;
    state.quickViewVariantIdx = state.selectedVariantById[product.id] ?? 0;
    state.quickViewGrindIdx = state.selectedGrindById[product.id] ?? 0;
    renderQuickView();
    document.getElementById('quickview-modal')?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    document.getElementById('quickview-modal')?.classList.remove('is-open');
    document.body.style.overflow = '';
    state.quickViewProduct = null;
  }

  function renderQuickView() {
    const p = state.quickViewProduct;
    if (!p) return;
    const media = document.getElementById('qv-media');
    const body = document.getElementById('qv-body');
    if (!media || !body) return;

    const l = lang();
    const v = p.variants[state.quickViewVariantIdx] || p.variants[0];
    const grinds = loc(p.grinds) || [];
    const notes = loc(p.notes) || [];

    const lblRegion = l === 'en' ? 'Region' : l === 'kk' ? 'Аймақ' : 'Регион';
    const lblProcess = l === 'en' ? 'Process' : l === 'kk' ? 'Өңдеу' : 'Обработка';
    const lblRoast = l === 'en' ? 'Roast' : l === 'kk' ? 'Қуыру' : 'Обжарка';
    const lblScore = l === 'en' ? 'Score' : l === 'kk' ? 'Бағасы' : 'Оценка';
    const lblGrind = l === 'en' ? 'Grind (free)' : l === 'kk' ? 'Тарту (тегін)' : 'Помол (бесплатно)';
    const lblRecipe = l === 'en' ? 'Brew recipe' : l === 'kk' ? 'Дайындау рецепті' : 'Рецепт заваривания';
    const lblAdd = l === 'en' ? 'Add to cart' : l === 'kk' ? 'Себетке салу' : 'В корзину';
    const lblAcid = l === 'en' ? 'Acidity' : l === 'kk' ? 'Қышқылдық' : 'Кислотность';
    const lblSweet = l === 'en' ? 'Sweetness' : l === 'kk' ? 'Тәттілік' : 'Сладость';
    const lblBody = l === 'en' ? 'Body' : l === 'kk' ? 'Тығыздық' : 'Плотность';

    media.innerHTML = `
      <div class="showcase-stage" style="width:100%; height:100%; border-radius:14px; min-height:280px;">
        ${buildPackVisual(p, v)}
        <div class="showcase-stage__shade"></div>
        <div class="showcase-stage__top">
          <span class="showcase-badge">${loc(p.badge)}</span>
          <span class="showcase-score">${loc(p.score)}</span>
        </div>
      </div>
    `;

    body.innerHTML = `
      <div>
        <h3 class="showcase-title" style="font-size:1.65rem;">${p.name}</h3>
        <div class="showcase-sub">${p.region} · ${loc(p.process)}</div>
      </div>

      <div class="flavor-tags">
        ${notes.map((n) => `<span class="flavor-tag">${n}</span>`).join('')}
      </div>

      <p class="showcase-desc">${loc(p.description)}</p>

      <div class="taste-eq">
        <div class="eq-col">
          <div class="eq-bars">${eqBarsMarkup(p.taste.acidity, p.color)}</div>
          <div class="eq-label"><span>${lblAcid}</span><strong>${Math.round(p.taste.acidity / 10)}/10</strong></div>
        </div>
        <div class="eq-col">
          <div class="eq-bars">${eqBarsMarkup(p.taste.sweetness, '#141414')}</div>
          <div class="eq-label"><span>${lblSweet}</span><strong>${Math.round(p.taste.sweetness / 10)}/10</strong></div>
        </div>
        <div class="eq-col">
          <div class="eq-bars">${eqBarsMarkup(p.taste.body, '#c87941')}</div>
          <div class="eq-label"><span>${lblBody}</span><strong>${Math.round(p.taste.body / 10)}/10</strong></div>
        </div>
      </div>

      <div class="modal-specs">
        <div><span>${lblRegion}</span><strong>${p.region}</strong></div>
        <div><span>${lblProcess}</span><strong>${loc(p.process)}</strong></div>
        <div><span>${lblRoast}</span><strong>${loc(p.roast)}</strong></div>
        <div><span>${lblScore}</span><strong>${loc(p.score)}</strong></div>
      </div>

      <div class="variant-switcher">
        ${p.variants.map((vr, idx) => `
          <button type="button" class="variant-btn ${idx === state.quickViewVariantIdx ? 'is-active' : ''}" data-qv-var="${idx}">
            ${loc(vr.label)} · ${formatKZT(vr.price)}
          </button>
        `).join('')}
      </div>

      <div>
        <div style="font-size:0.66rem; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:#6b655c; margin-bottom:6px;">${lblGrind}</div>
        <div class="grind-grid">
          ${grinds.map((g, idx) => `
            <button type="button" class="grind-chip ${idx === state.quickViewGrindIdx ? 'is-active' : ''}" data-qv-grind="${idx}">${g}</button>
          `).join('')}
        </div>
      </div>

      <div class="modal-recipe">
        <strong>${lblRecipe}</strong>
        ${loc(p.recipe)}
      </div>

      <div class="showcase-buy-row">
        <div class="showcase-price">${formatKZT(v.price)}</div>
        <button type="button" class="btn btn--dark" id="qv-add-btn">
          ${lblAdd} <span class="btn__arrow">→</span>
        </button>
      </div>
    `;

    body.querySelectorAll('[data-qv-var]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quickViewVariantIdx = Number(btn.getAttribute('data-qv-var'));
        state.selectedVariantById[p.id] = state.quickViewVariantIdx;
        renderQuickView();
        renderCardsGrid(getFiltered());
      });
    });

    body.querySelectorAll('[data-qv-grind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quickViewGrindIdx = Number(btn.getAttribute('data-qv-grind'));
        state.selectedGrindById[p.id] = state.quickViewGrindIdx;
        renderQuickView();
      });
    });

    document.getElementById('qv-add-btn')?.addEventListener('click', () => {
      addToCart(p, state.quickViewVariantIdx, state.quickViewGrindIdx);
      closeQuickView();
    });
  }

  function initOverlays() {
    document.querySelectorAll('[data-open-cart]').forEach((btn) => btn.addEventListener('click', openCart));
    document.getElementById('cart-close')?.addEventListener('click', closeCart);
    document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);
    document.getElementById('cart-checkout-btn')?.addEventListener('click', checkoutViaWhatsApp);

    document.getElementById('qv-close')?.addEventListener('click', closeQuickView);
    document.getElementById('quickview-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'quickview-modal') closeQuickView();
    });

    document.querySelectorAll('.delivery-opt').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        state.deliveryIdx = idx;
        document.querySelectorAll('.delivery-opt').forEach((b, i) => b.classList.toggle('is-active', i === idx));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        closeQuickView();
      }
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
      if (state.quickViewProduct) renderQuickView();
    });
  });
})();
