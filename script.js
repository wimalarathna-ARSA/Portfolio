const SKILLS_DATA = [
  {
    title: "Languages",
    tone: "amber",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    items: ["Java", "JavaScript", "Python", "C/C++", "Kotlin", "PHP", "R", "SQL"]
  },
  {
    title: "Frontend",
    tone: "rose",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path></svg>`,
    items: ["React.js", "React Native", "HTML5", "CSS3", "Tailwind CSS"]
  },
  {
    title: "Backend",
    tone: "violet",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"></rect><rect x="2" y="14" width="20" height="8" rx="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
    items: ["Node.js", "Express.js", "Flask"]
  },
  {
    title: "Databases",
    tone: "emerald",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    items: ["MongoDB", "MySQL", "SQL Server", "Firebase"]
  },
  {
    title: "ML / Data",
    tone: "cyan",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>`,
    items: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"]
  },
  {
    title: "Cloud / DevOps",
    tone: "indigo",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`,
    items: ["Docker", "Kubernetes", "GitHub Actions", "Azure Container Registry", "Microservices"]
  },
  {
    title: "APIs & Docs",
    tone: "amber",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,
    items: ["REST APIs", "Swagger / OpenAPI"]
  },
  {
    title: "Auth & Security",
    tone: "rose",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
    items: ["JWT", "Google OAuth", "Azure AD / MSAL", "OTP"]
  },
  {
    title: "Tools",
    tone: "cyan",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
    items: ["VS Code", "Eclipse", "Android Studio", "Figma", "Postman", "Git", "GitHub", "Jupyter Notebook", "Docker", "Flask", "R Studio"]
  },
  {
    title: "Soft Skills",
    tone: "emerald",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
    items: ["Project Management", "Software Design", "Teamwork", "Time Management", "Problem-solving", "Effective Communication", "Critical Thinking"]
  }
];

const PROJECTS_DATA = [
  {
    title: "Sentinel AIOps – AIOps-Based SRE Command Center",
    badge: "Final-Year Research",
    year: "2026",
    mode: "Group",
    categories: ["ai", "fullstack"],
    featured: true,
    summary:
      "Predicts memory leaks and CPU spikes in microservice systems. Developed the Queue-Aware CPU Spike Analyzer (arrival rate, throughput, backlog, Queue Pressure Index) with dynamic baselines and cascading-failure (Patient Zero) analysis, giving ~25–30 s early warning before latency collapse.",
    highlight:
      "Research Results: Memory predictor mean F1 0.857 & ROC-AUC 0.906 across 5 projects; CPU predictor anticipated 71.88% of failures with ~9.74 min average advance warning.",
    tech: ["Python", "FastAPI", "Scikit-learn", "Random Forest", "React", "Docker", "REST APIs", "Queueing Theory"]
  },
  {
    title: "Smart Solar Microgrid Trading Platform",
    year: "2026",
    mode: "Group",
    categories: ["fullstack", "mobile"],
    featured: true,
    summary:
      "Android and web platform connecting solar Prosumers with microgrid stations: GPS station discovery, battery-slot reservations, QR-code energy-transfer verification, role-based dashboards, JWT/BCrypt/email-OTP security, SQLite offline support, and IIS deployment.",
    tech: ["C#", "ASP.NET Core Web API (.NET 11)", "React 19", "Java", "MongoDB Atlas", "SQLite", "Bootstrap 5", "JWT", "Google Maps API", "OSMDroid", "ZXing", "IIS"]
  },
  {
    title: "Smart Queue Management System",
    year: "2026",
    mode: "Group",
    categories: ["fullstack"],
    featured: true,
    summary:
      "Cloud-native microservices platform featuring an API Gateway, User/Queue/Token/Notification services, CI/CD pipelines, and comprehensive Swagger documentation.",
    tech: ["Python", "Flask", "MongoDB", "Docker", "GitHub Actions", "Azure Container Registry", "REST APIs", "Microservices", "Swagger/OpenAPI"]
  },
  {
    title: "FIFA Player Position Prediction System",
    year: "2026",
    mode: "Group",
    categories: ["ai"],
    featured: false,
    summary:
      "ML system predicting football positions (Attacker/Midfielder/Defender) from ~19,000 FIFA 22 records. Compared Decision Tree, Random Forest, KNN, and Logistic Regression with SMOTE oversampling.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"]
  },
  {
    title: "SmartBudget AI",
    year: "2026",
    mode: "Group",
    categories: ["ai", "fullstack"],
    featured: true,
    summary:
      "AI-powered expense management using a multi-agent architecture (CrewAI) for automated categorisation, statistical analysis, and real-time web dashboard visualisation.",
    tech: ["Python", "CrewAI", "LangChain", "Ollama (LLM)", "SQLite", "LanceDB", "FastAPI", "HTML"]
  },
  {
    title: "Global Culture & Country Explorer",
    year: "2025",
    mode: "Individual",
    categories: ["fullstack"],
    featured: false,
    summary:
      "Interactive web app for exploring countries with a 3D globe, side-by-side comparisons, favourites, authentication, and theme customisation.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "REST Countries API", "Three.js", "Leaflet Maps", "Context API"]
  },
  {
    title: "StudyBuddy – Peer Learning Platform",
    year: "2025",
    mode: "Group",
    categories: ["mobile", "ai"],
    featured: false,
    summary:
      "Cross-platform mobile app for collaborative learning with AI assistance, real-time database, file sharing, QR codes, and progress tracking.",
    tech: ["React Native", "Expo", "Firebase (Auth, Firestore, Storage)", "Gemini AI"]
  },
  {
    title: "CleanPath – Smart Waste Management System",
    year: "2025",
    mode: "Group",
    categories: ["fullstack", "mobile"],
    featured: false,
    summary:
      "Full-stack waste management platform with real-time bin monitoring, scheduling, collector mobile app, discount codes, PDF reports, and role-based dashboards.",
    tech: ["MERN", "React Native (Expo)", "Tailwind CSS", "Chart.js", "jsPDF"]
  },
  {
    title: "Food Delivery Management System",
    year: "2025",
    mode: "Group",
    categories: ["fullstack"],
    featured: false,
    summary:
      "Scalable microservices food delivery platform with role-based auth (customer/restaurant/delivery/admin), cart, order tracking, and notifications.",
    tech: ["MERN", "Docker", "Kubernetes"]
  },
  {
    title: "Lifestyle Management System",
    year: "2024",
    mode: "Group",
    categories: ["fullstack"],
    featured: false,
    summary:
      "Full-stack productivity app with reminders, notifications, and task scheduling.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"]
  },
  {
    title: "Task Management Mobile Application",
    year: "2024",
    mode: "Individual",
    categories: ["mobile"],
    featured: false,
    summary:
      "Android mobile app for task management with local persistence.",
    tech: ["Kotlin", "SharedPreferences"]
  },
  {
    title: "Quiz Mobile Application",
    year: "2024",
    mode: "Individual",
    categories: ["mobile"],
    featured: false,
    summary:
      "Android quiz application built with Kotlin.",
    tech: ["Kotlin"]
  },
  {
    title: "Online Medicine / Drug Ordering System",
    year: "2023",
    mode: "Group",
    categories: ["fullstack"],
    featured: false,
    summary:
      "Online platform streamlining medicine and drug ordering for users.",
    tech: ["Java", "HTML5", "CSS", "JavaScript", "MySQL"]
  }
];

let activeFilter = "all";
let searchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileNav();
  initRoleRotator();
  initPortraitTilt();
  initSpotlightCards();
  renderSkills();
  renderProjects();
  initProjectFilters();
  initProjectModal();
  initCopyButtons();
  initContactForm();
  initScrollProgressAndSpy();
  document.getElementById("currentYear").textContent = new Date().getFullYear();
});

function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  toggleBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

function initMobileNav() {
  const btn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("navLinks");
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });

  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
}

function initRoleRotator() {
  const el = document.getElementById("roleRotator");
  if (!el) return;
  const roles = [
    "Full-Stack Engineer",
    "AIOps & ML Researcher",
    "Cloud Microservices Builder",
    "Mobile App Developer"
  ];
  let idx = 0;

  setInterval(() => {
    el.style.opacity = "0";
    setTimeout(() => {
      idx = (idx + 1) % roles.length;
      el.textContent = roles[idx];
      el.style.opacity = "1";
    }, 220);
  }, 2800);
}

function initPortraitTilt() {
  const stage = document.getElementById("portraitStage");
  if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const card = stage.querySelector(".profile-card");
  if (!card) return;

  stage.addEventListener("mousemove", (e) => {
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });

  stage.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

function initSpotlightCards() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".spotlight-card, .project-card, .skill-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = SKILLS_DATA.map(
    (group) => `
      <article class="card spotlight-card skill-card reveal" data-tone="${escapeHtml(group.tone || "amber")}">
        <div class="skill-card-head">
          <div class="skill-icon" aria-hidden="true">${group.icon}</div>
          <h3>${escapeHtml(group.title)}</h3>
        </div>
        <div class="skill-pills">
          ${group.items
            .map(
              (item) =>
                `<button type="button" class="skill-pill" data-skill="${escapeHtml(item)}" title="Filter projects using ${escapeHtml(item)}">${escapeHtml(item)}</button>`
            )
            .join("")}
        </div>
      </article>
    `
  ).join("");

  grid.addEventListener("click", (e) => {
    const pill = e.target.closest(".skill-pill");
    if (!pill) return;
    const skill = pill.dataset.skill;
    const searchInput = document.getElementById("projectSearch");
    const filterAllBtn = document.querySelector('.filter-btn[data-filter="all"]');

    // Normalize common aliases so clicking React.js or Node.js finds MERN/React projects too
    const queryTerm = skill === "React.js" ? "React" : skill === "Node.js" || skill === "Express.js" ? "Node" : skill;
    activeFilter = "all";
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    if (filterAllBtn) filterAllBtn.classList.add("active");

    searchQuery = queryTerm;
    searchInput.value = queryTerm;
    renderProjects();

    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    showToast(`Filtering projects by "${skill}"`);
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const emptyMsg = document.getElementById("projectsEmpty");

  const filtered = PROJECTS_DATA.filter((project) => {
    const matchesCategory =
      activeFilter === "all" ||
      (activeFilter === "individual"
        ? project.mode.toLowerCase() === "individual"
        : project.categories.includes(activeFilter));

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.summary.toLowerCase().includes(q) ||
      project.tech.some((t) => t.toLowerCase().includes(q)) ||
      (q === "node" && project.tech.some((t) => t.toLowerCase().includes("mern")));

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyMsg.classList.remove("hidden");
    return;
  }

  const categoryLabelMap = {
    ai: "AI & ML",
    fullstack: "Full-Stack",
    mobile: "Mobile"
  };

  emptyMsg.classList.add("hidden");
  grid.innerHTML = filtered
    .map((project) => {
      const originalIdx = PROJECTS_DATA.indexOf(project);
      const previewTech = project.tech.slice(0, 5);
      const remaining = project.tech.length - previewTech.length;
      const catPills = project.categories
        .map((cat) => `<span class="pill pill-cat pill-${escapeHtml(cat)}">${escapeHtml(categoryLabelMap[cat] || cat)}</span>`)
        .join("");

      return `
        <article class="card spotlight-card project-card ${project.featured ? "featured" : ""}" data-project-index="${originalIdx}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(project.title)}">
          <div>
            <div class="project-top">
              <span class="project-year">${escapeHtml(project.year)} &middot; ${escapeHtml(project.mode)}</span>
              <div class="project-badges">
                ${project.badge ? `<span class="pill pill-accent">${escapeHtml(project.badge)}</span>` : catPills}
              </div>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-desc">${escapeHtml(project.summary)}</p>
            ${project.highlight ? `<div class="project-metric-highlight">${escapeHtml(project.highlight)}</div>` : ""}
          </div>

          <div class="project-foot">
            <div class="tech-tags">
              ${previewTech.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
              ${remaining > 0 ? `<span>+${remaining} more</span>` : ""}
            </div>
            <span class="project-more">View full stack &amp; details &rarr;</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("projectSearch");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });
}

