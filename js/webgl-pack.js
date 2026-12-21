/* ==========================================================================
   DOMBRA COFFEE ROASTERS — Interactive 3D WebGL Coffee Pack (Three.js)
   Точная реплика реального пакета Dombra (ethiopia-real.webp / real-2.webp):
   - Объёмная 3D-форма наполненного дой-пака (stand-up pouch) + клапан дегазации
   - Процедурная HD-текстура реальной этикетки (таблица, QR, волна, FIND YOUR RHYTHM)
   - Вращение 360° с инерцией + переключение 4 реальных сортов + поддержка RU/EN
   - On-demand рендер только когда в кадре (0% CPU при скролле других секций)
   ========================================================================== */

(function () {
  'use strict';

  const PACK_PRESETS = ['ethiopia-natural', 'nicaragua-natural', 'colombia-papayo', 'rhythm-blend'];

  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (const w of words) {
      const test = current ? current + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  /* Генерация HD-текстуры лицевой стороны (1-в-1 по реальной пачке ethiopia-real.webp & real-2.webp) */
  function createFrontTexture(product, lang) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1360;
    const ctx = c.getContext('2d');

    // Матово-глянцевый чёрный пакет
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 1360);
    bgGrad.addColorStop(0, '#1c1c1e');
    bgGrad.addColorStop(0.5, '#0d0d0f');
    bgGrad.addColorStop(1, '#070708');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1360);

    // Верхний шов зиплока
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 118);
    ctx.lineTo(984, 118);
    ctx.stroke();

    // Белая вертикальная этикетка с аккуратными углами (как на real-2.webp)
    const lx = 134, ly = 186, lw = 756, lh = 1068, r = 20;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lx + r, ly);
    ctx.lineTo(lx + lw - r, ly);
    ctx.quadraticCurveTo(lx + lw, ly, lx + lw, ly + r);
    ctx.lineTo(lx + lw, ly + lh - r);
    ctx.quadraticCurveTo(lx + lw, ly + lh, lx + lw - r, ly + lh);
    ctx.lineTo(lx + r, ly + lh);
    ctx.quadraticCurveTo(lx, ly + lh, lx, ly + lh - r);
    ctx.lineTo(lx, ly + r);
    ctx.quadraticCurveTo(lx, ly, lx + r, ly);
    ctx.closePath();
    ctx.fillStyle = '#faf9f5';
    ctx.fill();
    ctx.clip();

    const originText = product.origin[lang] || product.origin.ru;
    const processText = product.process[lang] || product.process.ru;
    const notesText = (product.notes[lang] || product.notes.ru).join(', ').toLowerCase();
    const styleText = product.styleNote[lang] || product.styleNote.ru;

    // 1. Заголовок страны (крупный чистый гротеск)
    ctx.fillStyle = '#0c0c0c';
    ctx.font = '700 72px "Manrope", "Montserrat", sans-serif';
    ctx.fillText(originText, lx + 42, ly + 104);

    // Регион под страной
    ctx.fillStyle = '#444444';
    ctx.font = '600 22px "Montserrat", sans-serif';
    ctx.fillText(product.region.toUpperCase(), lx + 44, ly + 140);

    // Маленький логотип DOM / BRA справа сверху этикетки
    ctx.fillStyle = '#0c0c0c';
    ctx.font = '400 32px "NauryzRedKeds", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('DOM', lx + lw - 38, ly + 72);
    ctx.fillText('BRA', lx + lw - 38, ly + 102);
    ctx.textAlign = 'left';

    // 2. Таблица ОБРАБОТКА / ВКУС / СТИЛЬ (RU / KK / EN)
    const rows = [
      { k: lang === 'en' ? 'PROCESS' : lang === 'kk' ? 'ӨҢДЕУ' : 'ОБРАБОТКА', v: processText },
      { k: lang === 'en' ? 'NOTES' : lang === 'kk' ? 'ДӘМІ' : 'ВКУС', v: notesText },
      { k: lang === 'en' ? 'STYLE' : lang === 'kk' ? 'СТИЛІ' : 'СТИЛЬ', v: styleText }
    ];

    let curY = ly + 206;
    rows.forEach((row) => {
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lx + 42, curY - 34);
      ctx.lineTo(lx + lw - 42, curY - 34);
      ctx.stroke();

      ctx.fillStyle = '#141414';
      ctx.font = '700 18px "Montserrat", sans-serif';
      ctx.fillText(row.k, lx + 42, curY);

      ctx.fillStyle = '#252525';
      ctx.font = '500 20px "Montserrat", sans-serif';
      const wrapped = wrapLines(ctx, row.v, lw - 270);
      wrapped.slice(0, 2).forEach((line, i) => {
        ctx.fillText(line, lx + 218, curY + i * 28);
      });
      curY += Math.max(76, 48 + wrapped.slice(0, 2).length * 26);
    });

    // 3. Фирменная текучая волна Dombra (как на real-2.webp и ethiopia-real.webp!)
    const wavePaths = [
      { dy: 0, width: 32, color: '#0c0c0c' },
      { dy: 58, width: 26, color: product.color || '#0c0c0c' },
      { dy: 112, width: 28, color: '#0c0c0c' },
      { dy: 164, width: 18, color: '#0c0c0c' }
    ];

    wavePaths.forEach((wp) => {
      ctx.beginPath();
      ctx.moveTo(lx - 40, ly + 860 + wp.dy);
      ctx.bezierCurveTo(
        lx + 190, ly + 885 + wp.dy,
        lx + 240, ly + 620 + wp.dy,
        lx + 455, ly + 660 + wp.dy
      );
      ctx.bezierCurveTo(
        lx + 610, ly + 690 + wp.dy,
        lx + 520, ly + 465 + wp.dy,
        lx + lw + 60, ly + 440 + wp.dy
      );
      ctx.strokeStyle = wp.color;
      ctx.lineWidth = wp.width;
      ctx.lineCap = 'round';
      ctx.stroke();
    });

    // 4. Аккуратный стилизованный QR-блок слева (как на реальной пачке)
    const qx = lx + 48, qy = ly + 620, qs = 118;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(qx - 8, qy - 8, qs + 16, qs + 16);
    ctx.fillStyle = '#0c0c0c';
    const cells = 9;
    const cell = qs / cells;
    for (let gx = 0; gx < cells; gx++) {
      for (let gy = 0; gy < cells; gy++) {
        const corner = (gx < 3 && gy < 3) || (gx > 5 && gy < 3) || (gx < 3 && gy > 5);
        const hash = ((gx * 7 + gy * 13 + originText.length * 5) % 3) !== 0;
        if (corner || hash) {
          ctx.fillRect(qx + gx * cell + 1, qy + gy * cell + 1, cell - 2, cell - 2);
        }
      }
    }

    // 5. Фирменная надпись FIND YOUR RHYTHM внизу справа шрифтом NauryzRedKeds
    ctx.fillStyle = '#0c0c0c';
    ctx.textAlign = 'right';
    ctx.font = '400 72px "NauryzRedKeds", sans-serif';
    ctx.fillText('FIND', lx + lw - 36, ly + lh - 134);
    ctx.fillText('YOUR', lx + lw - 36, ly + lh - 78);
    ctx.fillText('RHYTHM', lx + lw - 36, ly + lh - 22);
    ctx.textAlign = 'left';

    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }

  /* Генерация HD-текстуры обратной стороны пачки */
  function createBackTexture(lang) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1360;
    const ctx = c.getContext('2d');

    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 1360);
    bgGrad.addColorStop(0, '#1a1a1c');
    bgGrad.addColorStop(0.5, '#0c0c0e');
    bgGrad.addColorStop(1, '#060607');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 1360);

    // Шов сверху
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, 118);
    ctx.lineTo(984, 118);
    ctx.stroke();

    // Большой логотип по центру
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '400 132px "NauryzRedKeds", sans-serif';
    ctx.fillText('DOM', 512, 410);
    ctx.fillText('BRA', 512, 520);

    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '300 26px "Montserrat", sans-serif';
    ctx.fillText('C O F F E E   R O A S T E R S', 512, 576);

    // Слоган
    ctx.fillStyle = '#e0a96d';
    ctx.font = '700 32px "Manrope", sans-serif';
    ctx.fillText(
      lang === 'en' ? 'LOVE COFFEE, LOVE PEOPLE' : lang === 'kk' ? 'КОФЕНІ СҮЙ, АДАМДАРДЫ СҮЙ' : 'ЛЮБИ КОФЕ, ЛЮБИ ЛЮДЕЙ',
      512,
      720
    );

    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.font = '400 24px "Montserrat", sans-serif';
    ctx.fillText('Roasted in small batches with care', 512, 780);
    ctx.fillText('Almaty, Kazakhstan · 100% Specialty Arabica', 512, 822);

    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(260, 920);
    ctx.lineTo(764, 920);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '600 28px "Montserrat", sans-serif';
    ctx.fillText('NET WT 250G  ·  @DOMBRACOFFEEROASTERS', 512, 1000);

    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = '400 22px "Montserrat", sans-serif';
    ctx.fillText('#FindYourRhythm', 512, 1060);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }

  /* Объёмная геометрия наполненного дой-пака (stand-up pouch) */
  function createPouchGeometry() {
    // 26×34×8 сегментов для гладкого «подушкообразного» объёма
    const geom = new THREE.BoxGeometry(2.35, 3.18, 0.72, 24, 32, 6);
    const pos = geom.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Нормализованная высота от 0 (низ) до 1 (верх)
      const ny = (y + 1.59) / 3.18;
      // Нормализованная ширина от -1 до 1
      const nx = x / 1.175;

      // Сверху пакет сжимается в плоский шов зиплока
      let thicknessScale = 1.0;
      if (ny > 0.84) {
        const t = (ny - 0.84) / 0.16;
        thicknessScale = Math.max(0.09, 1 - t * 0.91);
      } else {
        // Мягкое «наполненное» утолщение к центру и нижней трети
        const bellyY = Math.sin(Math.min(1, ny / 0.86) * Math.PI);
        const bellyX = Math.cos(nx * Math.PI * 0.44);
        thicknessScale = 0.78 + 0.46 * bellyY * bellyX;
      }

      // Лёгкое заужение к самому верху и скругление боков
      const widthTaper = ny > 0.84 ? 1.0 : 0.96 + 0.05 * Math.sin(ny * Math.PI);
      x *= widthTaper;
      z *= thicknessScale;

      pos.setXYZ(i, x, y, z);
    }

    geom.computeVertexNormals();
    return geom;
  }

  function initWebGLPack() {
    const container = document.getElementById('webgl-pack-canvas');
    if (!container || typeof THREE === 'undefined' || !window.DOMBRA_PRODUCTS) return;

    const products = window.DOMBRA_PRODUCTS;
    let activeId = PACK_PRESETS[0];

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, -0.06, 7.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Студийный свет (Key + Rim + Warm Accent)
    const ambient = new THREE.AmbientLight(0xffffff, 0.82);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.35);
    keyLight.position.set(3.5, 4.2, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe0a96d, 1.1);
    rimLight.position.set(-4.5, 2.0, -3.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x9ec5ff, 0.55, 16);
    fillLight.position.set(-3.0, -1.5, 4.0);
    scene.add(fillLight);

    // Группа пачки
    const packGroup = new THREE.Group();
    scene.add(packGroup);

    const sideMat = new THREE.MeshStandardMaterial({
      color: 0x0f0f11,
      roughness: 0.42,
      metalness: 0.16
    });

    const frontMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.36,
      metalness: 0.1
    });

    const backMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.4,
      metalness: 0.12
    });

    const pouchGeom = createPouchGeometry();
    // BoxGeometry material order: +x, -x, +y, -y, +z (front), -z (back)
    const pouchMesh = new THREE.Mesh(pouchGeom, [sideMat, sideMat, sideMat, sideMat, frontMat, backMat]);
    packGroup.add(pouchMesh);

    // Объёмный клапан дегазации сверху справа (как на реальной пачке!)
    const valveGeom = new THREE.CylinderGeometry(0.11, 0.11, 0.04, 24);
    const valveMat = new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.3, metalness: 0.35 });
    const valve = new THREE.Mesh(valveGeom, valveMat);
    valve.rotation.x = Math.PI / 2;
    valve.position.set(0.76, 1.12, 0.34);
    packGroup.add(valve);

    // Мягкая тень на подиуме под пачкой
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sctx = shadowCanvas.getContext('2d');
    const sg = sctx.createRadialGradient(128, 128, 10, 128, 128, 122);
    sg.addColorStop(0, 'rgba(0,0,0,0.58)');
    sg.addColorStop(0.55, 'rgba(0,0,0,0.22)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.1, 1.2),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.78, 0);
    scene.add(shadowMesh);

    // Вращение 360° с инерцией
    let targetRotY = -0.28;
    let currentRotY = -0.28;
    let targetRotX = 0.06;
    let currentRotX = 0.06;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let idleTime = 0;
    let isVisible = true;
    let rafId = null;

    function applyProductTexture(id) {
      activeId = id;
      const prod = products.find((p) => p.id === id) || products[0];
      const lang = window.DOMBRA_I18N ? window.DOMBRA_I18N.getLang() : 'ru';

      if (frontMat.map) frontMat.map.dispose();
      if (backMat.map) backMat.map.dispose();

      frontMat.map = createFrontTexture(prod, lang);
      frontMat.needsUpdate = true;
      backMat.map = createBackTexture(lang);
      backMat.needsUpdate = true;

      // Обновляем подпись и кнопку быстрого добавления под 3D-пачкой
      const titleEl = document.getElementById('pack3d-title');
      const notesEl = document.getElementById('pack3d-notes');
      const priceEl = document.getElementById('pack3d-price');
      const addBtn = document.getElementById('pack3d-add-btn');

      if (titleEl) titleEl.textContent = prod.name;
      if (notesEl) notesEl.textContent = (prod.notes[lang] || prod.notes.ru).join(' · ');
      if (priceEl) priceEl.textContent = prod.variants[0].price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸';
      if (addBtn) addBtn.setAttribute('data-quick-add', prod.id);

      document.querySelectorAll('[data-pack3d-select]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-pack3d-select') === id);
      });
    }

    function resize() {
      const rect = container.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = Math.max(340, rect.height);
      camera.aspect = w / h;
      // На узком контейнере чуть отодвигаем камеру, чтобы пачка не резалась по бокам
      camera.position.z = w < 380 ? 8.3 : 7.5;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => resize()).observe(container);
    }

    // Pointer drag (мышь + тач, не мешая вертикальному скроллу страницы!)
    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'pan-y';
    dom.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.style.cursor = 'grabbing';
      if (e.pointerType === 'mouse') dom.setPointerCapture(e.pointerId);
    });

    dom.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      // На тач-экранах вращаем при горизонтальном движении, чтобы скролл вниз оставался свободным
      if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx) * 1.4) return;
      targetRotY += dx * 0.012;
      if (e.pointerType === 'mouse') {
        targetRotX = Math.max(-0.42, Math.min(0.42, targetRotX + dy * 0.008));
      }
    });

    const stopDrag = () => {
      isDragging = false;
      dom.style.cursor = 'grab';
    };
    dom.addEventListener('pointerup', stopDrag);
    dom.addEventListener('pointercancel', stopDrag);

    // Переключатель сортов на 3D-пачке
    document.querySelectorAll('[data-pack3d-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pack3d-select');
        if (id === activeId) return;
        targetRotY += Math.PI * 2; // Красивый оборот 360° при смене сорта!
        applyProductTexture(id);
      });
    });

    // Обновляем текстуру при смене языка RU/EN и после загрузки шрифтов
    window.addEventListener('dombra:langchange', () => applyProductTexture(activeId));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => applyProductTexture(activeId));
    } else {
      applyProductTexture(activeId);
    }

    function renderLoop() {
      if (!isVisible) {
        rafId = null;
        return;
      }

      if (!isDragging) {
        idleTime += 0.012;
        targetRotY += 0.0032; // Очень плавное, спокойное вращение витрины
        packGroup.position.y = Math.sin(idleTime * 1.4) * 0.065;
      }

      currentRotY += (targetRotY - currentRotY) * 0.09;
      currentRotX += (targetRotX - currentRotX) * 0.09;

      packGroup.rotation.y = currentRotY;
      packGroup.rotation.x = currentRotX;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    }

    // Ставим 3D-рендер на паузу вне экрана — 0% CPU при скролле вниз!
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(renderLoop);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    rafId = requestAnimationFrame(renderLoop);
  }

  document.addEventListener('DOMContentLoaded', initWebGLPack);
})();
