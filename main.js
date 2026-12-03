/* Kéba Faye · portfolio. Vanilla JS, no dependencies. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Hero name: masked reveal ---------- */
  $$('.split').forEach(el => { el.innerHTML = `<span>${el.textContent}</span>`; });
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- Scroll reveal with stagger ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 80 + 'ms';
      el.classList.add('in');
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Counters ---------- */
  const fmt = (v, d) => v.toFixed(d).replace('.', ',');
  const co = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, to = parseFloat(el.dataset.to), d = +(el.dataset.dec || 0);
      co.unobserve(el);
      if (reduce) { el.textContent = fmt(to, d); return; }
      const t0 = performance.now(), dur = 1600;
      const step = t => {
        const k = Math.min((t - t0) / dur, 1);
        el.textContent = fmt(to * (1 - Math.pow(1 - k, 4)), d);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$('.count').forEach(el => co.observe(el));

  /* ---------- Nav: solid on scroll, progress bar, active link ---------- */
  const nav = $('#nav'), bar = $('.progress');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > 24);
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const links = $$('.menu a');
  const so = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + e.target.id;
        a.classList.toggle('active', on);
        on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => so.observe(s));

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.classList.toggle('open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Pointer effects (precise pointers only) ---------- */
  if (fine && !reduce) {
    $$('.glow').forEach(c => c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', e.clientX - r.left + 'px');
      c.style.setProperty('--my', e.clientY - r.top + 'px');
    }));
    $$('.btn-primary, .btn-ghost').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    const frame = $('.portrait .frame');
    if (frame) {
      frame.addEventListener('pointermove', e => {
        const r = frame.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
      });
      frame.addEventListener('pointerleave', () => { frame.style.transform = ''; });
    }
  }

  /* ---------- Hero canvas: rotating 3D point map (SLAM-like) ---------- */
  const cv = $('#field'), cx = cv.getContext('2d');
  let W = 0, H = 0, pts = [], mx = 0, my = 0, running = true, raf = 0;
  const build = () => {
    const n = W < 760 ? 650 : 1600;
    pts = Array.from({ length: n }, () => {
      const t = Math.random();
      if (t < 0.55) { // terrain
        const x = (Math.random() - 0.5) * 3, z = (Math.random() - 0.5) * 3;
        return [x, 0.6 + Math.sin(x * 2.2) * 0.06 + Math.cos(z * 2.6) * 0.06, z];
      }
      if (t < 0.85) { // scanned object
        const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), r = 0.45;
        return [r * Math.sin(b) * Math.cos(a) + 0.4, r * Math.cos(b) + 0.05, r * Math.sin(b) * Math.sin(a) - 0.2];
      }
      const s = Math.random() < 0.5; // walls
      return [s ? -1.5 : (Math.random() - 0.5) * 3, 0.6 - Math.random() * 1.4, s ? (Math.random() - 0.5) * 3 : -1.5];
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
    ang += 0.0014; sweep = (sweep + 0.008) % 6.283;
    const a = ang + mx * 0.5, ca = Math.cos(a), sa = Math.sin(a), tl = 0.45 + my * 0.15, ct = Math.cos(tl), st = Math.sin(tl);
    const ox = W > 1080 ? W * 0.7 : W * 0.5, oy = H * 0.55, sc = Math.min(W, H) * 1.15;
    for (const p of pts) {
      const x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca, y = p[1];
      const y2 = y * ct - z * st, z2 = y * st + z * ct + 3.4;
      const k = sc / z2, X = ox + x * k, Y = oy + y2 * k;
      if (X < 0 || X > W || Y < 0 || Y > H) continue;
      const ap = Math.atan2(p[2], p[0]) + Math.PI;
      const d = Math.abs(((ap - sweep + 9.42) % 6.283) - 3.1415);
      const hot = d < 0.3 ? 1 - d / 0.3 : 0, depth = Math.max(0, Math.min(1, (4.6 - z2) / 2.4));
      cx.fillStyle = hot > 0.05 ? `rgba(96,165,250,${0.35 + hot * 0.65})` : `rgba(148,163,184,${0.07 + depth * 0.3})`;
      const s = (hot > 0.05 ? 1.9 : 1.1) * (0.7 + depth * 0.6);
      cx.fillRect(X, Y, s, s);
    }
    if (running && !reduce) raf = requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => {
    running = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (running) draw();
  }).observe(cv);
})();
