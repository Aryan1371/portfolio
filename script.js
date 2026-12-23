/**
 * script.js — Portfolio Interactive Logic & Cyberpunk Engine
 * Features:
 * 1. 3D Hologram Particle Sphere & Cyber-Ring Canvas (with Click Scatter & Mouse Tilt)
 * 2. Custom Galaxy Tracer Cyber Cursor (Reticle + Aura + Star Trail)
 * 3. Dynamic Content Rendering & Portfolio Data Binding
 * 4. Bidirectional Scroll Reveal, Top Progress Bar & Smart Navbar
 * 5. Theme Toggle & Contact Validation
 */

'use strict';

/* ═══════════════════════════════════════════════
   1. THEME MANAGEMENT
═══════════════════════════════════════════════ */
const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

function getStoredTheme() {
  return localStorage.getItem('portfolio-theme') ||
    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
}

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
}

applyTheme(getStoredTheme());

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    themeToggle.style.transform = 'scale(0.8) rotate(20deg)';
    setTimeout(() => (themeToggle.style.transform = ''), 200);
  });
}


/* ═══════════════════════════════════════════════
   2. NAVBAR & DYNAMIC SCROLL DYNAMICS
═══════════════════════════════════════════════ */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const progressBar = document.getElementById('scroll-progress-bar');
const progressGlow = document.getElementById('scroll-progress-glow');
const backToTopBtn = document.getElementById('back-to-top');
const scrollProgressRing = document.getElementById('scroll-progress-ring');

// Cyber Scroll Telemetry HUD Elements
const hudEl = document.getElementById('cyber-scroll-hud');
const hudArrow = document.getElementById('hud-scroll-arrow');
const hudArrowBox = document.getElementById('hud-arrow-box');
const hudDir = document.getElementById('hud-scroll-dir');
const hudVel = document.getElementById('hud-scroll-vel');
const hudZone = document.getElementById('hud-scroll-zone');
const hudPct = document.getElementById('hud-scroll-pct');
const hudMeterFill = document.getElementById('hud-meter-fill');

// Quick-Nav Radar Dots
const radarDots = document.querySelectorAll('.radar-dot');

let lastScrollY = window.scrollY;
let isScrollTicking = false;
let hudTimer = null;
let scrollStopTimer = null;

function onScroll() {
  const currentScrollY = window.scrollY;
  const deltaY = currentScrollY - lastScrollY;
  const isScrollingDown = deltaY > 0;
  const absDelta = Math.abs(deltaY);
  const scrollVelocity = Math.min(100, absDelta);

  // 1. Update CSS Variables for Grid Parallax & Velocity
  document.documentElement.style.setProperty('--scroll-y', `${currentScrollY}px`);
  document.documentElement.style.setProperty('--scroll-velocity', `${scrollVelocity}px`);

  // 2. Track Direction Classes on Body
  if (absDelta > 2) {
    if (isScrollingDown) {
      document.body.classList.add('scrolling-down');
      document.body.classList.remove('scrolling-up');
    } else {
      document.body.classList.add('scrolling-up');
      document.body.classList.remove('scrolling-down');
    }
  }

  // Velocity boost class
  document.body.classList.toggle('is-scrolling-fast', scrollVelocity > 35);
  clearTimeout(scrollStopTimer);
  scrollStopTimer = setTimeout(() => {
    document.body.classList.remove('is-scrolling-fast', 'scrolling-down', 'scrolling-up');
  }, 220);

  // 3. Top Scroll Progress Bar & Glowing Comet Head
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progressPct = docHeight > 0 ? (currentScrollY / docHeight) * 100 : 0;
  const clampedProgress = Math.min(100, Math.max(0, progressPct));

  if (progressBar) {
    progressBar.style.width = `${clampedProgress}%`;
  }
  if (progressGlow) {
    progressGlow.style.left = `${clampedProgress}%`;
  }

  // 4. Circular Back-to-Top Button with Real-Time SVG Progress Ring
  if (scrollProgressRing) {
    const circumference = 119.38; // 2 * Math.PI * 19
    const offset = circumference - (clampedProgress / 100) * circumference;
    scrollProgressRing.style.strokeDashoffset = `${offset}px`;
  }
  if (backToTopBtn) {
    if (currentScrollY > 220) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  // 5. Navbar Style & Auto-Hide on Fast Scroll Down, Reveal on Scroll Up
  if (navbar) {
    navbar.classList.toggle('scrolled', currentScrollY > 30);
    if (isScrollingDown && currentScrollY > 220 && scrollVelocity > 10) {
      navbar.classList.add('nav-hidden');
    } else {
      navbar.classList.remove('nav-hidden');
    }
  }

  // 6. Active Section Detection
  let currentSection = 'hero';
  sections.forEach(section => {
    const top = section.offsetTop - 180;
    if (currentScrollY >= top) currentSection = section.id;
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const targetId = href.slice(1);
      link.classList.toggle('active', targetId === currentSection);
    }
  });

  // 7. Quick-Nav Radar Active Dot
  radarDots.forEach(dot => {
    const sec = dot.getAttribute('data-section');
    dot.classList.toggle('active', sec === currentSection);
  });

  // 8. Cyber Scroll Telemetry HUD Updates
  if (hudPct) hudPct.textContent = `${String(Math.round(clampedProgress)).padStart(2, '0')}%`;
  if (hudMeterFill) hudMeterFill.style.width = `${clampedProgress}%`;
  if (hudZone) hudZone.textContent = `// ${currentSection.toUpperCase()}_NODE`;

  if (absDelta > 2) {
    if (hudDir) hudDir.textContent = isScrollingDown ? 'SCROLLING DOWN ↓' : 'SCROLLING UP ↑';
    if (hudArrow) hudArrow.textContent = isScrollingDown ? '↓' : '↑';
    if (hudArrowBox) {
      hudArrowBox.classList.toggle('arrow-down', isScrollingDown);
      hudArrowBox.classList.toggle('arrow-up', !isScrollingDown);
    }
    if (hudVel) {
      hudVel.textContent = scrollVelocity > 35 ? 'WARP ⚡' : 'CRUISE';
      hudVel.classList.toggle('velocity-high', scrollVelocity > 35);
    }
    if (hudEl) {
      hudEl.classList.add('active');
      clearTimeout(hudTimer);
      hudTimer = setTimeout(() => {
        hudEl.classList.remove('active');
        if (hudDir) hudDir.textContent = 'READY // STANDBY';
        if (hudVel) hudVel.textContent = 'STEADY';
      }, 1500);
    }
  }

  // 9. Floating Parallax Cyber Runes
  const parallaxRunes = document.querySelectorAll('[data-parallax-speed]');
  parallaxRunes.forEach(rune => {
    const speed = parseFloat(rune.getAttribute('data-parallax-speed')) || 0.15;
    const parentSection = rune.closest('section');
    const parentTop = parentSection ? parentSection.offsetTop : 0;
    const relScroll = currentScrollY - parentTop;
    const translateY = relScroll * speed;
    rune.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
  });

  lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;
  isScrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!isScrollTicking) {
    window.requestAnimationFrame(onScroll);
    isScrollTicking = true;
  }
}, { passive: true });
onScroll();

