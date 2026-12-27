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
