// ==============================
// INITIALIZE LUCIDE ICONS
// ==============================

function initializeIcons() {
  if (window.lucide) {
    window.lucide.createIcons({
      attrs: {
        "stroke-width": 2,
      },
    });
  }
}

// ==============================
// DARK / LIGHT THEME
// ==============================

const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;

function updateTheme() {
  const isDark = html.classList.contains("dark");

  // Save theme preference
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");

  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme",
    );

    themeToggle.setAttribute(
      "title",
      isDark ? "Switch to light theme" : "Switch to dark theme",
    );
  }

  initializeIcons();
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    html.classList.toggle("dark");
    updateTheme();
  });
}

// Set initial theme state
updateTheme();

// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

function closeMobileMenu() {
  if (!menuToggle || !mobileMenu) return;

  mobileMenu.classList.add("hidden");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  initializeIcons();
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    menuToggle.innerHTML = isOpen
      ? '<i data-lucide="x"></i>'
      : '<i data-lucide="menu"></i>';

    initializeIcons();
  });

  // Close after clicking navigation links
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
}

// Close menu when switching to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    closeMobileMenu();
  }
});

// ==============================
// ACTIVE NAVIGATION LINK
// ==============================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

// ==============================
// PROJECT FILTERING
// ==============================

const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");

projectFilters.forEach((button) => {
  button.addEventListener("click", () => {
    projectFilters.forEach((filter) => {
      filter.classList.remove("active");
    });

    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    projectCards.forEach((card) => {
      const category = card.dataset.category;

      if (selectedFilter === "all" || category === selectedFilter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});
