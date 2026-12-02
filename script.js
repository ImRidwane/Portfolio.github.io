/* ============================================================
   DATA
   ============================================================ */
const GH = "https://github.com/ImRidwane";

const VISUALS = {
  jarvis: `<svg viewBox="0 0 240 140" class="visual" aria-hidden="true">
    ${[10,26,18,44,60,34,76,50,28,62,40,20,36,14,8].map((h,i)=>`<rect x="${14+i*15}" y="${70-h/2}" width="7" height="${h}" rx="3.5" fill="${i%3===0?'var(--amber)':'var(--cyan)'}" opacity="${0.55+ (i%4)*0.12}"/>`).join('')}
  </svg>`,
  fieldwork: `<svg viewBox="0 0 240 140" class="visual" aria-hidden="true">
    ${[0,1,2,3].map(i=>`<rect x="24" y="${20+i*28}" width="192" height="20" rx="4" fill="var(--bg-panel)" stroke="var(--line)"/>
    <rect x="32" y="${26+i*28}" width="${[60,84,48,72][i]}" height="8" rx="2" fill="${['var(--cyan)','var(--amber)','var(--text-lo)','var(--cyan)'][i]}"/>`).join('')}
  </svg>`,
  blackjack: `<svg viewBox="0 0 240 140" class="visual" aria-hidden="true">
    <g transform="rotate(-10 90 75)"><rect x="60" y="25" width="64" height="90" rx="8" fill="var(--bg-panel)" stroke="var(--text-lo)"/>
    <text x="72" y="52" font-family="JetBrains Mono, monospace" font-size="20" font-weight="700" fill="var(--text-hi)">A</text>
    <text x="84" y="92" font-size="34" fill="var(--amber)">&#9824;</text></g>
    <g transform="rotate(9 150 75)"><rect x="118" y="25" width="64" height="90" rx="8" fill="var(--bg-panel-hi)" stroke="var(--text-lo)"/>
    <text x="130" y="52" font-family="JetBrains Mono, monospace" font-size="20" font-weight="700" fill="var(--text-hi)">K</text>
    <text x="142" y="92" font-size="34" fill="var(--cyan)">&#9830;</text></g>
  </svg>`,
  starwars: `<svg viewBox="0 0 240 140" class="visual" aria-hidden="true">
    <circle cx="120" cy="70" r="46" fill="none" stroke="var(--line)" stroke-width="2"/>
    <circle cx="120" cy="70" r="28" fill="none" stroke="var(--cyan)" stroke-width="2" opacity="0.8"/>
    <ellipse cx="120" cy="70" rx="64" ry="18" fill="none" stroke="var(--amber)" stroke-width="2" transform="rotate(-20 120 70)"/>
    <circle cx="120" cy="70" r="6" fill="var(--amber)"/>
  </svg>`
};