// Back-to-Top Button Smooth Action
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Quick-Nav Radar Dot Click Smooth Action
radarDots.forEach(dot => {
  dot.addEventListener('click', (e) => {
    e.preventDefault();
    const secId = dot.getAttribute('data-section');
    const targetSection = document.getElementById(secId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


/* ═══════════════════════════════════════════════
   3. MOBILE NAVIGATION MENU
═══════════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

if (hamburger && navLinksEl) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinksEl.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinksEl.classList.contains('open')) {
      navLinksEl.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}


/* ═══════════════════════════════════════════════
   4. BIDIRECTIONAL SCROLL REVEAL (UP & DOWN)
═══════════════════════════════════════════════ */
let revealObserver = null;

function setupScrollReveal() {
  if (revealObserver) {
    revealObserver.disconnect();
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('visible');
      el.classList.remove('hidden-below', 'hidden-above');
    });
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.classList.remove('hidden-below', 'hidden-above');
        } else {
          const rect = entry.boundingClientRect;
          if (rect.top > window.innerHeight) {
            entry.target.classList.remove('visible');
            entry.target.classList.add('hidden-below');
          } else if (rect.bottom < 0) {
            entry.target.classList.remove('visible');
            entry.target.classList.add('hidden-above');
          }
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    if (!el.style.getPropertyValue('--item-idx')) {
      const parent = el.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter(child => child.classList.contains('reveal'));
        const idx = siblings.indexOf(el);
        if (idx !== -1) {
          el.style.setProperty('--item-idx', idx);
        }
      }
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    }
    revealObserver.observe(el);
  });
}

setupScrollReveal();

/* ═══════════════════════════════════════════════
   4b. ABOUT SECTION CYBER GLITCH ENTRANCE TRIGGER
═══════════════════════════════════════════════ */
(function setupAboutGlitchEntrance() {
  const aboutSection = document.getElementById('about');
  if (!aboutSection) return;

  let hasEntered = false;
  const aboutObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasEntered) {
          hasEntered = true;
          aboutSection.classList.add('section-entered');
        }
      });
    },
    { threshold: 0.15 }
  );
  aboutObserver.observe(aboutSection);
})();


/* ═══════════════════════════════════════════════
   5. SKILL BAR & COUNTER OBSERVERS
═══════════════════════════════════════════════ */
let skillObserver = null;
function setupSkillObserver() {
  if (skillObserver) skillObserver.disconnect();

  skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-fill').forEach((bar, i) => {
            setTimeout(() => bar.classList.add('animated'), i * 120);
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));
}

function animateCounter(el, target, duration = 1400) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start);
    if (start >= target) clearInterval(timer);
  }, 16);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-number[data-count]').forEach(el => {
          const count = parseInt(el.getAttribute('data-count'), 10) || 0;
          animateCounter(el, count);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);


/* ═══════════════════════════════════════════════
   6. TYPED TEXT EFFECT
═══════════════════════════════════════════════ */
let typeTimeoutId = null;
let currentTypedWords = ['UI Architect', 'AI Engineer', 'Problem Solver', 'Open Source Builder'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const typedEl = document.getElementById('typed-text');
  if (!typedEl || !currentTypedWords.length) return;

  const word = currentTypedWords[wordIndex % currentTypedWords.length];
  const speed = isDeleting ? 50 : charIndex === word.length ? 1900 : 85;

  if (!isDeleting) {
    typedEl.textContent = word.slice(0, ++charIndex);
    if (charIndex === word.length) { isDeleting = true; }
  } else {
    typedEl.textContent = word.slice(0, --charIndex);
    if (charIndex === 0) { isDeleting = false; wordIndex++; }
  }
  typeTimeoutId = setTimeout(typeLoop, speed);
}

