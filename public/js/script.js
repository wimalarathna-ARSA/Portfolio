/* =========================
   Pastel Luxe Portfolio JS
   ========================= */

const PROJECTS = [
    {
        title: "Sentinel AIOps",
        subtitle: "AIOps-Based SRE Command Center",
        badge: "Research 2026",
        year: "2026",
        mode: "Group",
        categories: ["ai", "fullstack"],
        tone: "pink",
        githubUrl: "https://github.com/Chamisew/R26-SE-021.git",
        summary: "Predicts memory leaks and CPU spikes in microservice systems. Developed the Queue-Aware CPU Spike Analyzer (arrival rate, throughput, backlog, Queue Pressure Index) with dynamic baselines and cascading-failure (Patient Zero) analysis, giving ~25–30 s early warning before latency collapse.",
        highlight: "Research results: memory predictor mean F1 0.857 and ROC-AUC 0.906 across five projects; CPU predictor anticipated 71.88% of failure events with ~9.74 min average advance warning.",
        tech: ["Python", "FastAPI", "Scikit-learn", "Random Forest", "React", "Docker", "REST APIs", "Queueing Theory"]
    },
    {
        title: "Smart Solar Microgrid",
        subtitle: "Energy Trading Platform",
        badge: "Group 2026",
        year: "2026",
        mode: "Group",
        categories: ["fullstack", "mobile"],
        tone: "purple",
        githubUrl: "https://github.com/wimalarathna-ARSA/SE4040-SmartSolar-Microgrid.git",
        summary: "Android and web platform connecting solar Prosumers with microgrid stations: GPS station discovery, battery-slot reservations, QR-code energy-transfer verification, role-based dashboards, JWT/BCrypt/email-OTP security, SQLite offline support, and IIS deployment.",
        tech: ["C#", "ASP.NET Core (.NET 11)", "React 19", "Java", "MongoDB Atlas", "SQLite", "Bootstrap 5", "JWT", "Google Maps API", "OSMDroid", "ZXing", "IIS"]
    },
    {
        title: "Smart Queue Management",
        subtitle: "Cloud-Native Microservices",
        badge: "Group 2026",
        year: "2026",
        mode: "Group",
        categories: ["fullstack"],
        tone: "mint",
        githubUrl: "https://github.com/Chamisew/Cloud-Microservices-Assignment-2026.git",
        summary: "Cloud-native microservices platform with API Gateway, User/Queue/Token/Notification services, CI/CD pipelines, and comprehensive Swagger documentation.",
        tech: ["Python", "Flask", "MongoDB", "Docker", "GitHub Actions", "Azure Container Registry", "REST APIs", "Microservices", "Swagger/OpenAPI"]
    },
    {
        title: "FIFA Position Prediction",
        subtitle: "ML Player Position Classifier",
        badge: "AI/ML 2026",
        year: "2026",
        mode: "Group",
        categories: ["ai"],
        tone: "pink",
        githubUrl: "https://github.com/Chamisew/ML_Assignment.git",
        summary: "ML system predicting football positions (Attacker/Midfielder/Defender) from ~19,000 FIFA 22 records. Compared Decision Tree, Random Forest, KNN, and Logistic Regression with SMOTE oversampling.",
        tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"]
    },
    {
        title: "SmartBudget AI",
        subtitle: "Multi-Agent Expense Manager",
        badge: "AI 2026",
        year: "2026",
        mode: "Group",
        categories: ["ai", "fullstack"],
        tone: "peach",
        githubUrl: "https://github.com/Chamisew/CTSE-Assignment2-Smartbudget-ai.git",
        summary: "AI-powered expense management using a multi-agent architecture (CrewAI) for automated categorisation, statistical analysis, and real-time web dashboard visualisation.",
        tech: ["Python", "CrewAI", "LangChain", "Ollama (LLM)", "SQLite", "LanceDB", "FastAPI", "HTML"]
    },
    {
        title: "Global Culture Explorer",
        subtitle: "Interactive 3D Country Explorer",
        badge: "Individual 2025",
        year: "2025",
        mode: "Individual",
        categories: ["fullstack"],
        tone: "purple",
        githubUrl: "https://github.com/wimalarathna-ARSA/AF02.git",
        summary: "Interactive web app for exploring countries with a 3D globe, side-by-side comparisons, favourites, authentication, and theme customisation.",
        tech: ["React.js", "Tailwind CSS", "Framer Motion", "REST Countries API", "Three.js", "Leaflet Maps", "Context API"]
    },
    {
        title: "StudyBuddy",
        subtitle: "Peer Learning Mobile Platform",
        badge: "Mobile 2025",
        year: "2025",
        mode: "Group",
        categories: ["mobile", "ai"],
        tone: "pink",
        githubUrl: "https://github.com/Chamisew/StudyBuddy.git",
        summary: "Cross-platform mobile app for collaborative learning with AI assistance, real-time database, file sharing, QR codes, and progress tracking.",
        tech: ["React Native", "Expo", "Firebase (Auth, Firestore, Storage)", "Gemini AI"]
    },
    {
        title: "CleanPath",
        subtitle: "Smart Waste Management System",
        badge: "Group 2025",
        year: "2025",
        mode: "Group",
        categories: ["fullstack", "mobile"],
        tone: "mint",
        githubUrl: "https://github.com/Chamisew/wasteManagement.git",
        summary: "Full-stack waste management platform with real-time bin monitoring, scheduling, collector mobile app, discount codes, PDF reports, and role-based dashboards.",
        tech: ["MERN", "React Native (Expo)", "Tailwind CSS", "Chart.js", "jsPDF"]
    },
    {
        title: "Food Delivery Management",
        subtitle: "Microservices Delivery Platform",
        badge: "Group 2025",
        year: "2025",
        mode: "Group",
        categories: ["fullstack"],
        tone: "purple",
        githubUrl: "https://github.com/Chamisew/DS.git",
        summary: "Scalable microservices food delivery platform with role-based auth (customer/restaurant/delivery/admin), cart, order tracking, and notifications.",
        tech: ["MERN", "Docker", "Kubernetes"]
    },
    {
        title: "Lifestyle Management",
        subtitle: "Full-Stack Productivity App",
        badge: "Group 2024",
        year: "2024",
        mode: "Group",
        categories: ["fullstack"],
        tone: "pink",
        githubUrl: "https://github.com/DulakshanaMalith/ITP-Lifestyle-Planner.git",
        summary: "Full-stack productivity app with reminders, notifications, and task scheduling.",
        tech: ["MongoDB", "Express.js", "React.js", "Node.js"]
    },
    {
        title: "Task Manager Mobile",
        subtitle: "Android Productivity App",
        badge: "Individual 2024",
        year: "2024",
        mode: "Individual",
        categories: ["mobile"],
        tone: "purple",
        githubUrl: "https://github.com/wimalarathna-ARSA/TaskApp.git",
        summary: "Android mobile app for task management with local persistence.",
        tech: ["Kotlin", "SharedPreferences"]
    },
    {
        title: "Quiz Mobile Application",
        subtitle: "Android Quiz App",
        badge: "Individual 2024",
        year: "2024",
        mode: "Individual",
        categories: ["mobile"],
        tone: "mint",
        githubUrl: "https://github.com/wimalarathna-ARSA/QuizeMobileApp.git",
        summary: "Android quiz application built with Kotlin.",
        tech: ["Kotlin"]
    },
    {
        title: "Online Medicine Order",
        subtitle: "Drug Ordering System",
        badge: "Group 2023",
        year: "2023",
        mode: "Group",
        categories: ["fullstack"],
        tone: "peach",
        githubUrl: "https://github.com/dhananjithakshi/oop-Project.git",
        summary: "Online platform streamlining medicine and drug ordering for users.",
        tech: ["Java", "HTML5", "CSS", "JavaScript", "MySQL"]
    }
];

