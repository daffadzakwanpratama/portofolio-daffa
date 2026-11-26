// --- SAFE LOCALSTORAGE WRAPPER ---
const SafeStorage = {
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("localStorage.getItem blocked or inaccessible. Using memory fallback.", e);
      return this._memoryStore[key] || null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("localStorage.setItem blocked or inaccessible. Using memory fallback.", e);
      this._memoryStore[key] = String(value);
    }
  },
  _memoryStore: {}
};

// APP STATE MANAGER
const AppState = {
  data: null,

  init() {
    const localData = SafeStorage.getItem("daffa_portfolio_data");
    if (localData) {
      try {
        this.data = JSON.parse(localData);
        if (this.data && this.data.profile && this.data.profile.name === "Daffa Ardiansyah") {
          this.resetToDefault();
        }
        if (this.data && this.data.profile && window.defaultPortfolioData && window.defaultPortfolioData.profile) {
          let updated = false;
          if (this.data.profile.web3formsKey === undefined) {
            this.data.profile.web3formsKey = window.defaultPortfolioData.profile.web3formsKey;
            updated = true;
          }
          if (this.data.profile.experienceYears === undefined) {
            this.data.profile.experienceYears = window.defaultPortfolioData.profile.experienceYears;
            updated = true;
          }
          if (this.data.projectCategories === undefined) {
            this.data.projectCategories = window.defaultPortfolioData.projectCategories || ["Frontend", "Backend", "Fullstack"];
            updated = true;
          }
          if (updated) {
            this.save();
          }
        }
      } catch (e) {
        console.error("Error parsing portfolio data, resetting to default:", e);
        this.resetToDefault();
      }
    } else {
      this.resetToDefault();
    }

    if (!SafeStorage.getItem("daffa_portfolio_messages")) {
      SafeStorage.setItem("daffa_portfolio_messages", JSON.stringify([]));
    }
  },

  resetToDefault() {
    if (window.defaultPortfolioData) {
      this.data = JSON.parse(JSON.stringify(window.defaultPortfolioData));
      this.save();
    } else {
      console.error("Default portfolio data not found!");
    }
  },

  save() {
    SafeStorage.setItem("daffa_portfolio_data", JSON.stringify(this.data));
  },

  getData() {
    return this.data;
  }
};

let skillsRevealed = false;
let revealObserver = null;

// --- PIXEL ART SVG BUILDERS (LIGHTWEIGHT INLINE ARTWORK) ---
function getSkillPixelArtSVG(category) {
  const cat = (category || "").toLowerCase();
  if (cat.includes("front")) {
    // Paintbrush + Paint Can (Design/Frontend)
    return `
      <svg viewBox="0 0 32 24" width="56" height="42" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="17" y="7" width="10" height="14" fill="#9a8fd1" stroke="#16122c" stroke-width="1.5"/>
        <rect x="17" y="7" width="10" height="4" fill="#564799"/>
        <rect x="19" y="10" width="2" height="6" fill="#2ec4b6"/>
        <rect x="4" y="16" width="6" height="4" fill="#f97a2d" stroke="#16122c" stroke-width="1.2"/>
        <polygon points="8,16 14,5 17,7 11,17" fill="#d97724" stroke="#16122c" stroke-width="1.2"/>
      </svg>
    `;
  }
  if (cat.includes("back")) {
    // Bold Pixel </> Brackets (Develop/Backend)
    return `
      <svg viewBox="0 0 36 24" width="62" height="42" shape-rendering="crispEdges" aria-hidden="true">
        <polygon points="10,4 3,12 10,20 13,17 8,12 13,7" fill="#2ec4b6" stroke="#16122c" stroke-width="1.4"/>
        <polygon points="19,4 22,4 17,20 14,20" fill="#f97a2d" stroke="#16122c" stroke-width="1.2"/>
        <polygon points="26,4 33,12 26,20 23,17 28,12 23,7" fill="#2ec4b6" stroke="#16122c" stroke-width="1.4"/>
      </svg>
    `;
  }
  if (cat.includes("data")) {
    // Pixel Server / Disk Stack (Database)
    return `
      <svg viewBox="0 0 32 24" width="56" height="42" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="6" y="3" width="20" height="6" fill="#564799" stroke="#16122c" stroke-width="1.4"/>
        <rect x="6" y="10" width="20" height="6" fill="#2ec4b6" stroke="#16122c" stroke-width="1.4"/>
        <rect x="6" y="17" width="20" height="5" fill="#f5b841" stroke="#16122c" stroke-width="1.4"/>
        <rect x="9" y="5" width="3" height="2" fill="#f5eedc"/>
        <rect x="9" y="12" width="3" height="2" fill="#16122c"/>
      </svg>
    `;
  }
  // Speedometer Gauge (DevOps / Optimize)
  return `
    <svg viewBox="0 0 36 24" width="60" height="42" shape-rendering="crispEdges" aria-hidden="true">
      <path d="M5 20 A13 13 0 0 1 31 20 Z" fill="#16122c"/>
      <path d="M8 18 A10 10 0 0 1 28 18" fill="none" stroke="#f5eedc" stroke-width="2.5"/>
      <line x1="18" y1="19" x2="25" y2="10" stroke="#f97a2d" stroke-width="2.4"/>
      <rect x="16" y="17" width="4" height="3" fill="#f5b841"/>
    </svg>
  `;
}