const PROJECTS = [
  {
    tag: "AI · Python",
    name: "JARVIS — AI Voice Assistant",
    meta: "Python · Speech Recognition · OpenAI API",
    desc: "A voice assistant I first started in high school and rebuilt into a fully voice-driven app: speech recognition in, spoken responses out. It streams replies from the OpenAI SDK, keeps rolling conversation memory for follow-ups, and only runs commands from an allowlist.",
    visual: "jarvis",
    stats: [
      { num: "SDK", label: "OpenAI streaming + memory" },
      { num: "ALLOW", label: "Command allowlist" },
      { num: ".env", label: "Keys kept out of git" }
    ],
    links: [{ label: "GitHub", href: `${GH}/JARVIS` }]
  },
  {
    tag: "Capstone · Live",
    name: "Dreamer's Garage — Car Showcase",
    meta: "Vanilla JavaScript · HTML · CSS",
    desc: "A Pinterest-inspired, multi-section car showcase with a scroll-triggered carousel and an auto-cycling featured section. It grew out of my earlier Garage Console dashboard and was built with no external libraries or frameworks, as the capstone of my remote engineering internship at BWS.",
    images: [
      { src: "assets/chiron.jpg", alt: "Bugatti Chiron Super Sport" },
      { src: "assets/aventador.jpg", alt: "Lamborghini Aventador SVJ" },
      { src: "assets/zonda.jpg", alt: "Pagani Zonda R" },
      { src: "assets/gt3rs.jpg", alt: "Porsche 911 GT3 RS" },
      { src: "assets/supra.jpeg", alt: "Widebody Toyota Supra" },
      { src: "assets/gtr.jpg", alt: "Nissan GT-R NISMO" }
    ],
    stats: [
      { num: "0", label: "External libraries" },
      { num: "3", label: "Car categories" },
      { num: "Live", label: "On GitHub Pages" }
    ],
    links: [{ label: "Live site", href: "https://imridwane.github.io/CarShow.github.io/" }]
  },
  {
    tag: "Game · Live",
    name: "Blackjack",
    meta: "JavaScript · HTML · CSS",
    desc: "I converted an academic Java Blackjack project into a playable browser game, rebuilding the game logic in JavaScript with an HTML/CSS interface, then deployed it to GitHub Pages so it can be played from a link.",
    visual: "blackjack",
    stats: [
      { num: "Java", label: "Original version" },
      { num: "JS", label: "Rebuilt for the browser" },
      { num: "Live", label: "On GitHub Pages" }
    ],
    links: [{ label: "GitHub", href: `${GH}/BlackJack.github.io` }]
  },
  {
    tag: "Web App",
    name: "Fieldwork — Personal Field Logbook",
    meta: "JavaScript · Browser Storage · CSV Export",
    desc: "A field logbook for recording materials used, near misses, and field notes, with search and filtering across entries. Export/import backup and CSV download are built in, and all data stays in the browser, so there is no account or server.",
    visual: "fieldwork",
    stats: [
      { num: "3", label: "Entry types" },
      { num: "CSV", label: "Download + backup" },
      { num: "0", label: "Servers or accounts" }
    ],
    links: [{ label: "GitHub", href: `${GH}/Foreman-Log-CRM-System` }]
  },
  {
    tag: "React · API",
    name: "Star Wars Character Generator",
    meta: "React · JavaScript · REST API",
    desc: "A React app that picks a random ID from 1 to 88, fetches the matching character from a public API, and renders their photo, name, home world, and other details. State and async calls update the interface on every request.",
    visual: "starwars",
    stats: [
      { num: "88", label: "Characters in range" },
      { num: "REST", label: "Public API" },
      { num: "Live", label: "On GitHub Pages" }
    ],
    links: [
      { label: "Live site", href: "https://imridwane.github.io/starwars-generator/" },
      { label: "GitHub", href: `${GH}/starwars-generator` }
    ]
  }
];

const EXPERIENCE = [
  {
    role: "Robotics Associate", org: "Amazon Fulfillment Center · Seasonal", when: "Sept 2026 – Present",
    points: [
      "Work alongside robotic fulfillment systems, handling the receive, stock, pick, and pack stages of order processing.",
      "Troubleshoot robotic system faults and workflow issues, resolving them or escalating quickly to minimize downtime."
    ]
  },
  {
    role: "Robotics Technician", org: "Allen Distribution · Mechanicsburg, PA", when: "Dec 2025 – Aug 2026",
    points: [
      "Operated and troubleshot a fleet of autonomous mobile robots, managing mission assignment, path optimization, and traffic routing.",
      "Diagnosed faults across hardware, software, and integration layers, and supported WMS, ERP, and PLC integrations."
    ]
  },
  {
    role: "Full Stack Engineer Intern (Remote)", org: "Business Web Solutions (BWS Inc.)", when: "May 2026 – Aug 2026",
    points: [
      "Built and deployed multiple websites of increasing complexity, from a portfolio site to a multi-section car showcase.",
      "Implemented scroll-triggered carousel animations and an auto-cycling featured section in vanilla JavaScript, HTML, and CSS."
    ]
  },
  {
    role: "Group Coordinator", org: "DHL Supply Chain · Palmyra, PA", when: "Nov 2024 – Dec 2025",
    points: [
      "Promoted after consistently resolving shipment and inventory discrepancies under time-sensitive, safety-regulated conditions.",
      "Coordinated daily workflows for a warehouse team and mentored 5+ new hires."
    ]
  }
];

const EDUCATION = [
  { k: "Education", v: "B.S. Computer Science, Penn State Harrisburg", s: "Expected May 2028 · GPA 3.3" },
  { k: "Coursework", v: "Data Structures & Algorithms, OOP, Databases", s: "Also Computer Organization, Discrete Math, Linear Algebra" },
  { k: "Certifications", v: "Microsoft Office Specialist", s: "Associate · Excel 2019 Expert" }
];

const STACK = [
  { name: "Python", group: "Language" },
  { name: "Java", group: "Language" },
  { name: "C++", group: "Language" },
  { name: "JavaScript", group: "Language" },
  { name: "SQL", group: "Language" },
  { name: "HTML / CSS", group: "Web" },
  { name: "React", group: "Web" },
  { name: "REST APIs", group: "Web" },
  { name: "DOM Manipulation", group: "Web" },
  { name: "Responsive Design", group: "Web" },
  { name: "GitHub", group: "Tools" },
  { name: "Linux", group: "Tools" },
  { name: "Debugging", group: "Concepts" },
  { name: "OOP", group: "Concepts" },
  { name: "Data Structures", group: "Concepts" }
];

