// Mode preview data dummy: ubah menjadi false saat ingin kembali mengambil data live dari Firebase
const USE_DUMMY_PREVIEW = true;

// --- SAFE LOCALSTORAGE WRAPPER ---
const SafeStorage = {
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return this._memoryStore[key] || null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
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
        if (window.defaultPortfolioData && (!this.data.dataVersion || this.data.dataVersion < window.defaultPortfolioData.dataVersion)) {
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
    }
  },

  save() {
    SafeStorage.setItem("daffa_portfolio_data", JSON.stringify(this.data));
  },

  getData() {
    return this.data;
  }
};

// --- CORE FRONTEND CONTROLLER ---
document.addEventListener("DOMContentLoaded", () => {
  if (!USE_DUMMY_PREVIEW && window.firebaseDb) {
    window.firebaseDb.collection("portfolio_data").doc("daffa")
      .onSnapshot((doc) => {
        if (doc.exists) {
          AppState.data = doc.data();
        } else {
          AppState.init();
        }
        renderAllSections();
      }, () => {
        AppState.init();
        renderAllSections();
      });
  } else {
    if (USE_DUMMY_PREVIEW && window.defaultPortfolioData) {
      AppState.data = JSON.parse(JSON.stringify(window.defaultPortfolioData));
    } else {
      AppState.init();
    }
    renderAllSections();
  }

  setupHeaderScroll();
  setupMobileNav();
  setupScrollSpy();
  setupProjectFilters();
  setupViewAllProjectsBtn();
  setupSkillsCarousel();
  setupContactForm();
  setupModalClose();
  setupThemeToggle();
  setupLightbox();
  setupScrollReveal();
  setupSmoothScroll();
  setupScrollEffects();
  setupStatCountUp();
  updateNavPill();
  window.addEventListener("resize", () => updateNavPill());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => updateNavPill());
  }
});

function renderAllSections() {
  renderProfile();
  renderTimeline();
  renderCertifications();
  renderSkills();
  renderProjectFilters();
  renderProjects("All");
  setupScrollReveal();
}