function buildRetroProjectSceneSVG(title, category, idx = 0) {
  const shortTitle = (title || "PROJECT").toUpperCase().slice(0, 14);
  const catLabel = (category || "WEB").toUpperCase();
  const variant = idx % 3;

  if (variant === 0) {
    // Scene 1: Space Cadet Starfield + Rocket
    return `
      <svg viewBox="0 0 240 150" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">
        <rect width="240" height="150" fill="#120e29"/>
        <rect x="0" y="0" width="240" height="16" fill="#1f1a46"/>
        <rect x="18" y="28" width="3" height="3" fill="#f5eedc"/>
        <rect x="206" y="34" width="3" height="3" fill="#2ec4b6"/>
        <rect x="44" y="112" width="3" height="3" fill="#f5b841"/>
        <rect x="194" y="106" width="4" height="4" fill="#f5eedc"/>
        <text x="120" y="54" text-anchor="middle" fill="#f97a2d" font-family="Silkscreen, monospace" font-size="16" font-weight="700">${shortTitle}</text>
        <text x="120" y="72" text-anchor="middle" fill="#2ec4b6" font-family="Space Mono, monospace" font-size="9" font-weight="700">${catLabel}</text>
        <!-- Pixel Rocket -->
        <polygon points="86,112 142,88 152,96 96,120" fill="#d7d2f2" stroke="#16122c" stroke-width="2"/>
        <polygon points="142,88 158,86 152,96" fill="#f97a2d"/>
        <rect x="74" y="114" width="14" height="6" fill="#f5b841"/>
      </svg>
    `;
  }
  if (variant === 1) {
    // Scene 2: Sunset Motel / Synth Horizon
    return `
      <svg viewBox="0 0 240 150" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">
        <rect width="240" height="150" fill="#d9a07e"/>
        <rect x="0" y="88" width="240" height="62" fill="#2a2159"/>
        <rect x="0" y="72" width="240" height="16" fill="#f27d3b"/>
        <rect x="42" y="24" width="116" height="38" fill="#4f3e96" stroke="#16122c" stroke-width="3"/>
        <text x="100" y="42" text-anchor="middle" fill="#f5eedc" font-family="Silkscreen, monospace" font-size="11" font-weight="700">${shortTitle}</text>
        <text x="100" y="55" text-anchor="middle" fill="#2ec4b6" font-family="Space Mono, monospace" font-size="8" font-weight="700">${catLabel}</text>
        <rect x="184" y="34" width="6" height="110" fill="#16122c"/>
        <rect x="164" y="26" width="44" height="8" fill="#16122c"/>
        <rect x="170" y="18" width="32" height="8" fill="#16122c"/>
      </svg>
    `;
  }
  // Scene 3: Byte & Co. CRT Monitor + Floppy
  return `
    <svg viewBox="0 0 240 150" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">
      <rect width="240" height="150" fill="#2f2a57"/>
      <rect x="26" y="18" width="188" height="114" fill="#d6cab0" stroke="#16122c" stroke-width="3"/>
      <rect x="38" y="28" width="164" height="90" fill="#12212e" stroke="#16122c" stroke-width="2"/>
      <text x="120" y="54" text-anchor="middle" fill="#f5b841" font-family="Silkscreen, monospace" font-size="13" font-weight="700">${shortTitle}</text>
      <text x="50" y="76" fill="#2ec4b6" font-family="Space Mono, monospace" font-size="9">&gt; ${catLabel}</text>
      <text x="50" y="92" fill="#f5eedc" font-family="Space Mono, monospace" font-size="9">&gt; READY</text>
      <rect x="156" y="72" width="28" height="28" fill="#564799" stroke="#f5eedc" stroke-width="1.5"/>
      <rect x="164" y="74" width="12" height="8" fill="#f5eedc"/>
    </svg>
  `;
}

