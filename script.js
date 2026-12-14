// Navegação, filtros e movimento do portfólio
document.body.classList.add("has-motion");

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  if (!menuButton || !navLinks) return;
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

const filterButtons = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll(".project-card[data-category]");
const projectCount = document.querySelector("#project-count");
const emptyProjects = document.querySelector("#empty-projects");

function filterProjects(category) {
  let visible = 0;
  projectCards.forEach(card => {
    const show = category === "all" || card.dataset.category === category;
    card.hidden = !show;
    if (show) visible += 1;
  });
  if (projectCount) projectCount.textContent = String(visible).padStart(2, "0");
  if (emptyProjects) emptyProjects.hidden = visible > 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    filterProjects(button.dataset.projectFilter || "all");
  });
});

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const backToTop = document.querySelector(".back-to-top");
const progress = document.querySelector("#scroll-progress");
let scrollQueued = false;

function updateScrollUI() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressValue = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  if (progress) progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, progressValue)) + ")";
  if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);
  scrollQueued = false;
}

window.addEventListener("scroll", () => {
  if (!scrollQueued) {
    window.requestAnimationFrame(updateScrollUI);
    scrollQueued = true;
  }
}, { passive: true });

const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-links a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));
}

const profileImage = document.querySelector(".portrait-image img");
if (profileImage) {
  const setPhotoState = () => {
    if (profileImage.naturalWidth > 0) profileImage.closest(".portrait-image").classList.add("has-photo");
  };
  profileImage.addEventListener("load", setPhotoState, { once: true });
  profileImage.addEventListener("error", () => profileImage.removeAttribute("src"), { once: true });
  if (profileImage.complete) setPhotoState();
}
