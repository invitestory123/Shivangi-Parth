/* Ambient champagne sparkles, intro/hero fluttering butterflies, and scroll-guided lead butterfly. */
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const BUTTERFLY_SVG = `
    <svg class="bf-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bfGoldA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff6d6" />
          <stop offset="48%" stop-color="#e5be6b" />
          <stop offset="100%" stop-color="#b58134" />
        </linearGradient>
        <linearGradient id="bfGoldB" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#f7e2a8" />
          <stop offset="100%" stop-color="#c99642" />
        </linearGradient>
      </defs>
      <g class="bf-wing-l">
        <path d="M31 30 C23 12, 6 10, 7 24 C8 32, 18 35, 31 33 Z" fill="url(#bfGoldA)" stroke="#fff7df" stroke-opacity="0.75" stroke-width="0.9"/>
        <path d="M31 34 C20 35, 11 43, 15 51 C19 57, 29 48, 31 37 Z" fill="url(#bfGoldB)" stroke="#fff7df" stroke-opacity="0.65" stroke-width="0.8"/>
        <circle cx="17" cy="23" r="2.1" fill="#fff9e8" fill-opacity="0.72"/>
      </g>
      <g class="bf-wing-r">
        <path d="M33 30 C41 12, 58 10, 57 24 C56 32, 46 35, 33 33 Z" fill="url(#bfGoldA)" stroke="#fff7df" stroke-opacity="0.75" stroke-width="0.9"/>
        <path d="M33 34 C44 35, 53 43, 49 51 C45 57, 35 48, 33 37 Z" fill="url(#bfGoldB)" stroke="#fff7df" stroke-opacity="0.65" stroke-width="0.8"/>
        <circle cx="47" cy="23" r="2.1" fill="#fff9e8" fill-opacity="0.72"/>
      </g>
      <rect x="30.8" y="22" width="2.4" height="19" rx="1.2" fill="#5e4219"/>
      <path d="M31.5 22 C29 17, 26 15, 24 16 M32.5 22 C35 17, 38 15, 40 16" stroke="#e9c87a" stroke-width="1" stroke-linecap="round"/>
    </svg>
  `;

  /* 1. Champagne sparkle canvas drifting gently over the page */
  function initSparkleCanvas() {
    if (document.getElementById('sparkle-canvas')) return;
    const cvs = document.createElement('canvas');
    cvs.id = 'sparkle-canvas';
    cvs.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cvs);

    const ctx = cvs.getContext('2d');
    let w = 0;
    let h = 0;
    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.round(w * dpr);
      cvs.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.9 + 0.9,
      vy: -(Math.random() * 0.42 + 0.16),
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.04 + 0.02,
    }));

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx + Math.sin(p.phase) * 0.12;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;
        if (p.y < -12) {
          p.y = h + 12;
          p.x = Math.random() * w;
        }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        const alpha = 0.25 + 0.55 * Math.abs(Math.sin(p.phase));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
        g.addColorStop(0, `rgba(255, 244, 210, ${alpha})`);
        g.addColorStop(0.45, `rgba(229, 190, 107, ${alpha * 0.65})`);
        g.addColorStop(1, 'rgba(229, 190, 107, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* 2. Ambient butterflies inside the intro cover (#cover) and hero (.rs-hero) */
  function attachLayerButterflies(host, className, count) {
    if (!host || host.querySelector('.' + className)) return;
    const layer = document.createElement('div');
    layer.className = className;
    layer.setAttribute('aria-hidden', 'true');
    const variants = ['bf-flier--one', 'bf-flier--two', 'bf-flier--three'];
    for (let i = 0; i < count; i++) {
      const node = document.createElement('div');
      node.className = `bf-flier ${variants[i % variants.length]}`;
      node.innerHTML = BUTTERFLY_SVG;
      layer.appendChild(node);
    }
    host.appendChild(layer);
  }

  /* 3. Scroll-guided lead butterfly that glides down the page as the guest scrolls */
  function initScrollButterfly() {
    if (document.getElementById('scroll-butterfly')) return;
    const el = document.createElement('div');
    el.id = 'scroll-butterfly';
    el.className = 'scroll-butterfly-node';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = BUTTERFLY_SVG;
    document.body.appendChild(el);

    const width = 52;
    let targetX = Math.max(24, window.innerWidth * 0.16);
    let targetY = Math.max(80, window.innerHeight * 0.24);
    let curX = targetX;
    let curY = targetY;
    let hDir = 1;
    let lastScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    let lastTrail = 0;
    let idleTick = 0;

    function spawnDust(x, y) {
      const dot = document.createElement('span');
      dot.className = 'bf-trail-dot';
      dot.style.left = `${x + 26}px`;
      dot.style.top = `${y + 26}px`;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 860);
    }

    function onScroll() {
      const curScroll = window.pageYOffset || document.documentElement.scrollTop || 0;
      const delta = curScroll - lastScrollY;
      lastScrollY = curScroll;
      if (Math.abs(delta) < 0.5) return;

      const minX = 18;
      const maxX = Math.max(minX + 40, window.innerWidth - width - 18);
      const minY = 64;
      const maxY = Math.max(minY + 80, window.innerHeight - 96);

      targetY += delta * 0.72;
      targetX += Math.abs(delta) * 0.58 * hDir;

      if (targetY < minY) targetY = minY;
      if (targetY > maxY) targetY = maxY;
      if (targetX >= maxX) {
        targetX = maxX;
        hDir = -1;
      } else if (targetX <= minX) {
        targetX = minX;
        hDir = 1;
      }

      const now = performance.now();
      if (now - lastTrail > 95 && Math.abs(delta) > 4) {
        lastTrail = now;
        spawnDust(curX, curY);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener(
      'resize',
      () => {
        targetX = Math.min(targetX, Math.max(20, window.innerWidth - width - 20));
        targetY = Math.min(targetY, Math.max(70, window.innerHeight - 96));
      },
      { passive: true }
    );

    function animate() {
      idleTick += 0.035;
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      const hoverX = Math.sin(idleTick * 0.8) * 6;
      const hoverY = Math.cos(idleTick * 1.1) * 5;
      const tilt = hDir > 0 ? 22 : -22;
      const flip = hDir > 0 ? 1 : -1;

      const coverGone = !document.getElementById('cover');
      el.classList.toggle('is-visible', coverGone);
      el.style.transform = `translate3d(${(curX + hoverX).toFixed(1)}px, ${(curY + hoverY).toFixed(1)}px, 0) rotate(${tilt}deg) scaleX(${flip})`;
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  function sync() {
    initSparkleCanvas();
    initScrollButterfly();

    const cover = document.getElementById('cover');
    if (cover) {
      attachLayerButterflies(cover, 'bf-ambient-layer', 2);
    } else {
      document.querySelectorAll('.bf-ambient-layer').forEach((n) => n.remove());
    }

    const hero = document.querySelector('.rs-hero');
    if (hero) {
      attachLayerButterflies(hero, 'bf-hero-layer', 3);
    }
  }

  sync();
  const root = document.getElementById('app');
  if (root) new MutationObserver(sync).observe(root, { childList: true, subtree: true });
})();