function startTyping(words) {
  if (typeTimeoutId) clearTimeout(typeTimeoutId);
  if (words && words.length) currentTypedWords = words;
  wordIndex = 0;
  charIndex = 0;
  isDeleting = false;
  typeLoop();
}


/* ═══════════════════════════════════════════════
   7. 3D INTERACTIVE CYBER-HOLOGRAM CANVAS ENGINE
      (Sphere, Rings, Click Scatter & Mouse Tilt)
═══════════════════════════════════════════════ */
class Cyber3DCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.rings = [];
    this.ambientParticles = [];
    this.numSphereParticles = 460;
    this.numRingParticles = 160;
    this.numAmbientParticles = 90;
    this.radius = 125;
    this.fov = 340;

    // Rotation & Mouse interaction
    this.rotX = 0.2;
    this.rotY = 0;
    this.rotZ = 0;
    this.targetRotX = 0.2;
    this.targetRotY = 0;
    this.autoSpeedY = 0.007;
    this.autoSpeedX = 0.003;
    this.isHovered = false;

    // Performance tracking
    this.fpsEl = document.getElementById('canvas-fps');
    this.lastFrameTime = performance.now();
    this.frameCount = 0;
    this.lastFpsUpdate = performance.now();

    this.init();
  }

  init() {
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
    if ('ResizeObserver' in window && this.canvas.parentElement) {
      new ResizeObserver(() => this.handleResize()).observe(this.canvas.parentElement);
    }
    this.createParticles();
    this.setupInteractivity();
    this.animate();
  }

  handleResize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.max(1, Math.floor(this.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(this.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.cx = this.width / 2;
    this.cy = this.height / 2;
  }

  createParticles() {
    this.particles = [];
    // 1. Fibonacci 3D Sphere Particles
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < this.numSphereParticles; i++) {
      const theta = 2 * Math.PI * i / goldenRatio;
      const phi = Math.acos(1 - 2 * (i + 0.5) / this.numSphereParticles);
      const x = this.radius * Math.sin(phi) * Math.cos(theta);
      const y = this.radius * Math.sin(phi) * Math.sin(theta);
      const z = this.radius * Math.cos(phi);

      this.particles.push({
        baseX: x, baseY: y, baseZ: z,
        x: x, y: y, z: z,
        vx: 0, vy: 0, vz: 0,
        size: Math.random() * 2 + 1.2,
        colorType: i % 3 === 0 ? 'cyan' : i % 3 === 1 ? 'purple' : 'pink',
        scattered: false
      });
    }

    // 2. Concentric Cyber-Rings (Planetary Gyroscope)
    for (let i = 0; i < this.numRingParticles; i++) {
      const angle = (i / this.numRingParticles) * Math.PI * 2;
      const ringRadius = this.radius * 1.5 + (Math.random() * 12 - 6);
      // Inclined ring plane
      const rx = Math.cos(angle) * ringRadius;
      const rz = Math.sin(angle) * ringRadius;
      const ry = Math.sin(angle) * 35; // Tilt

      this.particles.push({
        baseX: rx, baseY: ry, baseZ: rz,
        x: rx, y: ry, z: rz,
        vx: 0, vy: 0, vz: 0,
        size: Math.random() * 1.8 + 1,
        colorType: i % 2 === 0 ? 'emerald' : 'cyan',
        scattered: false
      });
    }

    // 3. Ambient Sparks
    for (let i = 0; i < this.numAmbientParticles; i++) {
      const dist = this.radius * (1.2 + Math.random() * 1.3);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const x = dist * Math.sin(phi) * Math.cos(theta);
      const y = dist * Math.sin(phi) * Math.sin(theta);
      const z = dist * Math.cos(phi);

      this.ambientParticles.push({
        x: x, y: y, z: z,
        pulseSpeed: 0.02 + Math.random() * 0.04,
        pulseVal: Math.random() * Math.PI
      });
    }
  }

  setupInteractivity() {
    const parent = this.canvas.parentElement;
    if (!parent) return;

    parent.addEventListener('mousemove', (e) => {
      this.isHovered = true;
      const rect = parent.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
      this.targetRotY = mouseX * 2.2;
      this.targetRotX = -mouseY * 2.2;
    });

    parent.addEventListener('mouseleave', () => {
      this.isHovered = false;
      this.targetRotX = 0.2;
    });

    // CLICK EXPLOSION: Scatter particles rapidly, then smoothly pull back!
    parent.addEventListener('click', () => {
      this.scatterParticles();
    });
  }

  scatterParticles() {
    this.particles.forEach(p => {
      const force = 9 + Math.random() * 14;
      const angleTheta = Math.random() * Math.PI * 2;
      const anglePhi = Math.random() * Math.PI;
      p.vx = Math.sin(anglePhi) * Math.cos(angleTheta) * force;
      p.vy = Math.sin(anglePhi) * Math.sin(angleTheta) * force;
      p.vz = Math.cos(anglePhi) * force;
      p.scattered = true;
    });

    const modeEl = document.getElementById('canvas-hud-mode');
    if (modeEl) {
      modeEl.textContent = 'SYS: SCATTER BURST';
      modeEl.style.color = 'var(--accent-pink)';
      setTimeout(() => {
        if (modeEl) {
          modeEl.textContent = 'SYS: ONLINE';
          modeEl.style.color = 'var(--accent-emerald)';
        }
      }, 1200);
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    // FPS update
    const now = performance.now();
    this.frameCount++;
    if (now - this.lastFpsUpdate >= 600) {
      const fps = Math.round((this.frameCount * 1000) / (now - this.lastFpsUpdate));
      if (this.fpsEl) this.fpsEl.textContent = `${fps} FPS`;
      this.frameCount = 0;
      this.lastFpsUpdate = now;
    }

    // Smooth rotation lerping
    if (!this.isHovered) {
      this.rotY += this.autoSpeedY;
      this.rotX += this.autoSpeedX * 0.5;
    } else {
      this.rotY += (this.targetRotY - this.rotY) * 0.08;
      this.rotX += (this.targetRotX - this.rotX) * 0.08;
    }

    this.ctx.clearRect(0, 0, this.width, this.height);

    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);

    // Update and project main particles
    const projected = [];

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      // Physics integration for scatter recoil
      if (p.scattered) {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        p.vx *= 0.88;
        p.vy *= 0.88;
        p.vz *= 0.88;

        // Spring attraction to base
        p.x += (p.baseX - p.x) * 0.07;
        p.y += (p.baseY - p.y) * 0.07;
        p.z += (p.baseZ - p.z) * 0.07;

        if (Math.hypot(p.baseX - p.x, p.baseY - p.y, p.baseZ - p.z) < 1.5) {
          p.x = p.baseX;
          p.y = p.baseY;
          p.z = p.baseZ;
          p.scattered = false;
        }
      } else {
        p.x = p.baseX;
        p.y = p.baseY;
        p.z = p.baseZ;
      }

      // 3D Matrix Rotation (Y then X)
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      // Perspective Projection
      const scale = this.fov / (this.fov + z2);
      const px = this.cx + x1 * scale;
      const py = this.cy + y2 * scale;
      const alpha = Math.min(1, Math.max(0.12, (z2 + this.radius * 1.5) / (this.radius * 3)));

      projected.push({ px, py, scale, z2, alpha, colorType: p.colorType, size: p.size * scale });
    }

    // Sort by depth (draw back to front)
    projected.sort((a, b) => a.z2 - b.z2);

    // Draw connecting network lines for nearby particles
    this.ctx.lineWidth = 0.55;
    for (let i = 0; i < projected.length; i += 4) {
      const p1 = projected[i];
      for (let j = i + 1; j < Math.min(i + 8, projected.length); j++) {
        const p2 = projected[j];
        const dist = Math.hypot(p1.px - p2.px, p1.py - p2.py);
        if (dist < 42) {
          const lineAlpha = (1 - dist / 42) * 0.28 * p1.alpha;
          this.ctx.strokeStyle = `rgba(0, 245, 255, ${lineAlpha})`;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.px, p1.py);
          this.ctx.lineTo(p2.px, p2.py);
          this.ctx.stroke();
        }
      }
    }

    // Render Particles
    projected.forEach(p => {
      let fill = '';
      if (p.colorType === 'cyan') fill = `rgba(0, 245, 255, ${p.alpha})`;
      else if (p.colorType === 'purple') fill = `rgba(168, 85, 247, ${p.alpha})`;
      else if (p.colorType === 'pink') fill = `rgba(255, 0, 127, ${p.alpha})`;
      else fill = `rgba(0, 255, 136, ${p.alpha})`;

      this.ctx.fillStyle = fill;
      this.ctx.beginPath();
      this.ctx.arc(p.px, p.py, Math.max(0.7, p.size), 0, Math.PI * 2);
      this.ctx.fill();

      // Front particle glow bloom
      if (p.z2 > 40 && p.alpha > 0.65) {
        this.ctx.fillStyle = fill.replace(/[\d\.]+\)$/, '0.18)');
        this.ctx.beginPath();
        this.ctx.arc(p.px, p.py, p.size * 2.8, 0, Math.PI * 2);
        this.ctx.fill();
      }
    });

    // Render Ambient Core Glow
    const gradient = this.ctx.createRadialGradient(this.cx, this.cy, 5, this.cx, this.cy, this.radius * 0.9);
    gradient.addColorStop(0, 'rgba(0, 245, 255, 0.08)');
    gradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.04)');
    gradient.addColorStop(1, 'transparent');
    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(this.cx, this.cy, this.radius * 0.9, 0, Math.PI * 2);
    this.ctx.fill();
  }
}


