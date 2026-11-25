/* Tiga suasana angkasa, transisi latar, bintang, parallax, dan reveal. */
(() => {
  'use strict';
  const themes = {
    bumi: { name: 'Bumi', image: 'assets/theme-bumi.png', stars: [141, 217, 255] },
    saturnus: { name: 'Saturnus', image: 'assets/theme-saturnus.png', stars: [255, 215, 155] },
    galaksi: { name: 'Galaksi', image: 'assets/theme-galaksi.png', stars: [211, 170, 255] }
  };
  const root = document.documentElement;
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = [...document.querySelectorAll('[data-set-theme]')];
  const status = document.getElementById('theme-status');
  let selected = themes[root.dataset.spaceTheme] ? root.dataset.spaceTheme : 'bumi';
  let revision = 0;
  const stages = [...document.querySelectorAll('.hero, .archive-header')];
  const sceneSets = stages.map(stage => {
    const scenes = [0, 1].map(() => {
      const scene = document.createElement('div');
      scene.className = 'scene-layer';
      scene.setAttribute('aria-hidden', 'true');
      stage.prepend(scene);
      return scene;
    });
    return { scenes, active: 0 };
  });
  const cache = new Map();
  function prepareImage(key) {
    if (!cache.has(key)) cache.set(key, new Promise(resolve => {
      const image = new Image();
      image.onload = () => resolve(true);
      image.onerror = () => { cache.delete(key); resolve(false); };
      image.src = themes[key].image;
    }));
    return cache.get(key);
  }
  function updateControls(key) {
    root.dataset.spaceTheme = key;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.setTheme === key)));
    document.querySelectorAll('[data-theme-name]').forEach(node => { node.textContent = themes[key].name; });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = { bumi: '#060e1c', saturnus: '#130c0c', galaksi: '#0c071b' }[key];
  }
  async function chooseTheme(key, announce = true) {
    if (!themes[key]) return;
    const request = ++revision;
    selected = key;
    updateControls(key);
    try { localStorage.setItem('fajar-space-theme', key); } catch {}
    if (announce && status) status.textContent = 'Memuat suasana ' + themes[key].name + '…';
    const loaded = await prepareImage(key);
    if (request !== revision) return;
    if (!loaded) {
      if (status) status.textContent = 'Latar ' + themes[key].name + ' belum berhasil dimuat.';
      return;
    }
    sceneSets.forEach(set => {
      const next = set.scenes[1 - set.active];
      next.style.backgroundImage = `url("${themes[key].image}")`;
      next.classList.add('is-active');
      set.scenes[set.active].classList.remove('is-active');
      set.active = 1 - set.active;
    });
    if (announce && status) status.textContent = 'Tema ' + themes[key].name + ' aktif.';
    document.dispatchEvent(new Event('fajar-theme-changed'));
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.dataset.setTheme !== selected) chooseTheme(button.dataset.setTheme);
  }));
  chooseTheme(selected, false);
  // Muat tema lain setelah halaman siap, agar pergantian berikutnya lebih cepat.
  const preload = () => Object.keys(themes).forEach(prepareImage);
  if (document.readyState === 'complete') preload();
  else window.addEventListener('load', preload, { once: true });

  // Animasi masuk: konten tetap terlihat jika IntersectionObserver tidak tersedia.
  if ('IntersectionObserver' in window && !motionQuery.matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.section-title, .section-heading, .about-grid, .education-list, .skills-grid, [data-project-gallery], .contact-heading, .contact-grid').forEach((node, index) => {
      node.classList.add('reveal');
      node.style.setProperty('--reveal-delay', (index % 2) * 60 + 'ms');
      revealObserver.observe(node);
    });
    motionQuery.addEventListener('change', event => {
      if (event.matches) {
        document.querySelectorAll('.reveal').forEach(node => node.classList.add('is-visible'));
        revealObserver.disconnect();
      }
    });
  }

  stages.forEach(stage => {
    const canvas = document.createElement('canvas');
    canvas.className = 'starfield';
    canvas.setAttribute('aria-hidden', 'true');
    stage.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }
    let width = 0, height = 0, stars = [], frame = 0, lastDraw = 0;
    let inView = true, time = 0, previousTime = 0;
    let reduced = motionQuery.matches;
    const resize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(75, Math.max(22, Math.floor(width / 20)));
      stars = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, size: .45 + Math.random() * 1.05, phase: Math.random() * Math.PI * 2, speed: 1.5 + Math.random() * 3 }));
      draw();
    };
    function draw() {
      ctx.clearRect(0, 0, width, height);
      const rgb = themes[selected].stars;
      stars.forEach(star => {
        const alpha = reduced ? .4 : .22 + .33 * (Math.sin(time * .55 + star.phase) + 1) / 2;
        const x = (star.x + time * star.speed) % width;
        const y = (star.y - time * star.speed * .4 + height * 100) % height;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb.join(',')},${alpha})`;
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      // Satu garis meteor lembut per siklus, tanpa kilatan cepat.
      const cycle = time % 13;
      if (!reduced && cycle > 9 && cycle < 10.8) {
        const progress = (cycle - 9) / 1.8;
        const x = width * (.3 + progress * .4), y = height * (.1 + progress * .28);
        const fade = Math.sin(progress * Math.PI) * .4;
        const gradient = ctx.createLinearGradient(x - 80, y - 40, x, y);
        gradient.addColorStop(0, `rgba(${rgb.join(',')},0)`);
        gradient.addColorStop(1, `rgba(${rgb.join(',')},${fade})`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.2;
        ctx.beginPath();ctx.moveTo(x - 80, y - 40);ctx.lineTo(x, y);ctx.stroke();
      }
    }
    function animate(stamp) {
      if (reduced || !inView || document.hidden) { frame = 0; previousTime = 0; return; }
      if (!previousTime) previousTime = stamp;
      time += Math.min((stamp - previousTime) / 1000, .1);
      previousTime = stamp;
      if (stamp - lastDraw >= 33) { draw(); lastDraw = stamp; }
      frame = requestAnimationFrame(animate);
    }
    function syncAnimation() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      stage.classList.toggle('motion-paused', reduced || !inView || document.hidden);
      if (!reduced && inView && !document.hidden) frame = requestAnimationFrame(animate);
      else draw();
    }
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
    else window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      syncAnimation();
    }).observe(stage);
    motionQuery.addEventListener('change', event => { reduced = event.matches; syncAnimation(); });
    document.addEventListener('visibilitychange', syncAnimation);
    document.addEventListener('fajar-theme-changed', draw);
    resize();
    syncAnimation();
    // Parallax hanya pada pointer presisi; tidak dipasang sebagai scroll handler.
    let pointerFrame = 0;
    stage.addEventListener('pointermove', event => {
      if (reduced || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        stage.style.setProperty('--pointer-x', ((event.clientX - rect.left) / rect.width - .5) * -12 + 'px');
        stage.style.setProperty('--pointer-y', ((event.clientY - rect.top) / rect.height - .5) * -8 + 'px');
        pointerFrame = 0;
      });
    });
    stage.addEventListener('pointerleave', () => {
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      stage.style.setProperty('--pointer-x', '0px');
      stage.style.setProperty('--pointer-y', '0px');
    });
  });
})();
