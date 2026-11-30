/**
 * script.js — Clean Portfolio Interactive Logic
 * Handles theme toggle, navigation, dynamic data rendering, and contact validation.
 */

'use strict';

/* ═══════════════════════════════════════════════
   1. COLOR SCHEME / THEME TOGGLE
═══════════════════════════════════════════════ */
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const themeToggle = document.getElementById('theme-toggle');
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function getEffectiveScheme() {
  try {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch (_) {}
  return systemDarkQuery.matches ? 'dark' : 'light';
}

function applyColorScheme(schemeOrDefault) {
  const isOverride = schemeOrDefault === 'light' || schemeOrDefault === 'dark';
  if (colorSchemeMeta) {
    colorSchemeMeta.content = isOverride ? schemeOrDefault : 'light dark';
  }
  if (isOverride) {
    document.documentElement.setAttribute('data-theme', schemeOrDefault);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

try {
  applyColorScheme(localStorage.getItem('color-scheme'));
} catch (_) {
  applyColorScheme(null);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = getEffectiveScheme();
    const target = current === 'dark' ? 'light' : 'dark';
    const systemCurrent = systemDarkQuery.matches ? 'dark' : 'light';

    try {
      if (target === systemCurrent) {
        localStorage.removeItem('color-scheme');
        applyColorScheme(null);
      } else {
        localStorage.setItem('color-scheme', target);
        applyColorScheme(target);
      }
    } catch (_) {
      applyColorScheme(target);
    }
  });
}

window.addEventListener('storage', (e) => {
  if (e.key === 'color-scheme') {
    applyColorScheme(e.newValue);
  }
});


/* ═══════════════════════════════════════════════
   2. NAVIGATION, SCROLL PROGRESS & BACK TO TOP
═══════════════════════════════════════════════ */
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const progressBar = document.getElementById('scroll-progress-bar');
const backToTopBtn = document.getElementById('back-to-top');
let isTicking = false;

function updateScrollUI() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }
  if (backToTopBtn) {
    backToTopBtn.classList.toggle('visible', scrollY > 300);
  }

  let currentId = 'hero';
  sections.forEach((sec) => {
    if (scrollY >= sec.offsetTop - 160) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href) {
      link.classList.toggle('active', href.slice(1) === currentId);
    }
  });

  isTicking = false;
}

window.addEventListener('scroll', () => {
  if (!isTicking) {
    window.requestAnimationFrame(updateScrollUI);
    isTicking = true;
  }
}, { passive: true });
updateScrollUI();

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}


