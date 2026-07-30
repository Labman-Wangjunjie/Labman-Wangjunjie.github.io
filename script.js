const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector("#main-nav");

function renderIcons() {
  if (window.lucide) {
    window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
  }
}

function closeMenu() {
  if (!menuButton || !mainNav) return;
  mainNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", document.documentElement.lang === "en" ? "Open navigation" : "打开导航");
}

menuButton?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  const labels = document.documentElement.lang === "en"
    ? ["Open navigation", "Close navigation"]
    : ["打开导航", "关闭导航"];
  menuButton.setAttribute("aria-label", isOpen ? labels[1] : labels[0]);
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

const navLinks = [...document.querySelectorAll(".main-nav a")];
const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const current = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!current) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current.target.id}`);
    });
  },
  { rootMargin: "-25% 0px -65% 0px", threshold: [0, 0.2, 0.6] }
);

observedSections.forEach((section) => sectionObserver.observe(section));

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
window.addEventListener("resize", () => {
  if (window.innerWidth > 1100) closeMenu();
});
window.addEventListener("load", renderIcons);
renderIcons();
