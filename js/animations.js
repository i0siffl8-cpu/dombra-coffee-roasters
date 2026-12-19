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
    const beanOrb = document.getElementById('roast-bean-orb');
    const beanSvg = document.getElementById('roast-bean-svg');
    const stopHi = document.getElementById('bean-stop-hi');
    const stopMid = document.getElementById('bean-stop-mid');
    const stopLo = document.getElementById('bean-stop-lo');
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

      // 3. Трансформация живого кофейного зерна (цвет + поворот + расширение при крэке)
      const hi = sampleRGB(beanColors, 'hi', currentProgress);
      const mid = sampleRGB(beanColors, 'mid', currentProgress);
      const lo = sampleRGB(beanColors, 'lo', currentProgress);
      const gl = sampleRGB(beanColors, 'glow', currentProgress);

      if (stopHi) stopHi.setAttribute('stop-color', `rgb(${hi[0]},${hi[1]},${hi[2]})`);
      if (stopMid) stopMid.setAttribute('stop-color', `rgb(${mid[0]},${mid[1]},${mid[2]})`);
      if (stopLo) stopLo.setAttribute('stop-color', `rgb(${lo[0]},${lo[1]},${lo[2]})`);
      if (glowEl) glowEl.style.background = `radial-gradient(circle at 32% 48%, rgba(${gl[0]},${gl[1]},${gl[2]},0.22), transparent 64%)`;

      const isCracking = currentProgress >= 0.56 && currentProgress <= 0.78;
      if (beanSvg) {
        const rot = -22 + currentProgress * 56;
        const scale = 0.92 + currentProgress * 0.2 + (isCracking ? 0.04 : 0);
        beanSvg.style.transform = `rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }

      if (beanOrb) {
        beanOrb.classList.toggle('is-cracking', isCracking);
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
      }
    }

    function onScrollUpdate() {
      ticking = false;
      if (!isVisible) return;
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 80) return; // На мобильном/узком экране управляем кликами
      const raw = (-rect.top + 86) / scrollable;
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

    // Клик по этапу: на десктопе плавно доскролливает к нужной точке обжарки, на мобильном — сразу выставляет этап
    stepBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const targetP = idx === 0 ? 0.08 : idx === 1 ? 0.38 : idx === 2 ? 0.67 : 0.96;
        const scrollable = track.offsetHeight - window.innerHeight;
        if (scrollable > 80) {
          const trackTop = track.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: trackTop - 86 + scrollable * targetP, behavior: 'smooth' });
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

  /* --- 7. MANIFESTO + GPU PATTERN --- */
  function initManifesto() {
    const section = document.getElementById('manifesto');
    const quoteEl = document.getElementById('manifesto-quote');
    const patternLayer = document.getElementById('brand-pattern-layer');
    if (!section) return;

    const quotes = {
      ru: [
        ['У', false], ['каждого', false], ['человека', false], ['и', false], ['культуры', false],
        ['есть', false], ['свой', false], ['ритм.', true], ['В', false], ['Казахстане', false],
        ['домбра', false], ['оживляет', false], ['истории', false], ['—', false], ['а', false],
        ['мы', false], ['верим,', false], ['что', false], ['лучшие', false], ['истории', false],
        ['рождаются', false], ['за', false], ['чашкой', false], ['кофе.', true]
      ],
      kk: [
        ['Әр', false], ['адамның', false], ['және', false], ['әр', false], ['мәдениеттің', false],
        ['өз', false], ['ырғағы', false], ['бар.', false], ['Қазақстанда', false], ['домбыра', true],
        ['оқиғаларға', false], ['жан', false], ['бітіреді', false], ['—', false], ['ал', false],
        ['ең', false], ['жылы', false], ['әңгімелер', false], ['бір', false], ['шыныаяқ', false],
        ['кофеден', true], ['басталады.', false]
      ],
      en: [
        ['Every', false], ['person', false], ['and', false], ['every', false], ['culture', false],
        ['has', false], ['its', false], ['rhythm.', true], ['In', false], ['Kazakhstan,', false],
        ['the', false], ['dombra', false], ['brings', false], ['stories', false], ['to', false],
        ['life', false], ['—', false], ['and', false], ['the', false], ['best', false],
        ['stories', false], ['begin', false], ['over', false], ['coffee.', true]
      ]
    };

    let words = [];
    let lastLitCount = -1;
    let isVisible = false;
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
      const progress = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (rect.height + vh * 0.2)));
      const litCount = Math.floor(progress * (words.length + 2));
      if (litCount === lastLitCount) return;
      lastLitCount = litCount;
      for (let i = 0; i < words.length; i++) words[i].classList.toggle('is-lit', i < litCount);
    }

    if (patternLayer) {
      const letters = ['D', 'O', 'M', 'B', 'R', 'A'];
      const palette = ['#dc3538', '#16a34a', '#2563eb', '#eab308', '#7c3aed', '#ec4899'];
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 18; i++) {
        const span = document.createElement('span');
        span.className = 'pattern-glyph';
        span.textContent = letters[i % 6];
        span.style.left = ((i % 6) * 16.5 + 3) + '%';
        span.style.top = (Math.floor(i / 6) * 32 + 6 + ((i * 7) % 10)) + '%';
        span.style.fontSize = (32 + ((i * 11) % 30)) + 'px';
        span.style.color = palette[i % 6];
        span.style.setProperty('--r0', (-20 + ((i * 17) % 40)) + 'deg');
        span.style.setProperty('--r1', (10 - ((i * 13) % 30)) + 'deg');
        span.style.setProperty('--dx', ((i % 2 ? 1 : -1) * 14) + 'px');
        span.style.setProperty('--dy', ((i % 3 ? -1 : 1) * 14) + 'px');
        span.style.setProperty('--dur', (15 + (i % 6) * 2) + 's');
        span.style.setProperty('--delay', (-i * 0.8) + 's');
        frag.appendChild(span);
      }
      patternLayer.appendChild(frag);
    }

    new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      section.classList.toggle('is-in-view', isVisible);
      if (isVisible) updateWords();
    }, { threshold: 0.05 }).observe(section);

    window.addEventListener('scroll', () => {
      if (isVisible && !ticking) { ticking = true; requestAnimationFrame(updateWords); }
    }, { passive: true });

    window.addEventListener('dombra:langchange', buildQuote);
    buildQuote();
  }

  /* --- 8. BRAND VIDEOS / REELS --- */
  function initBrandVideos() {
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

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initSoundAndLogo();
    initDombraStrings();
    initHeader();
    initReveal();
    initRoastCurve();
    initManifesto();
    initBrandVideos();
  });
})();
