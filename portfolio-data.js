/**
 * portfolio-data.js — Dynamic Portfolio Content Store for Aryan Raj
 * Grounded in verified GitHub repositories (Aryan1371) and S&AI-Projects PRs.
 */

'use strict';

const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: "Aryan Raj",
    role: "CS & AI Undergraduate ·",
    badge: "B.Tech CS & AI (1st Year) · Open for Internships",
    statusText: "SYSTEM: ONLINE // GITHUB: ARYAN1371",
    typedWords: [
      "Full-Stack Builder",
      "AI & LLM Systems Developer",
      "Open-Source Contributor",
      "Playwright QA Engineer"
    ],
    tagline: "1st-year <strong>B.Tech CS &amp; AI</strong> student at <strong>Newton School of Technology (ADYPU)</strong> building AI security platforms, LLM visualizers, and verified open-source browser test suites.",
    heroStats: {
      projects: 4,
      prs: 10,
      repos: 8
    }
  },
  about: {
    avatarInitials: "AR",
    yearsBadge: "1st Yr",
    badgeSubtext: "B.Tech<br/>CS &amp; AI",
    intro: "I am <strong>Aryan Raj</strong>, a first-year undergraduate pursuing a <strong>B.Tech in Computer Science &amp; Artificial Intelligence</strong> at <strong>Newton School of Technology, Ajeenkya DY Patil University (ADYPU), Pune</strong> (Enrollment <code>E26B07F0733</code>, Batch Turing).",
    bio1: "My technical focus spans <em>full-stack web development</em> (React, TypeScript, FastAPI), <em>interactive LLM tooling</em> (tokenizers, self-attention mechanics, and 3D embedding spaces), and <em>automated browser testing</em> with Playwright and WCAG accessibility standards.",
    bio2: "I have built four public technical repositories on GitHub—including a bilingual anti-fraud platform and a real-time Groq LLM lab—and submitted ten open-source pull requests to <code>S-AI-Projects/css-examples</code>. My objective is to secure Software Engineering or AI/ML Engineering internships where I can contribute to production systems and reliable developer infrastructure.",
    highlights: [
      { icon: "🛡️", title: "Full-Stack & AI Systems", desc: "FastAPI + React platforms, OCR pipelines, and Groq LPU inference labs" },
      { icon: "🧪", title: "Open-Source Quality & A11y", desc: "10 Playwright E2E, WCAG keyboard/motion, and XSS prevention PRs" },
      { icon: "🎯", title: "Target Roles", desc: "Software Engineering Intern & AI/ML Engineering Intern" }
    ]
  },
  skills: [
    {
      category: "Languages",
      icon: "💻",
      items: [
        {
          name: "Python",
          evidence: "TrustShield-Ai FastAPI Backend",
          url: "https://github.com/Aryan1371/TrustShield-Ai/blob/main/backend/main.py"
        },
        {
          name: "TypeScript",
          evidence: "topic-tree-tracker App Architecture",
          url: "https://github.com/Aryan1371/topic-tree-tracker/blob/main/src/App.tsx"
        },
        {
          name: "JavaScript (ES6+)",
          evidence: "llm-playground & Playwright Tests",
          url: "https://github.com/Aryan1371/llm-playground/blob/main/src/App.jsx"
        },
        {
          name: "HTML5 & Semantic Landmarks",
          evidence: "PR #97 — Skip-link & <main> Landmark",
          url: "https://github.com/S-AI-Projects/css-examples/pull/97"
        },
        {
          name: "CSS3 (@supports, Media Queries)",
          evidence: "PR #100 & PR #92 — Fallbacks & Layout",
          url: "https://github.com/S-AI-Projects/css-examples/pull/100"
        }
      ]
    },
    {
      category: "Frontend & Visualization",
      icon: "⚡",
      items: [
        {
          name: "React 18 & Vite",
          evidence: "llm-playground & TrustShield-Ai UI",
          url: "https://github.com/Aryan1371/llm-playground/blob/main/package.json"
        },
        {
          name: "Tailwind CSS",
          evidence: "topic-tree-tracker Styling",
          url: "https://github.com/Aryan1371/topic-tree-tracker/blob/main/tailwind.config.js"
        },
        {
          name: "React Flow (@xyflow/react) & Dagre",
          evidence: "topic-tree-tracker Interactive Graph",
          url: "https://github.com/Aryan1371/topic-tree-tracker/blob/main/package.json"
        },
        {
          name: "Three.js (3D WebGL)",
          evidence: "llm-playground 3D Vector Space",
          url: "https://github.com/Aryan1371/llm-playground"
        },
        {
          name: "Plotly.js & Recharts",
          evidence: "NeuroParse 3D PCA & TrustShield Charts",
          url: "https://github.com/Aryan1371/tokeniser/blob/main/index.html"
        }
      ]
    },
    {
      category: "Backend, AI & Browser",
      icon: "🧠",
      items: [
        {
          name: "FastAPI & Uvicorn",
          evidence: "TrustShield-Ai REST API Routes",
          url: "https://github.com/Aryan1371/TrustShield-Ai/blob/main/backend/main.py"
        },
        {
          name: "SQLAlchemy, PyJWT & Bcrypt",
          evidence: "TrustShield-Ai Auth & Persistence",
          url: "https://github.com/Aryan1371/TrustShield-Ai/blob/main/requirements.txt"
        },
        {
          name: "Groq LPU & SSE Streaming",
          evidence: "llm-playground Live Inference Lab",
          url: "https://github.com/Aryan1371/llm-playground"
        },
        {
          name: "PyTesseract OCR, Pillow & ReportLab",
          evidence: "TrustShield-Ai Screenshot Scan & PDF",
          url: "https://github.com/Aryan1371/TrustShield-Ai/blob/main/requirements.txt"
        },
        {
          name: "Chrome Extensions (Manifest V3)",
          evidence: "TrustShield-Ai Active-Tab URL Shield",
          url: "https://github.com/Aryan1371/TrustShield-Ai/blob/main/browser-extension/manifest.json"
        }
      ]
    },
    {
      category: "Testing, Accessibility & Tooling",
      icon: "🧪",
      items: [
        {
          name: "Playwright Browser Testing",
          evidence: "PR #99 — Regression Detection Suite",
          url: "https://github.com/S-AI-Projects/css-examples/pull/99"
        },
        {
          name: "WCAG Keyboard & Motion A11y",
          evidence: "PR #91 & PR #97 — Focus & Reduced Motion",
          url: "https://github.com/S-AI-Projects/css-examples/pull/91"
        },
        {
          name: "XSS Prevention & Safe DOM",
          evidence: "PR #98 — textContent Sanitization Test",
          url: "https://github.com/S-AI-Projects/css-examples/pull/98"
        },
        {
          name: "Idempotent JS & CLS Prevention",
          evidence: "PR #94 & PR #95 — Init Guards & Dimensions",
          url: "https://github.com/S-AI-Projects/css-examples/pull/94"
        },
        {
          name: "Git, GitHub PRs & Vercel",
          evidence: "10 PRs on S-AI-Projects & Vercel Configs",
          url: "https://github.com/S-AI-Projects/css-examples/pulls?q=is%3Apr+author%3AAryan1371"
        }
      ]
    }
  ],
  contributionsRepo: {
    name: "S-AI-Projects/css-examples",
    url: "https://github.com/S-AI-Projects/css-examples",
    forkUrl: "https://github.com/Aryan1371/css-examples",
    allPrsUrl: "https://github.com/S-AI-Projects/css-examples/pulls?q=is%3Apr+author%3AAryan1371",
    description: "Code examples that accompany the MDN CSS documentation — 10 pull requests submitted on Nov 23, 2026 (Tasks R56-T041 through R56-T050)."
  },
  contributions: [
    {
      taskId: "R56-T041",
      issueNumber: 41,
      prNumber: 91,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/91",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/41",
      title: "Verify keyboard use: shapes/overview",
      modifications: "Added :focus-visible outlines to shapes/overview/box.html; authored Playwright test tests/course/r56-t041.mjs verifying Tab navigation, focus-visible styles, and Enter/Space activation; added shapes/overview/README.md and evidence in work/R56-T041/.",
      rationale: "Guarantees keyboard-only users receive high-contrast focus indicators and can operate interactive shape controls without a pointer."
    },
    {
      taskId: "R56-T042",
      issueNumber: 42,
      prNumber: 92,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/92",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/42",
      title: "Protect the layout at two widths: learn/media-queries",
      modifications: "Wrapped content in a semantic <main> landmark, added overflow-wrap: break-word and responsive margins in learn/media-queries/or.html; built tests/course/r56-t042.mjs asserting zero horizontal overflow at 360×800 and 1280×800; added README.md and work/R56-T042/.",
      rationale: "Prevents horizontal scrollbars and word clipping across mobile and desktop viewports while enforcing landmark structure."
    },
    {
      taskId: "R56-T043",
      issueNumber: 43,
      prNumber: 93,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/93",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/43",
      title: "Exercise empty/error display: learn/backgrounds-borders",
      modifications: "Added fallback background-color: #e2e8f0 to learn/backgrounds-borders/size.html; created tests/course/r56-t043.mjs intercepting image requests to simulate asset failure and assert fallback visibility with zero console/page errors; added README.md and work/R56-T043/.",
      rationale: "Ensures legible visual fallback and error-free rendering when external background image assets fail to load."
    },
    {
      taskId: "R56-T044",
      issueNumber: 44,
      prNumber: 94,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/94",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/44",
      title: "Check repeat initialization: multicol/basics",
      modifications: "Wrapped setup code in an idempotent initDemo() guarded by window.__demo_initialized in multicol/basics/column-count.html; wrote tests/course/r56-t044.mjs asserting repeated initialization leaves DOM state identical; added README.md and work/R56-T044/.",
      rationale: "Eliminates duplicate event bindings and state corruption if initialization scripts run multiple times."
    },
    {
      taskId: "R56-T045",
      issueNumber: 45,
      prNumber: 95,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/95",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/45",
      title: "Make browser tests deterministic: learn/writing-modes",
      modifications: "Added explicit width=\"60\" height=\"57\" attributes to <img> in learn/writing-modes/float.html; authored tests/course/r56-t045.mjs comparing bounding boxes across two fresh browser contexts; added README.md and work/R56-T045/.",
      rationale: "Reserves intrinsic image dimensions prior to decode to eliminate Cumulative Layout Shift (CLS) and make E2E geometry assertions deterministic."
    },
    {
      taskId: "R56-T046",
      issueNumber: 46,
      prNumber: 96,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/96",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/46",
      title: "Publish a tested walkthrough: editable-samples/css",
      modifications: "Created Playwright walkthrough test tests/course/r56-t046.mjs exercising the CodeMirror CSS editor in editable-samples/pages/font/index.html; added editable-samples/css/README.md and captured walkthrough screenshots in work/R56-T046/.",
      rationale: "Reproducibly documents and verifies interactive live-editor workflows so contributors can validate behavior automatically."
    },
    {
      taskId: "R56-T047",
      issueNumber: 47,
      prNumber: 97,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/97",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/47",
      title: "Respect motion and focus preferences: learn/inspecting",
      modifications: "Added a skip-to-content link, <main> landmark, :focus-visible outlines, @media (prefers-reduced-motion: reduce), overflow-x: auto, and max-width: 100% in learn/inspecting/inspecting.html; added tests/course/r56-t047.mjs, README.md, and work/R56-T047/.",
      rationale: "Supports OS reduced-motion preferences, keyboard focus visibility, and mobile reflow at 360px width."
    },
    {
      taskId: "R56-T048",
      issueNumber: 48,
      prNumber: 98,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/98",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/48",
      title: "Keep fixture text as text: tools/box-shadow-generator",
      modifications: "Added tools/box-shadow-generator/text-companion.html rendering input via safe .textContent; created tests/course/r56-t048.mjs verifying XSS payloads render as inert text on both pages; added README.md and work/R56-T048/.",
      rationale: "Prevents DOM-based XSS vulnerabilities by enforcing .textContent instead of HTML-parsing sinks for untrusted text."
    },
    {
      taskId: "R56-T049",
      issueNumber: 49,
      prNumber: 99,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/99",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/49",
      title: "Catch a plausible UI regression: learn/writing-modes",
      modifications: "Built tests/course/r56-t049.mjs capturing baseline inline-start float layout, injecting float: none !important in a temporary test fixture to confirm failure detection, verifying Reset restoration, and asserting zero source mutation; added README.md and work/R56-T049/.",
      rationale: "Validates test sensitivity by proving the Playwright suite detects genuine CSS layout regressions without mutating repository fixtures."
    },
    {
      taskId: "R56-T050",
      issueNumber: 50,
      prNumber: 100,
      prUrl: "https://github.com/S-AI-Projects/css-examples/pull/100",
      issueUrl: "https://github.com/S-AI-Projects/css-examples/issues/50",
      title: "Handle an unsupported browser feature: learn/backgrounds-borders",
      modifications: "Added @supports not (background-size: cover) fallback styling (#cbd5e1 + ::after notice) and updated interactive textarea in learn/backgrounds-borders/size.html; wrote tests/course/r56-t050.mjs testing both paths and Reset; added README.md and work/R56-T050/.",
      rationale: "Applies progressive enhancement via CSS feature queries so browsers lacking a property still render a clear, styled fallback."
    }
  ],
  projects: [
    {
      id: "proj-trustshield",
      number: "01",
      title: "TrustShield AI",
      subtitle: "Full-Stack Cybersecurity & Anti-Fraud Platform",
      problem: "Everyday internet users face SMS/WhatsApp phishing, fraudulent UPI/payment screenshots, and viral misinformation without explainable, bilingual verification tools.",
      architecture: "React 18 + Vite + Tailwind CSS + Recharts frontend paired with a modular FastAPI + SQLAlchemy backend (12 route modules, PyTesseract + Pillow OCR, ReportLab PDF audit export, PyJWT/Bcrypt auth) and a Chrome Manifest V3 extension (browser-extension/) for active-tab URL scanning.",
      contribution: "Solo Full-Stack Developer — designed and implemented the FastAPI threat engine, bilingual (English/Hindi) UI, OCR pipeline, PDF report generator, admin moderation center, and Manifest V3 extension.",
      tags: ["Python", "FastAPI", "React 18", "PyTesseract", "ReportLab", "Chrome MV3"],
      image: "project1.jpg",
      demoLink: "",
      codeLink: "https://github.com/Aryan1371/TrustShield-Ai",
      docsLink: "https://github.com/Aryan1371/TrustShield-Ai#readme"
    },
    {
      id: "proj-llm-playground",
      number: "02",
      title: "Groq LLM Studio & Architecture Lab",
      subtitle: "Real-Time Inference & Transformer Mechanics Visualizer",
      problem: "Understanding how LLMs stream tokens, split subwords, project embeddings, and compute multi-head self-attention is difficult using black-box chat interfaces alone.",
      architecture: "Client-side React 18 + Vite + Tailwind CSS single-page lab integrating Groq Cloud REST & SSE streaming inference (with live tokens/sec telemetry & hyperparameter controls), an interactive BPE tokenizer lab, a Three.js 3D vector space explorer, and a SVG Bézier self-attention visualizer.",
      contribution: "Solo Developer — built the SSE streaming client, BPE vocabulary slider, Three.js 3D semantic projection canvas, and interactive Q/K softmax attention visualizer.",
      tags: ["JavaScript", "React 18", "Vite", "Three.js", "Tailwind CSS", "Groq API"],
      image: "project2.jpg",
      demoLink: "",
      codeLink: "https://github.com/Aryan1371/llm-playground",
      docsLink: "https://github.com/Aryan1371/llm-playground#readme"
    },
    {
      id: "proj-topic-tree",
      number: "03",
      title: "Topic Tree Tracker",
      subtitle: "Interactive Syllabus Graph & Study Workflow App",
      problem: "Linear checklists fail to represent prerequisite dependencies across technical syllabi, making progress tracking and revision scheduling fragmented.",
      architecture: "TypeScript + React 18 application powered by @xyflow/react and Dagre directed-graph auto-layout, featuring custom TopicNode/BranchEdge renderers, syllabus & quiz generators, study planner, focus timer, and URL-hash tree sharing (cloudSync.ts) configured for Vercel.",
      contribution: "Solo Developer — architected the TypeScript state/context layer, Dagre graph layout engine, study activity hooks, focus timer, and share-link serialization.",
      tags: ["TypeScript", "React 18", "React Flow", "Dagre", "Tailwind CSS", "Vite"],
      image: "project3.jpg",
      demoLink: "",
      codeLink: "https://github.com/Aryan1371/topic-tree-tracker",
      docsLink: "https://github.com/Aryan1371/topic-tree-tracker/blob/main/src/App.tsx"
    },
    {
      id: "proj-tokeniser",
      number: "04",
      title: "NeuroParse Studio (Tokeniser)",
      subtitle: "Browser-Native LLM Tokenizer & 3D PCA Latent Explorer",
      problem: "Students learning NLP need an instant, zero-install way to inspect how subword tokenization strategies affect token IDs, UTF-8 byte streams, and embedding geometry.",
      architecture: "Self-contained HTML5/CSS3/ES6+ application implementing greedy WordPiece, BPE simulation, character-level tokenization, an N-gram next-token probability simulator, 64D character trigram vectors, and custom Power-Iteration PCA projected onto a Plotly.js 3D WebGL scatter plot.",
      contribution: "Solo Developer — implemented the multi-strategy tokenizer engines, UTF-8 hex inspector, 64D-to-3D PCA math pipeline, and deployed live on GitHub Pages.",
      tags: ["HTML5", "CSS3", "JavaScript ES6+", "Plotly.js 3D", "PCA", "GitHub Pages"],
      image: "project4.jpg",
      demoLink: "https://aryan1371.github.io/tokeniser/",
      codeLink: "https://github.com/Aryan1371/tokeniser",
      docsLink: "https://github.com/Aryan1371/tokeniser#readme"
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science & Artificial Intelligence",
      institution: "Newton School of Technology, Ajeenkya DY Patil University (ADYPU), Pune",
      period: "2026 – Expected May 2030 (1st Year)",
      details: "Batch: Turing · Lab Batch: Lambda · Enrollment ID: E26B07F0733"
    },
    {
      degree: "Senior Secondary (Class XII)",
      institution: "Higher Secondary Board",
      period: "Completed (Passed)",
      details: "Completed Class 12 prior to enrolling in B.Tech CS & AI."
    }
  ],
  achievements: [
    {
      title: "10 Open-Source Pull Requests — S&AI-Projects / css-examples",
      issuer: "S-AI-Projects (MDN CSS Examples)",
      date: "Nov 23, 2026",
      status: "Verified",
      proofLabel: "Verify on GitHub PRs ↗",
      proofUrl: "https://github.com/S-AI-Projects/css-examples/pulls?q=is%3Apr+author%3AAryan1371",
      description: "Authored 10 Playwright E2E, WCAG accessibility, XSS sanitization, and progressive-enhancement PRs (#91–#100) resolving Issues #41–#50."
    },
    {
      title: "NeuroParse Studio Live Deployment",
      issuer: "GitHub Pages (Aryan1371/tokeniser)",
      date: "Nov 18, 2026",
      status: "Verified",
      proofLabel: "Open Live App ↗",
      proofUrl: "https://aryan1371.github.io/tokeniser/",
      description: "Published an interactive browser-native LLM tokenizer and 64D-to-3D PCA latent space visualizer with zero backend dependencies."
    },
    {
      title: "Introduction to Generative AI",
      issuer: "Google Cloud Skills Boost",
      date: "Nov 2026 — In Progress",
      status: "In Progress (Course Link)",
      proofLabel: "Course Page ↗",
      proofUrl: "https://www.cloudskillsboost.google/course_templates/536",
      description: "Course track covering Generative AI fundamentals and LLM foundations; personal completion badge verification link to be linked upon completion."
    },
    {
      title: "ChatGPT Prompt Engineering for Developers",
      issuer: "DeepLearning.AI",
      date: "Nov 2026 — In Progress",
      status: "In Progress (Course Link)",
      proofLabel: "Course Page ↗",
      proofUrl: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/",
      description: "Short technical course on structured prompting, iterative prompt design, and LLM application workflows; certificate link to be updated upon completion."
    }
  ],
  contact: {
    email: "a1371rya@gmail.com",
    location: "Pune, India (NST · ADYPU)",
    status: "1st Year CS & AI Student · Open to Internships"
  },
  social: {
    github: "https://github.com/Aryan1371",
    linkedin: "https://www.linkedin.com"
  }
};