function renderTimeline() {
  const data = AppState.getData();
  const expContainer = document.getElementById("timeline-experience-target");
  const eduContainer = document.getElementById("timeline-education-target");

  const renderItems = (container, items, isExperience) => {
    if (!container) return;
    if (!Array.isArray(items) || !items.length) {
      container.innerHTML = `<p class="timeline-empty">Belum ada data ${isExperience ? "pengalaman" : "pendidikan"}.</p>`;
      return;
    }

    container.innerHTML = "";

    items.forEach((item) => {
      const title = isExperience ? (item.role || "") : (item.degree || "");
      const org = isExperience ? (item.company || "") : (item.institution || "");
      const typeBadge = isExperience && item.type
        ? `<span class="timeline-type-pill">${item.type}</span>`
        : "";

      let descHtml = "";
      if (Array.isArray(item.description) && item.description.length) {
        descHtml = `<ul class="timeline-points">${item.description.map(pt => `<li>${pt}</li>`).join("")}</ul>`;
      } else if (typeof item.description === "string" && item.description.trim()) {
        descHtml = `<p class="timeline-desc">${item.description}</p>`;
      }

      const article = document.createElement("article");
      article.className = "timeline-entry";
      article.innerHTML = `
        <div class="timeline-meta">
          <span class="timeline-period">${item.period || ""}</span>
          ${typeBadge}
        </div>
        <h4 class="timeline-role">${title}</h4>
        <p class="timeline-org">${org}</p>
        ${descHtml}
      `;

      const photos = isExperience && Array.isArray(item.photos)
        ? item.photos.filter(p => p && p.src)
        : [];

      if (photos.length) {
        const photoToggleWrap = document.createElement("div");
        photoToggleWrap.className = "exp-photos-accordion";

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "exp-photos-toggle";
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.setAttribute("aria-label", `Lihat ${photos.length} foto dokumentasi`);
        toggleBtn.setAttribute("title", "Foto dokumentasi");
        toggleBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
          <span class="exp-photos-count">${photos.length}</span>
          <svg class="exp-photos-chevron" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
        `;

        const drawer = document.createElement("div");
        drawer.className = "exp-photo-drawer";
        drawer.setAttribute("aria-hidden", "true");

        const drawerInner = document.createElement("div");
        drawerInner.className = "exp-photo-drawer-inner";

        const strip = document.createElement("div");
        strip.className = "exp-photo-strip";

        photos.forEach((photo) => {
          const fig = document.createElement("figure");
          fig.className = "exp-photo-card";
          const captionText = (photo.caption || "").trim();

          fig.innerHTML = `
            <button type="button" class="exp-photo-btn" aria-label="Perbesar foto ${captionText || title}">
              <img src="${photo.src}" alt="${captionText || title}" loading="lazy">
            </button>
            ${captionText ? `<figcaption class="exp-photo-caption">${captionText}</figcaption>` : ""}
          `;

          fig.querySelector(".exp-photo-btn").addEventListener("click", () => {
            openLightbox({
              type: "image",
              src: photo.src,
              label: captionText || `${title} — ${org}`
            });
          });

          strip.appendChild(fig);
        });

        drawerInner.appendChild(strip);
        drawer.appendChild(drawerInner);

        toggleBtn.addEventListener("click", () => {
          const isOpen = photoToggleWrap.classList.toggle("is-open");
          toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
          toggleBtn.setAttribute("aria-label", isOpen ? "Tutup foto dokumentasi" : `Lihat ${photos.length} foto dokumentasi`);
          drawer.setAttribute("aria-hidden", isOpen ? "false" : "true");
        });

        photoToggleWrap.appendChild(toggleBtn);
        photoToggleWrap.appendChild(drawer);
        article.appendChild(photoToggleWrap);
      }

      container.appendChild(article);
    });
  };

  renderItems(expContainer, data ? data.experiences : [], true);
  renderItems(eduContainer, data ? data.educations : [], false);
}

function renderCertifications() {
  const data = AppState.getData();
  const block = document.getElementById("cert-gallery-block");
  const container = document.getElementById("certifications-target");
  if (!container) return;

  const certs = data && Array.isArray(data.certifications) ? data.certifications : [];
  if (!certs.length) {
    if (block) block.style.display = "none";
    return;
  }

  if (block) block.style.display = "";
  container.innerHTML = "";

  certs.forEach((cert) => {
    const card = document.createElement("article");
    card.className = "cert-card";

    const hasImage = Boolean(cert.image && cert.image.trim());
    const thumbHtml = hasImage
      ? `<img src="${cert.image}" alt="Sertifikat ${cert.title || ""}" loading="lazy">
         <span class="cert-zoom-pill">Lihat Foto</span>`
      : `<div class="cert-thumb-placeholder"><span>SERTIFIKAT</span></div>`;

    card.innerHTML = `
      <button type="button" class="cert-thumb" ${hasImage ? "" : "disabled"} aria-label="Perbesar sertifikat ${cert.title || ""}">
        ${thumbHtml}
      </button>
      <div class="cert-info">
        <div class="cert-meta-row">
          <span class="cert-issuer">${cert.issuer || ""}</span>
          ${cert.year ? `<span class="cert-year">${cert.year}</span>` : ""}
        </div>
        <h4 class="cert-title">${cert.title || ""}</h4>
      </div>
    `;

    if (hasImage) {
      const thumbBtn = card.querySelector(".cert-thumb");
      thumbBtn.addEventListener("click", () => {
        openLightbox({
          type: "image",
          src: cert.image,
          label: `${cert.title || "Sertifikat"}${cert.issuer ? " — " + cert.issuer : ""}`
        });
      });
    }

    container.appendChild(card);
  });
}

// 1. RENDER PROFILE
function renderProfile() {
  const data = AppState.getData();
  if (!data || !data.profile) return;
  const profile = data.profile;

  const heroNameEl = document.getElementById("hero-name");
  if (heroNameEl) heroNameEl.textContent = profile.name;

  const heroTitleEl = document.getElementById("hero-title");
  if (heroTitleEl) heroTitleEl.textContent = profile.title;

  const heroDescEl = document.getElementById("hero-desc");
  if (heroDescEl) {
    const firstSentence = (profile.bio || "").split(".")[0];
    heroDescEl.textContent = firstSentence ? firstSentence + "." : profile.bio;
  }

  const aboutNameEl = document.getElementById("about-name");
  if (aboutNameEl) aboutNameEl.textContent = profile.name;

  const aboutTitleEl = document.getElementById("about-title");
  if (aboutTitleEl) aboutTitleEl.textContent = profile.title;

  const aboutBioEl = document.getElementById("about-bio");
  if (aboutBioEl) aboutBioEl.textContent = profile.bio;

  const emailEl = document.getElementById("detail-email");
  if (emailEl) emailEl.textContent = profile.email;

  const locationEl = document.getElementById("detail-location");
  if (locationEl) locationEl.textContent = profile.location;

  const contactEmailEl = document.getElementById("contact-link-email");
  if (contactEmailEl) {
    contactEmailEl.textContent = profile.email;
    contactEmailEl.href = `mailto:${profile.email}`;
  }

  const contactLocationEl = document.getElementById("contact-text-location");
  if (contactLocationEl) contactLocationEl.textContent = profile.location;

  const projectCountEl = document.getElementById("stat-projects-count");
  if (projectCountEl) {
    projectCountEl.textContent = data.projects ? String(data.projects.length) : "0";
  }

  const experienceYearsEl = document.getElementById("stat-experience-years");
  if (experienceYearsEl) {
    experienceYearsEl.textContent = profile.experienceYears || "1+";
  }

  const socialContainers = document.querySelectorAll(".social-links-target");
  socialContainers.forEach(container => {
    container.innerHTML = `
      <a href="${profile.github}" target="_blank" rel="noopener" class="social-link" id="cool-link-github">GitHub</a>
      <a href="${profile.linkedin}" target="_blank" rel="noopener" class="social-link" id="cool-link-linkedin">LinkedIn</a>
      <a href="${profile.instagram}" target="_blank" rel="noopener" class="social-link" id="cool-link-instagram">Instagram</a>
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
          alert("CV belum diunggah oleh pemilik. Anda dapat mengunggahnya melalui dashboard admin.");
        }
      });
    }
  });

  const avatarVisual = document.getElementById("avatar-visual");
  if (avatarVisual) {
    if (profile.avatar) {
      avatarVisual.innerHTML = `
        <div class="avatar-reveal" id="avatar-reveal">
          <img src="${profile.avatar}" alt="${profile.name}" class="avatar-image avatar-image--bw" draggable="false">
          <img src="${profile.avatar}" alt="" aria-hidden="true" class="avatar-image avatar-image--color" draggable="false">
        </div>
      `;
      setupAvatarReveal();
    } else {
      const initials = (profile.name || "D").split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
      avatarVisual.innerHTML = `<span class="avatar-monogram">${initials}</span>`;
    }
  }
}

