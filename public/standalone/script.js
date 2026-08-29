/* ========================================================
   ITAGENCY MODERN JAVASCRIPT CONTROLLER (script.js)
   Vanilla JS with Interactive Animations, Audio FX & Modal Estimator
======================================================== */

// Global State
let currentQuoteStep = 1;
let selectedServices = [
  { id: 'web', name: 'Web Development', cost: 1500 }
];
let selectedBudget = '$2,000 - $5,000';
let selectedTimeline = '1-2 Months';
let isSoundEnabled = false;
let audioCtx = null;

// Tech Stack Data
const TECH_DATA = {
  frontend: [
    { name: 'React 19', tag: 'UI Library', icon: 'fa-brands fa-react' },
    { name: 'Next.js 15', tag: 'Full-Stack Framework', icon: 'fa-solid fa-n' },
    { name: 'TypeScript', tag: 'Type-Safe Logic', icon: 'fa-solid fa-code' },
    { name: 'Tailwind CSS', tag: 'Design System', icon: 'fa-brands fa-css3-alt' },
    { name: 'Vue / Nuxt', tag: 'Reactive Engine', icon: 'fa-brands fa-vuejs' },
    { name: 'Motion / GSAP', tag: 'Micro-Animations', icon: 'fa-solid fa-wand-magic-sparkles' }
  ],
  backend: [
    { name: 'Node.js / Express', tag: 'RESTful Services', icon: 'fa-brands fa-node-js' },
    { name: 'Python / FastAPI', tag: 'High-Speed Microservices', icon: 'fa-brands fa-python' },
    { name: 'Go (Golang)', tag: 'Concurrency Master', icon: 'fa-solid fa-gears' },
    { name: 'PostgreSQL', tag: 'Relational Database', icon: 'fa-solid fa-database' },
    { name: 'Redis Cache', tag: 'Sub-ms In-Memory', icon: 'fa-solid fa-server' },
    { name: 'GraphQL', tag: 'Declarative APIs', icon: 'fa-solid fa-diagram-project' }
  ],
  cloud: [
    { name: 'Amazon Web Services', tag: 'Cloud Compute', icon: 'fa-brands fa-aws' },
    { name: 'Google Cloud Platform', tag: 'AI & Data Infrastructure', icon: 'fa-brands fa-google' },
    { name: 'Docker & Kubernetes', tag: 'Container Orchestration', icon: 'fa-brands fa-docker' },
    { name: 'Terraform', tag: 'Infrastructure as Code', icon: 'fa-solid fa-cubes' },
    { name: 'GitHub Actions', tag: 'Automated CI/CD', icon: 'fa-brands fa-github' },
    { name: 'Cloudflare Edge', tag: 'Global CDN & DDoS', icon: 'fa-solid fa-shield-halved' }
  ],
  mobile: [
    { name: 'Flutter (Dart)', tag: 'Cross-Platform Native', icon: 'fa-solid fa-mobile-screen' },
    { name: 'React Native', tag: 'Unified Codebase', icon: 'fa-brands fa-react' },
    { name: 'Swift (iOS)', tag: 'Native Apple Experience', icon: 'fa-brands fa-swift' },
    { name: 'Kotlin (Android)', tag: 'Native Android Modern', icon: 'fa-brands fa-android' }
  ],
  ai: [
    { name: 'Gemini 2.5 / Flash', tag: 'Multimodal Intelligence', icon: 'fa-solid fa-brain' },
    { name: 'OpenAI GPT-4o', tag: 'Language & Automation', icon: 'fa-solid fa-robot' },
    { name: 'PyTorch / TensorFlow', tag: 'Custom Deep Learning', icon: 'fa-solid fa-chart-network' },
    { name: 'Pinecone / ChromaDB', tag: 'Vector Search & RAG', icon: 'fa-solid fa-cube' }
  ]
};

