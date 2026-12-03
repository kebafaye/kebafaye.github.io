/* Kéba Faye · portfolio · vanilla JS, no dependencies */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- hero reveal ---------- */
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- scroll reveal (staggered by siblings) ---------- */
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      const sibs = [...el.parentElement.children].filter(c => c.classList.contains('r'));
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 70 + 'ms';
      el.classList.add('in');
      io.unobserve(el);
    }
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  $$('.r').forEach(el => io.observe(el));

  /* ---------- nav state, progress bar, parallax ---------- */
  const nav = $('#nav'), bar = $('.progress');
  const par = $$('[data-parallax]');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > 30);
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    if (!reduce && innerWidth > 1024) par.forEach(el => { el.style.translate = `0 ${y * +el.dataset.parallax}px`; });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- active section: nav + side rail ---------- */
  const links = $$('.menu a'), dots = $$('.rail li');
  const so = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const id = e.target.id;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on);
        on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
      });
      dots.forEach(d => d.classList.toggle('on', d.dataset.for === id));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => so.observe(s));

  /* ---------- mobile menu ---------- */
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.classList.toggle('open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (menu.classList.contains('open') && !e.target.closest('.nav-shell')) setMenu(false); });

  /* ---------- project dialogs ---------- */
  let opener = null;
  $$('[data-open]').forEach(btn => btn.addEventListener('click', () => {
    const d = document.getElementById(btn.dataset.open);
    if (!d || typeof d.showModal !== 'function') return;
    opener = btn;
    d.showModal();
    document.documentElement.style.overflow = 'hidden';
  }));
  $$('dialog.modal').forEach(d => {
    d.addEventListener('close', () => { document.documentElement.style.overflow = ''; opener && opener.focus(); });
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
  });

  /* ---------- pointer interactions (precise pointers only) ---------- */
  if (fine && !reduce) {
    $$('.glow').forEach(c => c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', e.clientX - r.left + 'px');
      c.style.setProperty('--my', e.clientY - r.top + 'px');
    }));
    $$('.btn-primary, .btn-ghost').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    const frame = $('.frame');
    frame.addEventListener('pointermove', e => {
      const r = frame.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = `perspective(1100px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    frame.addEventListener('pointerleave', () => { frame.style.transform = ''; });
    frame.style.transition = 'transform .8s cubic-bezier(.16,1,.3,1)';
  }

  /* ---------- hero background: subtle rotating point map ---------- */
  const cv = $('#field'), cx = cv.getContext('2d');
  let W = 0, H = 0, pts = [], mx = 0, my = 0, running = true, raf = 0;
  const build = () => {
    const n = W < 760 ? 520 : 1300;
    pts = Array.from({ length: n }, () => {
      const t = Math.random();
      if (t < 0.6) { const x = (Math.random() - 0.5) * 3.2, z = (Math.random() - 0.5) * 3.2; return [x, 0.62 + Math.sin(x * 2.2) * 0.06 + Math.cos(z * 2.6) * 0.06, z]; }
      if (t < 0.85) { const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), r = 0.42; return [r * Math.sin(b) * Math.cos(a) + 0.4, r * Math.cos(b) + 0.08, r * Math.sin(b) * Math.sin(a) - 0.2]; }
      const s = Math.random() < 0.5; return [s ? -1.6 : (Math.random() - 0.5) * 3.2, 0.62 - Math.random() * 1.4, s ? (Math.random() - 0.5) * 3.2 : -1.6];
    });
  };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  };
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 150); }, { passive: true });
  size();
  if (fine) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  let ang = 0, sweep = 0;
  const draw = () => {
    cx.clearRect(0, 0, W, H);
    ang += 0.0012; sweep = (sweep + 0.007) % 6.283;
    const a = ang + mx * 0.4, ca = Math.cos(a), sa = Math.sin(a), tl = 0.45 + my * 0.12, ct = Math.cos(tl), st = Math.sin(tl);
    const ox = W > 1024 ? W * 0.72 : W * 0.5, oy = H * 0.56, sc = Math.min(W, H) * 1.1;
    for (const p of pts) {
      const x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca, y = p[1];
      const y2 = y * ct - z * st, z2 = y * st + z * ct + 3.4;
      const k = sc / z2, X = ox + x * k, Y = oy + y2 * k;
      if (X < 0 || X > W || Y < 0 || Y > H) continue;
      const d = Math.abs(((Math.atan2(p[2], p[0]) + Math.PI - sweep + 9.42) % 6.283) - 3.1415);
      const hot = d < 0.28 ? 1 - d / 0.28 : 0, depth = Math.max(0, Math.min(1, (4.6 - z2) / 2.4));
      cx.fillStyle = hot > 0.05 ? `rgba(96,165,250,${0.3 + hot * 0.6})` : `rgba(148,163,184,${0.05 + depth * 0.24})`;
      const s = (hot > 0.05 ? 1.8 : 1.1) * (0.7 + depth * 0.6);
      cx.fillRect(X, Y, s, s);
    }
    if (running && !reduce) raf = requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => { running = e.isIntersecting; cancelAnimationFrame(raf); if (running) draw(); }).observe(cv);
})();
