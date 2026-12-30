/* ==========================================================================
   Kiran Hazara — Portfolio Interactions
   Update the `projects` array below to customize your featured work.
   ========================================================================== */

const projects = [
  {
    id: 1,
    title: "Bloom Boutique Storefront",
    category: "bootstrap",
    categoryLabel: "Bootstrap 5",
    year: "2026",
    role: "Frontend & UI Design",
    theme: "kh-thumb-light",
    summary: "Minimalist e-commerce landing page with product filtering, responsive grid cards, and quick-view modals.",
    description:
      "A clean, mobile-first boutique storefront crafted with Bootstrap 5 and custom CSS. Focused on generous whitespace, soft pink accents, clear product typography, and an effortless shopping experience across devices.",
    features: [
      "Responsive 1–4 column product grid built with Bootstrap 5",
      "Interactive category filter and quick-view product modal",
      "Lightweight vanilla JS cart counter and form validation"
    ],
    tags: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
    liveUrl: "https://example.com",
    codeUrl: " https://kiran-hazara.github.io/health/"
  },
  {
    id: 2,
    title: "Nova Task Dashboard",
    category: "web",
    categoryLabel: "Web Dev",
    year: "2026",
    role: "Frontend Developer",
    theme: "kh-thumb-dark",
    summary: "Lightweight daily task manager with priority tags, progress tracking, and localStorage persistence.",
    description:
      "A distraction-free personal productivity app designed in black, white, and rose pink. Tasks save directly in the browser so users can add, filter, complete, and organize their day without signing up.",
    features: [
      "Create, complete, filter, and remove tasks in real time",
      "Automatic persistence using browser localStorage",
      "High-contrast layout tuned for quick scanning"
    ],
    tags: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://example.com",
    codeUrl: "https://kiran-hazara.github.io/ecommerce/"
  },
  {
    id: 3,
    title: "Aura Studio Website",
    category: "uiux",
    categoryLabel: "UI/UX",
    year: "2025",
    role: "UI/UX Designer",
    theme: "kh-thumb-pink",
    summary: "Editorial brand site concept focused on bold typography, balanced spacing, and simple user journeys.",
    description:
      "An understated creative studio showcase exploring clean typographic hierarchy and disciplined color use. Wireframed in Figma and translated into a responsive front-end prototype with crisp visual rhythm.",
    features: [
      "Clear visual hierarchy with serif and sans-serif pairing",
      "Mobile-first navigation and accessible contrast ratios",
      "Modular section templates for rapid page building"
    ],
    tags: ["UI/UX", "Figma", "CSS3", "Bootstrap 5"],
    liveUrl: "https://kiran-hazara.github.io/elixer/",
    codeUrl: "https://kiran-hazara.github.io/elixer/"
  },
  {
    id: 4,
    title: "Velvet Cafe Menu",
    category: "bootstrap",
    categoryLabel: "Bootstrap 5",
    year: "2025",
    role: "Frontend Developer",
    theme: "kh-thumb-light",
    summary: "Mobile-friendly cafe website with tabbed menu categories, opening hours, and reservation modal.",
    description:
      "Built for fast browsing on phones, Velvet Cafe presents drinks, pastries, and seasonal specials inside Bootstrap 5 tabs with crisp spacing and quick booking actions.",
    features: [
      "Smooth Bootstrap tab navigation for menu categories",
      "Table booking modal with client-side validation",
      "Fast-loading CSS-only visual accents and crisp icons"
    ],
    tags: ["Bootstrap 5", "HTML5", "JavaScript"],
    liveUrl: "https://example.com",
    codeUrl: "https://kiran-hazara.github.io/dashboard/"
  },
  {
    id: 5,
    title: "Minimalist Notes App",
    category: "web",
    categoryLabel: "Web Dev",
    year: "2025",
    role: "Frontend Developer",
    theme: "kh-thumb-dark",
    summary: "Clean note-taking web app with instant search, color-coded tags, and responsive sidebar.",
    description:
      "A simple browser-based writing workspace focused on calm reading comfort. Includes instant search filtering, pinned notes, and responsive layout controls for tablet and mobile.",
    features: [
      "Live keyword search across titles and note content",
      "Pin important notes to the top of the list",
      "Clean keyboard-friendly editing flow"
    ],
    tags: ["JavaScript", "CSS3", "HTML5"],
    liveUrl: "https://example.com",
    codeUrl: "https://kiran-hazara.github.io/supergolobal/"
  },
  {
    id: 6,
    title: "Serene Wellness App UI",
    category: "uiux",
    categoryLabel: "UI/UX",
    year: "2024",
    role: "UI/UX Designer",
    theme: "kh-thumb-pink",
    summary: "Calm onboarding and habit-tracking interface prototype crafted around simplicity and clarity.",
    description:
      "A thoughtful mobile-first UI concept for daily mindfulness and habit tracking. Designed to reduce visual noise using soft blush surfaces, crisp black type, and focused calls to action.",
    features: [
      "Simple 3-step onboarding flow designed for clarity",
      "Consistent spacing tokens and reusable card patterns",
      "Accessible button sizing and readable type scale"
    ],
    tags: ["UI/UX", "Wireframing", "HTML5", "CSS3"],
    liveUrl: "https://example.com",
    codeUrl: "https://github.com/"
  }
];