// Projects Data
const PROJECTS_DATA = [
  {
    id: 'p1',
    category: 'web',
    title: 'FinTech Hyper-Scale Banking',
    desc: 'High-frequency transactions dashboard with sub-second real-time websocket settlement.',
    thumb: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80',
    tags: ['React', 'Node.js', 'PostgreSQL', 'WebSockets']
  },
  {
    id: 'p2',
    category: 'cloud',
    title: 'Autonomous AI Logistics Pipeline',
    desc: 'Predictive inventory routing and route optimization for a global enterprise fleet.',
    thumb: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=80',
    tags: ['Python', 'FastAPI', 'AWS Kubernetes', 'PyTorch']
  },
  {
    id: 'p3',
    category: 'mobile',
    title: 'Pulse Health & Fitness App',
    desc: 'Native biometric tracking, offline sync, and real-time audio coach for iOS & Android.',
    thumb: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80',
    tags: ['Flutter', 'Firebase', 'HealthKit', 'Dart']
  },
  {
    id: 'p4',
    category: 'web',
    title: 'Omnichannel SaaS Marketplace',
    desc: 'Multi-tenant eCommerce engine supporting 12,000+ vendors and zero-trust checkout.',
    thumb: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80',
    tags: ['Next.js', 'Stripe Connect', 'Tailwind', 'Redis']
  },
  {
    id: 'p5',
    category: 'cloud',
    title: 'Enterprise Cyber Defense Hub',
    desc: 'Real-time telemetry log analysis and automated incident containment platform.',
    thumb: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=700&q=80',
    tags: ['GCP', 'Terraform', 'Go', 'Docker']
  },
  {
    id: 'p6',
    category: 'mobile',
    title: 'NeoPay Crypto & Fiat Wallet',
    desc: 'Multi-chain non-custodial crypto wallet with hardware key biometric signing.',
    thumb: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=700&q=80',
    tags: ['React Native', 'TypeScript', 'Ethers.js', 'Rust']
  }
];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initIntroSequence();
  initTheme();
  initNavbar();
  initParticleCanvas();
  initMetricCounters();
  renderTechStack('frontend');
  renderProjects('all');
  initScrollProgress();
  initScrollAnimations();
});

/* ========================================================
   1. ANIMATED INTRO PRELOADER CONTROLLER
======================================================== */
function initIntroSequence() {
  const introScreen = document.getElementById('intro-screen');
  const progressFill = document.getElementById('progress-fill');
  const loadingPct = document.getElementById('loading-pct');
  const skipBtn = document.getElementById('intro-skip-btn');

  if (!introScreen) return;

  let progress = 0;
  const startTime = Date.now();
  const duration = 1800; // 1.8 seconds smooth and fast opening

  const interval = setInterval(() => {
    const elapsed = Date.now() - startTime;
    progress = Math.min(100, Math.floor((elapsed / duration) * 100));

    if (progressFill) progressFill.style.width = progress + '%';
    if (loadingPct) loadingPct.innerText = progress + '%';

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        finishIntro();
      }, 300);
    }
  }, 25);

  skipBtn?.addEventListener('click', () => {
    clearInterval(interval);
    finishIntro();
  });

  function finishIntro() {
    introScreen.classList.add('fade-out');
    setTimeout(() => {
      introScreen.style.display = 'none';
    }, 450);
  }
}

function replayIntro() {
  const introScreen = document.getElementById('intro-screen');
  if (introScreen) {
    introScreen.style.display = 'flex';
    introScreen.classList.remove('fade-out');
    initIntroSequence();
  }
}

document.getElementById('replay-intro-btn')?.addEventListener('click', replayIntro);

/* ========================================================
   2. THEME CONTROLLER (DARK / LIGHT MODE)
======================================================== */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const savedTheme = localStorage.getItem('itagency_vanilla_theme') || 'dark';

  setAppTheme(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.contains('dark');
    const newTheme = isDark ? 'light' : 'dark';
    setAppTheme(newTheme);
  });

  function setAppTheme(theme) {
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      themeIcon.className = 'fa-solid fa-moon';
      localStorage.setItem('itagency_vanilla_theme', 'light');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      themeIcon.className = 'fa-solid fa-sun';
      localStorage.setItem('itagency_vanilla_theme', 'dark');
    }
  }
}