// 2. RENDER SKILLS CAROUSEL CARDS (PIPE-SEPARATED, NO PERCENTAGE BARS)
function renderSkills() {
  const data = AppState.getData();
  const skills = data ? data.skills : [];
  const container = document.getElementById("skills-target");
  if (!container) return;
  container.innerHTML = "";

  if (!skills || skills.length === 0) {
    container.innerHTML = "<p>Belum ada perangkat ditambahkan.</p>";
    return;
  }

  const categories = {};
  skills.forEach(skill => {
    if (!categories[skill.category]) categories[skill.category] = [];
    categories[skill.category].push(skill.name);
  });

  const categoryIcons = {
    "Web Development": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="1"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    "AI Workflow": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4"></path><path d="M12 17v4"></path><path d="M3 12h4"></path><path d="M17 12h4"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    "Website Setup": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
    "UI & Layout": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="1"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
    "Deploy & Ops": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><line x1="2" y1="12" x2="22" y2="12"></line></svg>`,
    "Backend & Data": `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5"></path><path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6"></path></svg>`
  };

  Object.keys(categories).forEach((cat, idx) => {
    const box = document.createElement("div");
    box.className = `skill-box reveal reveal-delay-${(idx % 3) + 1}`;
    const icon = categoryIcons[cat] || categoryIcons["Web Development"];
    box.innerHTML = `
      <div class="skill-box-icon" aria-hidden="true">${icon}</div>
      <h3>${cat}</h3>
      <p>${categories[cat].join(" | ")}</p>
    `;
    container.appendChild(box);
  });
}

function setupSkillsCarousel() {
  const row = document.getElementById("skills-target");
  const prev = document.getElementById("skills-prev");
  const next = document.getElementById("skills-next");
  if (!row) return;

  if (prev) prev.addEventListener("click", () => row.scrollBy({ left: -240, behavior: "smooth" }));
  if (next) next.addEventListener("click", () => row.scrollBy({ left: 240, behavior: "smooth" }));
}

// 3. RENDER PROJECTS (2-COLUMN CLEAN GALLERY)
function buildMinimalPlaceholderHTML(title, category) {
  return `
    <div class="project-placeholder">
      <span>${category}</span>
      <strong>${title}</strong>
    </div>
  `;
}

function renderProjects(filterCategory = "All", animateStagger = false) {
  const data = AppState.getData();
  const projects = data ? data.projects : [];
  const grid = document.getElementById("projects-grid-target");
  if (!grid) return;
  grid.innerHTML = "";

  if (!projects || projects.length === 0) {
    grid.innerHTML = "<p>Belum ada proyek.</p>";
    return;
  }

  const filtered = filterCategory === "All"
    ? projects
    : projects.filter(p => p.category.toLowerCase() === filterCategory.toLowerCase());

  if (filtered.length === 0) {
    grid.innerHTML = "<p>Tidak ada proyek dalam kategori ini.</p>";
    return;
  }

  const sorted = [...filtered].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });

  sorted.forEach((proj, idx) => {
    const card = document.createElement("article");
    if (animateStagger) {
      card.className = "project-card project-card--stagger";
      card.style.animationDelay = `${idx * 55}ms`;
    } else {
      card.className = `project-card reveal reveal-delay-${(idx % 2) + 1}`;
    }
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.dataset.id = proj.id;

    const thumbHTML = proj.thumbnail
      ? `<img src="${proj.thumbnail}" alt="${proj.title}">`
      : buildMinimalPlaceholderHTML(proj.title, proj.category);

    card.innerHTML = `
      <div class="project-thumb">${thumbHTML}<span class="project-thumb-arrow" aria-hidden="true">&#8599;</span></div>
      <h3 class="project-card-title">${proj.title}</h3>
    `;

    card.addEventListener("click", () => openProjectModal(proj.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(proj.id);
      }
    });

    grid.appendChild(card);
  });
}

// 4. NAVIGATION & SCROLLSPY
function setupMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!navToggle || !navMenu) return;

  navToggle.addEventListener("click", () => navMenu.classList.toggle("active"));
  navMenu.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => navMenu.classList.remove("active"));
  });
}

function updateNavPill(targetLink) {
  const navMenu = document.getElementById("nav-menu");
  const pill = document.getElementById("nav-pill-indicator");
  if (!navMenu || !pill) return;
  if (window.innerWidth <= 768) {
    navMenu.classList.remove("has-sliding-pill");
    pill.style.opacity = "0";
    return;
  }
  const activeLink = targetLink || navMenu.querySelector(".nav-link.active");
  if (!activeLink) return;
  navMenu.classList.add("has-sliding-pill");
  pill.style.width = `${activeLink.offsetWidth}px`;
  pill.style.transform = `translateX(${activeLink.offsetLeft}px)`;
  pill.style.opacity = "1";
}

function setupScrollSpy() {
  const sections = document.querySelectorAll("main > section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  let lastClickTime = 0;
  let currentActiveId = "hero";
  let ticking = false;

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      lastClickTime = Date.now();
      currentActiveId = link.getAttribute("href").substring(1);
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      updateNavPill(link);
    });
  });

  const update = () => {
    ticking = false;
    if (Date.now() - lastClickTime < 800) return;

    const scrollPos = window.scrollY || document.documentElement.scrollTop;
    let current = "";
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top + scrollPos;
      if (scrollPos >= top - 160) current = sec.id;
    });

    if ((window.innerHeight + scrollPos) >= document.documentElement.scrollHeight - 20 && sections.length) {
      current = sections[sections.length - 1].id;
    }

    if (current && current !== currentActiveId) {
      currentActiveId = current;
      let activeEl = null;
      navLinks.forEach(link => {
        const isMatch = link.getAttribute("href").substring(1) === current;
        link.classList.toggle("active", isMatch);
        if (isMatch) activeEl = link;
      });
      if (activeEl) updateNavPill(activeEl);
    }
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
}

// 5. PROJECT FILTERS
function renderProjectFilters() {
  const container = document.getElementById("project-filters-container");
  if (!container) return;

  const data = AppState.getData();
  const categories = (data && data.projectCategories) || ["Frontend", "Backend", "Fullstack"];

  let html = `<button class="filter-btn active" type="button" role="tab" aria-selected="true" data-filter="All" id="filter-all">Semua</button>`;
  categories.forEach(cat => {
    const id = `filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
    html += `<button class="filter-btn" type="button" role="tab" aria-selected="false" data-filter="${cat}" id="${id}">${cat}</button>`;
  });
  container.innerHTML = html;
}

