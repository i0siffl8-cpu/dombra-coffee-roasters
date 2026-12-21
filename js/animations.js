/* ==========================================================================
   DOMBRA COFFEE ROASTERS — Silky 60fps Animations, Dombra Logo Audio & Strings
   ========================================================================== */

(function () {
  'use strict';

  function currentLang() {
    return window.DOMBRA_I18N ? window.DOMBRA_I18N.getLang() : 'ru';
  }

  /* --- 1. PRELOADER --- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const tempEl = document.getElementById('preloader-temp');
    if (!preloader) {
      document.body.classList.add('is-ready');
      return;
    }

    const seen = sessionStorage.getItem('dombra_intro_seen');
    const duration = seen ? 240 : 880;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (tempEl) tempEl.textContent = Math.round(158 + 48 * eased) + '°C';

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('dombra_intro_seen', '1');
        setTimeout(() => {
          preloader.classList.add('is-done');
          document.body.classList.add('is-ready');
          setTimeout(() => { preloader.style.display = 'none'; }, 900);
        }, seen ? 30 : 100);
      }
    }
    requestAnimationFrame(tick);
  }

  /* --- 2. WEB AUDIO: Квартовый строй домбры (G3 + D3) --- */
  const DombraAudio = {
    enabled: false,
    ctx: null,
    frequencies: [196.0, 146.83],
    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled && !this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.enabled && this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      if (this.enabled) {
        this.pluck(0, 0.22);
        setTimeout(() => this.pluck(1, 0.2), 140);
      }
      return this.enabled;
    },
    pluck(idx, velocity = 0.2) {
      if (!this.enabled || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        const freq = this.frequencies[idx % 2];
        const osc = this.ctx.createOscillator();
        const over = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        over.type = 'sine';
        over.frequency.setValueAtTime(freq * 2, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1480, now);
        filter.frequency.exponentialRampToValueAtTime(240, now + 0.85);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(Math.min(0.22, velocity), now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.05);

        osc.connect(filter);
        over.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        over.start(now);
        osc.stop(now + 1.1);
        over.stop(now + 1.1);
      } catch (_) {}
    }
  };

  function initSoundAndLogo() {
    const btn = document.getElementById('sound-toggle');
    const updateLabel = () => {
      if (!btn) return;
      const lbl = btn.querySelector('.sound-toggle__label');
      if (!lbl) return;
      const t = window.DOMBRA_I18N ? window.DOMBRA_I18N.t : (k) => k;
      lbl.textContent = DombraAudio.enabled ? t('btn_sound_on') : t('btn_sound');
    };

    if (btn) {
      btn.addEventListener('click', () => {
        const on = DombraAudio.toggle();
        btn.classList.toggle('is-on', on);
        updateLabel();
      });
      window.addEventListener('dombra:langchange', updateLabel);
    }

    // Нежный щипок домбры при наведении на главный логотип (когда звук включён)
    document.querySelectorAll('.brand-logo--morph').forEach((logo) => {
      logo.addEventListener('mouseenter', () => {
        DombraAudio.pluck(0, 0.16);
        setTimeout(() => DombraAudio.pluck(1, 0.14), 95);
      });
    });
  }

  /* --- 3. ИНТЕРАКТИВНЫЕ СТРУНЫ ДОМБРЫ В HERO (0% CPU в покое) --- */
  function initDombraStrings() {
    const canvas = document.getElementById('dombra-strings');
    const hero = document.getElementById('hero');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null, isHeroVisible = true, lastMouseY = null;

    const strings = [
      { yRatio: 0.34, amp: 0, vel: 0, pluckX: 0.4, baseColor: 'rgba(255, 255, 255, 0.18)', activeColor: '#e0a96d', lastPluck: 0 },
      { yRatio: 0.385, amp: 0, vel: 0, pluckX: 0.4, baseColor: 'rgba(224, 169, 109, 0.22)', activeColor: '#ffffff', lastPluck: 0 }
    ];

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      let stillMoving = false;

      for (let i = 0; i < strings.length; i++) {
        const s = strings[i];
        s.vel += -0.18 * s.amp;
        s.vel *= 0.91;
        s.amp += s.vel;

        if (Math.abs(s.amp) < 0.04 && Math.abs(s.vel) < 0.04) {
          s.amp = 0; s.vel = 0;
        } else {
          stillMoving = true;
        }

        const baseY = height * s.yRatio;
        const energy = Math.min(1, Math.abs(s.amp) / 16);

        ctx.beginPath();
        ctx.moveTo(0, baseY);
        ctx.quadraticCurveTo(width * s.pluckX, baseY + s.amp * 2, width, baseY);
        ctx.lineWidth = 1 + energy * 1.2;
        ctx.strokeStyle = energy > 0.14 ? s.activeColor : s.baseColor;
        ctx.globalAlpha = 0.35 + energy * 0.65;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (stillMoving && isHeroVisible) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
      }
    }

    function wakeUp() {
      if (!rafId && isHeroVisible) rafId = requestAnimationFrame(drawFrame);
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    new IntersectionObserver((entries) => {
      isHeroVisible = entries[0].isIntersecting;
      if (isHeroVisible) drawFrame();
      else if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }, { threshold: 0.02 }).observe(hero);

    hero.addEventListener('mousemove', (e) => {
      if (!isHeroVisible || !width || !height) return;
      const mx = e.clientX;
      const my = e.clientY + window.scrollY;
      if (lastMouseY !== null) {
        const dy = my - lastMouseY;
        const now = performance.now();
        for (let idx = 0; idx < strings.length; idx++) {
          const s = strings[idx];
          const sy = height * s.yRatio;
          if (((lastMouseY < sy && my >= sy) || (lastMouseY > sy && my <= sy)) && now - s.lastPluck > 150) {
            s.vel += Math.max(-32, Math.min(32, dy * 1.5));
            s.pluckX = Math.max(0.15, Math.min(0.85, mx / width));
            s.lastPluck = now;
            DombraAudio.pluck(idx, Math.min(0.22, Math.abs(dy) * 0.014 + 0.08));
            wakeUp();
          }
        }
      }
      lastMouseY = my;
    }, { passive: true });

    hero.addEventListener('mouseleave', () => { lastMouseY = null; });
  }

  /* --- 4. HEADER & MOBILE MENU --- */
  function initHeader() {
    const header = document.getElementById('site-header');
    const burger = document.getElementById('burger-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (header) {
      let scrolled = false, ticking = false;
      const update = () => {
        const next = window.scrollY > 32;
        if (next !== scrolled) {
          scrolled = next;
          header.classList.toggle('is-scrolled', scrolled);
        }
        ticking = false;
      };
      update();
      window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      }, { passive: true });
    }

    if (burger && mobileMenu) {
      burger.addEventListener('click', () => {
        const open = burger.classList.toggle('is-open');
        mobileMenu.classList.toggle('is-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
      });
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          burger.classList.remove('is-open');
          mobileMenu.classList.remove('is-open');
          document.body.style.overflow = '';
        });
      });
    }

    // Живой скользящий овал-заполнение внутри .site-nav (hover + ScrollSpy)
    const nav = document.querySelector('.site-nav');
    if (nav) {
      const links = Array.from(nav.querySelectorAll('.site-nav__link'));
      const pill = document.createElement('span');
      pill.className = 'site-nav__pill';
      pill.setAttribute('aria-hidden', 'true');
      nav.prepend(pill);

      let hoveredLink = null;
      let activeLink = links.find((l) => l.classList.contains('is-active')) || null;

      function movePillTo(el) {
        if (!el || !nav.offsetWidth) {
          pill.classList.remove('is-visible');
          return;
        }
        pill.style.width = el.offsetWidth + 'px';
        pill.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
        pill.classList.add('is-visible');
      }

      links.forEach((link) => {
        link.addEventListener('mouseenter', () => {
          hoveredLink = link;
          movePillTo(link);
        });
        link.addEventListener('focus', () => {
          hoveredLink = link;
          movePillTo(link);
        });
      });

      nav.addEventListener('mouseleave', () => {
        hoveredLink = null;
        movePillTo(activeLink);
      });

      // ScrollSpy по секциям главной страницы
      const sectionPairs = links
        .map((link) => {
          const href = link.getAttribute('href') || '';
          if (!href.startsWith('#') || href.length < 2) return null;
          const sec = document.querySelector(href);
          return sec ? { link, sec } : null;
        })
        .filter(Boolean);

      if (sectionPairs.length) {
        const updateSpy = () => {
          const mid = window.scrollY + window.innerHeight * 0.32;
          let found = null;
          for (const pair of sectionPairs) {
            const top = pair.sec.offsetTop;
            const bottom = top + pair.sec.offsetHeight;
            if (mid >= top && mid < bottom) {
              found = pair.link;
              break;
            }
          }
          if (found !== activeLink) {
            activeLink = found;
            links.forEach((l) => l.classList.toggle('is-active', l === activeLink));
            if (!hoveredLink) movePillTo(activeLink);
          }
        };
        let spyTick = false;
        window.addEventListener('scroll', () => {
          if (!spyTick) { spyTick = true; requestAnimationFrame(() => { spyTick = false; updateSpy(); }); }
        }, { passive: true });
        updateSpy();
      } else if (activeLink) {
        movePillTo(activeLink);
      }

      window.addEventListener('resize', () => movePillTo(hoveredLink || activeLink), { passive: true });
      window.addEventListener('dombra:langchange', () => {
        requestAnimationFrame(() => movePillTo(hoveredLink || activeLink));
      });
    }
  }

  /* --- 5. SMOOTH SCROLL REVEAL --- */
  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* --- 6. SCROLL-DRIVEN ROAST THEATRE (Живой скролл-театр обжарки) --- */
  function initRoastCurve() {
    const track = document.getElementById('roast-scroll-track');
    const stepsWrap = document.getElementById('roast-steps');
    const tempEl = document.getElementById('roast-temp');
    const tagEl = document.getElementById('roast-tag');
    const pathEl = document.getElementById('roast-curve-path');
    const dotEl = document.getElementById('roast-curve-dot');
    const progressFill = document.getElementById('roast-progress-fill');
    const timerEl = document.getElementById('roast-timer');
    const curveTimeEl = document.getElementById('roast-curve-time');
    const glowEl = document.getElementById('roast-thermal-glow');
    const crackPill = document.getElementById('roast-crack-pill');
    const colorDot = document.getElementById('roast-color-dot');
    const agtronVal = document.getElementById('roast-agtron-val');
    const heatRad = document.getElementById('heat-rad');
    const heatAir = document.getElementById('heat-air');
    const heatDrum = document.getElementById('heat-drum');
    const images = document.querySelectorAll('.roast-visual__img');

    if (!track || !stepsWrap || !window.DOMBRA_ROAST_STAGES) return;

    const stages = window.DOMBRA_ROAST_STAGES;
    const stepBtns = Array.from(stepsWrap.querySelectorAll('.roast-step'));
    const pathLength = pathEl ? pathEl.getTotalLength() : 540;

    if (pathEl) {
      pathEl.style.strokeDasharray = String(pathLength);
      pathEl.style.strokeDashoffset = String(pathLength);
    }

    // Ключевые цветовые точки трансформации кофейного зерна (зелёное → жёлтое → карамель → шоколад)
    const beanColors = [
      { p: 0.0, hi: [158, 174, 114], mid: [108, 124, 72], lo: [58, 70, 38], glow: [132, 169, 85] },
      { p: 0.36, hi: [224, 182, 102], mid: [176, 126, 56], lo: [102, 68, 28], glow: [224, 169, 109] },
      { p: 0.70, hi: [188, 112, 62], mid: [128, 66, 32], lo: [64, 32, 16], glow: [220, 86, 56] },
      { p: 1.0, hi: [124, 76, 48], mid: [72, 42, 26], lo: [32, 18, 12], glow: [200, 121, 65] }
    ];

    // Ключевые значения тройного нагрева (Галоген / Воздух / Барабан)
    const heatStops = [
      { p: 0.0, rad: 42, air: 82, drum: 62 },
      { p: 0.38, rad: 88, air: 64, drum: 78 },
      { p: 0.72, rad: 68, air: 74, drum: 58 },
      { p: 1.0, rad: 12, air: 100, drum: 22 }
    ];

    function lerp(a, b, t) { return a + (b - a) * t; }

    function sampleRGB(stops, key, p) {
      let s0 = stops[0], s1 = stops[stops.length - 1];
      for (let i = 0; i < stops.length - 1; i++) {
        if (p >= stops[i].p && p <= stops[i + 1].p) {
          s0 = stops[i]; s1 = stops[i + 1]; break;
        }
      }
      const span = Math.max(0.0001, s1.p - s0.p);
      const t = Math.max(0, Math.min(1, (p - s0.p) / span));
      const r = Math.round(lerp(s0[key][0], s1[key][0], t));
      const g = Math.round(lerp(s0[key][1], s1[key][1], t));
      const b = Math.round(lerp(s0[key][2], s1[key][2], t));
      return [r, g, b];
    }

    function sampleHeat(p) {
      let s0 = heatStops[0], s1 = heatStops[heatStops.length - 1];
      for (let i = 0; i < heatStops.length - 1; i++) {
        if (p >= heatStops[i].p && p <= heatStops[i + 1].p) {
          s0 = heatStops[i]; s1 = heatStops[i + 1]; break;
        }
      }
      const t = Math.max(0, Math.min(1, (p - s0.p) / Math.max(0.0001, s1.p - s0.p)));
      return {
        rad: Math.round(lerp(s0.rad, s1.rad, t)),
        air: Math.round(lerp(s0.air, s1.air, t)),
        drum: Math.round(lerp(s0.drum, s1.drum, t))
      };
    }

    let currentProgress = 0;
    let activeStage = -1;
    let crackSoundPlayed = false;
    let isVisible = false;
    let ticking = false;

    function applyProgress(p) {
      currentProgress = Math.max(0, Math.min(1, p));
      const l = currentLang();

      // 1. Температура (160°C → 206°C) и таймер (00:00 → 11:30 = 690 сек)
      const temp = Math.round(160 + 46 * Math.pow(currentProgress, 0.88));
      const totalSec = Math.round(currentProgress * 690);
      const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
      const ss = String(totalSec % 60).padStart(2, '0');

      if (tempEl) tempEl.innerHTML = `${temp}<span class="deg-unit">°C</span>`;
      if (timerEl) timerEl.textContent = `${mm}:${ss}`;
      if (curveTimeEl) curveTimeEl.textContent = `${mm}:${ss} / 11:30`;
      if (progressFill) progressFill.style.width = (currentProgress * 100).toFixed(2) + '%';

      // 2. Кривая обжарки + бегущая точка по точному SVG-пути
      if (pathEl && dotEl) {
        const drawLen = Math.max(0.02, currentProgress) * pathLength;
        pathEl.style.strokeDashoffset = String(pathLength - drawLen);
        const pt = pathEl.getPointAtLength(drawLen);
        dotEl.setAttribute('cx', pt.x.toFixed(1));
        dotEl.setAttribute('cy', pt.y.toFixed(1));
      }

      // 3. Колориметр Agtron (92 → 62) + тепловой ореол + акустический бейдж Первого крэка
      const mid = sampleRGB(beanColors, 'mid', currentProgress);
      const gl = sampleRGB(beanColors, 'glow', currentProgress);
      const agtron = Math.round(92 - 30 * currentProgress);

      if (colorDot) {
        const c = `rgb(${mid[0]},${mid[1]},${mid[2]})`;
        colorDot.style.backgroundColor = c;
        colorDot.style.boxShadow = `0 0 10px rgba(${gl[0]},${gl[1]},${gl[2]},0.6)`;
      }
      if (agtronVal) agtronVal.textContent = `AGTRON ${agtron}`;
      if (glowEl) glowEl.style.background = `radial-gradient(circle at 32% 48%, rgba(${gl[0]},${gl[1]},${gl[2]},0.22), transparent 64%)`;

      const isCracking = currentProgress >= 0.56 && currentProgress <= 0.78;
      if (crackPill) {
        crackPill.classList.toggle('is-cracking', isCracking);
        if (isCracking && !crackSoundPlayed) {
          crackSoundPlayed = true;
          DombraAudio.pluck(0, 0.14);
        } else if (!isCracking) {
          crackSoundPlayed = false;
        }
      }

      // 4. Шкалы тройного нагрева
      const heat = sampleHeat(currentProgress);
      if (heatRad) heatRad.style.width = heat.rad + '%';
      if (heatAir) heatAir.style.width = heat.air + '%';
      if (heatDrum) heatDrum.style.width = heat.drum + '%';

      // 5. Активный этап (0..3) и полосы прогресса внутри карточек
      const stageIdx = Math.min(3, Math.floor(currentProgress * 3.999));
      stepBtns.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === stageIdx);
        const barFill = btn.querySelector('.roast-step__bar-fill');
        if (barFill) {
          const segStart = i * 0.25;
          const segP = Math.max(0, Math.min(1, (currentProgress - segStart) / 0.25));
          barFill.style.height = (segP * 100).toFixed(1) + '%';
        }
      });

      if (stageIdx !== activeStage) {
        activeStage = stageIdx;
        images.forEach((img, i) => img.classList.toggle('is-active', i === stageIdx));
        if (tagEl && stages[stageIdx]) {
          tagEl.textContent = stages[stageIdx].tag[l] || stages[stageIdx].tag.ru;
        }
        // На мобильном/планшете мягко подкручиваем горизонтальную ленту этапов 01–04 к активному шагу
        if (stepsWrap.scrollWidth > stepsWrap.clientWidth + 4 && stepBtns[stageIdx]) {
          const btn = stepBtns[stageIdx];
          const targetLeft = btn.offsetLeft - (stepsWrap.clientWidth - btn.offsetWidth) / 2;
          stepsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      }
    }

    function onScrollUpdate() {
      ticking = false;
      if (!isVisible) return;
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 80) return;
      const topOffset = window.innerWidth <= 860 ? 68 : 86;
      const raw = (-rect.top + topOffset) / scrollable;
      applyProgress(raw);
    }

    function renderStepsText() {
      const l = currentLang();
      stepBtns.forEach((btn, i) => {
        const st = stages[i];
        if (!st) return;
        const h = btn.querySelector('.roast-step__title');
        const p = btn.querySelector('.roast-step__text');
        if (h) h.textContent = st.title[l] || st.title.ru;
        if (p) p.textContent = st.text[l] || st.text.ru;
      });
      if (tagEl && stages[Math.max(0, activeStage)]) {
        const st = stages[Math.max(0, activeStage)];
        tagEl.textContent = st.tag[l] || st.tag.ru;
      }
    }

    // Клик по этапу: плавно доскролливает к нужной точке обжарки
    stepBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const targetP = idx === 0 ? 0.08 : idx === 1 ? 0.38 : idx === 2 ? 0.67 : 0.96;
        const scrollable = track.offsetHeight - window.innerHeight;
        if (scrollable > 80) {
          const topOffset = window.innerWidth <= 860 ? 68 : 86;
          const trackTop = track.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: trackTop - topOffset + scrollable * targetP, behavior: 'smooth' });
        } else {
          applyProgress(targetP);
        }
      });
    });

    new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible) onScrollUpdate();
    }, { threshold: 0.01 }).observe(track);

    window.addEventListener('scroll', () => {
      if (isVisible && !ticking) {
        ticking = true;
        requestAnimationFrame(onScrollUpdate);
      }
    }, { passive: true });

    window.addEventListener('dombra:langchange', renderStepsText);
    renderStepsText();
    applyProgress(0.06);
  }

  /* --- 7. MANIFESTO + ФИЗИЧЕСКИЙ ВЗРЫВ И БРОСОК БУКВ DOMBRA (60 FPS) --- */
  function initManifesto() {
    const section = document.getElementById('manifesto');
    const quoteEl = document.getElementById('manifesto-quote');
    const patternLayer = document.getElementById('brand-pattern-layer');
    const shockwave = document.getElementById('manifesto-shockwave');
    const burstBtn = document.getElementById('manifesto-burst-btn');
    if (!section) return;

    const quotes = {
      ru: [
        ['У', false], ['каждого', false], ['человека', false], ['и', false], ['культуры', false],
        ['есть', false], ['свой', false], ['ритм.', true], ['В', false], ['Казахстане', false],
        ['домбра', true], ['оживляет', false], ['истории', false], ['—', false], ['а', false],
        ['мы', false], ['верим,', false], ['что', false], ['лучшие', false], ['истории', false],
        ['рождаются', false], ['за', false], ['чашкой', false], ['кофе.', true]
      ],
      kk: [
        ['Әр', false], ['адамның', false], ['және', false], ['әр', false], ['мәдениеттің', false],
        ['өз', false], ['ырғағы', true], ['бар.', false], ['Қазақстанда', false], ['домбыра', true],
        ['оқиғаларға', false], ['жан', false], ['бітіреді', false], ['—', false], ['ал', false],
        ['ең', false], ['жылы', false], ['әңгімелер', false], ['бір', false], ['шыныаяқ', false],
        ['кофеден', true], ['басталады.', false]
      ],
      en: [
        ['Every', false], ['person', false], ['and', false], ['every', false], ['culture', false],
        ['has', false], ['its', false], ['rhythm.', true], ['In', false], ['Kazakhstan,', false],
        ['the', false], ['dombra', true], ['brings', false], ['stories', false], ['to', false],
        ['life', false], ['—', false], ['and', false], ['the', false], ['best', false],
        ['stories', false], ['begin', false], ['over', false], ['coffee.', true]
      ]
    };

    let words = [];
    let lastLitCount = -1;
    let isVisible = false;
    let hasBurst = false;
    let ticking = false;

    function buildQuote() {
      if (!quoteEl) return;
      const list = quotes[currentLang()] || quotes.ru;
      quoteEl.innerHTML = list.map(([w, acc]) =>
        `<span class="manifesto-word ${acc ? 'is-accent' : ''}">${w}</span>`
      ).join('');
      words = Array.from(quoteEl.querySelectorAll('.manifesto-word'));
      lastLitCount = -1;
      updateWords();
    }

    function updateWords() {
      ticking = false;
      if (!isVisible || !quoteEl || !words.length) return;
      const rect = quoteEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (rect.height + vh * 0.22)));
      const litCount = Math.floor(progress * (words.length + 2));
      if (litCount === lastLitCount) return;
      lastLitCount = litCount;
      for (let i = 0; i < words.length; i++) words[i].classList.toggle('is-lit', i < litCount);
    }

    /* --- ФИЗИКА 24 БУКВ DOMBRA: ВЗРЫВ, СВОБОДНЫЙ ПОЛЁТ, ЗАХВАТ И БРОСОК МЫШКОЙ --- */
    const bodies = [];
    let rafId = null;
    let grabbed = null;
    let pointerHistory = [];
    let bounds = { w: 1200, h: 720 };

    function measureBounds() {
      if (!patternLayer) return;
      const r = patternLayer.getBoundingClientRect();
      bounds.w = Math.max(320, r.width);
      bounds.h = Math.max(420, r.height);
    }

    if (patternLayer) {
      const letters = ['D', 'O', 'M', 'B', 'R', 'A'];
      const palette = ['#dc3538', '#16a34a', '#2563eb', '#eab308', '#7c3aed', '#ec4899', '#e0a96d'];
      const frag = document.createDocumentFragment();
      const count = 24;

      for (let i = 0; i < count; i++) {
        const span = document.createElement('span');
        span.className = 'pattern-glyph';
        span.textContent = letters[i % 6];
        const size = 38 + ((i * 13) % 38);
        span.style.fontSize = size + 'px';
        span.style.color = palette[i % palette.length];
        frag.appendChild(span);

        const body = {
          el: span,
          size,
          radius: size * 0.48,
          x: 600,
          y: 340,
          vx: 0,
          vy: 0,
          rot: 0,
          vrot: 0,
          scale: 0.15,
          targetScale: 1,
          opacity: 0,
          baseOpacity: 0.36 + ((i % 4) * 0.11),
          driftAngle: (i / count) * Math.PI * 2,
          driftSpeed: 0.45 + (i % 5) * 0.14
        };

        span.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          measureBounds();
          grabbed = body;
          body.el.classList.add('is-grabbed');
          body.targetScale = 1.3;
          body.vx = 0;
          body.vy = 0;
          const lr = patternLayer.getBoundingClientRect();
          const px = e.clientX - lr.left;
          const py = e.clientY - lr.top;
          body.x = px;
          body.y = py;
          pointerHistory = [{ x: px, y: py, t: performance.now() }];
          try { span.setPointerCapture(e.pointerId); } catch (_) {}
          DombraAudio.pluck(i % 2, 0.25);
        });

        bodies.push(body);
      }

      patternLayer.appendChild(frag);
      measureBounds();

      window.addEventListener('pointermove', (e) => {
        if (!grabbed) return;
        const lr = patternLayer.getBoundingClientRect();
        const px = e.clientX - lr.left;
        const py = e.clientY - lr.top;
        const now = performance.now();
        grabbed.x = px;
        grabbed.y = py;
        pointerHistory.push({ x: px, y: py, t: now });
        while (pointerHistory.length > 6 || (pointerHistory.length > 2 && now - pointerHistory[0].t > 75)) {
          pointerHistory.shift();
        }
      });

      const releaseGrab = () => {
        if (!grabbed) return;
        const b = grabbed;
        b.el.classList.remove('is-grabbed');
        b.targetScale = 1;
        if (pointerHistory.length >= 2) {
          const first = pointerHistory[0];
          const last = pointerHistory[pointerHistory.length - 1];
          const dt = Math.max(10, last.t - first.t);
          // Реальный импульс броска!
          b.vx = Math.max(-34, Math.min(34, ((last.x - first.x) / dt) * 18));
          b.vy = Math.max(-34, Math.min(34, ((last.y - first.y) / dt) * 18));
          b.vrot = (b.vx * 0.45) + (Math.random() - 0.5) * 4;
        }
        grabbed = null;
        pointerHistory = [];
      };

      window.addEventListener('pointerup', releaseGrab);
      window.addEventListener('pointercancel', releaseGrab);
      window.addEventListener('resize', measureBounds, { passive: true });
    }

    function triggerBurst() {
      measureBounds();
      hasBurst = true;
      section.classList.add('is-burst');

      if (shockwave) {
        shockwave.classList.remove('is-popping');
        void shockwave.offsetWidth;
        shockwave.classList.add('is-popping');
      }

      const cx = bounds.w * 0.5;
      const cy = bounds.h * 0.42;

      bodies.forEach((b, i) => {
        const angle = (i / bodies.length) * Math.PI * 2 + (Math.random() - 0.5) * 0.42;
        const speed = 11 + Math.random() * 14;
        b.x = cx + Math.cos(angle) * 14;
        b.y = cy + Math.sin(angle) * 14;
        b.vx = Math.cos(angle) * speed * (bounds.w > 700 ? 1.28 : 0.85);
        b.vy = Math.sin(angle) * speed * 0.92;
        b.rot = (Math.random() - 0.5) * 120;
        b.vrot = (Math.random() - 0.5) * 13;
        b.scale = 0.14;
        b.targetScale = 1;
        b.opacity = 0;
      });

      DombraAudio.pluck(0, 0.35);
      if (!rafId) rafId = requestAnimationFrame(stepPhysics);
    }

    function stepPhysics() {
      if (!isVisible && !grabbed) {
        rafId = null;
        return;
      }

      const w = bounds.w;
      const h = bounds.h;
      const pad = 26;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.scale += (b.targetScale - b.scale) * 0.14;
        const goalOpacity = b === grabbed ? 0.98 : b.baseOpacity;
        b.opacity += (goalOpacity - b.opacity) * 0.09;

        if (b !== grabbed) {
          // Плавное сопротивление воздуха после взрыва или сильного броска
          const speed = Math.hypot(b.vx, b.vy);
          if (speed > b.driftSpeed) {
            b.vx *= 0.972;
            b.vy *= 0.972;
          } else {
            // Лёгкий свободный невесомый дрейф по всей секции
            b.driftAngle += 0.008;
            b.vx += Math.cos(b.driftAngle) * 0.014;
            b.vy += Math.sin(b.driftAngle * 0.85) * 0.014;
          }

          b.x += b.vx;
          b.y += b.vy;
          b.rot += b.vrot;
          b.vrot = Math.abs(b.vrot) > 0.35 ? b.vrot * 0.975 : b.vrot;

          // Упругий отскок от стен секции
          if (b.x < pad) { b.x = pad; b.vx = Math.abs(b.vx) * 0.82; b.vrot *= -0.8; }
          if (b.x > w - pad) { b.x = w - pad; b.vx = -Math.abs(b.vx) * 0.82; b.vrot *= -0.8; }
          if (b.y < pad) { b.y = pad; b.vy = Math.abs(b.vy) * 0.82; b.vrot *= -0.8; }
          if (b.y > h - pad) { b.y = h - pad; b.vy = -Math.abs(b.vy) * 0.82; b.vrot *= -0.8; }
        }
      }

      // Упругие столкновения букв между собой (эффект «космического бильярда» при броске!)
      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minD = a.radius + b.radius;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.01 && distSq < minD * minD) {
            const dist = Math.sqrt(distSq);
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = (minD - dist) * 0.5;
            if (a !== grabbed) { a.x -= nx * overlap; a.y -= ny * overlap; }
            if (b !== grabbed) { b.x += nx * overlap; b.y += ny * overlap; }

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;
            if (velAlongNormal < 0) {
              const impulse = -0.82 * velAlongNormal;
              if (a !== grabbed) { a.vx -= impulse * nx; a.vy -= impulse * ny; }
              if (b !== grabbed) { b.vx += impulse * nx; b.vy += impulse * ny; }
            }
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.el.style.transform = `translate3d(${(b.x - b.radius).toFixed(1)}px, ${(b.y - b.radius).toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg) scale(${b.scale.toFixed(3)})`;
        b.el.style.opacity = b.opacity.toFixed(2);
      }

      rafId = requestAnimationFrame(stepPhysics);
    }

    burstBtn?.addEventListener('click', triggerBurst);

    new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      section.classList.toggle('is-in-view', isVisible);
      if (isVisible) {
        updateWords();
        if (!hasBurst) {
          triggerBurst();
        } else if (!rafId) {
          rafId = requestAnimationFrame(stepPhysics);
        }
      }
    }, { threshold: 0.18 }).observe(section);

    window.addEventListener('scroll', () => {
      if (isVisible && !ticking) { ticking = true; requestAnimationFrame(updateWords); }
    }, { passive: true });

    window.addEventListener('dombra:langchange', buildQuote);
    buildQuote();
  }

  /* --- 8. BRAND VIDEOS / REELS + HERO FILM SWITCHER --- */
  function initBrandVideos() {
    const heroVideo = document.getElementById('hero-bg-video');
    const heroSoundBtn = document.getElementById('hero-reel-sound');
    const filmBtns = Array.from(document.querySelectorAll('[data-hero-video]'));

    if (heroVideo) {
      heroVideo.muted = true;
      heroVideo.addEventListener('timeupdate', () => {
        if (heroVideo.src.includes('video-one-rhythm') && heroVideo.currentTime >= 23.2) {
          heroVideo.currentTime = 0;
        }
      });
      heroVideo.play().catch(() => {});

      if (heroSoundBtn) {
        heroSoundBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          heroVideo.muted = !heroVideo.muted;
          heroSoundBtn.textContent = heroVideo.muted ? '🔇' : '🔊';
          if (heroVideo.paused) heroVideo.play().catch(() => {});
        });
      }

      filmBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const src = btn.getAttribute('data-hero-video');
          if (!src) return;
          filmBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
          if (!heroVideo.getAttribute('src') || heroVideo.getAttribute('src') !== src) {
            heroVideo.setAttribute('src', src);
            heroVideo.currentTime = 0;
            heroVideo.play().catch(() => {});
          }
        });
      });

      const heroEl = document.getElementById('hero') || heroVideo;
      new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          heroVideo.play().catch(() => {});
        } else {
          heroVideo.pause();
          if (!heroVideo.muted) {
            heroVideo.muted = true;
            if (heroSoundBtn) heroSoundBtn.textContent = '🔇';
          }
        }
      }, { threshold: 0.05 }).observe(heroEl);
    }

    const cards = Array.from(document.querySelectorAll('[data-video-card]'));
    if (!cards.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector('video');
        if (!video) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
          if (!video.muted) {
            video.muted = true;
            entry.target.classList.remove('is-unmuted');
            const btn = entry.target.querySelector('.reel-sound-btn');
            if (btn) btn.textContent = '🔇';
          }
        }
      });
    }, { threshold: 0.2 });

    cards.forEach((card) => {
      const video = card.querySelector('video');
      const btn = card.querySelector('.reel-sound-btn');
      if (!video) return;
      io.observe(card);

      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const willUnmute = video.muted;
        cards.forEach((other) => {
          const ov = other.querySelector('video');
          const ob = other.querySelector('.reel-sound-btn');
          if (ov && ov !== video) {
            ov.muted = true;
            other.classList.remove('is-unmuted');
            if (ob) ob.textContent = '🔇';
          }
        });
        video.muted = !willUnmute;
        card.classList.toggle('is-unmuted', willUnmute);
        if (btn) btn.textContent = willUnmute ? '🔊' : '🔇';
        if (video.paused) video.play().catch(() => {});
      });
    });
  }

  /* --- 9. ОРИГИНАЛЬНЫЙ ВЗЛЁТ НАВЕРХ ПО СТРУНЕ ДОМБРЫ --- */
  function initDombraLift() {
    const triggers = document.querySelectorAll('[data-scroll-top]');
    const liftEl = document.getElementById('dombra-lift');
    if (!triggers.length) return;

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (liftEl) {
          liftEl.classList.remove('is-launching');
          void liftEl.offsetWidth;
          liftEl.classList.add('is-launching');
          setTimeout(() => liftEl.classList.remove('is-launching'), 800);
        }
        // Двухнотный восходящий аккорд домбры (если звук включён)
        DombraAudio.pluck(0, 0.38);
        setTimeout(() => DombraAudio.pluck(1, 0.42), 95);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initSoundAndLogo();
    initDombraStrings();
    initHeader();
    initReveal();
    initRoastCurve();
    initManifesto();
    initBrandVideos();
    initDombraLift();
  });
})();