const STORAGE_KEY = 'portfolio_custom_data_v3';

// Clear any stale cached data so the source-code version always loads fresh
try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}

const PortfolioStore = {
  get() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile || {}) },
          about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about || {}) },
          skills: parsed.skills && parsed.skills.length ? parsed.skills : DEFAULT_PORTFOLIO_DATA.skills,
          contributionsRepo: { ...DEFAULT_PORTFOLIO_DATA.contributionsRepo, ...(parsed.contributionsRepo || {}) },
          contributions: parsed.contributions && parsed.contributions.length ? parsed.contributions : DEFAULT_PORTFOLIO_DATA.contributions,
          projects: parsed.projects && parsed.projects.length ? parsed.projects : DEFAULT_PORTFOLIO_DATA.projects,
          education: parsed.education && parsed.education.length ? parsed.education : DEFAULT_PORTFOLIO_DATA.education,
          achievements: parsed.achievements && parsed.achievements.length ? parsed.achievements : DEFAULT_PORTFOLIO_DATA.achievements,
          contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
          social: { ...DEFAULT_PORTFOLIO_DATA.social, ...(parsed.social || {}) }
        };
      }
    } catch (e) {
      console.warn('Failed to load portfolio data from storage, using defaults', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
  },

  set(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      window.dispatchEvent(new CustomEvent('portfolioDataChanged', { detail: data }));
      return true;
    } catch (e) {
      console.error('Failed to save portfolio data to storage', e);
      return false;
    }
  },

  reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      const data = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
      window.dispatchEvent(new CustomEvent('portfolioDataChanged', { detail: data }));
      return data;
    } catch (e) {
      console.error('Failed to reset portfolio data', e);
      return DEFAULT_PORTFOLIO_DATA;
    }
  },

  exportJSON() {
    const data = this.get();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aryan-raj-portfolio-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && (parsed.profile || parsed.projects)) {
        this.set(parsed);
        return { success: true };
      }
      return { success: false, error: "Invalid portfolio data format" };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }
};

window.PortfolioStore = PortfolioStore;
window.DEFAULT_PORTFOLIO_DATA = DEFAULT_PORTFOLIO_DATA;