/* ═══════════════════════════════════════════════
   8. DYNAMIC CONTENT RENDERING & DATA BINDING
═══════════════════════════════════════════════ */
function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRichInline(str) {
  return escapeHtml(str)
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>');
}

function safeUrl(url, fallback = '#') {
  if (!url) return fallback;
  const trimmed = String(url).trim();
  if (/^(https?:\/\/|mailto:|#)/i.test(trimmed)) return escapeHtml(trimmed);
  return fallback;
}

function renderPortfolioContent(data) {
  if (!data) return;

  // 1. Profile / Hero
  const heroNameEl = document.getElementById('hero-name');
  if (heroNameEl && data.profile.name) heroNameEl.textContent = data.profile.name;

  const heroRoleEl = document.getElementById('hero-role-prefix');
  if (heroRoleEl && data.profile.role) heroRoleEl.textContent = data.profile.role;

  const heroBadgeEl = document.getElementById('hero-badge-text');
  if (heroBadgeEl && data.profile.badge) heroBadgeEl.textContent = data.profile.badge;

  const heroTaglineEl = document.getElementById('hero-tagline');
  if (heroTaglineEl && data.profile.tagline) {
    heroTaglineEl.innerHTML = data.profile.tagline.includes('<strong>')
      ? data.profile.tagline
      : formatRichInline(data.profile.tagline);
  }

  // Hero Stats
  if (data.profile.heroStats) {
    const sProjects = document.getElementById('stat-projects');
    const sPrs = document.getElementById('stat-prs');
    const sRepos = document.getElementById('stat-repos');
    if (sProjects && data.profile.heroStats.projects != null) {
      sProjects.setAttribute('data-count', data.profile.heroStats.projects);
      sProjects.textContent = data.profile.heroStats.projects;
    }
    if (sPrs && data.profile.heroStats.prs != null) {
      sPrs.setAttribute('data-count', data.profile.heroStats.prs);
      sPrs.textContent = data.profile.heroStats.prs;
    }
    if (sRepos && data.profile.heroStats.repos != null) {
      sRepos.setAttribute('data-count', data.profile.heroStats.repos);
      sRepos.textContent = data.profile.heroStats.repos;
    }
  }

  // Nav Logo Initials
  if (data.profile.name) {
    const initials = data.profile.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const navInitials = document.getElementById('nav-initials');
    const aboutInitials = document.getElementById('about-avatar-initials');
    if (navInitials) navInitials.textContent = initials;
    if (aboutInitials) aboutInitials.textContent = initials;
  }

  // Typed Text
  if (data.profile.typedWords && data.profile.typedWords.length) {
    startTyping(data.profile.typedWords);
  }

  // 2. About Section
  const aboutIntroEl = document.getElementById('about-intro');
  const aboutBio1El = document.getElementById('about-bio-1');
  const aboutBio2El = document.getElementById('about-bio-2');
  const aboutBadgeEl = document.getElementById('about-exp-badge');
  const aboutSubEl = document.getElementById('about-exp-subtext');

  if (aboutIntroEl && data.about.intro) {
    aboutIntroEl.innerHTML = data.about.intro.includes('<') ? data.about.intro : formatRichInline(data.about.intro);
  }
  if (aboutBio1El && data.about.bio1) {
    aboutBio1El.innerHTML = data.about.bio1.includes('<') ? data.about.bio1 : formatRichInline(data.about.bio1);
  }
  if (aboutBio2El && data.about.bio2) {
    aboutBio2El.innerHTML = data.about.bio2.includes('<') ? data.about.bio2 : formatRichInline(data.about.bio2);
  }
  if (aboutBadgeEl && data.about.yearsBadge) aboutBadgeEl.textContent = data.about.yearsBadge;
  if (aboutSubEl && data.about.badgeSubtext) aboutSubEl.innerHTML = data.about.badgeSubtext;

  // 3. Skills Grid (Evidence-Linked Skills)
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid && data.skills && data.skills.length) {
    skillsGrid.innerHTML = data.skills.map((cat, i) => `
      <article class="skill-category reveal ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}" style="--item-idx: ${i}" id="skill-cat-${i}">
        <div class="skill-category-header">
          <span class="skill-cat-icon" aria-hidden="true">${escapeHtml(cat.icon || '⚡')}</span>
          <h3>${escapeHtml(cat.category)}</h3>
        </div>
        <ul class="linked-skill-list" role="list">
          ${(cat.items || []).map(item => `
            <li class="linked-skill-item">
              <a href="${safeUrl(item.url, 'https://github.com/Aryan1371')}" target="_blank" rel="noopener noreferrer" class="linked-skill-anchor">
                <span class="linked-skill-main">
                  <span class="linked-skill-name">${escapeHtml(item.name)}</span>
                  <span class="linked-skill-evidence">${escapeHtml(item.evidence || 'View Applied Code')}</span>
                </span>
                <span class="linked-skill-arrow" aria-hidden="true">Code / PR ↗</span>
              </a>
            </li>
          `).join('')}
        </ul>
      </article>
    `).join('');
  }

  // 4. S&AI Open-Source Contributions
  if (data.contributionsRepo) {
    const repoNameEl = document.getElementById('contrib-repo-name');
    const repoDescEl = document.getElementById('contrib-repo-desc');
    const allPrsBtn = document.getElementById('contrib-all-prs-btn');
    const forkBtn = document.getElementById('contrib-fork-btn');
    if (repoNameEl) {
      repoNameEl.textContent = `${data.contributionsRepo.name} ↗`;
      repoNameEl.setAttribute('href', data.contributionsRepo.url);
    }
    if (repoDescEl && data.contributionsRepo.description) {
      repoDescEl.textContent = data.contributionsRepo.description;
    }
    if (allPrsBtn && data.contributionsRepo.allPrsUrl) {
      allPrsBtn.setAttribute('href', data.contributionsRepo.allPrsUrl);
    }
    if (forkBtn && data.contributionsRepo.forkUrl) {
      forkBtn.setAttribute('href', data.contributionsRepo.forkUrl);
    }
  }

  const contribTbody = document.getElementById('contributions-tbody');
  if (contribTbody && data.contributions && data.contributions.length) {
    contribTbody.innerHTML = data.contributions.map(pr => `
      <tr>
        <th scope="row" data-label="Task ID">
          <span class="task-id-badge">${escapeHtml(pr.taskId)}</span>
        </th>
        <td data-label="PR &amp; Issue">
          <div class="pr-links-cell">
            <a href="${safeUrl(pr.prUrl)}" target="_blank" rel="noopener noreferrer" class="pr-link-pill">
              PR #${escapeHtml(pr.prNumber)} ↗
            </a>
            <a href="${safeUrl(pr.issueUrl)}" target="_blank" rel="noopener noreferrer" class="issue-link-pill">
              Issue #${escapeHtml(pr.issueNumber)} ↗
            </a>
            <span class="pr-title-sub">${escapeHtml(pr.title)}</span>
          </div>
        </td>
        <td data-label="Code Modifications">${escapeHtml(pr.modifications)}</td>
        <td data-label="Technical Rationale">${escapeHtml(pr.rationale)}</td>
      </tr>
    `).join('');
  }

  // 5. Projects Grid
  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid && data.projects && data.projects.length) {
    projectsGrid.innerHTML = data.projects.map((proj, idx) => {
      const hasDemo = proj.demoLink && proj.demoLink !== '#';
      const hasDocs = proj.docsLink && proj.docsLink !== '#';
      return `
        <article class="project-card reveal reveal-tilt" style="--item-idx: ${idx}" id="${escapeHtml(proj.id || 'proj-' + idx)}">
          <div class="project-image-wrap">
            <img src="${escapeHtml(proj.image || 'project1.jpg')}" alt="${escapeHtml(proj.title)} project preview" loading="lazy" width="600" height="220" onerror="this.src='project1.jpg'" />
            <div class="project-overlay">
              <div class="project-links-overlay">
                ${hasDemo ? `<a href="${safeUrl(proj.demoLink)}" class="overlay-link" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
                <a href="${safeUrl(proj.codeLink)}" class="overlay-link" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
              </div>
            </div>
            <span class="project-number">${String(idx + 1).padStart(2, '0')}</span>
          </div>
          <div class="project-info">
            <div class="project-tags">
              ${(proj.tags || []).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            ${proj.subtitle ? `<p class="project-subtitle">${escapeHtml(proj.subtitle)}</p>` : ''}
            <dl class="project-rubric-dl">
              ${proj.problem ? `<div><dt>Problem</dt><dd>${escapeHtml(proj.problem)}</dd></div>` : ''}
              ${proj.architecture ? `<div><dt>Architecture</dt><dd>${escapeHtml(proj.architecture)}</dd></div>` : ''}
              ${proj.contribution ? `<div><dt>Contribution</dt><dd>${escapeHtml(proj.contribution)}</dd></div>` : ''}
              ${!proj.problem && proj.desc ? `<div><dt>Overview</dt><dd>${escapeHtml(proj.desc)}</dd></div>` : ''}
            </dl>
            <div class="project-links">
              <a href="${safeUrl(proj.codeLink)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">Repository ↗</a>
              ${hasDemo ? `<a href="${safeUrl(proj.demoLink)}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
              ${hasDocs ? `<a href="${safeUrl(proj.docsLink)}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">Docs / Entry ↗</a>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // 6. Education & Achievements
  const eduList = document.getElementById('education-list');
  if (eduList && data.education && data.education.length) {
    eduList.innerHTML = data.education.map(item => `
      <article class="edu-card">
        <span class="edu-period">${escapeHtml(item.period)}</span>
        <h4 class="edu-degree">${escapeHtml(item.degree)}</h4>
        <p class="edu-institution">${escapeHtml(item.institution)}</p>
        ${item.details ? `<p class="edu-details">${escapeHtml(item.details)}</p>` : ''}
      </article>
    `).join('');
  }

  const achList = document.getElementById('achievements-list');
  if (achList && data.achievements && data.achievements.length) {
    achList.innerHTML = data.achievements.map(ach => `
      <article class="ach-card">
        <div class="ach-meta-row">
          <span class="ach-date">${escapeHtml(ach.date)}</span>
          <span class="ach-status ${ach.status === 'Verified' ? 'status-verified' : 'status-progress'}">${escapeHtml(ach.status)}</span>
        </div>
        <h4 class="ach-title">${escapeHtml(ach.title)}</h4>
        <p class="ach-issuer">${escapeHtml(ach.issuer)}</p>
        <p class="ach-desc">${escapeHtml(ach.description)}</p>
        ${ach.proofUrl ? `<a href="${safeUrl(ach.proofUrl)}" target="_blank" rel="noopener noreferrer" class="ach-proof-link">${escapeHtml(ach.proofLabel || 'Verify ↗')}</a>` : ''}
      </article>
    `).join('');
  }

  // 7. Contact Info
  if (data.contact) {
    const emailVal = document.getElementById('contact-email-val');
    const locVal = document.getElementById('contact-location-val');
    const emailLink = document.getElementById('email-link');

    if (emailVal) emailVal.textContent = data.contact.email;
    if (locVal) locVal.textContent = data.contact.location;
    if (emailLink) emailLink.setAttribute('href', `mailto:${data.contact.email}`);
  }

  // 8. Social Links
  if (data.social) {
    const gh = document.getElementById('social-github');
    const ghContact = document.getElementById('github-contact-link');
    const ghVal = document.getElementById('contact-github-val');
    const li = document.getElementById('social-linkedin');
    const liContact = document.getElementById('linkedin-contact-link');
    const liFooter = document.getElementById('footer-linkedin');

    if (data.social.github) {
      if (gh) gh.setAttribute('href', data.social.github);
      if (ghContact) ghContact.setAttribute('href', data.social.github);
      if (ghVal) ghVal.textContent = data.social.github.replace(/^https?:\/\//, '');
    }
    if (data.social.linkedin) {
      if (li) li.setAttribute('href', data.social.linkedin);
      if (liContact) liContact.setAttribute('href', data.social.linkedin);
      if (liFooter) liFooter.setAttribute('href', data.social.linkedin);
    }
  }

  // 9. Footer
  const footerCopy = document.getElementById('footer-copy');
  if (footerCopy && data.profile.name) {
    footerCopy.innerHTML = `&copy; ${new Date().getFullYear()} ${escapeHtml(data.profile.name)} (Aryan1371). Built for NST &middot; ADYPU Portfolio Evaluation.`;
  }

  // Re-bind observers
  setupScrollReveal();
  setupSkillObserver();
}


/* ═══════════════════════════════════════════════
   9. CONTACT FORM HANDLING
═══════════════════════════════════════════════ */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

if (contactForm && formSuccess && submitBtn) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      formSuccess.textContent = '⚠ Please fill in all required fields.';
      formSuccess.style.color = 'var(--accent-amber)';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formSuccess.textContent = '⚠ Please enter a valid email address.';
      formSuccess.style.color = 'var(--accent-amber)';
      return;
    }

    const btnText = submitBtn.querySelector('.btn-text');
    if (btnText) btnText.textContent = 'Transmitting…';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.75';

    await new Promise(r => setTimeout(r, 1400));

    if (btnText) btnText.textContent = 'Send Message';
    submitBtn.disabled = false;
    submitBtn.style.opacity = '';

    formSuccess.style.color = 'var(--accent-emerald)';
    formSuccess.textContent = "✓ Packet transmitted! I'll get back to you soon.";
    contactForm.reset();

    setTimeout(() => (formSuccess.textContent = ''), 6000);
  });
}


/* ═══════════════════════════════════════════════
   10. GALAXY TRACER CYBER CURSOR (OPTION C)
═══════════════════════════════════════════════ */
class GalaxyTracerCursor {
  constructor() {
    this.layer = document.getElementById('galaxy-cursor-layer');
    this.canvas = document.getElementById('galaxy-cursor-trail');
    this.aura = document.getElementById('galaxy-cursor-aura');
    this.dot = document.getElementById('galaxy-cursor-dot');
    this.reticle = document.getElementById('galaxy-cursor-reticle');
    this.reticleBox = document.getElementById('galaxy-reticle-box');
    this.tag = document.getElementById('galaxy-reticle-tag');

    if (!this.layer || !this.canvas || !this.aura || !this.dot || !this.reticle || !this.reticleBox || !this.tag) {
      return;
    }

    this.finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    this.reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!this.finePointerMq.matches || this.reducedMotionMq.matches) {
      return;
    }

    this.ctx = this.canvas.getContext('2d');
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.isVisible = false;
    this.isPressed = false;
    this.mode = 'idle';
    this.particles = [];
    this.rafId = null;
    this.startTime = performance.now();
    this.lastSparkX = -999;
    this.lastSparkY = -999;

    this.targetX = this.width / 2;
    this.targetY = this.height / 2;
    this.lagX = this.targetX;
    this.lagY = this.targetY;
    this.auraX = this.targetX;
    this.auraY = this.targetY;

    this.resizeCanvas();
    this.bindEvents();
  }

  resizeCanvas() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(this.width * this.dpr));
    this.canvas.height = Math.max(1, Math.floor(this.height * this.dpr));
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    if (this.ctx) {
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resizeCanvas(), { passive: true });

    this.reducedMotionMq.addEventListener('change', (e) => {
      if (e.matches) this.deactivate();
    });
    this.finePointerMq.addEventListener('change', (e) => {
      if (!e.matches) this.deactivate();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stopLoop();
        this.hide();
      } else if (this.isVisible) {
        this.startLoop();
      }
    });

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || this.reducedMotionMq.matches || !this.finePointerMq.matches) {
        this.deactivate();
        return;
      }

      this.targetX = e.clientX;
      this.targetY = e.clientY;

      if (!this.isVisible) {
        this.lagX = this.targetX;
        this.lagY = this.targetY;
        this.auraX = this.targetX;
        this.auraY = this.targetY;
        this.show();
      }

      this.inspectTarget(e.target);
      this.reticle.classList.toggle('flip-tag-left', this.targetX > this.width - 145);

      const distMoved = Math.hypot(this.targetX - this.lastSparkX, this.targetY - this.lastSparkY);
      if (distMoved >= 6) {
        this.lastSparkX = this.targetX;
        this.lastSparkY = this.targetY;
        this.pushSpark(this.targetX, this.targetY);
      }
    }, { passive: true });

    document.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || !this.isVisible) return;
      this.isPressed = true;
      this.layer.classList.add('is-pressed');
      this.spawnBurst(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('pointerup', () => {
      if (this.isPressed) {
        this.isPressed = false;
        this.layer.classList.remove('is-pressed');
      }
    }, { passive: true });

    window.addEventListener('scroll', () => {
      if (!this.isVisible) return;
      const el = document.elementFromPoint(this.targetX, this.targetY);
      if (el) this.inspectTarget(el);
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', () => this.hide());
    window.addEventListener('blur', () => {
      this.isPressed = false;
      this.layer.classList.remove('is-pressed');
      this.hide();
    });
  }

  show() {
    this.isVisible = true;
    document.documentElement.classList.add('galaxy-cursor-active');
    this.layer.classList.add('is-visible');
    this.startLoop();
  }

  hide() {
    this.isVisible = false;
    this.layer.classList.remove('is-visible');
    this.stopLoop();
  }

  deactivate() {
    this.hide();
    document.documentElement.classList.remove('galaxy-cursor-active');
    this.particles = [];
    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
  }

  resolveLabel(el) {
    if (!el) return '';
    if (el.id === 'view-prs-btn') return '10 PRs →';
    if (el.id === 'view-work-btn') return 'PROJECTS';
    if (el.id === 'theme-toggle') return 'THEME';
    if (el.id === 'back-to-top') return 'TOP ↑';
    if (el.id === 'submit-btn') return 'SEND';
    if (el.classList.contains('pr-link-pill')) return 'VIEW PR ↗';
    if (el.classList.contains('issue-link-pill')) return 'ISSUE ↗';
    if (el.classList.contains('linked-skill-anchor')) return 'CODE / PR ↗';
    if (el.classList.contains('ach-proof-link')) return 'VERIFY ↗';
    if (el.classList.contains('contrib-repo-link')) return 'REPO ↗';
    if (el.classList.contains('radar-dot')) return 'JUMP';
    if (el.classList.contains('canvas-viewport-wrap')) return 'SCATTER ✦';
    if (el.classList.contains('project-card')) return 'PROJECT';

    const href = el.getAttribute && el.getAttribute('href');
    if (href) {
      if (href.startsWith('mailto:')) return 'EMAIL ↗';
      const txt = (el.textContent || '').toLowerCase();
      if (txt.includes('live demo')) return 'DEMO ↗';
      if (txt.includes('docs')) return 'DOCS ↗';
      if (txt.includes('repository') || txt.includes('github repo')) return 'REPO ↗';
      if (el.target === '_blank') return 'OPEN ↗';
      if (href.startsWith('#')) return 'JUMP';
    }
    return '';
  }

  inspectTarget(el) {
    if (!el || !el.closest) {
      this.setMode('idle', '');
      return;
    }

    const actionEl = el.closest(
      'a[href], button, [role="button"], .linked-skill-anchor, .radar-dot, .canvas-viewport-wrap, .project-card'
    );
    if (actionEl) {
      this.setMode('interactive', this.resolveLabel(actionEl));
      return;
    }

    const textEl = el.closest(
      'input, textarea, select, [contenteditable="true"], p, h1, h2, h3, h4, li, td, th, label, code'
    );
    if (textEl) {
      this.setMode('text', '');
      return;
    }

    this.setMode('idle', '');
  }

  setMode(mode, label) {
    this.mode = mode;
    this.layer.classList.toggle('is-interactive', mode === 'interactive');
    this.layer.classList.toggle('is-text', mode === 'text');

    if (mode === 'interactive' && label) {
      this.tag.textContent = label;
      this.layer.classList.add('is-labeled');
    } else {
      this.layer.classList.remove('is-labeled');
    }
  }

  pushSpark(x, y) {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const palette = isLight ? ['#0284c7', '#7c3aed', '#db2777'] : ['#00f5ff', '#a855f7', '#ff007f'];
    this.particles.push({
      x: x + (Math.random() - 0.5) * 6,
      y: y + (Math.random() - 0.5) * 6,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      life: 1,
      color: palette[this.particles.length % palette.length]
    });
    if (this.particles.length > 20) {
      this.particles.shift();
    }
  }

  spawnBurst(x, y) {
    const burst = document.createElement('div');
    burst.className = 'galaxy-cursor-burst';
    burst.style.left = `${x}px`;
    burst.style.top = `${y}px`;
    this.layer.appendChild(burst);
    setTimeout(() => burst.remove(), 460);
  }

  startLoop() {
    if (this.rafId !== null) return;
    const step = (now) => {
      if (!this.isVisible) {
        this.rafId = null;
        return;
      }

      this.lagX += (this.targetX - this.lagX) * 0.2;
      this.lagY += (this.targetY - this.lagY) * 0.2;
      this.auraX += (this.targetX - this.auraX) * 0.12;
      this.auraY += (this.targetY - this.auraY) * 0.12;

      this.dot.style.transform = `translate3d(${this.targetX}px, ${this.targetY}px, 0) translate(-50%, -50%)`;
      this.aura.style.transform = `translate3d(${this.auraX}px, ${this.auraY}px, 0) translate(-50%, -50%)`;
      this.reticle.style.transform = `translate3d(${this.lagX}px, ${this.lagY}px, 0) translate(-50%, -50%)`;

      this.reticle.classList.toggle('flip-tag-left', this.lagX > this.width - 145);

      const rot = this.mode === 'idle' ? Math.sin((now - this.startTime) * 0.002) * 10 : 0;
      this.reticleBox.style.transform = `rotate(${rot}deg)`;

      if (this.ctx) {
        this.ctx.clearRect(0, 0, this.width, this.height);
        if (this.particles.length) {
          this.particles = this.particles.filter(p => p.life > 0.04);
          for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life *= 0.89;
            this.ctx.globalAlpha = p.life;
            this.ctx.fillStyle = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, 2 * p.life, 0, Math.PI * 2);
            this.ctx.fill();
          }
          this.ctx.globalAlpha = 1;
        }
      }

      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}


/* ═══════════════════════════════════════════════
   11. INITIALIZATION ON DOM READY
═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Load initial data and render DOM
  if (window.PortfolioStore) {
    const data = window.PortfolioStore.get();
    renderPortfolioContent(data);
  }

  // 2. Listen for store changes to re-render in real time
  window.addEventListener('portfolioDataChanged', (e) => {
    renderPortfolioContent(e.detail);
  });

  // 3. Initialize 3D Cyber-Hologram Canvas
  new Cyber3DCanvas('hero-3d-canvas');

  // 4. Initialize Galaxy Tracer Cyber Cursor
  new GalaxyTracerCursor();
});