// --- CORE FRONTEND CONTROLLER ---
document.addEventListener("DOMContentLoaded", () => {
  if (window.firebaseDb) {
    window.firebaseDb.collection("portfolio_data").doc("daffa")
      .onSnapshot((doc) => {
        if (doc.exists) {
          AppState.data = doc.data();
        } else {
          AppState.init();
        }
        renderAllSections();
      }, (error) => {
        console.error("Gagal mendengarkan database Firestore:", error);
        AppState.init();
        renderAllSections();
      });
  } else {
    AppState.init();
    renderAllSections();
  }

  setupHeaderScroll();
  setupMobileNav();
  setupScrollSpy();
  setupProjectFilters();
  setupContactForm();
  setupModalClose();
  setupSkillsAnimation();
  setupScrollReveal();
  setupThemeToggle();
  setupLightbox();
});

function renderAllSections() {
  renderProfile();
  renderSkills();
  renderProjectFilters();
  renderProjects("All");
  renderTimeline();
  setupScrollReveal();
}

// 1. RENDER PROFILE (Hero, Hello Strip, CRT Monitor, Socials)
function renderProfile() {
  const data = AppState.getData();
  const profile = data.profile;

  const heroNameEl = document.getElementById("hero-name");
  if (heroNameEl) {
    const firstName = (profile.name || "DAFFA").trim().split(" ")[0].toUpperCase();
    heroNameEl.innerText = firstName;
  }

  const heroTitleEl = document.getElementById("hero-title");
  if (heroTitleEl) {
    runTypewriter(heroTitleEl, (profile.title || "FULL STACK").toUpperCase());
  }

  const heroDescEl = document.getElementById("hero-desc") || document.getElementById("hero-bio");
  if (heroDescEl) heroDescEl.innerText = profile.bio;

  const aboutNameEl = document.getElementById("about-name");
  if (aboutNameEl) aboutNameEl.innerText = profile.name;

  const aboutTitleEl = document.getElementById("about-title");
  if (aboutTitleEl) aboutTitleEl.innerText = profile.title;

  const aboutBioEl = document.getElementById("about-bio");
  if (aboutBioEl) aboutBioEl.innerText = profile.bio;

  const emailEl = document.getElementById("detail-email");
  if (emailEl) emailEl.innerText = profile.email;

  const locationEl = document.getElementById("detail-location");
  if (locationEl) locationEl.innerText = profile.location;

  const contactEmailEl = document.getElementById("contact-link-email");
  if (contactEmailEl) {
    contactEmailEl.innerText = profile.email;
    contactEmailEl.href = `mailto:${profile.email}`;
  }

  const contactLocationEl = document.getElementById("contact-text-location");
  if (contactLocationEl) contactLocationEl.innerText = profile.location;

  const ghCool = document.getElementById("cool-link-github");
  if (ghCool && profile.github) ghCool.href = profile.github;
  const liCool = document.getElementById("cool-link-linkedin");
  if (liCool && profile.linkedin) liCool.href = profile.linkedin;
  const igCool = document.getElementById("cool-link-instagram");
  if (igCool && profile.instagram) igCool.href = profile.instagram;

  const projectCountEl = document.getElementById("stat-projects-count");
  if (projectCountEl) {
    projectCountEl.innerText = data.projects ? data.projects.length : 0;
  }

  const experienceYearsEl = document.getElementById("stat-experience-years");
  if (experienceYearsEl) {
    experienceYearsEl.innerText = profile.experienceYears || "1+";
  }

  const socialContainers = document.querySelectorAll(".social-links-target");
  socialContainers.forEach(container => {
    container.innerHTML = `
      <a href="${profile.github}" target="_blank" class="social-link" aria-label="GitHub">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
      </a>
      <a href="${profile.linkedin}" target="_blank" class="social-link" aria-label="LinkedIn">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
      </a>
      <a href="${profile.instagram}" target="_blank" class="social-link" aria-label="Instagram">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"><rect x="2" y="2" width="20" height="20" rx="0" ry="0"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
      </a>
      <a href="${profile.twitter}" target="_blank" class="social-link" aria-label="Twitter">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
      </a>
    `;
  });

  const downloadBtns = document.querySelectorAll(".download-cv-btn");
  downloadBtns.forEach(btn => {
    btn.href = profile.resumeUrl;
    if (profile.resumeUrl === "#" && !btn.dataset.cvAlertBound) {
      btn.dataset.cvAlertBound = "true";
      btn.addEventListener("click", (e) => {
        if (btn.getAttribute("href") === "#") {
          e.preventDefault();
          alert("CV belum diunggah oleh pemilik. Anda dapat mengunggahnya nanti melalui dashboard admin!");
        }
      });
    }
  });

  // Render CRT Monitor Screen Content (Avatar Image OR Classic Pixel Folder Scene)
  const avatarVisual = document.getElementById("avatar-visual");
  if (avatarVisual) {
    if (profile.avatar) {
      avatarVisual.innerHTML = `<img src="${profile.avatar}" alt="${profile.name}" class="avatar-image">`;
    } else {
      const fileSlug = (profile.name || "daffa").trim().toLowerCase().split(" ")[0] + ".html";
      avatarVisual.innerHTML = `
        <div class="crt-folder-scene">
          <svg viewBox="0 0 36 28" width="64" height="50" shape-rendering="crispEdges" aria-hidden="true">
            <rect x="2" y="4" width="12" height="4" fill="#d97724" stroke="#16122c" stroke-width="1.5"/>
            <rect x="2" y="7" width="32" height="19" fill="#f5b841" stroke="#16122c" stroke-width="1.8"/>
            <rect x="4" y="9" width="28" height="3" fill="#ffd97d"/>
          </svg>
          <span class="crt-folder-label">${fileSlug}</span>
          <svg class="crt-cursor-arrow" viewBox="0 0 14 18" width="20" height="24" shape-rendering="crispEdges" aria-hidden="true">
            <polygon points="1,1 1,15 5,11 8,17 10,16 7,10 13,10" fill="#f5eedc" stroke="#16122c" stroke-width="1.5"/>
          </svg>
        </div>
      `;
    }
  }
}

