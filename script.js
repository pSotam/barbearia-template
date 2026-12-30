const header = document.getElementById("header");
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("nav");

const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 50);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

function setMenu(open) {
    navigation.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuToggle.addEventListener("click", () => setMenu(!navigation.classList.contains("active")));
navigation.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && navigation.classList.contains("active")) {
        setMenu(false);
        menuToggle.focus();
    }
});

document.getElementById("year").textContent = new Date().getFullYear();


/* tema-v1 */
const themeToggle = document.getElementById("theme-toggle");
function setTheme(theme) {
    const light = theme === "light";
    document.documentElement.dataset.theme = theme;
    themeToggle.textContent = light ? "☾" : "☀\uFE0E";
    themeToggle.setAttribute("aria-label", light ? "Ativar tema escuro" : "Ativar tema claro");
}
setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    setTheme(next);
    try { localStorage.setItem("tema", next); } catch (e) {}
});

/* animacoes-v1 */
(function animar() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const subir = [{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }];
    const opcoes = atraso => ({ duration: 700, delay: atraso, easing: "ease-out", fill: "backwards" });
    document.querySelectorAll(".hero-content > *").forEach((el, i) => el.animate(subir, opcoes(i * 120)));
    const observador = new IntersectionObserver(entradas => {
      entradas.filter(e => e.isIntersecting).forEach((e, i) => {
        observador.unobserve(e.target);
        e.target.animate(subir, opcoes(i * 150));
        const estrelas = e.target.querySelector(".review-stars");
        if (estrelas) estrelas.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 900, delay: i * 150 + 500, fill: "backwards" });
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".section-heading, .service-card, .gallery-item, .review-card, .contact-card").forEach(el => observador.observe(el));
  })();