/* ═══════════════════════════════════════════════
   3. MOBILE NAVIGATION MENU
═══════════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');
const navbarEl = document.getElementById('navbar');

if (hamburger && navLinksEl) {
  const closeMenu = () => {
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinksEl.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (navbarEl && !navbarEl.contains(e.target) && navLinksEl.classList.contains('open')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinksEl.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });
}


/* ═══════════════════════════════════════════════
   4. DYNAMIC CONTENT RENDERING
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

function safeUrl(url, fallback = '#') {
  if (!url) return fallback;
  const trimmed = String(url).trim();
  if (/^(https?:\/\/|mailto:|#)/i.test(trimmed)) return escapeHtml(trimmed);
  return fallback;
}

function renderPortfolioContent(data) {
  if (!data) return;

  // Profile / Hero
  const heroNameEl = document.getElementById('hero-name');
  if (heroNameEl && data.profile.name) heroNameEl.textContent = data.profile.name;

  const heroRoleEl = document.getElementById('hero-role-prefix');
  if (heroRoleEl && data.profile.role) heroRoleEl.textContent = data.profile.role;

  const heroBadgeEl = document.getElementById('hero-badge-text');
  if (heroBadgeEl && data.profile.badge) heroBadgeEl.textContent = data.profile.badge;

  const typedEl = document.getElementById('typed-text');
  if (typedEl && data.profile.typedWords && data.profile.typedWords.length) {
    typedEl.textContent = data.profile.typedWords[0];
  }

  const heroTaglineEl = document.getElementById('hero-tagline');
  if (heroTaglineEl && data.profile.tagline) {
    heroTaglineEl.innerHTML = data.profile.tagline;
  }

  if (data.profile.heroStats) {
    const sProjects = document.getElementById('stat-projects');
    const sPrs = document.getElementById('stat-prs');
    const sRepos = document.getElementById('stat-repos');
    if (sProjects && data.profile.heroStats.projects != null) sProjects.textContent = data.profile.heroStats.projects;
    if (sPrs && data.profile.heroStats.prs != null) sPrs.textContent = data.profile.heroStats.prs;
    if (sRepos && data.profile.heroStats.repos != null) sRepos.textContent = data.profile.heroStats.repos;
  }

  if (data.profile.name) {
    const initials = data.profile.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const navInitials = document.getElementById('nav-initials');
    if (navInitials) navInitials.textContent = initials;
  }

  // About
  const aboutIntroEl = document.getElementById('about-intro');
  const aboutBio1El = document.getElementById('about-bio-1');
  const aboutBio2El = document.getElementById('about-bio-2');
  if (aboutIntroEl && data.about.intro) aboutIntroEl.innerHTML = data.about.intro;
  if (aboutBio1El && data.about.bio1) aboutBio1El.innerHTML = data.about.bio1;
  if (aboutBio2El && data.about.bio2) aboutBio2El.innerHTML = data.about.bio2;

  // Skills
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid && data.skills && data.skills.length) {
    skillsGrid.innerHTML = data.skills.map((cat, i) => `
      <article class="skill-category" id="skill-cat-${i}">
        <div class="skill-category-header">
          <h3>${escapeHtml(cat.category)}</h3>
        </div>
        <ul class="linked-skill-list" role="list">
          ${(cat.items || []).map(item => `
            <li class="linked-skill-item">
              <a href="${safeUrl(item.url, 'https://github.com/Aryan1371')}" target="_blank" rel="noopener noreferrer" class="linked-skill-anchor">
                <span class="linked-skill-main">
                  <span class="linked-skill-name">${escapeHtml(item.name)}</span>
                  <span class="linked-skill-evidence">${escapeHtml(item.evidence || 'View Code / PR')}</span>
                </span>
                <span class="linked-skill-arrow" aria-hidden="true">Code ↗</span>
              </a>
            </li>
          `).join('')}
        </ul>
      </article>
    `).join('');
  }

  // Contributions
  if (data.contributionsRepo) {
    const repoNameEl = document.getElementById('contrib-repo-name');
    const repoDescEl = document.getElementById('contrib-repo-desc');
    const allPrsBtn = document.getElementById('contrib-all-prs-btn');
    const forkBtn = document.getElementById('contrib-fork-btn');
    if (repoNameEl) {
      repoNameEl.textContent = `${data.contributionsRepo.name} ↗`;
      repoNameEl.setAttribute('href', data.contributionsRepo.url);
    }
    if (repoDescEl && data.contributionsRepo.description) repoDescEl.textContent = data.contributionsRepo.description;
    if (allPrsBtn && data.contributionsRepo.allPrsUrl) allPrsBtn.setAttribute('href', data.contributionsRepo.allPrsUrl);
    if (forkBtn && data.contributionsRepo.forkUrl) forkBtn.setAttribute('href', data.contributionsRepo.forkUrl);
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
            <div class="pr-pill-row">
              <a href="${safeUrl(pr.prUrl)}" target="_blank" rel="noopener noreferrer" class="pr-link-pill">PR #${escapeHtml(pr.prNumber)} ↗</a>
              <a href="${safeUrl(pr.issueUrl)}" target="_blank" rel="noopener noreferrer" class="issue-link-pill">Issue #${escapeHtml(pr.issueNumber)} ↗</a>
            </div>
            <span class="pr-title-sub">${escapeHtml(pr.title)}</span>
          </div>
        </td>
        <td data-label="Code Modifications">${escapeHtml(pr.modifications)}</td>
        <td data-label="Technical Rationale">${escapeHtml(pr.rationale)}</td>
      </tr>
    `).join('');
  }

  // Projects
  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid && data.projects && data.projects.length) {
    projectsGrid.innerHTML = data.projects.map((proj, idx) => {
      const hasDemo = proj.demoLink && proj.demoLink !== '#';
      const hasDocs = proj.docsLink && proj.docsLink !== '#';
      const repoSlug = (proj.codeLink || '').replace(/^https?:\/\/github\.com\//, '');
      return `
        <article class="project-card" id="${escapeHtml(proj.id || 'proj-' + idx)}">
          <div class="project-header-meta">
            <span class="project-repo-slug">${escapeHtml(repoSlug || 'Aryan1371')}</span>
            <span class="project-number">${String(idx + 1).padStart(2, '0')}</span>
          </div>
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          ${proj.subtitle ? `<p class="project-subtitle">${escapeHtml(proj.subtitle)}</p>` : ''}
          <div class="project-tags">
            ${(proj.tags || []).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>
          <dl class="project-rubric-dl">
            ${proj.problem ? `<div><dt>Problem</dt><dd>${escapeHtml(proj.problem)}</dd></div>` : ''}
            ${proj.architecture ? `<div><dt>Architecture</dt><dd>${escapeHtml(proj.architecture)}</dd></div>` : ''}
            ${proj.contribution ? `<div><dt>Contribution</dt><dd>${escapeHtml(proj.contribution)}</dd></div>` : ''}
          </dl>
          <footer class="project-links">
            <a href="${safeUrl(proj.codeLink)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">Repository ↗</a>
            ${hasDemo ? `<a href="${safeUrl(proj.demoLink)}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ''}
            ${hasDocs ? `<a href="${safeUrl(proj.docsLink)}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">Docs / Entry ↗</a>` : ''}
          </footer>
        </article>
      `;
    }).join('');
  }

  // Education & Achievements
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

  // Contact & Social
  if (data.contact) {
    const emailVal = document.getElementById('contact-email-val');
    const locVal = document.getElementById('contact-location-val');
    const emailLink = document.getElementById('email-link');
    const socialEmail = document.getElementById('social-email');
    if (emailVal) emailVal.textContent = data.contact.email;
    if (locVal) locVal.textContent = data.contact.location;
    if (emailLink) emailLink.setAttribute('href', `mailto:${data.contact.email}`);
    if (socialEmail) {
      socialEmail.setAttribute('href', `mailto:${data.contact.email}`);
      socialEmail.textContent = data.contact.email;
    }
  }

  if (data.social) {
    const gh = document.getElementById('social-github');
    const ghContact = document.getElementById('github-contact-link');
    const ghVal = document.getElementById('contact-github-val');
    const li = document.getElementById('social-linkedin');
    const liContact = document.getElementById('linkedin-contact-link');

    if (data.social.github) {
      if (gh) gh.setAttribute('href', data.social.github);
      if (ghContact) ghContact.setAttribute('href', data.social.github);
      if (ghVal) ghVal.textContent = data.social.github.replace(/^https?:\/\//, '');
    }
    if (data.social.linkedin) {
      if (li) li.setAttribute('href', data.social.linkedin);
      if (liContact) liContact.setAttribute('href', data.social.linkedin);
    }
  }

  const footerCopy = document.getElementById('footer-copy');
  if (footerCopy && data.profile.name) {
    footerCopy.textContent = `© ${new Date().getFullYear()} ${data.profile.name} (Aryan1371).`;
  }
}


/* ═══════════════════════════════════════════════
   5. CONTACT FORM VALIDATION
═══════════════════════════════════════════════ */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

if (contactForm && formSuccess && submitBtn) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      formSuccess.textContent = '⚠ Please fill in your name, email, and message.';
      formSuccess.style.color = 'var(--progress-fg)';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formSuccess.textContent = '⚠ Please enter a valid email address.';
      formSuccess.style.color = 'var(--progress-fg)';
      return;
    }

    const mailSubject = encodeURIComponent(subject || `Portfolio Contact from ${name}`);
    const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:a1371rya@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    formSuccess.style.color = 'var(--verified-fg)';
    formSuccess.textContent = '✓ Opening your email client to send message to a1371rya@gmail.com.';
    contactForm.reset();
  });
}


/* ═══════════════════════════════════════════════
   6. INITIALIZATION
═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  if (window.PortfolioStore) {
    renderPortfolioContent(window.PortfolioStore.get());
  }
});