// 2. RENDER SKILLS (COMPACT 4-CARD PURPLE-HEADER ROW)
function renderSkills() {
  const data = AppState.getData();
  const skills = data.skills;
  const container = document.getElementById("skills-target");
  if (!container) return;
  container.innerHTML = "";

  if (!skills || skills.length === 0) {
    container.innerHTML = "<p style='grid-column: 1/-1; text-align: center;'>Belum ada keahlian ditambahkan.</p>";
    return;
  }

  const categories = {};
  skills.forEach(skill => {
    if (!categories[skill.category]) {
      categories[skill.category] = [];
    }
    categories[skill.category].push(skill);
  });

  Object.keys(categories).forEach((cat, idx) => {
    const catSkills = categories[cat];
    const card = document.createElement("div");
    card.className = `skill-retro-card os-window scroll-reveal stagger-${(idx % 3) + 1}`;

    let skillsHTML = "";
    catSkills.forEach(skill => {
      skillsHTML += `
        <div class="skill-item">
          <div class="skill-info">
            <span class="skill-name">${skill.name}</span>
            <span class="skill-percentage">${skill.level}%</span>
          </div>
          <div class="skill-bar-bg">
            <div class="skill-bar-fill" data-level="${skill.level}"></div>
          </div>
        </div>
      `;
    });

    card.innerHTML = `
      <div class="os-titlebar">
        <span class="os-titlebar-text">${cat.toUpperCase()}</span>
        <span class="os-ctrl" aria-hidden="true">&#9633;</span>
      </div>
      <div class="skill-retro-body">
        <div class="skill-pixel-art">
          ${getSkillPixelArtSVG(cat)}
        </div>
        <div class="skill-list">
          ${skillsHTML}
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  if (skillsRevealed) {
    animateSkillBars();
  }
}

// 3. RENDER PROJECTS (MINIMAL GALLERY CARDS MATCHING REFERENCE)
function renderProjects(filterCategory = "All") {
  const data = AppState.getData();
  const projects = data.projects;
  const grid = document.getElementById("projects-grid-target");
  if (!grid) return;
  grid.innerHTML = "";

  if (!projects || projects.length === 0) {
    grid.innerHTML = "<p style='grid-column: 1/-1; text-align: center; padding: 2rem;'>Belum ada proyek.</p>";
    return;
  }

  const filteredProjects = filterCategory === "All"
    ? projects
    : projects.filter(p => p.category.toLowerCase() === filterCategory.toLowerCase());

  if (filteredProjects.length === 0) {
    grid.innerHTML = "<p style='grid-column: 1/-1; text-align: center; padding: 2rem;'>Tidak ada proyek dalam kategori ini.</p>";
    return;
  }

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });

  sortedProjects.forEach((proj, idx) => {
    const card = document.createElement("div");
    card.className = `project-card scroll-reveal stagger-${(idx % 3) + 1}`;
    card.dataset.id = proj.id;

    let thumbnailHTML = "";
    if (proj.thumbnail) {
      thumbnailHTML = `<img src="${proj.thumbnail}" alt="${proj.title}">`;
    } else {
      thumbnailHTML = buildRetroProjectSceneSVG(proj.title, proj.category, idx);
    }

    const featuredHTML = proj.featured
      ? `<div class="project-featured-badge">&#9733; TOP</div>`
      : "";

    const statusLower = (proj.status || "").toLowerCase();
    let statusLabel = "Selesai";
    if (statusLower.includes("progress") || statusLower.includes("berlangsung") || statusLower.includes("ongoing") || statusLower.includes("dikerjakan")) {
      statusLabel = "Proses";
    }

    card.innerHTML = `
      <div class="project-thumb">
        ${thumbnailHTML}
        ${featuredHTML}
      </div>
      <div class="project-card-foot">
        <h3 class="project-card-title">${proj.title}</h3>
        <div class="project-meta-line">
          <span>${proj.category}</span>
          <span class="status-dot-label">${statusLabel}</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      openProjectModal(proj.id);
    });

    grid.appendChild(card);
  });
}

// 4. RENDER EXPERIENCES & EDUCATION TIMELINES
function renderTimeline() {
  const data = AppState.getData();

  const expTarget = document.getElementById("experience-target");
  if (expTarget) {
    expTarget.innerHTML = "";
    const experiences = data.experiences;

    if (!experiences || experiences.length === 0) {
      expTarget.innerHTML = "<p>Belum ada riwayat pengalaman.</p>";
    } else {
      experiences.forEach((exp, idx) => {
        const item = document.createElement("div");
        item.className = `timeline-item scroll-reveal stagger-${(idx % 3) + 1}`;

        const descList = exp.description.map(desc => `<li>${desc}</li>`).join("");

        item.innerHTML = `
          <div class="timeline-period">${exp.period}</div>
          <h3 class="timeline-title">${exp.role}</h3>
          <div class="timeline-subtitle">${exp.company} &bull; ${exp.type}</div>
          <div class="timeline-desc">
            <ul>${descList}</ul>
          </div>
        `;
        expTarget.appendChild(item);
      });
    }
  }

  const eduTarget = document.getElementById("education-target");
  if (eduTarget) {
    eduTarget.innerHTML = "";
    const educations = data.educations;

    if (!educations || educations.length === 0) {
      eduTarget.innerHTML = "<p>Belum ada riwayat pendidikan.</p>";
    } else {
      educations.forEach((edu, idx) => {
        const item = document.createElement("div");
        item.className = `timeline-item scroll-reveal stagger-${(idx % 3) + 1}`;

        item.innerHTML = `
          <div class="timeline-period">${edu.period}</div>
          <h3 class="timeline-title">${edu.degree}</h3>
          <div class="timeline-subtitle">${edu.institution}</div>
          <div class="timeline-desc">
            <p>${edu.description}</p>
          </div>
        `;
        eduTarget.appendChild(item);
      });
    }
  }
}

// --- UTILITY INTERACTIONS ---

// 1. Header shadow on scroll (passive)
function setupHeaderScroll() {
  const header = document.getElementById("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }, { passive: true });
}

// 2. Mobile navbar toggle
function setupMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!navToggle || !navMenu) return;

  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

// 3. ScrollSpy (rAF throttled + passive)
function setupScrollSpy() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");
  const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-height")) || 66;
  let lastClickTime = 0;
  let currentActiveId = "hero";
  let ticking = false;

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href").substring(1);
      lastClickTime = Date.now();
      currentActiveId = targetId;

      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  const updateActiveNav = () => {
    ticking = false;
    if (Date.now() - lastClickTime < 800) return;

    const scrollPosition = window.scrollY || document.documentElement.scrollTop;
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top + scrollPosition;
      if (scrollPosition >= sectionTop - headerHeight - 120) {
        current = section.getAttribute("id");
      }
    });

    const isAtBottom = (window.innerHeight + scrollPosition) >= document.documentElement.scrollHeight - 15;
    if (isAtBottom && sections.length > 0) {
      current = sections[sections.length - 1].getAttribute("id");
    }

    if (current && current !== currentActiveId) {
      currentActiveId = current;
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").substring(1) === current) {
          link.classList.add("active");
        }
      });
    }
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateActiveNav);
    }
  }, { passive: true });
}

// Render Projects Category Filter Tabs
function renderProjectFilters() {
  const container = document.getElementById("project-filters-container");
  if (!container) return;

  const data = AppState.getData();
  const categories = data.projectCategories || ["Frontend", "Backend", "Fullstack"];

  let html = `<button class="filter-btn active" data-filter="All" id="filter-all">Semua</button>`;
  categories.forEach(cat => {
    const id = `filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
    html += `<button class="filter-btn" data-filter="${cat}" id="${id}">${cat}</button>`;
  });

  container.innerHTML = html;
}