/* ============================================================
   RENDER
   ============================================================ */
function renderProjects(){
  const wrap = document.getElementById('garageRows');
  wrap.innerHTML = PROJECTS.map(p => {
    const media = p.images
      ? `<div class="slides">${p.images.map((im, i) => `<img src="${im.src}" alt="${im.alt}" class="${i === 0 ? 'active' : ''}" loading="lazy">`).join('')}</div>`
      : VISUALS[p.visual];
    const stats = p.stats.map(s => `
      <div class="stat"><span class="stat-num">${s.num}</span><span class="stat-label">${s.label}</span></div>`).join('');
    const links = p.links.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${l.label} &rarr;</a>`).join('');
    return `
      <article class="garage-row">
        <div class="row-media ${p.images ? '' : 'no-image'}">
          <span class="row-tag">${p.tag}</span>
          ${media}
        </div>
        <div class="row-body">
          <p class="row-meta">${p.meta}</p>
          <h3>${p.name}</h3>
          <p class="row-desc">${p.desc}</p>
          ${links ? `<div class="row-links">${links}</div>` : ''}
        </div>
        <div class="row-stats">${stats}</div>
      </article>`;
  }).join('');
  observeReveal(wrap.querySelectorAll('.garage-row'));
  initSlides();
}

function initSlides(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.slides').forEach(box => {
    const imgs = box.querySelectorAll('img');
    let i = 0;
    setInterval(() => {
      imgs[i].classList.remove('active');
      i = (i + 1) % imgs.length;
      imgs[i].classList.add('active');
    }, 3500);
  });
}

function renderExperience(){
  document.getElementById('timeline').innerHTML = EXPERIENCE.map(e => `
    <li class="job">
      <div class="job-when">${e.when}</div>
      <div class="job-main">
        <h3>${e.role}</h3>
        <p class="job-org">${e.org}</p>
        <ul>${e.points.map(p => `<li>${p}</li>`).join('')}</ul>
      </div>
    </li>`).join('');
  document.getElementById('eduGrid').innerHTML = EDUCATION.map(e => `
    <div class="edu">
      <span class="edu-k">${e.k}</span>
      <span class="edu-v">${e.v}</span>
      <span class="edu-s">${e.s}</span>
    </div>`).join('');
  observeReveal(document.querySelectorAll('.job'));
}

function renderStack(){
  document.getElementById('stackGrid').innerHTML = STACK.map(s => `
    <div class="stack-item">
      <span class="stack-item-name">${s.name}</span>
      <span class="stack-item-group">${s.group}</span>
    </div>`).join('');
}

function observeReveal(nodes){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  nodes.forEach(n => io.observe(n));
}

/* ============================================================
   HERO GAUGE + COUNTERS
   ============================================================ */
function animateCount(el, to, duration, decimals = 0){
  const start = performance.now();
  function tick(now){
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (to * eased).toFixed(decimals);
    if(t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initGauge(){
  const CIRC = 2 * Math.PI * 120;
  const fill = document.getElementById('gaugeFill');
  const numEl = document.getElementById('gaugeNum');
  const ticksG = document.getElementById('gaugeTicks');
  fill.style.strokeDasharray = `${CIRC}`;
  fill.style.strokeDashoffset = `${CIRC}`;

  for(let i = 0; i < 24; i++){
    const a = (i / 24) * 2 * Math.PI - Math.PI / 2;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', 150 + Math.cos(a) * 128);
    line.setAttribute('y1', 150 + Math.sin(a) * 128);
    line.setAttribute('x2', 150 + Math.cos(a) * 138);
    line.setAttribute('y2', 150 + Math.sin(a) * 138);
    ticksG.appendChild(line);
  }

  const TARGET = PROJECTS.length;
  const pct = Math.min(TARGET / 8, 1);

  const run = () => {
    fill.style.strokeDashoffset = `${CIRC * (1 - pct)}`;
    animateCount(numEl, TARGET, 1100);
    document.querySelectorAll('.readout-num').forEach(el => {
      animateCount(el, parseFloat(el.dataset.count), 1000, parseInt(el.dataset.decimals || '0', 10));
    });
  };
  // start shortly after load so the animation is always seen
  setTimeout(run, 350);
}

/* ============================================================
   REDLINE, NAV
   ============================================================ */
function initRedline(){
  const bar = document.getElementById('redline');
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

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

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderExperience();
  renderStack();
  initGauge();
  initRedline();
  initNav();
});
