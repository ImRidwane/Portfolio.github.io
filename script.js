/* ============================================================
   PROJECT DATA
   ============================================================ */
const PROJECTS = [
  {
    tag: "Capstone Showcase",
    name: "Ridwane's Garage — Spotlight Edition",
    meta: "BWS Internship — Modules 4 & 5",
    desc: "A three-category car showcase (hypercars, supercars, JDM builds) with scroll-triggered carousel reveals, extended with a Pinterest-inspired Spotlight section: an auto-cycling hero carousel with peeking prev/next cars that zooms into a full spec panel on scroll.",
    image: "assets/chiron.jpg",
    stats: [
      { num: "3", label: "Car categories" },
      { num: "4", label: "Spotlight builds" },
      { num: "0", label: "External libraries" }
    ]
  },
  {
    tag: "Interactive Dashboard",
    name: "Garage Console",
    meta: "BWS Internship — Module 6 · CSS Grid Practice",
    desc: "A telemetry-styled dashboard app for the same garage roster: a collapsible sidebar, category filtering, and four switchable views (Dashboard, Inventory, Diagnostics, Settings) built entirely with CSS Grid and vanilla JS state.",
    image: "assets/gt3rs.jpg",
    stats: [
      { num: "4", label: "Dashboard views" },
      { num: "3", label: "Filterable categories" },
      { num: "100%", label: "CSS Grid layout" }
    ]
  },
  {
    tag: "Foundations",
    name: "Pagani Zonda R Micro-site",
    meta: "BWS Internship — Module 3",
    desc: "An early two-page site profiling a single hypercar — structured layout, embedded video, and cross-page navigation, laying the HTML/CSS groundwork that the later Garage projects scaled up from.",
    image: "assets/zonda.jpg",
    stats: [
      { num: "2", label: "Linked pages" },
      { num: "1", label: "Embedded video" },
      { num: "01", label: "Where it started" }
    ]
  },
  {
    tag: "Independent Project",
    name: "JARVIS — Python Voice Assistant",
    meta: "Personal Project · Python",
    desc: "A speech-recognition voice assistant that pulls in external APIs to answer questions and run commands. Started in high school, finished in college — proof the interest in building things predates the CS degree.",
    image: null,
    glyph: "jarvis.py",
    stats: [
      { num: "2", label: "Dev eras spanned" },
      { num: "SR", label: "Speech recognition" },
      { num: "API", label: "External integrations" }
    ]
  },
  {
    tag: "Independent Project",
    name: "Blackjack — Browser to Desktop",
    meta: "Personal Project · JavaScript → Python/PyQt6",
    desc: "A fully functional Blackjack game built first for the browser, then rebuilt as a native desktop app in Python with PyQt6 for GitHub deployment — the same game logic proven across two very different UI layers.",
    image: null,
    glyph: "blackjack.py",
    stats: [
      { num: "2", label: "Platforms shipped" },
      { num: "JS", label: "Original build" },
      { num: "Qt6", label: "Desktop rebuild" }
    ]
  }
];

const STACK = [
  { name: "JavaScript", group: "Language" },
  { name: "Python", group: "Language" },
  { name: "HTML5", group: "Markup" },
  { name: "CSS Grid", group: "Layout" },
  { name: "React", group: "Framework" },
  { name: "PyQt6", group: "Desktop UI" },
  { name: "Git / GitHub", group: "Tooling" },
  { name: "DOM APIs", group: "Browser" },
  { name: "Speech Recognition", group: "APIs" },
  { name: "VS Code", group: "Tooling" },
];

/* ============================================================
   RENDER: garage rows
   ============================================================ */