function setupProjectFilters() {
  const container = document.getElementById("project-filters-container");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    container.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const grid = document.getElementById("projects-grid-target");
    if (!grid) return;

    grid.style.opacity = "0";
    setTimeout(() => {
      renderProjects(btn.dataset.filter, true);
      grid.style.opacity = "1";
      setupScrollReveal();
    }, 120);
  });
}

function setupViewAllProjectsBtn() {
  const btn = document.getElementById("btn-view-all-projects");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const allBtn = document.getElementById("filter-all");
    if (allBtn) allBtn.click();
  });
}

// 6. PROJECT MODAL & LIGHTBOX
function openProjectModal(projectId) {
  const data = AppState.getData();
  const project = data && data.projects ? data.projects.find(p => p.id === projectId) : null;
  if (!project) return;

  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body-target");
  const modalTitle = document.getElementById("modal-window-title");
  if (!modal || !modalBody) return;

  if (modalTitle) modalTitle.textContent = project.title;

  const gallery = [];
  if (project.thumbnail) {
    gallery.push({ type: "image", src: project.thumbnail, label: "Tampilan utama" });
  } else {
    gallery.push({ type: "preview", title: project.title, category: project.category, label: "Ringkasan" });
  }
  if (project.images && project.images.length > 0) {
    project.images.forEach((img, idx) => gallery.push({ type: "image", src: img, label: `Layar ${idx + 2}` }));
  }

  const renderItem = (item) => item.type === "image"
    ? `<img src="${item.src}" alt="${item.label}">`
    : buildMinimalPlaceholderHTML(item.title, item.category);

  const thumbsHTML = gallery.length > 1
    ? `<div class="modal-gallery-thumbs">${gallery.map((item, i) => `<div class="modal-gallery-thumb-item ${i === 0 ? "active" : ""}" data-index="${i}">${renderItem(item)}</div>`).join("")}</div>`
    : "";

  const techHTML = (project.technologies || []).map(t => `<span class="tech-tag">${t}</span>`).join("");

  modalBody.innerHTML = `
    <div class="modal-gallery-main" id="modal-gallery-main-container">${renderItem(gallery[0])}</div>
    ${thumbsHTML}
    <h3>${project.title}</h3>
    <div class="modal-tech">${techHTML}</div>
    <p>${project.description}</p>
    <div class="modal-btns">
      <a href="${project.demoUrl}" target="_blank" rel="noopener" class="btn btn-dark">Buka Demo</a>
      <a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn btn-grey">Kode GitHub</a>
    </div>
  `;

  const mainContainer = modalBody.querySelector("#modal-gallery-main-container");
  const thumbItems = modalBody.querySelectorAll(".modal-gallery-thumb-item");
  let activeIndex = 0;

  thumbItems.forEach(thumb => {
    thumb.addEventListener("click", () => {
      thumbItems.forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      activeIndex = parseInt(thumb.dataset.index, 10) || 0;
      mainContainer.innerHTML = renderItem(gallery[activeIndex]);
    });
  });

  mainContainer.addEventListener("click", () => openLightbox(gallery[activeIndex]));

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (lenisInstance) lenisInstance.stop();
}

