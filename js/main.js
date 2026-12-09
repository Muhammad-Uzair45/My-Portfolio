document.addEventListener("DOMContentLoaded", () => {
  const config = window.PORTFOLIO_CONFIG || {};
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const header = document.querySelector(".site-header");
  const backToTop = document.querySelector(".back-to-top");

  // Configure social links centrally from js/config.js.
  document.querySelectorAll('[data-link="linkedin"]').forEach(link => link.href = config.linkedin || "#");
  document.querySelectorAll('[data-link="email"]').forEach(link => link.href = config.email ? `mailto:${config.email}` : "#");
  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile navigation.
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    document.body.classList.remove("menu-open");
  }));

  // Header and back-to-top behavior.
  const handleScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
    backToTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Highlight the navigation link for the visible section.
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));

  // Project buttons only open real URLs after you add them in js/projects.js.
  document.querySelectorAll("[data-project]").forEach(link => {
    link.addEventListener("click", event => {
      const project = link.dataset.project;
      const kind = link.dataset.kind;
      const url = window.PROJECT_LINKS?.[project]?.[kind];
      if (!url) {
        event.preventDefault();
        alert("Add the real project URL in js/projects.js before using this link.");
        return;
      }
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  });

  // Remove the loader even if GSAP is unavailable.
  window.setTimeout(() => document.querySelector(".page-loader")?.classList.add("loader-hidden"), 900);
});