/* ========================================================
   3. NAVBAR & SCROLL CONTROLLER
======================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
    updateActiveNavLink();
  });

  mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    menuIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuIcon.className = 'fa-solid fa-bars';
    });
  });

  document.getElementById('nav-quote-btn').addEventListener('click', () => openQuoteModal());
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section, footer');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = 'hero';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id') || 'hero';
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    if (progressBar) progressBar.style.width = `${progress}%`;

    if (window.scrollY > 400) {
      scrollTopBtn.classList.remove('hidden');
    } else {
      scrollTopBtn.classList.add('hidden');
    }
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ========================================================
   4. DYNAMIC INTERACTIVE PARTICLE & CURSOR CANVAS
======================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  const hero = document.getElementById('hero');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let sparks = [];
  const particleCount = 65;

  // Mouse / Pointer State
  const mouse = {
    x: -9999,
    y: -9999,
    targetX: -9999,
    targetY: -9999,
    isHovering: false,
    radius: 190,
    pulse: 0
  };

  function resize() {
    width = canvas.width = hero ? hero.offsetWidth : canvas.offsetWidth;
    height = canvas.height = hero ? hero.offsetHeight : canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Track Mouse over Hero
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isHovering = true;

      // Spawn subtle trail particle when moving
      if (Math.random() < 0.35) {
        sparks.push({
          x: mouse.targetX + (Math.random() - 0.5) * 10,
          y: mouse.targetY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          radius: Math.random() * 2 + 1,
          alpha: 1,
          decay: 0.025,
          color: Math.random() > 0.5 ? '#06b6d4' : '#38bdf8'
        });
      }
    });

    hero.addEventListener('mouseleave', () => {
      mouse.isHovering = false;
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    });

    // Touch support for mobile interaction
    hero.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        const rect = hero.getBoundingClientRect();
        mouse.targetX = e.touches[0].clientX - rect.left;
        mouse.targetY = e.touches[0].clientY - rect.top;
        mouse.isHovering = true;
      }
    }, { passive: true });

    hero.addEventListener('touchend', () => {
      mouse.isHovering = false;
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    });

    // Click burst effect
    hero.addEventListener('mousedown', (e) => {
      const rect = hero.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      createSparkBurst(clickX, clickY);
    });
  }

  function createSparkBurst(x, y) {
    const count = 18;
    const colors = ['#06b6d4', '#38bdf8', '#818cf8', '#a855f7', '#34d399'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
      const speed = Math.random() * 3.5 + 1.5;
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 2.5 + 1.5,
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  // Initialize Constellation Particles
  const palette = ['#06b6d4', '#38bdf8', '#3b82f6', '#818cf8', '#a855f7'];
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      originX: Math.random() * width,
      originY: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      baseRadius: Math.random() * 2 + 1.2,
      radius: Math.random() * 2 + 1.2,
      color: palette[i % palette.length],
      glow: Math.random() * 8 + 4,
      phase: Math.random() * Math.PI * 2
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Smooth lerp mouse coordinates
    if (mouse.isHovering) {
      mouse.x += (mouse.targetX - mouse.x) * 0.15;
      mouse.y += (mouse.targetY - mouse.y) * 0.15;
      mouse.pulse += 0.05;
    } else {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    // 1. Draw Glowing Mouse Nexus when hovering
    if (mouse.isHovering && mouse.x > 0 && mouse.y > 0) {
      const ringRadius = 24 + Math.sin(mouse.pulse) * 4;
      
      // Ambient radial glow under mouse
      const radialGlow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, mouse.radius);
      radialGlow.addColorStop(0, 'rgba(6, 182, 212, 0.18)');
      radialGlow.addColorStop(0.5, 'rgba(59, 130, 246, 0.06)');
      radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
      ctx.fillStyle = radialGlow;
      ctx.fill();

      // Outer interactive cyber ring
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, ringRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner glowing core dot
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#06b6d4';
      ctx.fill();
    }

    // 2. Inter-particle Constellation Lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 125) {
          const alpha = 0.22 * (1 - dist / 125);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    // 3. Update & Draw Particles with Mouse Gravity / Attraction
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      // Bounce at boundaries
      if (p.x < 0) { p.x = 0; p.vx *= -1; }
      if (p.x > width) { p.x = width; p.vx *= -1; }
      if (p.y < 0) { p.y = 0; p.vy *= -1; }
      if (p.y > height) { p.y = height; p.vy *= -1; }

      // Mouse Proximity Interaction
      if (mouse.isHovering) {
        const mdx = mouse.x - p.x;
        const mdy = mouse.y - p.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mdist < mouse.radius) {
          // Connect particle directly to cursor with laser beam
          const beamAlpha = 0.7 * (1 - mdist / mouse.radius);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${beamAlpha})`;
          ctx.lineWidth = 1.2 * (1 - mdist / mouse.radius);
          ctx.stroke();

          // Magnetic elastic pull toward cursor
          const force = (1 - mdist / mouse.radius) * 0.08;
          p.x += mdx * force;
          p.y += mdy * force;

          // Expand particle radius and brighten glow
          p.radius = p.baseRadius * (1 + 1.2 * (1 - mdist / mouse.radius));
        } else {
          p.radius += (p.baseRadius - p.radius) * 0.1;
        }
      } else {
        p.radius += (p.baseRadius - p.radius) * 0.1;
      }

      // Draw particle circle
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.5, p.radius), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = p.glow;
      ctx.shadowColor = p.color;
      ctx.fill();
    });

    // 4. Update & Draw Sparks / Burst Particles
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, s.alpha);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = s.color;
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ========================================================
   5. SCROLL REVEAL ANIMATIONS CONTROLLER
======================================================== */
let scrollObserver = null;