function setupModalClose() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!modal || !closeBtn) return;

  const close = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const lightbox = document.getElementById("image-lightbox");
    if (lenisInstance && (!lightbox || !lightbox.classList.contains("active"))) {
      lenisInstance.start();
    }
  };

  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("active")) close(); });
}

function openLightbox(item) {
  const lightbox = document.getElementById("image-lightbox");
  const container = document.getElementById("lightbox-img");
  if (!lightbox || !container) return;

  container.innerHTML = item.type === "image"
    ? `<img src="${item.src}" alt="${item.label}">`
    : buildMinimalPlaceholderHTML(item.title, item.category);

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  if (lenisInstance) lenisInstance.stop();
}

function setupLightbox() {
  const lightbox = document.getElementById("image-lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  if (!lightbox) return;

  const close = () => {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    const modal = document.getElementById("project-modal");
    if (lenisInstance && (!modal || !modal.classList.contains("active"))) {
      lenisInstance.start();
    }
  };

  if (closeBtn) closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lightbox.classList.contains("active")) close(); });
}

// 7. CONTACT FORM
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
      alertBox.className = "form-alert error";
      alertBox.textContent = "Harap isi semua kolom formulir.";
      return;
    }

    const data = AppState.getData();
    const web3formsKey = data && data.profile ? data.profile.web3formsKey : "";
    const isConfigured = web3formsKey && web3formsKey !== "YOUR_WEB3FORMS_ACCESS_KEY" && web3formsKey.trim() !== "";

    if (isConfigured) {
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "MENGIRIM...";

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            access_key: web3formsKey,
            name,
            email,
            subject,
            message,
            from_name: name + " (Portofolio)"
          })
        });
        const result = await res.json();
        if (res.ok && result.success) {
          alertBox.className = "form-alert success";
          alertBox.textContent = `Terima kasih, ${name}. Pesan Anda sudah dikirim.`;
          form.reset();
        } else {
          alertBox.className = "form-alert error";
          alertBox.textContent = result.message || "Gagal mengirim pesan.";
        }
      } catch (err) {
        alertBox.className = "form-alert error";
        alertBox.textContent = "Terjadi kesalahan jaringan. Silakan coba lagi.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    } else {
      const messages = JSON.parse(SafeStorage.getItem("daffa_portfolio_messages")) || [];
      messages.push({ id: "msg_" + Date.now(), name, email, subject, message, date: new Date().toISOString(), read: false });
      SafeStorage.setItem("daffa_portfolio_messages", JSON.stringify(messages));
      alertBox.className = "form-alert success";
      alertBox.textContent = `Pesan dari ${name} disimpan secara lokal.`;
      form.reset();
    }
  });
}