function initProjectModal() {
  const grid = document.getElementById("projectsGrid");
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  const doneBtn = document.getElementById("modalDone");
  const titleEl = document.getElementById("modalTitle");
  const metaEl = document.getElementById("modalMeta");
  const descEl = document.getElementById("modalDesc");
  const highlightsEl = document.getElementById("modalHighlights");
  const techEl = document.getElementById("modalTech");

  const openModal = (project) => {
    titleEl.textContent = project.title;
    descEl.textContent = project.summary;

    const badges = [
      `<span class="pill">${escapeHtml(project.year)}</span>`,
      `<span class="pill">${escapeHtml(project.mode)} Project</span>`
    ];
    if (project.badge) {
      badges.unshift(`<span class="pill pill-accent">${escapeHtml(project.badge)}</span>`);
    }
    metaEl.innerHTML = badges.join("");

    if (project.highlight) {
      highlightsEl.textContent = project.highlight;
      highlightsEl.classList.remove("hidden");
    } else {
      highlightsEl.classList.add("hidden");
    }

    techEl.innerHTML = project.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join("");
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  };

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    const project = PROJECTS_DATA[Number(card.dataset.projectIndex)];
    if (project) openModal(project);
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".project-card");
    if (!card) return;
    e.preventDefault();
    const project = PROJECTS_DATA[Number(card.dataset.projectIndex)];
    if (project) openModal(project);
  });

  closeBtn.addEventListener("click", closeModal);
  doneBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast("Unable to copy automatically — please select and copy.");
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("messageSubject").value.trim();
    const message = document.getElementById("messageBody").value.trim();

    feedback.classList.remove("error");

    if (!name || !email || !subject || !message) {
      feedback.textContent = "Please complete all fields before sending.";
      feedback.classList.add("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.classList.add("error");
      return;
    }

    const mailtoBody = `Hi Sammani,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
    const mailtoUrl = `mailto:wimalarathnasammani@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

    window.location.href = mailtoUrl;
    feedback.textContent = "Opening your email client with the pre-filled message...";
    showToast("Email draft ready!");
  });
}

function initScrollProgressAndSpy() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealItems.forEach((el) => observer.observe(el));

  const progressEl = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressEl && docHeight > 0) {
      progressEl.style.width = `${Math.min(100, (window.scrollY / docHeight) * 100)}%`;
    }

    let current = "";
    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        current = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