const TONE_MAP = {
    pink: {
        border: "border-pink-100 hover:border-pink-300",
        badge: "bg-pink-50 text-accent-pink border-pink-200",
        pill: "bg-pink-100/80 text-accent-pink",
        titleHover: "group-hover:text-accent-pink",
        cta: "text-accent-pink"
    },
    purple: {
        border: "border-purple-100 hover:border-purple-300",
        badge: "bg-purple-50 text-accent-purple border-purple-200",
        pill: "bg-purple-100/80 text-accent-purple",
        titleHover: "group-hover:text-accent-purple",
        cta: "text-accent-purple"
    },
    mint: {
        border: "border-emerald-100 hover:border-emerald-300",
        badge: "bg-emerald-50 text-accent-mint border-emerald-200",
        pill: "bg-emerald-100/80 text-accent-mint",
        titleHover: "group-hover:text-accent-mint",
        cta: "text-accent-mint"
    },
    peach: {
        border: "border-amber-100 hover:border-amber-300",
        badge: "bg-amber-50 text-accent-peach border-amber-200",
        pill: "bg-amber-100/80 text-accent-peach",
        titleHover: "group-hover:text-accent-peach",
        cta: "text-accent-peach"
    }
};

let activeFilter = "all";
let searchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initLandingAnimations();
    renderProjects();
    initProjectFilters();
    initProjectModal();
    initCopyButtons();
    initContactForm();
    initScrollFeatures();
    initScrollReveals();
});

function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;

    btn.addEventListener("click", () => {
        const isHidden = menu.classList.toggle("hidden");
        btn.setAttribute("aria-expanded", String(!isHidden));
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.classList.add("hidden");
            btn.setAttribute("aria-expanded", "false");
        });
    });
}