// 9. HEADER SCROLL & SMOOTH REVEAL
function setupHeaderScroll() {
  const header = document.getElementById("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  }, { passive: true });
}

let revealObserver = null;
let lenisInstance = null;

function setupSmoothScroll() {
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || typeof window.Lenis === "undefined") return;

  lenisInstance = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5
  });

  function raf(time) {
    if (lenisInstance) lenisInstance.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#" || !lenisInstance) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenisInstance.scrollTo(target, { offset: -84, duration: 1.15 });
    });
  });
}
function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("is-visible"));
    return;
  }

  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

  items.forEach(el => {
    if (!el.classList.contains("is-visible")) {
      revealObserver.observe(el);
    }
  });
}

// 10. THEME TOGGLE
function setupScrollEffects() {
  const bar = document.getElementById("scroll-progress-bar");
  const frames = document.querySelectorAll(".offset-frame");
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rafId = null;

  const update = () => {
    rafId = null;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (bar) {
      bar.style.transform = `scaleX(${progress})`;
    }

    if (!prefersReducedMotion && frames.length) {
      const vh = window.innerHeight;
      frames.forEach(frame => {
        const rect = frame.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const centerOffset = rect.top + rect.height / 2 - vh / 2;
          const delta = Math.max(-16, Math.min(16, centerOffset * -0.045));
          frame.style.setProperty("--parallax-y", `${delta.toFixed(2)}px`);
        }
      });
    }
  };

  window.addEventListener("scroll", () => {
    if (!rafId) rafId = requestAnimationFrame(update);
  }, { passive: true });
  window.addEventListener("resize", () => {
    if (!rafId) rafId = requestAnimationFrame(update);
  }, { passive: true });
  update();
}

