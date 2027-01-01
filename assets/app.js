/* ============================================================
   RoboMind, rendering, interactions & live simulators
   ============================================================ */
(() => {
  const { SHOPS, PARTS, PROJECTS, bestOffer } = window.KITGHOR;
  const ART = window.KITGHOR_ART;
  const ORDER = ['line-follower', 'obstacle-avoidance', 'bluetooth-robot'];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const bdt = n => '৳' + Number(n).toLocaleString('en-BD');
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const icon = name => ART.icon(name);
  const PHOTOS = window.KITGHOR_PHOTOS || { projects: {}, parts: {} };
  const photoHTML = (entry, className = '') => entry
    ? `<img class="real-photo ${className}" src="${entry.src}" alt="${esc(entry.alt)}" draggable="false">`
    : '';
  const projectPhoto = (slug, className = '') => photoHTML(PHOTOS.projects[slug], className);
  const partPhoto = (id, className = '') => {
    const projectKey = id === 'kitLfr' ? 'line-follower' : id === 'kitObs' ? 'obstacle-avoidance' : null;
    return photoHTML(PHOTOS.parts[id] || (projectKey ? PHOTOS.projects[projectKey] : null), className);
  };
  const flowPhoto = name => {
    const partIds = { irsensor: 'irSensor', arduino: 'uno', driver: 'l298n', ultrasonic: 'hcsr04', phone: 'app', bluetooth: 'hc05' };
    return partPhoto(partIds[name] || 'uno', 'flow-photo');
  };
  const shelfVars = (i, count) => {
    const rows = Math.ceil(count / 3);
    const col = i % 3;
    const row = Math.floor(i / 3);
    const compact = count > 3;
    return `--i:${i};--mid:${(count - 1) / 2};--edge:${Math.abs(i - (count - 1) / 2)};--col-shift:${col - 1};--row-shift:${row - (rows - 1) / 2};--spread-w:${compact ? 104 : 150}px;--spread-h:${compact ? 158 : 190}px;--spread-mx:${compact ? -52 : -75}px;--spread-my:${compact ? -79 : -95}px;--spread-gap:${compact ? 108 : 160}px;--spread-art:${compact ? 78 : 112}px;--spread-label:${compact ? '.62rem' : '.7rem'};--spread-price:${compact ? '.56rem' : '.62rem'};--spread-rotate:${compact ? 1 : 3}deg;z-index:${10 + i}`;
  };
  const available = o => o.stock === 'In stock' || o.stock === 'Free download';
  const stockLabel = o => o.stock === 'Free download' ? 'Free download' : `${o.stock}${o.qty ? `, ${o.qty} pcs` : ''}`;
  const priceLabel = o => o.price ? bdt(o.price) : 'FREE';

  /* ---------- Shared chrome ---------- */
  const page = document.body.dataset.page || 'home';
  const slug = document.body.dataset.project || '';
  const project = PROJECTS[slug];
  const activeTheme = project ? project.theme : 'lime';
  document.body.dataset.theme = activeTheme;

  function headerHTML() {
    const links = [
      { href: 'index.html', label: 'Overview', id: 'home' },
      { href: 'line-follower.html', label: 'Line Follower', id: 'line-follower' },
      { href: 'obstacle-avoidance.html', label: 'Obstacle Avoider', id: 'obstacle-avoidance' },
      { href: 'bluetooth-robot.html', label: 'Bluetooth Rover', id: 'bluetooth-robot' },
      { href: 'bangladesh-market.html', label: 'BD Stock', id: 'market' }
    ];
    const cur = page === 'home' ? 'home' : page === 'market' ? 'market' : slug;
    return `<header class="site-header"><div class="shell nav-row">
      <a class="brand" href="index.html">
        <span class="brand-mark"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#1C1C3A"/><circle cx="9" cy="9" r="2.1" fill="#fff"/><circle cx="15" cy="9" r="2.1" fill="#fff"/><rect x="8" y="14" width="8" height="3.4" rx="1.7" fill="#fff"/></svg></span>
        <span>RoboMind</span>
      </a>
      <nav class="nav-links">${links.map(l => `<a class="nav-link ${l.id === cur ? 'active' : ''}" href="${l.href}">${l.label}</a>`).join('')}</nav>
      <div style="display:flex;align-items:center;gap:10px">
        <div class="theme-switch" title="Switch project theme" aria-label="Switch project theme">
          ${ORDER.map(s => `<a class="theme-dot ${slug === s ? 'active' : ''}" data-to="${s}" href="${s}.html" title="${PROJECTS[s].title}">${PROJECTS[s].num}</a>`).join('')}
        </div>
        <a class="btn btn-primary btn-sm" href="bangladesh-market.html?stock=in">BD Stock ↗</a>
      </div>
    </div></header>`;
  }

  function footerHTML() {
    return `<footer class="site-footer"><div class="shell">
      <div class="footer-row">
        <a class="brand" href="index.html"><span class="brand-mark"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#1C1C3A"/><circle cx="9" cy="9" r="2.1" fill="#fff"/><circle cx="15" cy="9" r="2.1" fill="#fff"/><rect x="8" y="14" width="8" height="3.4" rx="1.7" fill="#fff"/></svg></span><span>RoboMind</span></a>
        <div class="footer-links">
          <a href="line-follower.html">Line Follower</a><a href="obstacle-avoidance.html">Obstacle Avoider</a>
          <a href="bluetooth-robot.html">Bluetooth Rover</a><a href="bangladesh-market.html">Bangladesh Stock Directory</a>
        </div>
      </div>
      <p class="disclaimer">Stock counts and ৳ prices shown here were read from public Bangladeshi retailer listings (RoboticsBD, RoboNexBD, ElectroMartBD, Google Play) in January 2027. Availability and prices change daily, always confirm on the shop's product page before ordering. "Buy in BD" buttons open the retailer's live listing in a new tab. RoboMind is an independent project guide and is not affiliated with these shops.</p>
    </div></footer>
    <div class="modal-backdrop" id="modalBackdrop"><div class="modal clay" id="modalContent"></div></div>
    <div class="toast" id="toast"></div>`;
  }

  document.body.insertAdjacentHTML('afterbegin', headerHTML());
  document.body.insertAdjacentHTML('beforeend', footerHTML());

  /* ---------- Utilities ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest?.('.btn, button, .clay-pill, .filter-chip, .step-tab, .code-tab, .theme-dot, .modal-close');
    if (!el || el.disabled || el.classList.contains('pad-empty')) return;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.8;
    const ripple = document.createElement('span');
    ripple.className = 'press-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 520);
  }, { passive: true });

  function openModal(html) {
    $('#modalContent').innerHTML = html;
    $('#modalBackdrop').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { $('#modalBackdrop').classList.remove('open'); document.body.style.overflow = ''; }
  $('#modalBackdrop').addEventListener('click', e => { if (e.target.id === 'modalBackdrop' || e.target.closest('.modal-close')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  function revealObserver() {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: .08 });
    $$('.reveal').forEach(el => io.observe(el));
  }

  function highlight(code) {
    let out = esc(code);
    const re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(\b(?:const|int|long|bool|float|char|byte|void|if|else|for|while|switch|case|break|default|return|true|false|HIGH|LOW|INPUT|OUTPUT|include)\b)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*(?=\())/g;
    return out.replace(re, (m, c, s, k, n, f) => {
      if (c) return `<span class="tok-com">${c}</span>`;
      if (s) return `<span class="tok-str">${s}</span>`;
      if (k) return `<span class="tok-kw">${k}</span>`;
      if (n) return `<span class="tok-num">${n}</span>`;
      if (f) return `<span class="tok-fn">${f}</span>`;
      return m;
    });
  }

  function compareModal(partId) {
    const p = PARTS[partId];
    const offers = p.offers.slice().sort((a, b) => Number(!available(a)) - Number(!available(b)) || a.price - b.price).map(o => `<div class="offer-item ${available(o) ? '' : 'out'}">
      <div class="shop">${SHOPS[o.shop].name}<small>${esc(o.label)}, ${SHOPS[o.shop].city}${o.qty ? `, ${o.qty} pcs` : ''}</small></div>
      <div class="offer-right">
        <div class="offer-price">${priceLabel(o)}</div>
        <span class="${available(o) ? 'stock-in' : 'stock-out'}">${available(o) ? '<i class="stock-dot"></i>' : ''}${esc(stockLabel(o))}</span>
        <div style="margin-top:6px"><a class="btn ${available(o) ? 'btn-primary' : 'btn-ghost'} btn-sm" target="_blank" rel="noopener" href="${o.url}">${available(o) ? (o.stock === 'Free download' ? 'Open app ↗' : 'Open listing ↗') : 'View / Notify ↗'}</a></div>
      </div></div>`).join('');
    openModal(`<div class="modal-head"><div><span class="eyebrow"><i class="dot"></i>Bangladesh availability</span><h3 style="margin-top:6px">${esc(p.name)}</h3><p class="muted small" style="margin-top:6px">${esc(p.note)}</p></div><button class="modal-close" aria-label="Close">×</button></div>
      <div class="offer-list">${offers}</div>
      <p class="small muted" style="margin-top:14px">In-stock and free listings appear first. Out-of-stock options stay visible so you can use the retailer's notification option.</p>`);
  }

  /* ============================================================
     HOME PAGE
     ============================================================ */
  if (page === 'home') {
    $('#app').innerHTML = `
      <section class="hero">
        <div>
          <span class="eyebrow"><i class="dot"></i>Ultimate detailed guide for robotic projects for beginners</span>
          <h1>Three robots.<br>One bench.<br><span class="hl">Everything in stock.</span></h1>
          <p class="hero-sub">Pick an Arduino robot, explore real build photos, follow a human-friendly wiring plan, copy the code, then jump straight to in-stock listings from Bangladeshi electronics shops.</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="#projects">Explore the 3 builds ↓</a>
            <a class="btn btn-ghost" href="bangladesh-market.html?stock=in">Browse BD stock ↗</a>
          </div>
          <div class="hero-meta">
            <span class="clay-pill"><i class="stock-dot"></i>Live in-stock links</span>
            <span class="clay-pill">Arduino C++ sketches</span>
            <span class="clay-pill">BDT budgets</span>
          </div>
        </div>
        <div class="shelf-wrap">
          <div class="shelf-stage" id="homeStage" tabindex="0" aria-label="Hover or tap to spread the parts shelf">
            <div class="shelf-pedestal"></div>
            <div class="shelf-stack" id="homeStack"></div>
            <div class="shelf-float"><span class="tiny">Starter builds from</span><strong>${bdt(Math.min(...ORDER.map(coreTotal)))}</strong><span class="tiny">Core parts with BD listings</span></div>
          </div>
          <div class="shelf-controls"><button class="clay-pill" id="homeToggle">↔ Spread the shelf</button><span class="shelf-hint">Hover or tap the stack</span></div>
        </div>
      </section>

      <section class="section" id="projects"><div class="shell">
        <div class="section-head reveal"><div><span class="section-num">01 The lineup</span><h2>Choose your build</h2><p>Each project has its own colour theme, part stack, step-by-step human pairing guide, Arduino code and a live logic simulator.</p></div><span class="clay-pill">Three color themes</span></div>
        <div class="project-grid" id="projectRows"></div>
      </div></section>

      <section class="section"><div class="shell">
        <div class="section-head reveal"><div><span class="section-num">02 In-stock in Bangladesh</span><h2>Ready-to-buy parts board</h2><p>Real listings from Dhaka & Rajshahi retailers, checked for stock availability. Click any card to compare shops or open the product page.</p></div><a class="btn btn-ghost btn-sm" href="bangladesh-market.html">Full stock directory ↗</a></div>
        <div class="stock-grid" id="homeStock"></div>
      </div></section>

      <section class="shell"><div class="banner reveal">
        <div><span class="eyebrow"><i class="dot"></i>Start with a kit or part-by-part</span><h2>Build it your way, pay in taka, get COD delivery.</h2><p>RoboticsBD, RoboNexBD and ElectroMartBD deliver across Dhaka, Sylhet, Chattogram, Rajshahi and every district.</p></div>
        <a class="btn btn-primary" href="bangladesh-market.html?stock=in">See all in-stock listings ↗</a>
      </div></section>`;

    // Home hero stack: one clay tile per project (hover spreads like a bookshelf)
    const stage = $('#homeStage');
    const stack = $('#homeStack');
    const homeItems = ORDER.map(s => ({ id: s, label: PROJECTS[s].title.replace(' Robot', ''), price: 'Estimate ' + bdt(coreTotal(s)), photo: PHOTOS.projects[s] }));
    stack.innerHTML = homeItems.map((it, i) => `<div class="shelf-card" style="${shelfVars(i, homeItems.length)}" data-link="${it.id}.html" title="Open ${esc(it.label)}">
      <div class="card-art">${photoHTML(it.photo, 'project-photo')}</div><div class="card-label">${esc(it.label)}</div><div class="card-price">${it.price}</div><div class="card-glow"></div></div>`).join('');
    bindShelf(stage, '#homeToggle', card => { location.href = card.dataset.link; });

    // 3 project rows, each with a prominent BD in-stock button right beside it
    $('#projectRows').innerHTML = ORDER.map(sl => {
      const p = PROJECTS[sl];
      const parts = p.parts.filter(x => x.required).map(x => PARTS[x.id]);
      const firstThree = parts.slice(0, 4);
      return `<article class="project-row clay ${p.theme} reveal">
        <div class="project-mini" title="Hover to fan out the parts">${firstThree.map(pt => `<div class="mini-art">${partPhoto(pt.id, 'mini-photo')}</div>`).join('')}</div>
        <div>
          <div class="row-kicker"><span class="eyebrow"><i class="dot" style="background:var(--row-accent)"></i>Project ${p.num}</span><span class="row-difficulty">${p.difficulty}</span></div>
          <h3>${p.title}</h3>
          <p class="desc">${p.tagline}</p>
          <div class="comp">${parts.map(pt => `<span>${esc(pt.name)}</span>`).join('')}</div>
          <p class="focus"><b>Learning focus:</b> ${p.num === '01' ? 'Sensor reading, motor control, basic PID logic (or simple if/else conditions)' : p.num === '02' ? 'Distance measurement, sensor integration, decision-making logic' : 'Bluetooth serial UART, smartphone app pairing, wireless command parsing'}</p>
        </div>
        <div class="row-cta">
          <a class="btn btn-primary" href="bangladesh-market.html?project=${sl}&stock=in">Check BD stock ↗</a>
          <a class="btn btn-ghost btn-sm" href="${sl}.html">Open build plan →</a>
          <span class="row-stock"><i class="stock-dot"></i>All ${parts.length} core parts in stock</span><span class="row-estimate">Estimated ${bdt(coreTotal(sl))}</span>
        </div>
      </article>`;
    }).join('');

    // Featured in-stock board
    const featured = ['uno', 'l298n', 'irSensor', 'hcsr04', 'hc05', 'chassis'];
    $('#homeStock').innerHTML = featured.map(id => {
      const p = PARTS[id]; const o = bestOffer(id);
      return `<div class="stock-card clay reveal">
        <div class="stock-top"><div class="stock-art">${partPhoto(p.id, 'stock-photo')}</div><div><h4>${esc(p.name)}</h4><span class="stock-in"><i class="stock-dot"></i>In stock${o.qty ? `, ${o.qty} pcs` : ''}</span></div></div>
        <p class="meta">${esc(o.label)}, ${SHOPS[o.shop].name}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:8px;border-top:1px solid var(--line)">
          <span class="price">${bdt(o.price)}</span>
          <div style="display:flex;gap:6px"><button class="btn btn-ghost btn-sm" data-compare="${id}">Compare</button><a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="${o.url}">Buy ↗</a></div>
        </div></div>`;
    }).join('');
    bindCompareButtons();
    revealObserver();
  }

  function projectHeroIcon(sl) {
    const id = PROJECTS[sl].heroStack[1];
    return PARTS[id].icon;
  }
  function coreTotal(sl) {
    return PROJECTS[sl].parts.filter(x => x.required)
      .reduce((s, x) => s + (bestOffer(x.id)?.price || 0) * x.qty, 0);
  }

  /* ============================================================
     PROJECT PAGE
     ============================================================ */
  if (page === 'project' && project) {
    const p = project;
    const core = p.parts.filter(x => x.required);
    const coreTotal = core.reduce((sum, x) => sum + (bestOffer(x.id)?.price || 0) * x.qty, 0);

    $('#app').innerHTML = `
      <section class="hero">
        <div>
          <span class="eyebrow"><i class="dot"></i>Project ${p.num}</span>
          <h1>${p.title.split(' ').slice(0, -1).join(' ')}<br><span class="hl">${p.title.split(' ').slice(-1)}</span></h1>
          <p class="hero-sub">${p.tagline} ${p.summary}</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="#parts">See parts & prices ↓</a>
            <a class="btn btn-ghost" href="bangladesh-market.html?project=${p.slug}&stock=in">Buy in BD ↗</a>
          </div>
          <div class="hero-project-photo">${projectPhoto(p.slug, 'hero-project-image')}<span>Real build photo</span></div>
          <div class="hero-meta">
            <span class="clay-pill">${p.difficulty}</span>
            <span class="clay-pill">${p.level}</span>
            <span class="clay-pill">⏱ ${p.duration}</span>
            <span class="clay-pill"><i class="stock-dot"></i>${p.stats.inStock || 'Core parts in stock'}</span>
            <span class="clay-pill">Core parts ≈ ${bdt(coreTotal)}</span>
            <span class="clay-pill">${p.language}</span>
          </div>
        </div>
        <div class="shelf-wrap">
          <div class="shelf-stage" id="heroStage" tabindex="0" aria-label="Hover or tap the parts stack to spread it like a bookshelf">
            <div class="shelf-pedestal"></div>
            <div class="shelf-stack" id="heroStack"></div>
            <div class="shelf-float"><span class="tiny">Core build budget</span><strong>${bdt(coreTotal)}</strong><span class="tiny">${core.length} core items</span></div>
          </div>
          <div class="shelf-controls"><button class="clay-pill" id="heroToggle">↔ Spread the shelf</button><span class="shelf-hint">Hover or tap to separate the parts</span></div>
        </div>
      </section>

      <section class="section"><div class="shell">
        <div class="section-head reveal"><div><span class="section-num">01 How it thinks</span><h2>Sense → Decide → Act</h2><p>Every robot is a loop. Tap a stage to see what happens inside this build.</p></div></div>
        <div class="flow-grid" id="flowGrid"></div>
      </div></section>

      <section class="section" id="parts"><div class="shell">
        <div class="section-head reveal"><div><span class="section-num">02 Parts you need</span><h2>Components and BD prices</h2><p>Adjust quantities, tick what you already own, and click <b>Buy in BD</b> to open a live in-stock listing. <b>Compare</b> shows alternative shops and stock counts.</p></div><a class="btn btn-ghost btn-sm" href="bangladesh-market.html?project=${p.slug}&stock=in">Full market view ↗</a></div>
        <div class="parts-toolbar"><div class="summary-clay clay"><div class="total">${bdt(coreTotal)}<small>Estimated total for required parts</small></div><span class="clay-pill" id="partCount">${core.length} items</span><span class="clay-pill" id="ownedCount">0 owned</span></div><button class="btn btn-ghost btn-sm" id="copyList">⧉ Copy parts list</button></div>
        <div class="parts-grid" id="partsGrid"></div>
      </div></section>

      <section class="section" id="guide"><div class="shell">
        <div class="section-head reveal"><div><span class="section-num">03 Human pairing guide</span><h2>How to put the pieces together</h2><p>Plain-language steps with exact pin-to-pin pairings. Click any wire to focus that connection.</p></div></div>
        <div class="steps-layout">
          <div class="step-tabs" id="stepTabs"></div>
          <div class="step-detail clay" id="stepDetail"></div>
        </div>
      </div></section>

      <section class="section" id="code"><div class="shell">
        <div class="section-head reveal"><div><span class="section-num">04 Arduino code</span><h2>Arduino C++ sketches</h2><p>Core sketches are ready to paste into the Arduino IDE. Bonus tabs show optional upgrades, merge them with the core sketch. Copy with one click.</p></div></div>
        <div class="code-shell clay reveal">
          <div class="code-head"><div class="code-tabs" id="codeTabs"></div><button class="btn btn-ghost btn-sm" id="copyCode">⧉ Copy sketch</button></div>
          <div class="code-body"><div class="code-pane"><pre id="codePane"></pre></div>
            <div class="code-info">
              <span class="eyebrow"><i class="dot"></i>Language</span>
              <div class="lang-card"><strong>${p.language}</strong><span>${esc(p.libraries)}</span></div>
              <h3 id="codeTitle"></h3><p id="codeDesc"></p>
              <div class="clay-inset" style="padding:14px;font-size:.78rem;color:var(--indigo)"><b>Tip:</b> Tools → Board → Arduino Uno, then tools → Serial Monitor at <b>9600 baud</b> to watch live sensor values.</div>
            </div>
          </div>
        </div>
      </div></section>

      <section class="section" id="sim"><div class="shell">
        <div class="section-head reveal"><div><span class="section-num">05 Live logic playground</span><h2>See the logic in action</h2><p>${p.slug === 'line-follower' ? 'Tune Kp and click the floor to nudge the robot, watch its IR sensors steer it back to the black line.' : p.slug === 'obstacle-avoidance' ? 'Click anywhere on the floor to drop an obstacle. Watch the sonar ping and the robot stop, reverse, and pivot.' : 'Press the phone buttons (or W/A/S/D) to send Bluetooth commands and drive the rover.'}</p></div></div>
        <div class="sim-shell clay reveal"><div class="sim-grid"><div class="sim-canvas-wrap"><canvas id="simCanvas" width="640" height="300"></canvas></div><div class="sim-controls" id="simControls"></div></div></div>
      </div></section>

      <section class="section" id="tips"><div class="shell">
        <div class="section-head reveal"><div><span class="section-num">06 Troubleshooting</span><h2>When something acts weird</h2><p>Most robot bugs are wiring or calibration, not bad code.</p></div></div>
        <div class="tips-grid">${p.tips.map(t => `<details class="tip clay reveal"><summary>${esc(t.q)}</summary><p>${esc(t.a)}</p></details>`).join('')}</div>
      </div></section>

      <section class="shell"><div class="banner reveal">
        <div><span class="eyebrow"><i class="dot"></i>Ready to order?</span><h2>Every required part has an in-stock BD listing.</h2><p>Compare RoboticsBD, RoboNexBD and ElectroMartBD prices, then open the listing with Cash on Delivery across Bangladesh.</p></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-primary" href="bangladesh-market.html?project=${p.slug}&stock=in">Shop this project ↗</a><a class="btn btn-ghost" href="#parts">Back to parts ↑</a></div>
      </div></section>`;

    // Hero shelf (bookshelf fan-out)
    const stage = $('#heroStage'), stack = $('#heroStack');
    const items = p.heroStack.map(id => ({ ...PARTS[id] }));
    stack.innerHTML = items.map((it, i) => `<div class="shelf-card" style="${shelfVars(i, items.length)}" data-part="${it.id}" title="${esc(it.name)}, open BD shops">
      <div class="card-art">${partPhoto(it.id, 'component-photo')}</div><div class="card-label">${esc(it.name)}</div><div class="card-price">From ${bdt(bestOffer(it.id).price)}</div><div class="card-glow"></div></div>`).join('');
    bindShelf(stage, '#heroToggle', card => compareModal(card.dataset.part));

    // Flow cards
    $('#flowGrid').innerHTML = p.flow.map((f, i) => `<div class="flow-card clay reveal ${i === 0 ? 'active' : ''}">
      ${i < p.flow.length - 1 ? '<span class="flow-arrow">→</span>' : ''}
      <div class="flow-icon">${flowPhoto(f.icon)}</div><span class="flow-step">STAGE 0${i + 1}</span><h3>${f.title}</h3><div class="flow-label">${f.label}</div><p>${f.text}</p></div>`).join('');
    $$('.flow-card').forEach(c => c.addEventListener('click', () => { $$('.flow-card').forEach(x => x.classList.remove('active')); c.classList.add('active'); }));

    // Parts grid with state
    const state = {};
    p.parts.forEach(x => state[x.id] = { qty: x.qty, owned: false, selected: !!x.required });
    const included = x => x.required || state[x.id].selected;
    function renderParts() {
      $('#partsGrid').innerHTML = p.parts.map(entry => {
        const part = PARTS[entry.id], o = bestOffer(entry.id), st = state[entry.id];
        const canBuy = available(o);
        const status = entry.required
          ? `<span class="${canBuy ? 'stock-in' : 'stock-out'}">${canBuy ? '<i class="stock-dot"></i>' : ''}${esc(stockLabel(o))}</span>`
          : '<span class="optional-tag">Optional upgrade</span>';
        return `<article class="part-card clay reveal ${st.owned ? 'is-owned' : ''} ${!entry.required && st.selected ? 'is-selected' : ''}">
          <div class="part-top"><span class="accent-chip">${esc(part.category)}</span>${status}</div>
          <div class="part-art">${partPhoto(part.id, 'part-photo')}</div>
          <div><h3>${esc(part.name)}</h3><p class="part-note">${esc(part.note)}</p></div>
          <div class="part-bottom"><div><span class="price">${priceLabel(o)}</span><small>${SHOPS[o.shop].name}${o.qty ? `, ${o.qty} pcs` : ''}</small></div>
            <div class="qty"><button data-act="dec" data-id="${part.id}" aria-label="Decrease quantity">−</button><span>${st.qty}</span><button data-act="inc" data-id="${part.id}" aria-label="Increase quantity">+</button></div></div>
          <div class="part-actions"><a class="btn ${canBuy ? 'btn-primary' : 'btn-ghost'} btn-sm" target="_blank" rel="noopener" href="${o.url}">${o.stock === 'Free download' ? 'Open app ↗' : canBuy ? 'Buy in BD ↗' : 'Check listing ↗'}</a><button class="btn btn-ghost btn-sm" data-compare="${part.id}">Compare shops</button></div>
          <label class="owned-toggle"><input type="checkbox" data-owned="${part.id}" ${st.owned ? 'checked' : ''}> I already have this</label>
          ${!entry.required ? `<label class="owned-toggle"><input type="checkbox" data-selected="${part.id}" ${st.selected ? 'checked' : ''}> Add to estimate</label>` : ''}
        </article>`;
      }).join('');
      const total = p.parts.reduce((sum, x) => included(x) && !state[x.id].owned ? sum + (bestOffer(x.id)?.price || 0) * state[x.id].qty : sum, 0);
      const owned = Object.values(state).filter(st => st.owned).length;
      const itemsCount = p.parts.filter(x => included(x) && !state[x.id].owned).reduce((sum, x) => sum + state[x.id].qty, 0);
      $('.summary-clay .total').innerHTML = `${bdt(total)}<small>Estimated total to buy</small>`;
      $('#partCount').textContent = `${itemsCount} pieces`;
      $('#ownedCount').textContent = `${owned} owned`;
      bindCompareButtons();
      $$('.reveal', $('#partsGrid')).forEach(el => el.classList.add('in'));
    }
    $('#partsGrid').addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const st = state[b.dataset.id]; st.qty = Math.max(1, Math.min(9, st.qty + (b.dataset.act === 'inc' ? 1 : -1))); renderParts();
    });
    $('#partsGrid').addEventListener('change', e => {
      const c = e.target.closest('[data-owned],[data-selected]'); if (!c) return;
      if (c.dataset.owned) state[c.dataset.owned].owned = c.checked;
      if (c.dataset.selected) state[c.dataset.selected].selected = c.checked;
      renderParts();
    });
    $('#copyList').addEventListener('click', () => {
      const lines = p.parts.filter(x => included(x) && !state[x.id].owned).map(x => `${state[x.id].qty}× ${PARTS[x.id].name}, ${priceLabel(bestOffer(x.id))} (${SHOPS[bestOffer(x.id).shop].name}): ${bestOffer(x.id).url}`);
      const text = `${p.title} parts (BD availability)\n` + lines.join('\n');
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Parts list copied to clipboard!')).catch(() => toast('Copy not available in this preview'));
      else toast('Copy not available in this preview');
    });
    renderParts();

    // Build steps & pairing wires
    let activeStep = 0;
    function renderSteps() {
      $('#stepTabs').innerHTML = p.steps.map((s, i) => `<button class="step-tab clay ${i === activeStep ? 'active' : ''}" data-step="${i}"><span class="tab-num">0${i + 1}</span><span><h4>${esc(s.title)}</h4><small>⏱ ${s.time}</small></span></button>`).join('');
      const s = p.steps[activeStep];
      $('#stepDetail').innerHTML = `<span class="eyebrow"><i class="dot"></i>Step 0${activeStep + 1} of 0${p.steps.length}</span><span class="step-time">${s.time}</span>
        <h3>${esc(s.title)}</h3><p>${esc(s.body)}</p>
        <div class="pairing-board">
          <div class="pairing-title"><span>🔌 Human pairing map</span><span>Click a wire to highlight</span></div>
          <div class="wire-map">${s.pairings.map(w => `<div class="wire-row"><span class="pin-box">${esc(w.from)}</span><span class="wire-line wire-${w.color}"></span><span class="pin-box">${esc(w.to)}</span><span class="wire-note">${esc(w.note)}</span></div>`).join('')}</div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:20px;gap:10px">
          <button class="btn btn-ghost btn-sm" id="prevStep" ${activeStep === 0 ? 'disabled' : ''}>← Previous</button>
          <button class="btn btn-primary btn-sm" id="nextStep" ${activeStep === p.steps.length - 1 ? 'disabled' : ''}>Next step →</button>
        </div>`;
      $$('.step-tab').forEach(t => t.addEventListener('click', () => { activeStep = +t.dataset.step; renderSteps(); }));
      $('#prevStep')?.addEventListener('click', () => { activeStep--; renderSteps(); });
      $('#nextStep')?.addEventListener('click', () => { activeStep++; renderSteps(); });
      $$('.wire-row').forEach(r => r.addEventListener('click', () => { $$('.wire-row').forEach(x => x.classList.remove('active')); r.classList.add('active'); toast('Pairing: ' + $('.pin-box', r).textContent + '  →  ' + $$('.pin-box', r)[1].textContent); }));
    }
    renderSteps();

    // Code tabs
    let activeCode = 0;
    function renderCode() {
      const t = p.codeTabs[activeCode];
      $('#codeTabs').innerHTML = p.codeTabs.map((c, i) => `<button class="code-tab ${i === activeCode ? 'active' : ''}" data-code="${i}">${esc(c.name)}<span class="code-badge">${esc(c.badge)}</span></button>`).join('');
      $('#codePane').innerHTML = highlight(t.code);
      $('#codeTitle').textContent = t.name;
      $('#codeDesc').textContent = t.desc;
      $('#copyCode').textContent = activeCode === 0 ? '⧉ Copy sketch' : '⧉ Copy bonus snippet';
      $$('.code-tab').forEach(b => b.addEventListener('click', () => { activeCode = +b.dataset.code; renderCode(); }));
    }
    renderCode();
    $('#copyCode').addEventListener('click', () => {
      if (!navigator.clipboard) { toast('Copy not available in this preview'); return; }
      const success = activeCode === 0 ? 'Sketch copied, paste into Arduino IDE ✓' : 'Bonus snippet copied, merge it with the core sketch';
      navigator.clipboard.writeText(p.codeTabs[activeCode].code).then(() => toast(success)).catch(() => toast('Copy not available in this preview'));
    });

    // Simulator
    initSimulator(p.sim, $('#simCanvas'), $('#simControls'));
    revealObserver();
  }

  /* ============================================================
     BANGLADESH MARKET PAGE
     ============================================================ */
  if (page === 'market') {
    const params = new URLSearchParams(location.search);
    const initProject = params.get('project') || 'all';
    const initStock = params.get('stock') !== 'out';

    $('#app').innerHTML = `
      <section style="padding:48px 0 8px"><div class="shell">
        <span class="eyebrow"><i class="dot"></i>Bangladesh in-stock parts</span>
        <h1 style="font-size:clamp(2.2rem,4.3vw,3.6rem);margin:14px 0 12px">Where to buy <span class="hl">every part</span></h1>
        <p class="hero-sub">Filtered by real stock status from RoboticsBD, RoboNexBD and ElectroMartBD. Pick a project, a shop, or search a component, then click through to the live product listing.</p>
        <div class="hero-meta"><span class="clay-pill"><i class="stock-dot"></i>In-stock offers first</span><span class="clay-pill">Prices in BDT (৳)</span><span class="clay-pill">Cash on delivery nationwide</span></div>
      </div></section>

      <section class="section"><div class="shell">
        <div class="filters clay">
          <input type="search" id="mSearch" placeholder="Search parts, sensors, boards…" aria-label="Search parts">
          <select id="mShop"><option value="all">All shops</option><option value="roboticsbd">RoboticsBD</option><option value="robonexbd">RoboNexBD</option><option value="electromart">ElectroMartBD</option><option value="play">Google Play</option></select>
          <select id="mSort"><option value="price">Sort: cheapest first</option><option value="name">Sort: A → Z</option><option value="stock">Sort: highest stock</option></select>
          <button class="filter-chip" id="mStock" data-on="true"><i class="stock-dot"></i> In stock only</button>
          <span class="clay-pill" id="mCount" style="margin-left:auto"></span>
        </div>
        <div class="filter-chip" id="projFilters" style="display:flex;gap:8px;flex-wrap:wrap;margin:-10px 0 24px">
          <button class="filter-chip" data-proj="all">All projects</button>
          ${ORDER.map(s => `<button class="filter-chip" data-proj="${s}">${PROJECTS[s].title}</button>`).join('')}
          <button class="filter-chip" data-proj="bundle">All-in-one kits</button>
        </div>
        <div class="stock-grid" id="marketGrid"></div>
      </div></section>

      <section class="shell"><div class="banner reveal">
        <div><span class="eyebrow"><i class="dot"></i>Shortcut</span><h2>Want the whole robot in one box?</h2><p>Complete kits are in stock at RoboticsBD: Line Follower Kit (৳2,699, 8 pcs) and Obstacle Avoiding Robot Kit (৳2,299, 9 pcs), with free delivery over ৳5,000.</p></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-primary" target="_blank" rel="noopener" href="${PARTS.kitLfr.offers[0].url}">Line Follower Kit ↗</a><a class="btn btn-ghost" target="_blank" rel="noopener" href="${PARTS.kitObs.offers[0].url}">Obstacle Kit ↗</a></div>
      </div></section>`;

    let curProj = initProject, onlyStock = initStock;
    function renderMarket() {
      const q = $('#mSearch').value.toLowerCase().trim();
      const shop = $('#mShop').value, sort = $('#mSort').value;
      let entries = Object.values(PARTS).filter(pt => {
        if (curProj === 'bundle' && pt.category !== 'Bundle') return false;
        if (curProj !== 'all' && curProj !== 'bundle' && !pt.projects.includes(curProj)) return false;
        if (q && !(pt.name + ' ' + pt.note + ' ' + pt.category + ' ' + pt.offers.map(o => o.label).join(' ')).toLowerCase().includes(q)) return false;
        return true;
      }).map(pt => ({ ...pt, offers: pt.offers.filter(o => (shop === 'all' || o.shop === shop) && (!onlyStock || available(o))) }))
        .filter(pt => pt.offers.length);

      if (sort === 'price') entries.sort((a, b) => Math.min(...a.offers.map(o => o.price)) - Math.min(...b.offers.map(o => o.price)));
      if (sort === 'name') entries.sort((a, b) => a.name.localeCompare(b.name));
      if (sort === 'stock') entries.sort((a, b) => (Math.max(...b.offers.map(o => o.qty || 0))) - (Math.max(...a.offers.map(o => o.qty || 0))));

      const offerCount = entries.reduce((s, pt) => s + pt.offers.length, 0);
      $('#mCount').innerHTML = `<span>${entries.length} parts</span><span>${offerCount} listings</span>`;
      $('#marketGrid').innerHTML = entries.length ? entries.map(pt => {
        const best = pt.offers.slice().sort((a, b) => a.price - b.price)[0];
        return `<article class="stock-card clay">
          <div class="stock-top"><div class="stock-art">${partPhoto(pt.id, 'stock-photo')}</div><div><h4>${esc(pt.name)}</h4><span class="${available(best) ? 'stock-in' : 'stock-out'}">${available(best) ? '<i class="stock-dot"></i>' : ''}${esc(stockLabel(best))}</span></div></div>
          <p class="meta">${esc(pt.note)}</p>
          <div class="offer-list">${pt.offers.map(o => `<div class="offer-item ${available(o) ? '' : 'out'}">
            <div class="shop">${SHOPS[o.shop].name}<small>${esc(o.label)}${o.qty ? `, ${o.qty} pcs in Uttara` : ''}</small></div>
            <div class="offer-right"><span class="offer-price">${priceLabel(o)}</span><br><a class="btn ${available(o) ? 'btn-primary' : 'btn-ghost'} btn-sm" target="_blank" rel="noopener" href="${o.url}">${available(o) ? (o.stock === 'Free download' ? 'Open app ↗' : 'Open listing ↗') : 'Out of stock ↗'}</a></div>
          </div>`).join('')}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto">${pt.projects.filter(s => PROJECTS[s]).map(s => `<a class="accent-chip" href="${s}.html" style="background:color-mix(in srgb,var(--${PROJECTS[s].theme}) 22%,#fff);color:var(--navy)">${PROJECTS[s].title.replace(' Robot','')}</a>`).join('')}</div>
        </article>`;
      }).join('') : `<div class="clay" style="grid-column:1/-1;padding:40px;text-align:center"><h3>No listings match those filters</h3><p class="muted" style="margin-top:8px">Try turning off "In stock only" or clearing the search.</p></div>`;
    }

    $$('#projFilters .filter-chip').forEach(b => {
      if (b.dataset.proj === initProject) b.classList.add('active');
      b.addEventListener('click', () => { curProj = b.dataset.proj; $$('#projFilters .filter-chip').forEach(x => x.classList.remove('active')); b.classList.add('active'); renderMarket(); });
    });
    $('#mStock').classList.toggle('active', initStock);
    $('#mStock').innerHTML = `<i class="stock-dot"></i> In stock only ${initStock ? '✓' : ''}`;
    $('#mStock').addEventListener('click', () => { onlyStock = !onlyStock; $('#mStock').classList.toggle('active', onlyStock); $('#mStock').innerHTML = `<i class="stock-dot"></i> In stock only ${onlyStock ? '✓' : ''}`; renderMarket(); });
    ['#mSearch', '#mShop', '#mSort'].forEach(s => $(s).addEventListener('input', renderMarket));
    renderMarket();
    revealObserver();
  }

  /* ---------- Shelf fan-out binding ---------- */
  function bindShelf(stage, toggleSel, onCard) {
    const toggle = $(toggleSel);
    let pinned = false;
    let lastPointerType = 'mouse';
    const spread = on => stage.classList.toggle('is-spread', on);
    const setPinned = on => {
      pinned = on; spread(on);
      toggle.textContent = pinned ? '↔ Stack them back' : '↔ Spread the shelf';
    };
    stage.addEventListener('pointerdown', e => { lastPointerType = e.pointerType || 'mouse'; });
    stage.addEventListener('mouseenter', () => { if (!pinned) spread(true); });
    stage.addEventListener('mouseleave', () => { if (!pinned) spread(false); });
    stage.addEventListener('focus', () => { if (lastPointerType !== 'touch') spread(true); });
    stage.addEventListener('blur', () => { if (!pinned) spread(false); });
    stage.addEventListener('click', e => {
      const card = e.target.closest('.shelf-card');
      if (card && onCard) {
        // A touch tap first opens the shelf; a second tap opens the part.
        if (lastPointerType === 'touch' && !pinned) { setPinned(true); return; }
        onCard(card, e);
        return;
      }
      setPinned(!pinned);
    });
    toggle.addEventListener('click', () => setPinned(!pinned));
    stage.addEventListener('pointermove', e => {
      if (!stage.classList.contains('is-spread')) return;
      const r = stage.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - .5) * 8;
      const dy = ((e.clientY - r.top) / r.height - .5) * 6;
      stage.style.transform = `perspective(900px) rotateY(${dx}deg) rotateX(${-dy}deg)`;
    });
    stage.addEventListener('pointerleave', () => { stage.style.transform = ''; });
  }

  function bindCompareButtons() {
    $$('[data-compare]').forEach(b => b.addEventListener('click', () => compareModal(b.dataset.compare)));
  }

  /* ============================================================
     LIVE LOGIC SIMULATORS
     ============================================================ */
  function setupCanvas(canvas) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = 640, h = 300;
    canvas.width = w * dpr; canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }
  function roundRect(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  }
  function drawFloor(ctx, w, h) {
    ctx.fillStyle = '#F3F4FB'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(85,85,127,.10)'; ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }
  function drawClayBot(ctx, x, y, angle, accent = '#A6E61E') {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    ctx.shadowColor = 'rgba(85,85,127,.28)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
    roundRect(ctx, -26, -18, 52, 36, 13, '#fff');
    ctx.shadowColor = 'transparent';
    roundRect(ctx, -21, -13, 42, 26, 10, accent);
    roundRect(ctx, -30, -22, 12, 44, 5, '#1C1C3A');
    roundRect(ctx, 18, -22, 12, 44, 5, '#1C1C3A');
    roundRect(ctx, 16, -8, 12, 16, 5, '#1C1C3A'); // front sensor bar
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(8, -5, 3, 0, 7); ctx.arc(8, 5, 3, 0, 7); ctx.fill();
    ctx.restore();
  }

  function initSimulator(type, canvas, controls) {
    const { ctx, w, h } = setupCanvas(canvas);
    let raf = 0;
    const stop = () => cancelAnimationFrame(raf);
    window.addEventListener('pagehide', stop);

    if (type === 'line') {
      const trackY = x => 150 + 46 * Math.sin(x / 82) + 16 * Math.sin(x / 37);
      let x = 70, y = trackY(70) + 26, Kp = 0.85, spd = 2.4;
      let left = 0, right = 0, mL = 0, mR = 0;
      controls.innerHTML = `
        <div class="sim-readout"><div class="readout-box"><small>Left IR</small><strong id="simL">white</strong></div><div class="readout-box"><small>Right IR</small><strong id="simR">white</strong></div>
        <div class="readout-box"><small>Left motor</small><strong id="simML">150</strong></div><div class="readout-box"><small>Right motor</small><strong id="simMR">150</strong></div></div>
        <div class="slider-row"><label>Steering gain (Kp) <span id="kpVal">0.85</span></label><input type="range" id="kpSlider" min="0.2" max="2.2" step="0.05" value="0.85"></div>
        <div class="slider-row"><label>Base speed <span id="spVal">2.4</span></label><input type="range" id="spSlider" min="1" max="4.5" step="0.1" value="2.4"></div>
        <div class="sim-log" id="simLog">error = 0, cruising</div>
        <p class="small muted">Click the floor to nudge the robot off the line and watch the P-controller recover it.</p>`;
      const kpS = $('#kpSlider'), spS = $('#spSlider');
      kpS.oninput = () => { Kp = +kpS.value; $('#kpVal').textContent = Kp.toFixed(2); };
      spS.oninput = () => { spd = +spS.value; $('#spVal').textContent = spd.toFixed(1); };
      canvas.onclick = e => {
        const r = canvas.getBoundingClientRect();
        y = (e.clientY - r.top) / r.height * h;
        x = 70;
      };
      function frame() {
        drawFloor(ctx, w, h);
        // Black tape
        ctx.beginPath();
        for (let px = 0; px <= w; px += 4) px === 0 ? ctx.moveTo(px, trackY(px)) : ctx.lineTo(px, trackY(px));
        ctx.strokeStyle = '#1C1C3A'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 3; ctx.stroke();

        const senseX = x + 24;
        const dL = Math.abs((y - 14) - trackY(senseX));
        const dR = Math.abs((y + 14) - trackY(senseX));
        left = dL < 8; right = dR < 8;
        const err = (left ? -1 : 0) + (right ? 1 : 0); // dark side pulls that way
        const analogErr = ((y - trackY(senseX)) / 24);
        const correction = (err || analogErr * .6) * Kp * 48;
        mL = Math.max(0, Math.min(255, 150 + correction));
        mR = Math.max(0, Math.min(255, 150 - correction));
        y += (mR - mL) * .012;
        x += spd * (0.65 + (mL + mR) / 600);
        if (x > w - 20) { x = 26; y = trackY(x) + (Math.random() * 50 - 25); }

        // sensor beams
        ctx.strokeStyle = left ? '#A6E61E' : 'rgba(166,230,30,.3)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x + 18, y - 8); ctx.lineTo(senseX, y - 14); ctx.stroke();
        ctx.strokeStyle = right ? '#8B5CF6' : 'rgba(139,92,246,.3)';
        ctx.beginPath(); ctx.moveTo(x + 18, y + 8); ctx.lineTo(senseX, y + 14); ctx.stroke();
        for (const [sx, sy, c] of [[senseX, y - 14, left ? '#A6E61E' : '#C9CFE0'], [senseX, y + 14, right ? '#8B5CF6' : '#C9CFE0']]) {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, 7); ctx.fill();
        }
        const angle = Math.atan2((mR - mL) * .012, spd);
        drawClayBot(ctx, x, y, angle, '#A6E61E');
        $('#simL').textContent = left ? 'BLACK' : 'white';
        $('#simR').textContent = right ? 'BLACK' : 'white';
        $('#simML').textContent = Math.round(mL);
        $('#simMR').textContent = Math.round(mR);
        $('#simLog').textContent = `error=${err}  Kp=${Kp.toFixed(2)}  → steering ${correction > 0 ? 'right' : correction < 0 ? 'left' : 'straight'}`;
        raf = requestAnimationFrame(frame);
      }
      frame();
    }

    if (type === 'obstacle') {
      let obstacles = [{ x: 420, y: 130, r: 20 }, { x: 520, y: 220, r: 18 }];
      let rx = 120, ry = 150, angle = 0, threshold = 90, state = 'CRUISE', timer = 0, ping = 0;
      controls.innerHTML = `
        <div class="sim-readout"><div class="readout-box"><small>Distance</small><strong id="simDist">No reading</strong></div><div class="readout-box"><small>State</small><strong id="simState">CRUISE</strong></div></div>
        <div class="slider-row"><label>Stop distance <span id="thVal">20 cm</span></label><input type="range" id="thSlider" min="10" max="40" step="1" value="20"></div>
        <div class="sim-log" id="simLog">Trig → Echo: measuring…</div>
        <p class="small muted">Click anywhere to drop a clay obstacle in the robot's path.</p>`;
      $('#thSlider').oninput = e => { threshold = +e.target.value; $('#thVal').textContent = threshold + ' cm'; };
      canvas.onclick = e => {
        const r = canvas.getBoundingClientRect();
        obstacles.push({ x: (e.clientX - r.left) / r.width * w, y: (e.clientY - r.top) / r.height * h, r: 18 });
        if (obstacles.length > 7) obstacles.shift();
      };
      function frame() {
        drawFloor(ctx, w, h);
        // Sonar cone
        ctx.save(); ctx.translate(rx, ry); ctx.rotate(angle);
        const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, 150);
        grad.addColorStop(0, 'rgba(255,194,46,.32)'); grad.addColorStop(1, 'rgba(255,194,46,0)');
        ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 150, -.45, .45); ctx.closePath(); ctx.fill();
        ctx.restore();

        // Distance to nearest obstacle in front cone
        let dist = 999;
        for (const o of obstacles) {
          const dx = o.x - rx, dy = o.y - ry;
          const d = Math.hypot(dx, dy) - o.r;
          let a = Math.atan2(dy, dx) - angle;
          while (a > Math.PI) a -= 2 * Math.PI;
          while (a < -Math.PI) a += 2 * Math.PI;
          if (Math.abs(a) < .5 && d < dist) dist = d;
        }
        const cm = Math.min(999, Math.round(dist / 3.2));
        const stopPx = threshold * 3.2;

        if (timer > 0) timer--;
        else if (cm < threshold) { state = 'STOP → REVERSE → PIVOT'; timer = 52; }
        else state = 'CRUISE';

        if (timer > 34) { rx -= Math.cos(angle) * 1.6; ry -= Math.sin(angle) * 1.6; }
        else if (timer > 0) { angle += .055; }
        else if (dist > stopPx) { rx += Math.cos(angle) * 1.7; ry += Math.sin(angle) * 1.7; }
        // Bounce off edges
        if (rx < 45 || rx > w - 45) angle = Math.PI - angle;
        if (ry < 45 || ry > h - 45) angle = -angle;
        rx = Math.max(35, Math.min(w - 35, rx)); ry = Math.max(35, Math.min(h - 35, ry));

        // Animated ping rings
        ping = (ping + 2.2) % 70;
        ctx.strokeStyle = `rgba(255,194,46,${.5 * (1 - ping / 70)})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(rx, ry, ping, angle - .45, angle + .45); ctx.stroke();

        // Obstacles
        for (const o of obstacles) {
          ctx.shadowColor = 'rgba(85,85,127,.2)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
          roundRect(ctx, o.x - o.r, o.y - o.r, o.r * 2, o.r * 2, 10, '#8B5CF6');
          ctx.shadowColor = 'transparent';
          roundRect(ctx, o.x - o.r + 5, o.y - o.r + 5, o.r * 2 - 10, 8, 4, 'rgba(255,255,255,.3)');
        }
        drawClayBot(ctx, rx, ry, angle, '#FFC22E');
        $('#simDist').textContent = cm >= 999 ? 'clear' : cm + ' cm';
        $('#simState').textContent = timer > 0 ? 'EVADE' : 'CRUISE';
        $('#simLog').textContent = `pulseIn() → ${cm >= 999 ? 'timeout (999)' : cm + ' cm'}, ${cm < threshold ? 'STOP & PIVOT' : 'path clear'}`;
        raf = requestAnimationFrame(frame);
      }
      frame();
    }

    if (type === 'bluetooth') {
      let bx = 320, by = 150, vx = 0, vy = 0, ang = 0, cmd = 'S', paired = true;
      controls.innerHTML = `
        <div class="sim-readout"><div class="readout-box"><small>Last command</small><strong id="simCmd">S</strong></div><div class="readout-box"><small>HC-05 link</small><strong id="simPair">PAIRED</strong></div></div>
        <div class="pad"><button class="pad-empty" aria-hidden="true"></button><button data-cmd="F">F ↑</button><button class="pad-empty" aria-hidden="true"></button>
          <button data-cmd="L">L ←</button><button data-cmd="S">S ■</button><button data-cmd="R">R →</button>
          <button class="pad-empty" aria-hidden="true"></button><button data-cmd="B">B ↓</button><button class="pad-empty" aria-hidden="true"></button></div>
        <button class="btn btn-ghost btn-sm" id="pairBtn" style="width:100%">Toggle Bluetooth pairing</button>
        <div class="sim-log" id="simLog">HC-05 ready. Send F, B, L, R or S</div>`;
      function send(c) {
        cmd = c;
        if (c === 'F') { vx = Math.cos(ang) * 2.6; vy = Math.sin(ang) * 2.6; }
        if (c === 'B') { vx = -Math.cos(ang) * 2.2; vy = -Math.sin(ang) * 2.2; }
        if (c === 'L') ang -= .28;
        if (c === 'R') ang += .28;
        if (c === 'S') { vx = 0; vy = 0; }
        if (!paired) { $('#simLog').textContent = 'Not paired, reconnect HC-05 first'; return; }
        const map = { F: 'drive(150, 150) → forward', B: 'drive(-150, -150) → reverse', L: 'drive(-140, 140) → pivot left', R: 'drive(140, -140) → pivot right', S: 'drive(0, 0) → stop' };
        $('#simCmd').textContent = c;
        $('#simLog').textContent = `Serial.read() = '${c}'  →  ${map[c]}`;
        $$('.pad button[data-cmd]').forEach(b => b.classList.toggle('pressed', b.dataset.cmd === c));
      }
      $$('.pad button[data-cmd]').forEach(b => {
        b.addEventListener('pointerdown', e => { e.preventDefault(); send(b.dataset.cmd); });
      });
      $('#pairBtn').onclick = () => { paired = !paired; $('#simPair').textContent = paired ? 'PAIRED' : 'OFFLINE'; if (!paired) { vx = 0; vy = 0; $('#simCmd').textContent = ''; $('#simLog').textContent = 'Connection lost, watchdog calls drive(0,0)'; } };
      const keyMap = { ArrowUp: 'F', w: 'F', W: 'F', ArrowDown: 'B', s: 'B', S: 'B', ArrowLeft: 'L', a: 'L', A: 'L', ArrowRight: 'R', d: 'R', D: 'R', ' ': 'S' };
      const onKey = e => { if (keyMap[e.key] && $('#sim')) { e.preventDefault(); send(keyMap[e.key]); } };
      window.addEventListener('keydown', onKey);

      function frame() {
        drawFloor(ctx, w, h);
        // dashed route
        ctx.setLineDash([8, 10]); ctx.strokeStyle = 'rgba(139,92,246,.3)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(320, 150, 100, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        if (paired) { bx = Math.max(50, Math.min(w - 50, bx + vx)); by = Math.max(50, Math.min(h - 50, by + vy)); }
        drawClayBot(ctx, bx, by, ang, '#8B5CF6');
        // signal waves
        if (paired) {
          ctx.strokeStyle = 'rgba(139,92,246,.45)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(bx, by, 42 + (Date.now() % 40), 0, 7); ctx.stroke();
        }
        raf = requestAnimationFrame(frame);
      }
      frame();
    }
  }
})();