function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const empty = document.getElementById("projects-empty");
    if (!grid) return;

    const filtered = PROJECTS.filter((project) => {
        const matchesCat =
            activeFilter === "all" ||
            (activeFilter === "individual"
                ? project.mode.toLowerCase() === "individual"
                : project.categories.includes(activeFilter));

        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
            !q ||
            project.title.toLowerCase().includes(q) ||
            project.subtitle.toLowerCase().includes(q) ||
            project.summary.toLowerCase().includes(q) ||
            project.tech.some((t) => t.toLowerCase().includes(q));

        return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = "";
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = filtered
        .map((project) => {
            const idx = PROJECTS.indexOf(project);
            const t = TONE_MAP[project.tone] || TONE_MAP.pink;
            const visibleTech = project.tech.slice(0, 4);
            const extraCount = project.tech.length - visibleTech.length;

            return `
                <article class="portfolio-card relative flex flex-col justify-between bg-white p-7 rounded-3xl border ${t.border} shadow-sm hover:shadow-xl hover:-translate-y-1.5 group cursor-pointer" data-project-index="${idx}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(project.title)}">
                    <div>
                        <div class="flex items-start justify-between gap-3 mb-3">
                            <div>
                                <h3 class="font-display text-xl font-bold text-slate-900 ${t.titleHover} transition-colors">${escapeHtml(project.title)}</h3>
                                <p class="text-xs text-slate-500 mt-0.5">${escapeHtml(project.subtitle)} &middot; ${escapeHtml(project.mode)}</p>
                            </div>
                            <span class="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full border ${t.badge}">${escapeHtml(project.badge)}</span>
                        </div>

                        <div class="flex flex-wrap gap-1.5 mb-4">
                            ${visibleTech.map((tech) => `<span class="project-pill ${t.pill}">${escapeHtml(tech)}</span>`).join("")}
                            ${extraCount > 0 ? `<span class="project-pill bg-slate-100 text-slate-600">+${extraCount}</span>` : ""}
                        </div>

                        <p class="text-slate-600 text-sm leading-relaxed mb-5 line-clamp-3">
                            ${escapeHtml(project.summary)}
                        </p>
                    </div>

                    <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span class="${t.cta} text-xs font-bold inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                            See details <i class="fas fa-arrow-right"></i>
                        </span>
                        <span class="text-[11px] font-mono text-slate-400">${escapeHtml(project.year)}</span>
                    </div>
                </article>
            `;
        })
        .join("");
}

function initProjectFilters() {
    const buttons = document.querySelectorAll(".filter-pill");
    const searchInput = document.getElementById("project-search");

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilter = btn.dataset.filter;
            renderProjects();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            renderProjects();
        });
    }
}

function initProjectModal() {
    const grid = document.getElementById("projects-grid");
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close");
    const doneBtn = document.getElementById("modal-done");
    const badgesEl = document.getElementById("modal-badges");
    const titleEl = document.getElementById("modal-title");
    const subEl = document.getElementById("modal-subtitle");
    const descEl = document.getElementById("modal-desc");
    const highlightEl = document.getElementById("modal-highlight");
    const techEl = document.getElementById("modal-tech");
    const githubLinkEl = document.getElementById("modal-github");

    if (!grid || !modal) return;

    const openModal = (project) => {
        const t = TONE_MAP[project.tone] || TONE_MAP.pink;
        badgesEl.innerHTML = `
            <span class="text-xs font-bold px-3 py-1 rounded-full border ${t.badge}">${escapeHtml(project.badge)}</span>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">${escapeHtml(project.mode)} Project</span>
        `;
        titleEl.textContent = project.title;
        subEl.textContent = `${project.subtitle} · ${project.year}`;
        descEl.textContent = project.summary;

        if (project.highlight) {
            highlightEl.textContent = project.highlight;
            highlightEl.classList.remove("hidden");
        } else {
            highlightEl.classList.add("hidden");
        }

        techEl.innerHTML = project.tech
            .map((tech) => `<span class="project-pill ${t.pill}">${escapeHtml(tech)}</span>`)
            .join("");
        githubLinkEl.href = project.githubUrl;

        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    };

    const closeModal = () => {
        modal.classList.add("hidden");
        document.body.style.overflow = "";
    };

    grid.addEventListener("click", (e) => {
        const card = e.target.closest("[data-project-index]");
        if (!card) return;
        const project = PROJECTS[Number(card.dataset.projectIndex)];
        if (project) openModal(project);
    });

    grid.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const card = e.target.closest("[data-project-index]");
        if (!card) return;
        e.preventDefault();
        const project = PROJECTS[Number(card.dataset.projectIndex)];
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
            const val = btn.dataset.copy;
            try {
                await navigator.clipboard.writeText(val);
                showToast(`Copied: ${val}`);
            } catch {
                showToast("Copy unavailable — please select and copy manually.");
            }
        });
    });
}