function buildThumbMarkup(project) {
  return `
    <div class="kh-project-thumb ${project.theme}">
      <div class="kh-mock-bar">
        <div class="kh-mock-dots" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <span class="kh-mock-badge">${project.categoryLabel}</span>
      </div>
      <div class="kh-mock-canvas" aria-hidden="true">
        <div class="kh-mock-line accent"></div>
        <div class="kh-mock-line"></div>
        <div class="kh-mock-line short"></div>
        <div class="kh-mock-blocks">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  `;
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const filtered = filter === "all"
    ? projects
    : projects.filter((item) => item.category === filter);

  grid.innerHTML = filtered
    .map(
      (project) => `
      <div class="col-md-6 col-lg-4">
        <article class="kh-project-card">
          ${buildThumbMarkup(project)}
          <div class="kh-project-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="small fw-semibold text-pink">${project.categoryLabel}</span>
              <span class="small text-muted">${project.year}</span>
            </div>
            <h3 class="kh-card-title mb-2">${project.title}</h3>
            <p class="kh-card-text mb-3">${project.summary}</p>
            <div class="d-flex flex-wrap gap-1 mb-4 mt-auto">
              ${project.tags.slice(0, 3).map((tag) => `<span class="kh-pill">${tag}</span>`).join("")}
            </div>
            <div class="pt-3 border-top d-flex align-items-center justify-content-between">
              <button type="button" class="kh-project-btn" data-project-id="${project.id}">
                View Details <i class="bi bi-arrow-up-right"></i>
              </button>
              <a href="${project.codeUrl}" target="_blank" rel="noopener noreferrer" class="text-muted" aria-label="View ${project.title} source code">
                <i class="bi bi-github fs-5"></i>
              </a>
            </div>
          </div>
        </article>
      </div>
    `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Initial projects render
  renderProjects("all");

  // Sticky navbar shadow/border on scroll
  const navbar = document.getElementById("mainNav");
  const updateNavbar = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  };
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  // Auto-collapse mobile menu when clicking a nav link
  const navCollapseEl = document.getElementById("navbarMenu");
  if (navCollapseEl) {
    const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl, { toggle: false });
    navCollapseEl.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992 && navCollapseEl.classList.contains("show")) {
          collapseInstance.hide();
        }
      });
    });
  }

  // Reveal elements gently on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Project category filters
  const filterButtons = document.querySelectorAll(".kh-filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Project detail modal
  const modalEl = document.getElementById("projectModal");
  const projectsGrid = document.getElementById("projectsGrid");
  if (modalEl && projectsGrid) {
    const projectModal = new bootstrap.Modal(modalEl);

    projectsGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-project-id]");
      if (!btn) return;

      const projectId = Number(btn.dataset.projectId);
      const project = projects.find((item) => item.id === projectId);
      if (!project) return;

      document.getElementById("modalCategory").textContent = project.categoryLabel;
      document.getElementById("modalPreview").innerHTML = buildThumbMarkup(project);
      document.getElementById("projectModalLabel").textContent = project.title;
      document.getElementById("modalDescription").textContent = project.description;
      document.getElementById("modalMeta").textContent = `${project.role} · ${project.year}`;
      document.getElementById("modalFeatures").innerHTML = project.features
        .map((feat) => `<li>${feat}</li>`)
        .join("");
      document.getElementById("modalTags").innerHTML = project.tags
        .map((tag) => `<span class="kh-pill">${tag}</span>`)
        .join("");
      document.getElementById("modalLiveLink").href = project.liveUrl;
      document.getElementById("modalCodeLink").href = project.codeUrl;

      projectModal.show();
    });
  }

  // Copy email address
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", async () => {
      const email = emailText.textContent.trim();
      const labelSpan = copyBtn.querySelector("span");
      const icon = copyBtn.querySelector("i");

      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      if (labelSpan) labelSpan.textContent = "Copied!";
      if (icon) icon.className = "bi bi-check-lg";

      setTimeout(() => {
        if (labelSpan) labelSpan.textContent = "Copy";
        if (icon) icon.className = "bi bi-copy";
      }, 2200);
    });
  }

  // Contact form validation & demo feedback
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");
  const formAlertText = document.getElementById("formAlertText");
  if (contactForm && formAlert && formAlertText) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactForm.classList.add("was-validated");

      if (!contactForm.checkValidity()) {
        return;
      }

      const name = document.getElementById("senderName").value.trim();
      formAlertText.textContent = `Thanks, ${name}! Your message looks good. Connect a form service to deliver emails live.`;
      formAlert.classList.remove("d-none");
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }
});
