(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Data ---------- */
  // Pour afficher un vrai logo : déposer assets/logos/<slug>.png (ou .svg) et renseigner logo ci-dessous.
  const L = s => 'assets/logos/' + s;
  const refs = [
    { slug: 'rubis', name: 'Rubis Energy Kenya', short: 'RUBIS', sector: 'Énergie · Kenya', scope: 'Points de vente des stations, entrepôts virtuels, paie, tableaux de bord, formation et tutoriels pour les équipes.', mods: 'Point de vente · Inventaire · Paie · Tableaux de bord', logo: L('rubis.png') },
    { slug: 'oryx', name: 'Oryx Energies CI', short: 'ORYX ENERGIES', sector: 'Énergie · Côte d\'Ivoire', scope: 'Accompagnement Odoo d\'une station Oryx Energies à Abidjan (Angré Saint-Viateur).', mods: 'ERP Odoo · Station-service', logo: L('oryx.png') },
    { slug: 'cofisac', name: 'COFISAC', short: 'COFISAC', sector: 'Industrie · filature et sacherie', scope: 'Offre technique service par service, nomenclatures et ordres de fabrication, budget par centre de coûts, chèques fournisseurs et bulletin de paie.', mods: 'Fabrication · Comptabilité · Budget · Paie', logo: L('cofisac.png') },
    { slug: 'tdg', name: 'Maison de Fragrance · Tour de Grasse', short: 'TOUR DE GRASSE', sector: 'Parfumerie · Sénégal et France', scope: 'Déploiement des abonnements et des interventions sur site, refonte du catalogue (155 variantes), CRM de prospection terrain, plans de formation.', mods: 'Abonnements · Field Service · Stocks · Achats · CRM', logo: L('tdg.jpg') },
    { slug: 'efi', name: 'Eric Favre Invest', short: 'ERIC FAVRE', sector: 'Distribution et retail · multi-sociétés', scope: 'Paie sénégalaise sur plusieurs filiales, fiabilisation des caisses et des paiements mobiles, segmentation clients et analytique des ventes.', mods: 'Paie · Point de vente · Comptabilité · Ventes', logo: L('efi.png') },
    { slug: 'lysa', name: 'Lysa & Co', short: 'LYSA & CO', sector: 'Agroalimentaire · Sénégal et Côte d\'Ivoire', scope: 'Accompagnement d\'une base multi-sociétés et multi-pays, avec plus de mille articles, et montée de version vers Odoo 19.', mods: 'Multi-pays · Ventes · Achats · Comptabilité', logo: L('lysa.jpg') },
    { slug: 'africazote', name: 'Afric Azote SA', short: 'AFRIC AZOTE', sector: 'Industrie · farine et huile de poisson', scope: 'Paie et comptabilité en production, puis déploiement de la fabrication, de la maintenance et du contrôle qualité.', mods: 'Paie · Comptabilité · Fabrication · Qualité', logo: L('africazote.png') },
    { slug: 'tal', name: 'TAL · Transport Afrique Logistique', short: 'TAL', sector: 'Transport et logistique', scope: 'Analytique par sous-traitant, circuit des notes de frais sous Odoo 19, régularisations de TVA et suivi des opérations conteneurs.', mods: 'Comptabilité analytique · Notes de frais · Opérations', logo: L('tal.png') },
    { slug: 'bama', name: 'Groupe BAMA · Royal BTP', short: 'BAMA GROUP', sector: 'BTP · multi-sociétés', scope: 'Structuration de cinq sociétés, pilotage des chantiers par projet et migration de Sage vers Odoo.', mods: 'Multi-sociétés · Projet · Paie · Migration', logo: L('bama.png') },
    { slug: 'laripaille', name: 'La Ripaille', short: 'LA RIPAILLE', sector: 'Aviculture', scope: 'Caisses et droits d\'accès, flux de stock d\'une exploitation de pondeuses et de poulets de chair.', mods: 'Point de vente · Stocks · Droits d\'accès', logo: L('laripaille.png') },
    { slug: 'wallace', name: 'Wallace Sénégal', short: 'WALLACE', sector: 'Services', scope: "Audit des habilitations et des circuits d'approbation, formation des équipes, facturation et analytique.", mods: "Droits d'accès · Ventes · Facturation", logo: L('wallace.png') },
    { slug: 'geofleet', name: 'GeoFleet-IN', short: 'GEOFLEET-IN', sector: 'Télématique et flottes', scope: 'Plan de formation complet, matrice des droits après réorganisation, reprise comptable.', mods: 'Formation · Achats · Abonnements · Comptabilité', logo: L('geofleet.png') },
    { slug: 'logifroid', name: 'Logifroid Agro', short: 'LOGIFROID', sector: 'Logistique du froid', scope: "Contrôle croisé des achats et de l'inventaire, fiabilisation de l'analyse de stock.", mods: 'Achats · Inventaire', logo: L('logifroid.png') },
    { slug: 'diparco', name: 'Diparco · Beauty Success', short: 'DIPARCO', sector: 'Parfumerie et institut de beauté', scope: 'Comptabilisation des paiements par carte en point de vente.', mods: 'Point de vente · Comptabilité', logo: L('diparco.png') },
    { slug: 'ucao', name: 'UCAO ISG Saint Michel', short: 'UCAO', sector: 'Enseignement supérieur', scope: 'Mise en place des comptes utilisateurs et accompagnement comptable.', mods: 'Comptabilité · Utilisateurs', logo: '' },
    { slug: 'agronat', name: 'Agronat Sénégal', short: 'AGRONAT', sector: 'Agro-industrie', scope: 'Correction de la configuration comptable et des comptes de charges.', mods: 'Comptabilité', logo: L('agronat.jpg') },
    { slug: 'sitndip', name: 'SITNDIP', short: 'SITNDIP', sector: 'Commerce', scope: 'Automatisation du reporting des ventes et des clôtures de caisse.', mods: 'Point de vente · Reporting', logo: L('sitndip.jpg') },
    { slug: 'entracom', name: 'Entracom SA', short: 'ENTRACOM', sector: 'Sénégal · ERP intégré', scope: 'Base complète : ventes, achats, stocks, point de vente, maintenance, flotte, réparations et ressources humaines.', mods: 'Ventes · Stocks · Maintenance · Flotte · RH', logo: L('entracom.jpg') },
    { slug: 'multilog', name: 'Multilog CI', short: 'MULTILOG CI', sector: 'Logistique · Côte d\'Ivoire', scope: 'Déploiement Odoo pour un opérateur logistique ivoirien.', mods: 'ERP Odoo · Logistique', logo: '' },
    { slug: 'reftransit', name: 'Reference Transit', short: 'REFERENCE TRANSIT', sector: 'Transport de conteneurs · Dakar', scope: 'Déploiement Odoo pour un transporteur de conteneurs du port de Dakar.', mods: 'ERP Odoo · Transport', logo: L('reftransit.png') },
    { slug: 'everest', name: 'Everest Finance', short: 'EVEREST FINANCE', sector: 'Finance · Sénégal', scope: 'Migration de la base et accompagnement Odoo.', mods: 'Migration · Comptabilité', logo: L('everest.jpg') },
    { slug: 'kgd', name: 'KGD Équipement', short: 'KGD', sector: 'Équipements · Sénégal', scope: 'Déploiement Odoo et préparation du catalogue produits.', mods: 'Ventes · Catalogue produits', logo: L('kgd.jpg') },
    { slug: 'mbolyama', name: 'Mbolyama Immobilier', short: 'MBOLYAMA', sector: 'Immobilier', scope: 'Déploiement Odoo pour la gestion d\'une activité immobilière.', mods: 'ERP Odoo · Immobilier', logo: L('mbolyama.png') },
    { slug: 'malimenage', name: 'Mali Ménage', short: 'MALI MÉNAGE', sector: 'Fournitures de cuisine · Mali', scope: 'Personnalisation des factures et accompagnement sur les ventes, depuis Bamako.', mods: 'Ventes · Facturation', logo: L('malimenage.jpg') },
    { slug: 'tropis', name: 'Tropis', short: 'TROPIS', sector: 'Conseil · Belgique', scope: 'Ventes, pilotage de projets, feuilles de temps et gestion des compétences.', mods: 'Ventes · Projet · Feuilles de temps · Compétences', logo: '' }
  ];
  const projects = [
    { tag: 'IA × ERP', title: 'Agent vocal pour Odoo', text: "Un agent IA qui lit, inspecte et met à jour une base Odoo sur simple instruction vocale.", url: '' },
    { tag: 'Compétition', title: 'PARC Engineers League 2026', text: 'Robot autonome conçu pour la compétition panafricaine de robotique.', url: 'https://github.com/kebafaye/PARC2026-Engineers-League' },
    { tag: 'Robotique', title: "Robot d'inspection de pipelines", text: 'Robot mobile autonome dédié à l\'inspection de canalisations.', url: 'https://github.com/kebafaye/Robot-autonome-d-inspection-de-pipelines' },
    { tag: 'Localisation', title: 'Localisation de drone', text: 'Espace de travail ROS2 pour la localisation d\'un drone par fusion de capteurs.', url: 'https://github.com/kebafaye/drone_localization_ws' },
    { tag: 'Odoo', title: 'Dédoublonnage CRM', text: 'Outil de détection et de fusion des contacts en double dans Odoo.', url: 'https://github.com/kebafaye/odoo-crm-dedup' },
    { tag: 'Contrôle', title: 'Contrôleur SCARA ROS2', text: 'Commande d\'un bras SCARA sous ROS2.', url: 'https://github.com/kebafaye/ros2_scara_controller' },
    { tag: 'Enseignement', title: 'Polycopié SLAM niveau M2', text: 'EKF, UKF, filtres particulaires, SLAM par graphes, NeRF et 3DGS, avec GTSAM et ROS2.', url: '' },
    { tag: 'Transmission', title: 'Robotique éducative', text: 'Formateur : initiation des jeunes à la programmation, aux capteurs et à la robotique.', url: '' },
    { tag: 'Contenu', title: 'Nexus Forge Lab', text: 'Démonstrations Odoo réelles et contenus tech sur YouTube et TikTok.', url: '' }
  ];

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wall = document.getElementById('logoWall');
  wall.innerHTML = refs.map(r => `<div class="logo reveal" title="${esc(r.name)}">${
    r.logo ? `<img src="${esc(r.logo)}" alt="${esc(r.name)}" loading="lazy" onerror="this.outerHTML='<span class=&quot;wordmark&quot;>${esc(r.short)}</span>'">`
           : `<span class="wordmark">${esc(r.short)}<small>${esc(r.sector.split(' · ')[0])}</small></span>`}</div>`).join('');
  const refsEl = document.getElementById('refs');
  if (refsEl) refsEl.innerHTML = refs.map((r, i) => `
    <article class="ref reveal"><div class="ref-top"><h3>${esc(r.name)}</h3><span class="mono num">${String(i + 1).padStart(2, '0')}</span></div>
    <p class="mono sector">${esc(r.sector)}</p><p>${esc(r.scope)}</p><p class="mono mods">${esc(r.mods)}</p></article>`).join('');
  document.getElementById('projects').innerHTML = projects.map(p => {
    const tagName = p.url ? 'a' : 'article';
    const attrs = p.url ? ` href="${esc(p.url)}" target="_blank" rel="noopener"` : '';
    return `<${tagName} class="proj reveal"${attrs}><p class="mono tag">${esc(p.tag)}</p><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>${p.url ? '<span class="mono go">Voir sur GitHub →</span>' : ''}</${tagName}>`;
  }).join('');
  document.getElementById('yr').textContent = new Date().getFullYear();

  /* ---------- Load + reveal ---------- */
  requestAnimationFrame(() => document.body.classList.add('loaded'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 8) * 70 + 'ms';
    el.classList.add('in'); io.unobserve(el);
  }), { threshold: .12 });
  document.querySelectorAll('.reveal, .steps li').forEach(el => io.observe(el));

  /* ---------- Counters ---------- */
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, t0 = performance.now(), d = 1400;
    const tick = t => { const k = Math.min((t - t0) / d, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    reduce ? (el.textContent = to) : requestAnimationFrame(tick); co.unobserve(el);
  }), { threshold: .6 });
  document.querySelectorAll('.count').forEach(el => co.observe(el));

  /* ---------- Word rotator ---------- */
  const words = ['machines.', 'équipes.', 'ERP.', 'robots.', 'chiffres.'];
  const rot = document.getElementById('rotator');
  let wi = 0;
  if (!reduce) setInterval(() => {
    rot.classList.add('out');
    setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 350);
  }, 2600);

  /* ---------- Nav, progress ---------- */
  const nav = document.querySelector('.nav'), bar = document.querySelector('.progress');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > 40);
    bar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Cursor + magnetic + spotlight ---------- */
  const cur = document.querySelector('.cursor');
  if (matchMedia('(hover:hover)').matches && !reduce) {
    addEventListener('mousemove', e => { cur.classList.add('on'); cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; });
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.ref,.pillar')));
    document.querySelectorAll('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });
    document.querySelectorAll('.tilt').forEach(c => {
      c.addEventListener('mousemove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
        c.style.transform = `perspective(900px) rotateX(${(.5 - y) * 5}deg) rotateY(${(x - .5) * 5}deg)`;
      });
      c.addEventListener('mouseleave', () => c.style.transform = '');
    });
  }

  /* ---------- Hero: rotating 3D point cloud (SLAM map) ---------- */
  const cv = document.getElementById('cloud'), cx = cv.getContext('2d');
  let W, H, DPR, pts = [], mx = 0, my = 0;
  const N = innerWidth < 700 ? 900 : 2200;
  const build = () => {
    pts = [];
    for (let i = 0; i < N; i++) {
      // A scanned "room + terrain": floor grid, walls, and a sphere-ish object, like a SLAM reconstruction
      const t = Math.random();
      let x, y, z;
      if (t < .45) { x = (Math.random() - .5) * 2.4; z = (Math.random() - .5) * 2.4; y = .55 + Math.sin(x * 3) * .04 + Math.cos(z * 3) * .04; }
      else if (t < .75) { const a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1), r = .42 + Math.random() * .02; x = r * Math.sin(b) * Math.cos(a) + .35; y = r * Math.cos(b) + .05; z = r * Math.sin(b) * Math.sin(a) - .2; }
      else { const side = Math.random() < .5; x = side ? -1.2 : (Math.random() - .5) * 2.4; z = side ? (Math.random() - .5) * 2.4 : -1.2; y = .55 - Math.random() * 1.3; }
      pts.push([x, y, z, Math.random()]);
    }
  };
  const size = () => { DPR = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); };
  addEventListener('resize', size); size(); build();
  addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  let ang = 0, sweep = 0;
  const draw = () => {
    cx.clearRect(0, 0, W, H);
    ang += .0016; sweep = (sweep + .006) % (Math.PI * 2);
    const ca = Math.cos(ang + mx * .6), sa = Math.sin(ang + mx * .6), tilt = .42 + my * .2, ct = Math.cos(tilt), st = Math.sin(tilt);
    const ox = W * (W > 900 ? .68 : .5), oy = H * .52, sc = Math.min(W, H) * .52;
    for (const p of pts) {
      let x = p[0] * ca - p[2] * sa, z = p[0] * sa + p[2] * ca, y = p[1];
      const y2 = y * ct - z * st, z2 = y * st + z * ct + 3.2;
      const k = sc / z2 * 2.4, X = ox + x * k, Y = oy + y2 * k;
      if (X < 0 || X > W || Y < 0 || Y > H) continue;
      const a = Math.atan2(p[2], p[0]) + Math.PI, dA = Math.abs(((a - sweep + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      const hot = dA < .35 ? 1 - dA / .35 : 0, depth = Math.max(0, Math.min(1, (4.4 - z2) / 2.4));
      cx.fillStyle = hot > .05 ? `rgba(255,122,77,${.25 + hot * .75})` : `rgba(237,237,230,${.14 + depth * .45})`;
      const s = (hot > .05 ? 1.8 : 1.1) * (.7 + depth * .6);
      cx.fillRect(X, Y, s, s);
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  draw();

  /* ---------- Feature: depth fusion visual ---------- */
  const dv = document.getElementById('depth'), dx = dv.getContext('2d');
  let dW, dH, dt = 0, dVisible = false;
  const dSize = () => { const r = Math.min(devicePixelRatio || 1, 2); dW = dv.clientWidth; dH = dv.clientHeight; dv.width = dW * r; dv.height = dH * r; dx.setTransform(r, 0, 0, r, 0, 0); };
  addEventListener('resize', dSize); dSize();
  new IntersectionObserver(es => { dVisible = es[0].isIntersecting; if (dVisible) dDraw(); }).observe(dv);
  const field = (x, y, t) => .5 + .25 * Math.sin(x * 4 + t) * Math.cos(y * 3 - t * .7) + .15 * Math.sin((x + y) * 7 + t * 1.3);
  function dDraw() {
    dx.clearRect(0, 0, dW, dH); dt += .012;
    const cols = 34, rows = 26, cw = dW / cols, ch = dH / rows, split = (Math.sin(dt * .6) * .5 + .5) * dW;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = i * cw, y = j * ch, v = field(i / cols, j / rows, dt);
      const fused = x + cw / 2 > split;
      const q = fused ? v : Math.round(v * 4) / 4 + (Math.random() - .5) * .06; // sensor = noisy & quantized, fused = smooth
      const r = Math.max(.6, q * Math.min(cw, ch) * .46);
      dx.fillStyle = fused ? `rgba(255,122,77,${.25 + q * .7})` : `rgba(237,237,230,${.12 + q * .5})`;
      dx.beginPath(); dx.arc(x + cw / 2, y + ch / 2, r, 0, 7); dx.fill();
    }
    dx.fillStyle = '#FF7A4D'; dx.fillRect(split - .5, 0, 1, dH);
    dx.font = '500 10px JetBrains Mono'; dx.fillStyle = '#8A9099';
    dx.fillText('PROFONDEUR CAPTEUR', 14, dH - 14); dx.textAlign = 'right'; dx.fillText('FUSION ASAF-NET', dW - 14, dH - 14); dx.textAlign = 'left';
    if (dVisible && !reduce) requestAnimationFrame(dDraw);
  }
})();