// 4. Projects Category Filter via Event Delegation
function setupProjectFilters() {
  const container = document.getElementById("project-filters-container");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    container.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    const grid = document.getElementById("projects-grid-target");
    if (!grid) return;

    grid.style.opacity = 0;
    setTimeout(() => {
      renderProjects(filter);
      grid.style.opacity = 1;
      setupScrollReveal();
    }, 140);
  });
}

function animateSkillBars() {
  const fillBars = document.querySelectorAll(".skill-bar-fill");
  fillBars.forEach(bar => {
    const level = bar.dataset.level;
    bar.style.width = `${level}%`;
  });
}

// 5. Skills bar animation on IntersectionObserver
function setupSkillsAnimation() {
  const skillsSection = document.getElementById("skills");
  if (!skillsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillsRevealed = true;
        animateSkillBars();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  observer.observe(skillsSection);
}

// 6. Project detail modal popup (Full description + tech + gallery)
function openProjectModal(projectId) {
  const data = AppState.getData();
  const projectIndex = data.projects.findIndex(p => p.id === projectId);
  const project = data.projects[projectIndex];
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body-target");
  const modalWindowTitle = document.getElementById("modal-window-title");

  if (modalWindowTitle) {
    const titleStr = project.title.length > 32 ? project.title.slice(0, 30) + "..." : project.title;
    modalWindowTitle.innerText = titleStr.toUpperCase();
  }

  const galleryList = [];

  function getGalleryItemHTML(item, isMain = false) {
    if (item.type === "image") {
      const mainStyle = isMain ? "width: 100%; height: 100%; object-fit: cover;" : "";
      return `<img src="${item.src}" alt="${item.label || "Project Image"}" style="${mainStyle}">`;
    }
    return buildRetroProjectSceneSVG(item.title, item.label, item.sceneIdx);
  }

  if (project.thumbnail) {
    galleryList.push({
      type: "image",
      src: project.thumbnail,
      label: "Main Screen"
    });
  } else {
    galleryList.push({
      type: "placeholder",
      sceneIdx: projectIndex,
      label: project.category,
      title: project.title
    });
  }

  if (project.images && project.images.length > 0) {
    project.images.forEach((img, idx) => {
      galleryList.push({
        type: "image",
        src: img,
        label: `Screen ${idx + 2}`
      });
    });
  } else {
    galleryList.push({
      type: "placeholder",
      sceneIdx: (projectIndex + 1) % 3,
      label: "Dashboard View",
      title: project.title
    });

    galleryList.push({
      type: "placeholder",
      sceneIdx: (projectIndex + 2) % 3,
      label: "System Specs",
      title: project.title
    });
  }

  const techHTML = project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join("");

  const statusLower = (project.status || "").toLowerCase();
  let statusLabel = project.status || "Completed";
  let statusClass = "status-completed";

  if (statusLower.includes("complete") || statusLower.includes("selesai")) {
    statusLabel = "Selesai";
    statusClass = "status-completed";
  } else if (statusLower.includes("progress") || statusLower.includes("berlangsung") || statusLower.includes("ongoing") || statusLower.includes("dikerjakan")) {
    statusLabel = "Dalam Pengerjaan";
    statusClass = "status-ongoing";
  }

  let thumbsHTML = "";
  galleryList.forEach((item, index) => {
    const activeClass = index === 0 ? "active" : "";
    thumbsHTML += `
      <div class="modal-gallery-thumb-item ${activeClass}" data-index="${index}">
        ${getGalleryItemHTML(item, false)}
      </div>
    `;
  });

  modalBody.innerHTML = `
    <div class="modal-gallery">
      <div class="modal-gallery-main" id="modal-gallery-main-container">
        ${getGalleryItemHTML(galleryList[0], true)}
      </div>
      <div class="modal-gallery-thumbs">
        ${thumbsHTML}
      </div>
    </div>
    <div class="modal-meta-top">
      <span class="project-category">${project.category}</span>
      <span class="project-status-badge ${statusClass}">${statusLabel}</span>
    </div>
    <h2 class="modal-title">${project.title}</h2>
    <div class="modal-tech">
      ${techHTML}
    </div>
    <div class="modal-desc">
      ${project.description}
    </div>
    <div class="modal-btns">
      <a href="${project.demoUrl}" target="_blank" class="btn btn-teal">
        Live Demo &rarr;
      </a>
      <a href="${project.githubUrl}" target="_blank" class="btn btn-secondary">
        GitHub Code
      </a>
    </div>
  `;

  const thumbItems = modalBody.querySelectorAll(".modal-gallery-thumb-item");
  const mainContainer = modalBody.querySelector("#modal-gallery-main-container");

  thumbItems.forEach(thumb => {
    thumb.addEventListener("click", () => {
      thumbItems.forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");

      const index = parseInt(thumb.dataset.index);
      mainContainer.innerHTML = getGalleryItemHTML(galleryList[index], true);
    });
  });

  mainContainer.addEventListener("click", () => {
    const activeThumb = modalBody.querySelector(".modal-gallery-thumb-item.active");
    if (!activeThumb) return;
    const index = parseInt(activeThumb.dataset.index);
    openLightbox(galleryList[index]);
  });

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function setupModalClose() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!modal || !closeBtn) return;

  const closeModal = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

// 7. CONTACT FORM SUBMISSION TO LOCALSTORAGE & WEB3FORMS API
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const alertBox = document.getElementById("form-alert");
  const submitBtn = document.getElementById("btn-submit-message");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const subject = document.getElementById("form-subject").value.trim();
    const message = document.getElementById("form-message").value.trim();

    if (!name || !email || !subject || !message) {
      alert("Harap isi semua kolom formulir.");
      return;
    }

    const data = AppState.getData();
    const profile = data ? data.profile : null;
    const web3formsKey = profile ? profile.web3formsKey : "";

    const isWeb3FormsConfigured = web3formsKey &&
      web3formsKey !== "YOUR_WEB3FORMS_ACCESS_KEY" &&
      web3formsKey.trim() !== "";

    if (isWeb3FormsConfigured) {
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerText = "MENGIRIM...";

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: name,
            email: email,
            subject: subject,
            message: message,
            from_name: name + " (Melalui Portofolio)"
          })
        });

        const result = await response.json();

        if (response.ok && result.success) {
          alertBox.className = "form-alert success";
          alertBox.innerText = `Terima kasih, ${name}! Pesan Anda telah berhasil dikirim.`;
          alertBox.style.display = "block";
          form.reset();
        } else {
          alertBox.className = "form-alert error";
          alertBox.innerText = `Gagal mengirim: ${result.message || "Kesalahan server Web3Forms."}`;
          alertBox.style.display = "block";
        }
      } catch (error) {
        console.error("Error submitting to Web3Forms:", error);
        alertBox.className = "form-alert error";
        alertBox.innerText = "Terjadi kesalahan jaringan. Silakan coba lagi.";
        alertBox.style.display = "block";
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        setTimeout(() => {
          alertBox.style.display = "none";
        }, 8000);
      }
    } else {
      const newMessage = {
        id: "msg_" + Date.now(),
        name,
        email,
        subject,
        message,
        date: new Date().toISOString(),
        read: false
      };

      const messages = JSON.parse(SafeStorage.getItem("daffa_portfolio_messages")) || [];
      messages.push(newMessage);
      SafeStorage.setItem("daffa_portfolio_messages", JSON.stringify(messages));

      alertBox.className = "form-alert success";
      alertBox.innerText = `[Uji Coba Lokal] Terima kasih, ${name}! Pesan tersimpan secara lokal.`;
      alertBox.style.display = "block";
      form.reset();

      setTimeout(() => {
        alertBox.style.display = "none";
      }, 8000);
    }
  });
}

