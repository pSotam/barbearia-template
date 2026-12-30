const $ = (seletor) => document.querySelector(seletor);
const $$ = (seletor) => document.querySelectorAll(seletor);
const root = document.documentElement;
const header = $("#header");
const nav = $("#nav");
const menuToggle = $("#menu-toggle");
const themeToggle = $("#theme-toggle");

/* ===== CABEÇALHO ===== */
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 50);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* ===== MENU DO CELULAR ===== */
function setMenu(open) {
    nav.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("active")));
$$("#nav a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("active")) {
        setMenu(false);
        menuToggle.focus();
    }
});

/* ===== TEMA CLARO E ESCURO ===== */
function setTheme(theme) {
    const light = theme === "light";
    root.dataset.theme = theme;
    themeToggle.textContent = light ? "☾" : "☀\uFE0E";
    themeToggle.setAttribute("aria-label", light ? "Ativar tema escuro" : "Ativar tema claro");
}
setTheme(root.dataset.theme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    setTheme(next);
    try { localStorage.setItem("tema", next); } catch (e) {}
});

/* ===== ANIMAÇÕES ===== */
function animar() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const subir = [{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }];
    const opcoes = (delay, duration = 700) => ({ delay, duration, easing: "ease-out", fill: "backwards" });
    const preencher = [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }];

    $$(".hero-content > *").forEach((el, i) => el.animate(subir, opcoes(i * 120)));

    const observador = new IntersectionObserver((entradas) => {
        entradas.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
            observador.unobserve(target);
            target.animate(subir, opcoes(i * 150));
            target.querySelector(".review-stars")?.animate(preencher, opcoes(i * 150 + 500, 900));
        });
    }, { threshold: 0.15 });
    $$(".section-heading, .service-card, .gallery-item, .review-card, .contact-card")
        .forEach((el) => observador.observe(el));
}
animar();

$("#year").textContent = new Date().getFullYear();