function initScrollAnimations() {
  if (scrollObserver) {
    scrollObserver.disconnect();
  }

  scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  attachScrollReveals();
}

function attachScrollReveals() {
  if (!scrollObserver) return;

  // 1. Section Headers, Badges, Titles
  document.querySelectorAll('.section-header, .hero-badge, .hero-title, .hero-subtitle, .hero-buttons').forEach(el => {
    if (!el.classList.contains('scroll-reveal')) {
      el.classList.add('scroll-reveal');
    }
    scrollObserver.observe(el);
  });

  // 2. Hero Stats (Staggered Pop)
  document.querySelectorAll('.stat-card').forEach((el, i) => {
    if (!el.classList.contains('scroll-reveal-pop')) {
      el.classList.add('scroll-reveal-pop');
      el.style.transitionDelay = `${i * 120}ms`;
    }
    scrollObserver.observe(el);
  });

  // 3. Hero Visual Code Card (Zoom In)
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && !heroVisual.classList.contains('scroll-reveal-zoom')) {
    heroVisual.classList.add('scroll-reveal-zoom');
    scrollObserver.observe(heroVisual);
  }

  // 4. Service Cards (Staggered Fade Up with Scale)
  document.querySelectorAll('.service-card').forEach((el, i) => {
    if (!el.classList.contains('scroll-reveal')) {
      el.classList.add('scroll-reveal');
      el.style.transitionDelay = `${(i % 3) * 110}ms`;
    }
    scrollObserver.observe(el);
  });

  // 5. Tech Cards (Staggered Zoom)
  document.querySelectorAll('.tech-card').forEach((el, i) => {
    el.classList.add('scroll-reveal-zoom');
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
    scrollObserver.observe(el);
    // Trigger immediately if already in view
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      setTimeout(() => el.classList.add('is-revealed'), i * 40);
    }
  });

  // 6. Project Cards (Staggered Fade Up)
  document.querySelectorAll('.project-card').forEach((el, i) => {
    el.classList.add('scroll-reveal');
    el.style.transitionDelay = `${(i % 3) * 110}ms`;
    scrollObserver.observe(el);
    // Trigger immediately if already in view
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      setTimeout(() => el.classList.add('is-revealed'), i * 60);
    }
  });

  // 7. Why Us Section (Left & Right Split)
  const whyContent = document.querySelector('.why-content');
  const whyBanner = document.querySelector('.why-banner');
  if (whyContent && !whyContent.classList.contains('scroll-reveal-left')) {
    whyContent.classList.add('scroll-reveal-left');
    scrollObserver.observe(whyContent);
  }
  if (whyBanner && !whyBanner.classList.contains('scroll-reveal-right')) {
    whyBanner.classList.add('scroll-reveal-right');
    scrollObserver.observe(whyBanner);
  }

  // 8. Feature Items (Staggered)
  document.querySelectorAll('.feature-item').forEach((el, i) => {
    if (!el.classList.contains('scroll-reveal')) {
      el.classList.add('scroll-reveal');
      el.style.transitionDelay = `${i * 120}ms`;
    }
    scrollObserver.observe(el);
  });

  // 9. Footer Columns (Staggered)
  document.querySelectorAll('.footer-col').forEach((el, i) => {
    if (!el.classList.contains('scroll-reveal')) {
      el.classList.add('scroll-reveal');
      el.style.transitionDelay = `${i * 90}ms`;
    }
    scrollObserver.observe(el);
  });
}