function renderGarage(){
  const wrap = document.getElementById('garageRows');
  wrap.innerHTML = PROJECTS.map(p => {
    const media = p.image
      ? `<img src="${p.image}" alt="${p.name}" loading="lazy">`
      : `<div class="glyph">&lt;/&gt;<br>${p.glyph}</div>`;

    const statsHtml = p.stats.map(s => `
      <div class="stat">
        <span class="stat-num">${s.num}</span>
        <span class="stat-label">${s.label}</span>
      </div>`).join('');

    return `
      <article class="garage-row">
        <div class="row-media ${p.image ? '' : 'no-image'}">
          <span class="row-tag">${p.tag}</span>
          ${media}
        </div>
        <div class="row-body">
          <p class="row-meta">${p.meta}</p>
          <h3>${p.name}</h3>
          <p class="row-desc">${p.desc}</p>
          <div class="row-links">
            <a href="https://github.com/ImRidwane" target="_blank" rel="noopener">View on GitHub &rarr;</a>
          </div>
        </div>
        <div class="row-stats">${statsHtml}</div>
      </article>`;
  }).join('');

  // scroll reveal
  const rows = wrap.querySelectorAll('.garage-row');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  rows.forEach(r => io.observe(r));
}

/* ============================================================
   RENDER: stack grid
   ============================================================ */
function renderStack(){
  const grid = document.getElementById('stackGrid');
  grid.innerHTML = STACK.map(s => `
    <div class="stack-item">
      <span class="stack-item-name">${s.name}</span>
      <span class="stack-item-group">${s.group}</span>
    </div>`).join('');
}

/* ============================================================
   HERO GAUGE + COUNTERS
   ============================================================ */
function initGauge(){
  const RADIUS = 120;
  const CIRC = 2 * Math.PI * RADIUS;
  const fill = document.getElementById('gaugeFill');
  const numEl = document.getElementById('gaugeNum');
  const ticksG = document.getElementById('gaugeTicks');

  fill.style.strokeDasharray = `${CIRC}`;

  // draw tick marks
  const total = 24;
  for(let i=0;i<total;i++){
    const angle = (i / total) * 2 * Math.PI - Math.PI/2;
    const x1 = 150 + Math.cos(angle) * 128;
    const y1 = 150 + Math.sin(angle) * 128;
    const x2 = 150 + Math.cos(angle) * 138;
    const y2 = 150 + Math.sin(angle) * 138;
    const line = document.createElementNS('http://www.w3.org/2000/svg','line');
    line.setAttribute('x1', x1); line.setAttribute('y1', y1);
    line.setAttribute('x2', x2); line.setAttribute('y2', y2);
    ticksG.appendChild(line);
  }

  const TARGET = PROJECTS.length; // modules shipped in this portfolio
  const MAX = 6; // gauge scale ceiling, gives headroom past current count
  const pct = Math.min(TARGET / MAX, 1);

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        fill.style.strokeDashoffset = `${CIRC * (1 - pct)}`;
        animateCount(numEl, 0, TARGET, 1100);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  io.observe(document.getElementById('heroCluster'));

  // small readout counters
  document.querySelectorAll('.readout-num').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if(e.isIntersecting){
          animateCount(el, 0, target, 1000);
          io2.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    io2.observe(el);
  });
}

function animateCount(el, from, to, duration){
  const start = performance.now();
  function tick(now){
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = Math.round(from + (to - from) * eased);
    el.textContent = val;
    if(t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ============================================================
   REDLINE — scroll progress
   ============================================================ */
function initRedline(){
  const bar = document.getElementById('redline');
  function update(){
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    bar.style.width = `${pct}%`;
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ============================================================
   MOBILE NAV
   ============================================================ */
function initNav(){
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('consoleNav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

/* ============================================================
   CONTACT LINKS
   ============================================================ */
function initContact(){
  const emailLink = document.getElementById('emailLink');
  const emailValue = emailLink.querySelector('.contact-link-v');
  const EMAIL = "rha5172@psu.edu";
  emailLink.addEventListener('click', (ev) => {
    ev.preventDefault();
    navigator.clipboard?.writeText(EMAIL).then(() => {
      emailValue.textContent = "Copied to clipboard";
      setTimeout(() => { emailValue.textContent = "Copy address"; }, 2000);
    }).catch(() => {
      emailValue.textContent = EMAIL;
    });
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderGarage();
  renderStack();
  initGauge();
  initRedline();
  initNav();
  initContact();
});
