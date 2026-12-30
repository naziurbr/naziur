/* MD. NAZIUR RAHMAN — portfolio interactions
   Physics playground · Three.js backdrop · GSAP scroll motion (with vanilla fallback) */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- DATA ---------------- */
  const PROJECTS = [
    {
      id: 'velora', title: 'VELORA', sub: 'Fashion E-commerce Platform with Interactive 3D Closet',
      status: 'Live', year: '2025', accent: '#ee2c3d', cats: ['fullstack', 'motion'], motif: 'closet',
      desc: 'A full-stack fashion e-commerce platform built around an interactive 3D closet that changes how people explore products. Full product browsing with advanced filters, detailed product pages, color and size selection, stock management, recommendations, cart, wishlist, checkout, and an admin dashboard for products, inventory, and orders — all wrapped in immersive 3D interactions.',
      highlights: ['Interactive 3D closet for product exploration', 'Advanced filters, color/size selection, stock management', 'Cart, wishlist, checkout & product recommendations', 'Admin dashboard for products, inventory & orders'],
      tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM', 'Three.js', 'React Three Fiber']
    },
    {
      id: 'eggperfect', title: 'EggPerfect', sub: 'Interactive Smart Egg Timer Web Application',
      status: 'Live', year: '2025', accent: '#fdc400', cats: ['frontend', 'motion'], motif: 'egg',
      desc: 'A playful smart egg timer that turns cooking into a guided experience. Pick from four customizable egg textures, multiple egg sizes, and hot-water or cold-water methods, then follow dynamic step-by-step instructions with a real-time countdown, animated progress ring, and audio alarms. The timer runs on absolute end timestamps, so it stays accurate even when the tab goes to the background.',
      highlights: ['Four customizable egg textures with visual previews', 'Multiple egg sizes & hot/cold-water cooking methods', 'Real-time countdown with animated progress ring', 'Audio alarm via Web Audio API, ±15-second fine-tuning'],
      tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons', 'Web Audio API']
    },
    {
      id: 'coffeescroll', title: 'Coffee Scroll', sub: 'Immersive Coffee Brand Website',
      status: 'Live', year: '2025', accent: '#6f4e37', cats: ['frontend', 'motion'], motif: 'coffee',
      desc: 'An immersive coffee brand website built for visual storytelling. Smooth scroll-based animations, interactive elements, video integration, and dynamic transitions create a premium brand experience — designed to keep visitors engaged from the first scroll to the last sip.',
      highlights: ['Scroll-driven storytelling with GSAP ScrollTrigger', 'Video integration & dynamic page transitions', 'Lenis smooth scrolling for a premium feel', 'Fully responsive, engagement-first layout'],
      tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'ScrollTrigger', 'Lenis']
    },
    {
      id: 'primemed', title: 'PrimeMed', sub: 'Hospital Management System',
      status: 'Live', year: '2024', accent: '#0e9f8a', cats: ['fullstack'], motif: 'cross',
      desc: 'A full-featured, responsive web-based Hospital Management System that streamlines operations for patients, doctors, and administrators. Secure login and registration, appointment booking, doctor and patient management, bKash payment processing, and a comprehensive admin dashboard with reporting analytics.',
      highlights: ['Secure login/registration & appointment booking', 'Doctor & patient management', 'bKash payment integration', 'Admin dashboard with reporting analytics'],
      tags: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'bKash']
    },
    {
      id: 'houserental', title: 'House Rental Platform', sub: 'Multi-Role Rental Web Application',
      status: 'Live', year: '2024', accent: '#2b6cb0', cats: ['fullstack'], motif: 'house',
      desc: 'A multi-role house rental web application covering the whole rental journey: property listings, bookings, digital rental agreements, Stripe payment processing, maintenance requests, messaging, reviews, and admin analytics. Built with Laravel MVC, role-based authentication, and multi-language / multi-currency support.',
      highlights: ['Property listings, bookings & digital agreements', 'Stripe payment processing', 'Messaging, reviews & maintenance requests', 'Role-based auth, multi-language & multi-currency'],
      tags: ['Laravel', 'PHP', 'MySQL', 'Stripe', 'JavaScript', 'Bootstrap']
    },
    {
      id: 'royalproperty', title: 'Royal Property', sub: 'Real Estate Management Platform',
      status: 'Live', year: '2024', accent: '#c9973f', cats: ['fullstack'], motif: 'building',
      desc: 'A modern full-stack real estate platform that simplifies property discovery and management. Property, project, and blog management, secure authentication with role-based admin access, user and agent management, consultation handling, image uploads, content publishing, API integration, and an analytics dashboard — in a responsive, user-friendly interface.',
      highlights: ['Property, project & blog management', 'Secure auth with role-based admin access', 'User/agent & consultation management', 'Analytics dashboard, image uploads & API integration'],
      tags: ['React.js', 'Laravel', 'PHP', 'JavaScript', 'HTML', 'CSS']
    },
    {
      id: 'anchorfashion', title: 'Anchor Fashion', sub: 'E-commerce Fashion Storefront',
      status: 'Live', year: '2024', accent: '#ff88a4', cats: ['frontend'], motif: 'tag',
      desc: 'A modern, responsive fashion e-commerce storefront designed and developed from scratch with React, Vite, and Tailwind CSS. An interactive product catalog with category filtering and search, shopping cart, promo codes, and a checkout interface supporting Cash on Delivery, bKash, Nagad, and Rocket — with a polished UI, smooth animations, and a seamless shopping experience. Currently a frontend prototype with backend integration planned.',
      highlights: ['Interactive catalog with filtering & search', 'Cart, promo codes & checkout flow', 'COD, bKash, Nagad & Rocket payment options', 'Polished UI with smooth animations'],
      tags: ['React.js', 'Vite', 'JavaScript', 'Tailwind CSS']
    },
    {
      id: 'savory', title: 'Savory', sub: 'Restaurant & Café Website',
      status: 'GitHub', year: '2023', accent: '#e07a2f', cats: ['frontend'], motif: 'cloche',
      desc: 'A responsive multi-page restaurant and café website with a menu showcase, gallery, and reservation form. Interactive UI components and a mobile-optimized design make it easy for guests to browse the menu and book a table from any device.',
      highlights: ['Multi-page menu showcase & gallery', 'Reservation form with interactive UI components', 'Mobile-optimized, responsive layout'],
      tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript']
    }
  ];

  const SKILLS = [
    { icon: '</>', title: 'Frontend', items: ['HTML5', 'CSS3', 'Tailwind CSS', 'React.js', 'Next.js', 'TypeScript'] },
    { icon: '{ }', title: 'Backend', items: ['PHP', 'Laravel', 'REST API', 'MySQL', 'PostgreSQL'] },
    { icon: '◈', title: '3D & Motion', items: ['Three.js', 'React Three Fiber', 'GSAP', 'ScrollTrigger', 'Framer Motion'] },
    { icon: '✎', title: 'UI/UX Design', items: ['Responsive Design', 'Modern UI', 'Wireframing', 'Prototyping', 'Figma'] }
  ];

  /* ---------------- SVG ART GENERATOR ---------------- */
  function artSVG(p, i) {
    const ink = '#0b0b0b', white = '#ffffff';
    const num = String(i + 1).padStart(2, '0');
    const motifs = {
      closet: `<g stroke="${ink}" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="M400 116v-22a22 22 0 1 1 22 22"/><path d="M400 116l-78 58h156z" fill="${white}"/>
        <path d="M400 214l104 58v118l-104 58-104-58V272z" fill="${white}"/>
        <path d="M400 214v116m0 0l-104-58m104 58l104-58"/></g><circle cx="400" cy="330" r="13" fill="${ink}"/>`,
      egg: `<circle cx="400" cy="255" r="185" fill="none" stroke="${ink}" stroke-width="8" stroke-dasharray="14 18"/>
        <ellipse cx="400" cy="265" rx="108" ry="138" fill="${white}" stroke="${ink}" stroke-width="10"/>
        <circle cx="400" cy="292" r="46" fill="${p.accent}" stroke="${ink}" stroke-width="8"/>
        <path d="M400 70v26M400 414v26M215 255h26M559 255h26" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`,
      coffee: `<g stroke="${ink}" stroke-width="10" fill="none" stroke-linecap="round">
        <path d="M296 216h208l-20 138H316z" fill="${white}"/>
        <path d="M504 232h14a34 34 0 0 1 0 68h-24"/>
        <path d="M352 176c0-22 22-22 22-44M408 176c0-22 22-22 22-44"/>
        <path d="M296 386h208" stroke-width="12"/></g>
        <ellipse cx="352" cy="150" rx="16" ry="22" fill="${white}" stroke="${ink}" stroke-width="7" transform="rotate(-18 352 150)"/>
        <ellipse cx="452" cy="150" rx="16" ry="22" fill="${white}" stroke="${ink}" stroke-width="7" transform="rotate(18 452 150)"/>`,
      cross: `<rect x="282" y="132" width="236" height="236" rx="34" fill="${white}" stroke="${ink}" stroke-width="10"/>
        <path d="M400 178v104M348 230h104" stroke="${p.accent}" stroke-width="34" stroke-linecap="round"/>
        <path d="M250 330h90l22-46 30 92 24-46h134" fill="none" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>`,
      house: `<g stroke="${ink}" stroke-width="10" fill="none" stroke-linejoin="round">
        <path d="M400 138l-150 130h300z" fill="${white}"/>
        <path d="M288 268v170h224V268" fill="${white}"/>
        <rect x="366" y="332" width="68" height="106" fill="${p.accent}"/></g>
        <circle cx="512" cy="330" r="30" fill="none" stroke="${ink}" stroke-width="9"/>
        <path d="M512 360v34m0 0h26m-26 0v18" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`,
      building: `<g stroke="${ink}" stroke-width="10" fill="${white}">
        <rect x="252" y="168" width="150" height="270"/><rect x="420" y="238" width="130" height="200"/></g>
        <g fill="${ink}">
          ${[0,1,2].map(r => [0,1,2].map(c => `<rect x="${282 + c*42}" y="${200 + r*52}" width="22" height="30"/>`).join('')).join('')}
          ${[0,1].map(r => [0,1].map(c => `<rect x="${448 + c*44}" y="${268 + r*52}" width="20" height="28"/>`).join('')).join('')}
        </g><circle cx="618" cy="150" r="42" fill="${white}" stroke="${ink}" stroke-width="9"/>
        <path d="M180 438h440" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>`,
      tag: `<g transform="rotate(-14 400 250)">
        <rect x="300" y="160" width="200" height="180" rx="18" fill="${white}" stroke="${ink}" stroke-width="10"/>
        <circle cx="340" cy="200" r="14" fill="${p.accent}" stroke="${ink}" stroke-width="8"/>
        <path d="M340 200c40-30 60-52 60-84" fill="none" stroke="${ink}" stroke-width="8"/>
        <path d="M330 268h140M330 302h96" stroke="${ink}" stroke-width="10" stroke-linecap="round"/></g>
        <path d="M540 330l52 108H448l52-108" fill="none" stroke="${ink}" stroke-width="10" stroke-linejoin="round"/>`,
      cloche: `<g stroke="${ink}" stroke-width="10" fill="none" stroke-linecap="round">
        <path d="M400 150a150 150 0 0 1 150 150H250a150 150 0 0 1 150-150z" fill="${white}"/>
        <circle cx="400" cy="138" r="16" fill="${white}"/>
        <path d="M220 300h360M196 340h408" stroke-width="12"/>
        <path d="M356 108c0-16 16-16 16-32M428 108c0-16 16-16 16-32"/></g>`
    };
    let grid = '';
    for (let x = 0; x <= 800; x += 50) grid += `<line x1="${x}" y1="0" x2="${x}" y2="500"/>`;
    for (let y = 0; y <= 500; y += 50) grid += `<line x1="0" y1="${y}" x2="800" y2="${y}"/>`;
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${p.title} artwork">
      <rect width="800" height="500" fill="${p.accent}"/>
      <g stroke="rgba(255,255,255,.14)" stroke-width="1">${grid}</g>
      <text x="36" y="478" font-family="Instrument Sans, Arial, sans-serif" font-size="230" font-weight="700" fill="rgba(255,255,255,.20)">${num}</text>
      ${motifs[p.motif] || ''}
    </svg>`;
  }

  /* ---------------- RENDER: WORK + SKILLS ---------------- */
  const workList = $('#workList');
  workList.innerHTML = PROJECTS.map((p, i) => `
    <article class="work-row" data-cats="${p.cats.join(' ')}" style="--accent:${p.accent}">
      <div class="work-copy">
        <div class="work-copy__num">${String(i + 1).padStart(2, '0')} — ${p.status.toUpperCase()} · ${p.year}</div>
        <h3>${p.title}</h3>
        <p>${p.sub}. ${p.desc.split('.')[0]}.</p>
        <div class="work-copy__tags">${p.tags.slice(0, 5).map(t => `<span>${t}</span>`).join('')}</div>
        <button class="work-open" type="button" data-project="${p.id}">Open case <span aria-hidden="true">↗</span></button>
      </div>
      <div class="work-art" data-project="${p.id}" role="button" tabindex="0" aria-label="Open ${p.title} details">
        ${artSVG(p, i)}<img class="work-art__img" src="assets/projects/${p.id}.jpg" alt="" loading="lazy" onerror="this.remove()"><span class="work-art__badge">${p.status}</span>
      </div>
    </article>`).join('');

  $('#skillsGrid').innerHTML = SKILLS.map(s => `
    <div class="skill-card">
      <div class="skill-card__icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <ul>${s.items.map(t => `<li>${t}</li>`).join('')}</ul>
    </div>`).join('');

  /* ---------------- FILTERS ---------------- */
  $$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    $$('.work-row').forEach(row => {
      const show = f === 'all' || row.dataset.cats.split(' ').includes(f);
      row.classList.toggle('is-hidden', !show);
      if (show && row.animate) {
        row.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
          { duration: 350, easing: 'ease-out' });
      }
    });
  }));

  /* ---------------- MODAL ---------------- */
  const modal = $('#projectModal');
  function openModal(id) {
    const i = PROJECTS.findIndex(p => p.id === id);
    if (i < 0) return;
    const p = PROJECTS[i];
    $('#modalArt').innerHTML = `${artSVG(p, i)}<img class="modal__art__img" src="assets/projects/${p.id}.jpg" alt="" onerror="this.remove()">`;
    $('#modalArt').style.background = p.accent;
    $('#modalMeta').textContent = `${p.status.toUpperCase()} · ${p.year} · ${p.cats.join(' / ').toUpperCase()}`;
    $('#modalTitle').textContent = p.title;
    $('#modalDesc').textContent = p.desc;
    $('#modalHighlights').innerHTML = p.highlights.map(h => `<li>${h}</li>`).join('');
    $('#modalTags').innerHTML = p.tags.map(t => `<span>${t}</span>`).join('');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-project]');
    if (t) openModal(t.dataset.project);
    if (e.target.closest('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); setMenu(false); }
    if (e.key === 'Enter' && e.target.matches && e.target.matches('.work-art[data-project]')) openModal(e.target.dataset.project);
  });

  /* ---------------- MENU ---------------- */
  const menuToggle = $('#menuToggle'), pixelMenu = $('#pixelMenu');
  function setMenu(open) {
    pixelMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    pixelMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('is-menu-open', open);
  }
  menuToggle.addEventListener('click', () => setMenu(!pixelMenu.classList.contains('is-open')));
  $$('[data-menu-link]').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------------- LOADER ---------------- */
  const hideLoader = () => document.body.classList.remove('is-loading');
  window.addEventListener('load', () => setTimeout(hideLoader, 350));
  setTimeout(hideLoader, 2600);

  /* ---------------- CLOCK ---------------- */
  const clockEl = $('#dhakaClock');
  function tickClock() {
    try {
      clockEl.textContent = 'DHAKA — ' + new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Dhaka'
      }).format(new Date());
    } catch (e) { clockEl.textContent = 'DHAKA, BD'; }
  }
  tickClock(); setInterval(tickClock, 30000);

  /* ---------------- COPY EMAIL ---------------- */
  const copyBtn = $('#copyEmail');
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try { await navigator.clipboard.writeText(email); }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = email; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      ta.remove();
    }
    copyBtn.classList.add('is-copied');
    copyBtn.firstChild.textContent = 'Copied ✓ ';
    setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      copyBtn.firstChild.textContent = 'Copy email ';
    }, 2000);
  });

  /* ---------------- EYE TRACKING ---------------- */
  const pupils = $$('.eye-track .pupil');
  if (pupils.length && !reducedMotion) {
    window.addEventListener('pointermove', e => {
      pupils.forEach(p => {
        const r = p.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = e.clientX - cx, dy = e.clientY - cy;
        const d = Math.hypot(dx, dy) || 1;
        const m = Math.min(d / 40, 5);
        p.style.transform = `translate(${(dx / d * m).toFixed(1)}px, ${(dy / d * m).toFixed(1)}px)`;
      });
    }, { passive: true });
  }

  /* ---------------- PHYSICS PLAYGROUND ---------------- */
  const hero = $('.hero');
  const portraitEl = $('#heroPortrait');
  const objectLayer = $('#objectLayer');
  const GRAV = 0.45, DAMP = 0.989, REST = 0.42;
  let W = 0, H = 0, FLOOR = 0;
  let bodies = [], objects = [];
  let dragBody = null, lastPX = 0, lastPY = 0, lastT = 0;

  const STICKERS = [
    `<svg viewBox="0 0 100 100"><rect x="8" y="14" width="84" height="72" rx="14" fill="#0b0b0b"/><text x="50" y="63" text-anchor="middle" font-family="monospace" font-size="30" font-weight="bold" fill="#ee2c3d">&lt;/&gt;</text></svg>`,
    `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="54" rx="30" ry="38" fill="#fff" stroke="#0b0b0b" stroke-width="4"/><circle cx="50" cy="58" r="13" fill="#fdc400" stroke="#0b0b0b" stroke-width="3"/></svg>`,
    `<svg viewBox="0 0 100 100"><path d="M22 40h52l-6 38H28z" fill="#ee2c3d" stroke="#0b0b0b" stroke-width="4"/><path d="M74 46h8a10 10 0 0 1 0 20h-9" fill="none" stroke="#0b0b0b" stroke-width="4"/><path d="M38 30c0-6 6-6 6-12M54 30c0-6 6-6 6-12" stroke="#0b0b0b" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 100 100"><path d="M50 12 86 32v36L50 88 14 68V32z" fill="#fff" stroke="#0b0b0b" stroke-width="4"/><path d="M50 12v38m0 0 36-18M50 50 14 32" stroke="#0b0b0b" stroke-width="4" fill="none"/></svg>`,
    `<svg viewBox="0 0 100 100"><path d="M50 8l12 26 28 4-20 20 5 28-25-13-25 13 5-28-20-20 28-4z" fill="#ee2c3d" stroke="#0b0b0b" stroke-width="4" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 100 100"><rect x="10" y="26" width="80" height="48" rx="10" fill="#ee2c3d" stroke="#0b0b0b" stroke-width="4"/><text x="50" y="61" text-anchor="middle" font-family="monospace" font-size="19" font-weight="bold" fill="#fff">SHIP IT</text></svg>`,
    `<svg viewBox="0 0 100 100"><path d="M50 84C20 60 12 42 12 30a18 18 0 0 1 38-6 18 18 0 0 1 38 6c0 12-8 30-38 54z" fill="#ee2c3d" stroke="#0b0b0b" stroke-width="4"/></svg>`,
    `<svg viewBox="0 0 100 100"><path d="M28 14l44 30-24 4 10 24-30-22z" fill="#0b0b0b"/><path d="M28 14l44 30-24 4 10 24-30-22z" fill="none" stroke="#fff" stroke-width="3"/></svg>`,
    `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#0b0b0b"/><text x="50" y="63" text-anchor="middle" font-family="monospace" font-size="26" font-weight="bold" fill="#fdc400">JS</text></svg>`,
    `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#fdc400" stroke="#0b0b0b" stroke-width="4"/><circle cx="38" cy="42" r="5" fill="#0b0b0b"/><circle cx="62" cy="42" r="5" fill="#0b0b0b"/><path d="M34 62q16 14 32 0" stroke="#0b0b0b" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`
  ];

  function makeBody(el, x, y, r) {
    return { el, x, y, vx: 0, vy: 0, a: 0, va: 0, r, w: el.offsetWidth, h: el.offsetHeight, drag: false };
  }

  function buildPortrait() {
    bodies = bodies.filter(b => objects.includes(b));
    portraitEl.classList.remove('is-dragging');
    const w = portraitEl.offsetWidth || 360;
    const h = portraitEl.offsetHeight || w;
    const cx = W * (W < 760 ? 0.56 : 0.63);
    const cy = H * 0.40;
    const b = makeBody(portraitEl, cx, cy, Math.min(w, h) * 0.46);
    b.vx = reducedMotion ? 0 : (W < 760 ? 0.5 : 0.9);
    b.a = reducedMotion ? 0 : -0.06;
    bodies.push(b);
  }

  function spawnObject() {
    if (objects.length >= 14) {
      const old = objects.shift();
      old.el.remove();
      bodies = bodies.filter(b => b !== old);
    }
    const size = 64 + Math.random() * 36;
    const el = document.createElement('div');
    el.className = 'falling-object';
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.innerHTML = STICKERS[Math.floor(Math.random() * STICKERS.length)];
    objectLayer.appendChild(el);
    const b = makeBody(el, W / 2 + (Math.random() - 0.5) * W * 0.5, -size, size * 0.42);
    b.vx = (Math.random() - 0.5) * 4;
    b.a = Math.random() * Math.PI * 2;
    b.va = (Math.random() - 0.5) * 0.08;
    bodies.push(b);
    objects.push(b);
  }

  function stepPhysics() {
    for (const b of bodies) {
      if (b.drag) continue;
      b.vy += GRAV;
      b.vx *= DAMP; b.vy *= DAMP;
      b.x += b.vx; b.y += b.vy;
      b.a += b.va; b.va *= 0.98;
      const r = b.r;
      if (b.x < r) { b.x = r; b.vx *= -REST; }
      if (b.x > W - r) { b.x = W - r; b.vx *= -REST; }
      if (b.y < r) { b.y = r; b.vy *= -REST; }
      if (b.y > FLOOR - r) { b.y = FLOOR - r; b.vy *= -REST; b.vx *= 0.92; b.va *= 0.9; }
    }
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const A = bodies[i], B = bodies[j];
        const dx = B.x - A.x, dy = B.y - A.y;
        const d = Math.hypot(dx, dy), min = A.r + B.r;
        if (d > 0 && d < min) {
          const nx = dx / d, ny = dy / d, ov = (min - d) / 2;
          if (!A.drag) { A.x -= nx * ov; A.y -= ny * ov; }
          if (!B.drag) { B.x += nx * ov; B.y += ny * ov; }
          const tx = A.vx; A.vx = B.vx; B.vx = tx;
          const ty = A.vy; A.vy = B.vy; B.vy = ty;
          A.va += (Math.random() - 0.5) * 0.05;
          B.va += (Math.random() - 0.5) * 0.05;
        }
      }
    }
    for (const b of bodies) {
      b.el.style.transform = `translate(${(b.x - b.w / 2).toFixed(1)}px, ${(b.y - b.h / 2).toFixed(1)}px) rotate(${b.a.toFixed(3)}rad)`;
    }
  }

  function physicsLoop() {
    stepPhysics();
    requestAnimationFrame(physicsLoop);
  }

  function resizeHero() {
    W = hero.clientWidth; H = hero.clientHeight; FLOOR = H - 54;
    bodies.forEach(b => {
      b.x = Math.min(Math.max(b.x, b.r), W - b.r);
      b.y = Math.min(b.y, FLOOR - b.r);
    });
  }

  hero.addEventListener('pointerdown', e => {
    const t = e.target.closest('.portrait-body, .falling-object');
    if (!t) return;
    const b = bodies.find(x => x.el === t);
    if (!b) return;
    dragBody = b;
    b.drag = true;
    b.el.classList.add('is-dragging');
    b.vx = b.vy = 0;
    lastPX = e.clientX; lastPY = e.clientY; lastT = performance.now();
    try { hero.setPointerCapture(e.pointerId); } catch (err) {}
    $('#cursorHint').classList.remove('is-visible');
  });
  hero.addEventListener('pointermove', e => {
    if (!dragBody) return;
    const rect = hero.getBoundingClientRect();
    const px = e.clientX - rect.left, py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(now - lastT, 1);
    dragBody.vx = (px - lastPX) / dt * 16;
    dragBody.vy = (py - lastPY) / dt * 16;
    dragBody.x = px; dragBody.y = py;
    dragBody.a += dragBody.vx * 0.008;
    lastPX = px; lastPY = py; lastT = now;
  });
  function endDrag() {
    if (!dragBody) return;
    dragBody.drag = false;
    dragBody.el.classList.remove('is-dragging');
    dragBody = null;
  }
  hero.addEventListener('pointerup', endDrag);
  hero.addEventListener('pointercancel', endDrag);

  $('#resetBtn').addEventListener('click', () => {
    objects.forEach(o => o.el.remove());
    objects = [];
    buildPortrait();
  });
  $('#dropBtn').addEventListener('click', spawnObject);

  resizeHero();
  buildPortrait();
  requestAnimationFrame(physicsLoop);
  [700, 1250, 1800].forEach(t => setTimeout(spawnObject, t));
  setTimeout(() => $('#cursorHint').classList.add('is-visible'), 1400);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeHero();
      buildPortrait();
    }, 180);
  });

  /* ---------------- SCROLL MOTION ---------------- */
  function splitChars(el) {
    Array.from(el.childNodes).forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        Array.from(n.textContent).forEach(ch => {
          if (ch === ' ') { frag.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span');
          s.dataset.char = '';
          s.textContent = ch;
          frag.appendChild(s);
        });
        el.replaceChild(frag, n);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') {
        splitChars(n);
      }
    });
  }

  function initMotion() {
    if (window.gsap && window.ScrollTrigger && !reducedMotion) {
      document.documentElement.classList.add('gsap');
      const st = document.createElement('style');
      st.textContent = 'html.gsap [data-reveal]{transition:none!important}';
      document.head.appendChild(st);
      gsap.registerPlugin(ScrollTrigger);

      const path = $('#manifestoPath');
      if (path) {
        const len = path.getTotalLength();
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;
        gsap.to(path, {
          strokeDashoffset: 0, ease: 'none',
          scrollTrigger: { trigger: '.manifesto', start: 'top 70%', end: 'bottom 45%', scrub: 1 }
        });
      }

      const title = $('#manifestoTitle');
      if (title) {
        splitChars(title);
        gsap.fromTo(title.querySelectorAll('[data-char]'),
          { opacity: 0, y: 26, filter: 'blur(12px)' },
          {
            opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, stagger: 0.012, ease: 'power3.out',
            scrollTrigger: { trigger: title, start: 'top 82%' }
          });
      }

      gsap.utils.toArray('[data-reveal]').forEach(el => {
        gsap.fromTo(el, { opacity: 0, y: 28 }, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });

      gsap.fromTo('.work-row', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: '#workList', start: 'top 85%' }
      });
    } else {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.15 });
      $$('[data-reveal]').forEach(el => io.observe(el));
    }
  }
  if (document.readyState === 'complete') initMotion();
  else window.addEventListener('load', initMotion);
})();