/* ========================================================
   6. METRIC COUNTERS
======================================================== */
function initMetricCounters() {
  const statElements = document.querySelectorAll('.stat-num');
  let triggered = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        statElements.forEach(el => {
          const target = parseFloat(el.getAttribute('data-target'));
          const isDecimal = target % 1 !== 0;
          let current = 0;
          const step = target / 50;

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.innerText = isDecimal ? target.toFixed(1) : Math.round(target);
              clearInterval(timer);
            } else {
              el.innerText = isDecimal ? current.toFixed(1) : Math.round(current);
            }
          }, 30);
        });
      }
    });
  }, { threshold: 0.5 });

  const heroSection = document.getElementById('hero');
  if (heroSection) observer.observe(heroSection);
}

/* ========================================================
   6. TECH STACK TABS
======================================================== */
function switchTechTab(category) {
  document.querySelectorAll('.tech-tab').forEach(tab => tab.classList.remove('active'));
  event.target.classList.add('active');
  renderTechStack(category);
}

function renderTechStack(category) {
  const container = document.getElementById('tech-badges-grid');
  const items = TECH_DATA[category] || [];

  container.innerHTML = items.map(item => `
    <div class="tech-card">
      <div class="tech-icon"><i class="${item.icon}"></i></div>
      <div class="tech-info">
        <strong>${item.name}</strong>
        <span>${item.tag}</span>
      </div>
    </div>
  `).join('');

  attachScrollReveals();
}

/* ========================================================
   7. PROJECTS FILTERING
======================================================== */
function filterProjects(category) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderProjects(category);
}