function setupStatCountUp() {
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const statBox = document.querySelector(".about-stat-box");
  if (prefersReducedMotion || !statBox || !("IntersectionObserver" in window)) return;

  const animateValue = (el) => {
    if (!el || el.dataset.counted === "true") return;
    const raw = (el.textContent || "").trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;
    el.dataset.counted = "true";

    const target = parseInt(match[1], 10);
    const suffix = match[2] || "";
    const duration = 850;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(target * eased);
      el.textContent = `${value}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateValue(document.getElementById("stat-projects-count"));
        animateValue(document.getElementById("stat-experience-years"));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  observer.observe(statBox);
}

function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const sync = (isDark) => {
    document.documentElement.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("dark-mode", isDark);
    SafeStorage.setItem("daffa_mono_theme", isDark ? "dark" : "light");
  };

  sync(document.documentElement.classList.contains("dark-mode"));
  toggleBtn.addEventListener("click", () => {
    sync(!document.documentElement.classList.contains("dark-mode"));
  });
}

function setupAvatarReveal() {
  const container = document.getElementById("avatar-reveal");
  if (!container || container.dataset.revealBound === "true") return;
  container.dataset.revealBound = "true";

  const setOrigin = (e) => {
    const rect = container.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const maxRadius = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y)
    ) + 8;

    container.style.setProperty("--reveal-x", `${x.toFixed(1)}px`);
    container.style.setProperty("--reveal-y", `${y.toFixed(1)}px`);
    container.style.setProperty("--reveal-r", `${Math.ceil(maxRadius)}px`);
  };

  container.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "touch") return;
    setOrigin(e);
    container.classList.add("is-color-revealed");
  });

  container.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "touch") return;
    setOrigin(e);
    container.classList.remove("is-color-revealed");
  });

  container.addEventListener("click", (e) => {
    if (e.pointerType === "touch" || (window.matchMedia && window.matchMedia("(hover: none)").matches)) {
      setOrigin(e);
      container.classList.toggle("is-color-revealed");
    }
  });
}