function initContactForm() {
    const form = document.getElementById("contact-form");
    const submitBtn = document.getElementById("contact-submit");
    const successMsg = document.getElementById("form-success");
    const errorBox = document.getElementById("form-error");
    const errorText = document.getElementById("form-error-text");
    if (!form || !submitBtn) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const honey = document.getElementById("contact-honey")?.value || "";
        if (honey) return;

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value.trim();
        const message = document.getElementById("contact-message").value.trim();

        if (successMsg) successMsg.style.display = "none";
        if (errorBox) errorBox.classList.add("hidden");

        if (!name || !email || !subject || !message) {
            showToast("Please fill in all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast("Please enter a valid email address.");
            return;
        }

        if (window.location.protocol === "file:") {
            if (errorText) {
                errorText.textContent = "Run with `npm start` (http://localhost:3000) or deploy on Vercel so the Node.js email API can send messages.";
            }
            if (errorBox) errorBox.classList.remove("hidden");
            showToast("Start the Node server (`npm start`) to send emails.");
            return;
        }

        const originalBtnHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin ml-1.5"></i>';

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({ name, email, subject, message, _honey: honey })
            });

            const result = await response.json().catch(() => ({}));
            if (!response.ok || !result.ok) {
                throw new Error(result.error || "Unable to send message right now. Please try again.");
            }

            form.reset();
            console.log("[SUCCESS] Message sent directly to Sammani's email:", result);
            if (successMsg) {
                successMsg.style.display = "block";
                setTimeout(() => {
                    successMsg.style.display = "none";
                }, 7000);
            }
            showToast("Message sent directly to Sammani's email!");
        } catch (err) {
            if (errorText) {
                errorText.textContent = err.message || "Unable to send message right now. Please try again.";
            }
            if (errorBox) errorBox.classList.remove("hidden");
            showToast("Failed to send message.");
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
        }
    });
}

function initScrollFeatures() {
    const progressEl = document.getElementById("scroll-progress");
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const onScroll = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (progressEl && docHeight > 0) {
            progressEl.style.width = `${Math.min(100, (window.scrollY / docHeight) * 100)}%`;
        }

        let current = "hero";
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

/* =========================
   Landing & Float Animations
   ========================= */

function initLandingAnimations() {
    // Hero title staggered entrance
    const heroLines = document.querySelectorAll("#hero h1 span, #hero p, #hero .inline-flex, #hero .grid > div > div:last-child");
    const staggerItems = [
        "#hero .inline-flex",
        "#hero h1",
        "#hero p",
        "#hero .grid.grid-cols-3",
        "#hero .flex.flex-wrap"
    ];

    staggerItems.forEach((selector, index) => {
        const el = document.querySelector(selector);
        if (el) {
            el.style.opacity = "0";
            el.style.transform = "translateY(30px)";
            el.style.transition = `all 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.15}s`;
            el.classList.add("landing-fade");

            setTimeout(() => {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }, index * 150 + 100);
        }
    });

    // Floating background orbs already have Tailwind animate classes;
    // ensure they keep floating gently
    const orbs = document.querySelectorAll("div[class*='animate-float'], div[class*='animate-pulse-soft']");
    orbs.forEach((orb) => {
        orb.classList.add("float-pulse");
    });
}

function initScrollReveals() {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
}

/* =========================
   Project Card Stagger
   ========================= */

const originalRenderProjects = renderProjects;
renderProjects = function () {
    originalRenderProjects.call(this);

    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const cards = grid.querySelectorAll(".portfolio-card");
    cards.forEach((card, index) => {
        card.classList.add("project-entrance");
        card.style.animationDelay = `${index * 0.08}s`;
    });
};


/* =========================
   Back to Top Button
   ========================= */

function initBackToTop() {
    const btn = document.getElementById("footer-back-to-top");
    if (!btn) return;

    const toggleBtn = () => {
        if (window.scrollY > 300) {
            btn.classList.add("visible");
        } else {
            btn.classList.remove("visible");
        }
    };

    window.addEventListener("scroll", toggleBtn, { passive: true });
    toggleBtn();

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* =========================
   Back to Top Button
   ========================= */

function initBackToTop() {
    const btn = document.getElementById("footer-back-to-top");
    if (!btn) return;

    const toggleBtn = () => {
        if (window.scrollY > 300) {
            btn.classList.add("visible");
        } else {
            btn.classList.remove("visible");
        }
    };

    window.addEventListener("scroll", toggleBtn, { passive: true });
    toggleBtn();

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

let toastTimer;
function showToast(msg) {    const toast = document.getElementById("toast-banner");
    if (!toast) return;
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