// 8. SCROLL REVEAL INITIALIZATION
function setupScrollReveal() {
  if (revealObserver) {
    revealObserver.disconnect();
  }

  const revealElements = document.querySelectorAll(".scroll-reveal");

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -25px 0px"
  });

  revealElements.forEach(el => {
    if (!el.classList.contains("active")) {
      revealObserver.observe(el);
    }
  });
}

// 9. TYPEWRITER EFFECT
function runTypewriter(element, textString) {
  if (!element || element.dataset.typewriterInit === "true") return;
  element.dataset.typewriterInit = "true";

  const phrases = textString.split(",").map(p => p.trim()).filter(p => p.length > 0);
  if (phrases.length === 0) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const cursorHTML = '<span class="typewriter-cursor">&#9608;</span>';
  element.innerHTML = cursorHTML;

  function tick() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      element.innerHTML = currentPhrase.substring(0, charIndex - 1) + cursorHTML;
      charIndex--;
    } else {
      element.innerHTML = currentPhrase.substring(0, charIndex + 1) + cursorHTML;
      charIndex++;
    }

    let delta = 80 - Math.random() * 35;

    if (isDeleting) {
      delta /= 2.5;
    } else {
      const lastChar = currentPhrase.charAt(charIndex - 1);
      if (lastChar === " ") {
        delta += 100;
      } else if (lastChar === "," || lastChar === "&") {
        delta += 180;
      }
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      element.innerHTML = currentPhrase + cursorHTML;
      if (phrases.length > 1) {
        isDeleting = true;
        setTimeout(tick, 2500);
      }
      return;
    } else if (isDeleting && charIndex === 0) {
      element.innerHTML = cursorHTML;
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(tick, 600);
      return;
    }

    setTimeout(tick, delta);
  }

  tick();
}