function renderProjects(category) {
  const container = document.getElementById('projects-grid');
  const filtered = category === 'all' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === category);

  container.innerHTML = filtered.map(p => `
    <div class="project-card">
      <div class="project-thumb" style="background-image: url('${p.thumb}')">
        <span class="project-category-badge">${p.category.toUpperCase()}</span>
      </div>
      <div class="project-content">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tags">
          ${p.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  attachScrollReveals();
}

/* ========================================================
   8. SERVICE DETAIL TRIGGER
======================================================== */
function openServiceDetail(serviceKey) {
  const keyMap = {
    web: 'Web Development',
    mobile: 'Mobile App',
    cloud: 'Cloud & DevOps',
    uiux: 'UX/UI Design System',
    marketing: 'Digital Marketing & SEO',
    analytics: 'Data Analytics & AI'
  };
  openQuoteModal(keyMap[serviceKey]);
}

/* ========================================================
   9. INTERACTIVE QUOTE CALCULATOR & MODAL
======================================================== */
function openQuoteModal(initialServiceName = null) {
  const modal = document.getElementById('quote-modal');
  modal.classList.remove('hidden');
  goToStep(1);

  if (initialServiceName) {
    document.querySelectorAll('.service-pill').forEach(pill => {
      const name = pill.querySelector('strong').innerText;
      if (name.toLowerCase().includes(initialServiceName.toLowerCase())) {
        pill.classList.add('active');
      }
    });
    recalculateQuotePrice();
  }
}

function closeQuoteModal() {
  const modal = document.getElementById('quote-modal');
  modal.classList.add('hidden');
  document.getElementById('quote-form-container').classList.remove('hidden');
  document.getElementById('quote-success').classList.add('hidden');
}

function goToStep(step) {
  currentQuoteStep = step;
  [1, 2, 3].forEach(s => {
    const stepEl = document.getElementById(`quote-step-${s}`);
    const segEl = document.getElementById(`step-seg-${s}`);
    if (s === step) {
      stepEl.classList.remove('hidden');
      segEl.classList.add('active');
    } else {
      stepEl.classList.add('hidden');
      if (s < step) segEl.classList.add('active');
      else segEl.classList.remove('active');
    }
  });
}

function toggleQuoteService(button) {
  button.classList.toggle('active');
  recalculateQuotePrice();
}

function recalculateQuotePrice() {
  selectedServices = [];
  let baseTotal = 0;

  document.querySelectorAll('.service-pill.active').forEach(pill => {
    const id = pill.getAttribute('data-id');
    const cost = parseInt(pill.getAttribute('data-cost'));
    const name = pill.querySelector('strong').innerText;
    selectedServices.push({ id, name, cost });
    baseTotal += cost;
  });

  if (baseTotal === 0) baseTotal = 1500;

  const maxTotal = Math.round(baseTotal * 1.35);
  const display = document.getElementById('est-price-display');
  if (display) {
    display.innerText = `$${baseTotal.toLocaleString()} - $${maxTotal.toLocaleString()}`;
  }
}

function selectBudget(btn, budgetVal) {
  document.querySelectorAll('.budget-pill').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedBudget = budgetVal;
}

function selectTimeline(btn, timeVal) {
  document.querySelectorAll('.timeline-pill').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  selectedTimeline = timeVal;
}

function submitQuoteForm(e) {
  e.preventDefault();
  const name = document.getElementById('quote-name').value;
  const email = document.getElementById('quote-email').value;

  // Trigger celebration confetti if library is available
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }

  document.getElementById('quote-form-container').classList.add('hidden');
  const successEl = document.getElementById('quote-success');
  successEl.classList.remove('hidden');

  const summaryEl = document.getElementById('quote-summary-info');
  summaryEl.innerHTML = `
    <div><strong>Client:</strong> ${name} (${email})</div>
    <div><strong>Services Selected:</strong> ${selectedServices.map(s => s.name).join(', ') || 'Custom Solution'}</div>
    <div><strong>Budget Preference:</strong> ${selectedBudget}</div>
    <div><strong>Estimated Timeline:</strong> ${selectedTimeline}</div>
  `;
}

function handleNewsletter(e) {
  e.preventDefault();
  const successMsg = document.getElementById('newsletter-success');
  const input = document.getElementById('newsletter-email');
  successMsg.classList.remove('hidden');
  input.value = '';
  setTimeout(() => successMsg.classList.add('hidden'), 4000);
}

/* ========================================================
   10. FLOATING AI ASSISTANT CHAT
======================================================== */
function toggleAIChat() {
  const chatWindow = document.getElementById('ai-chat-window');
  chatWindow.classList.toggle('hidden');
}

function sendQuickPrompt(promptText) {
  const input = document.getElementById('ai-input');
  input.value = promptText;
  handleAIChatSubmit(new Event('submit'));
}

function handleAIChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('ai-input');
  const text = input.value.trim();
  if (!text) return;

  const chatBody = document.getElementById('ai-chat-body');

  // Append user message
  chatBody.innerHTML += `
    <div class="chat-msg user">
      <div class="msg-bubble">${escapeHtml(text)}</div>
    </div>
  `;
  input.value = '';
  chatBody.scrollTop = chatBody.scrollHeight;

  // Simulate AI Response
  setTimeout(() => {
    const reply = generateAIAnswer(text);
    chatBody.innerHTML += `
      <div class="chat-msg bot">
        <div class="msg-bubble">${reply}</div>
      </div>
    `;
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 400);
}

function generateAIAnswer(query) {
  const lower = query.toLowerCase();
  if (lower.includes('service') || lower.includes('web') || lower.includes('mobile')) {
    return 'We specialize in Web Development, Mobile Apps (iOS/Android), Cloud Architecture & DevOps, UI/UX Design Systems, SEO/Marketing, and Data/AI integrations!';
  } else if (lower.includes('price') || lower.includes('cost') || lower.includes('quote')) {
    return 'Our web development packages start at $1,500, and mobile solutions start at $2,400 with 12 months warranty. Click "Get Quotes" to run our instant cost estimator!';
  } else if (lower.includes('tech') || lower.includes('stack')) {
    return 'We engineer with React 19, Next.js 15, TypeScript, Node.js, Python, Flutter, AWS, GCP, and Kubernetes for optimal performance.';
  } else {
    return 'Thanks for your question! You can book a free 30-minute technical architecture consultation or request an instant quote via the "Get Quotes" button.';
  }
}

function escapeHtml(string) {
  return String(string).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