// 10. LIGHT/DARK THEME TOGGLE
function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const syncTheme = (isDark) => {
    document.documentElement.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("dark-mode", isDark);
    SafeStorage.setItem("daffa_retro_theme", isDark ? "dark" : "light");
  };

  syncTheme(document.documentElement.classList.contains("dark-mode"));

  toggleBtn.addEventListener("click", () => {
    const targetThemeDark = !document.documentElement.classList.contains("dark-mode");
    syncTheme(targetThemeDark);
  });
}

// 11. FULLSCREEN IMAGE LIGHTBOX OVERLAY
function openLightbox(item) {
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImgContainer = lightbox ? lightbox.querySelector(".lightbox-content") : null;
  if (!lightbox || !lightboxImgContainer) return;

  if (item.type === "image") {
    lightboxImgContainer.innerHTML = `<img id="lightbox-img" src="${item.src}" alt="Zoomed Image">`;
  } else {
    lightboxImgContainer.innerHTML = `
      <div style="width: 80vw; max-width: 720px; aspect-ratio: 16/10; border: 3px solid #16122c;">
        ${buildRetroProjectSceneSVG(item.title, item.label, item.sceneIdx)}
      </div>
    `;
  }

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
}

function setupLightbox() {
  const lightbox = document.getElementById("image-lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  if (!lightbox) return;

  const closeLightbox = () => {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
  };

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-content")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }
  });
}
