"""Coloque na pasta do site e rode: python aplicar_correcoes.py"""
import re, shutil, sys
from pathlib import Path

def ler(n): return Path(n).read_text(encoding="utf-8")

html, css = ler("index.html"), ler("style.css")
ler("script.js")
if "/* correcoes-v1 */" in css:
    sys.exit("As correções já foram aplicadas.")
for n in ("index.html", "style.css", "script.js"):
    shutil.copy(n, n + ".bak")

# HTML
html = re.sub(r'(class="service-footer")\s+style="[^"]*"', r'\1', html)
html = re.sub(r'gallery-item\s+gallery-wide', 'gallery-item', html)
html = html.replace("</nav>", '    <a href="#booking" class="nav-cta">Agendar horário</a>\n            </nav>', 1)
html = re.sub(r'(https://wa\.me/\d+)"', r'\1?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio."', html)
icone = ('<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
         'stroke-width="2" stroke-linejoin="round" aria-hidden="true">'
         '<path d="M21 12a9 9 0 0 1-13 8l-5 1 1.5-4.5A9 9 0 1 1 21 12z"/></svg>')
html = re.sub(r'(aria-label="Agendar pelo WhatsApp"\s*>)\s*W\s*(</a>)', lambda m: m[1] + icone + m[2], html)
head = '''    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%23c8102e'/><text x='16' y='23' font-size='20' text-anchor='middle' fill='white'>P</text></svg>">
    <meta property="og:type" content="website">
    <meta property="og:title" content="Barbearia Prime">
    <meta property="og:description" content="Cortes, barba e estilo. Agende seu horário.">
    <meta property="og:image" content="images/hero.jpg">
    <script type="application/ld+json">
    {"@context":"https://schema.org","@type":"BarberShop","name":"Barbearia Prime",
     "telephone":"+55-11-99999-9999",
     "address":{"@type":"PostalAddress","streetAddress":"Rua Exemplo, 123","addressLocality":"São Paulo","addressRegion":"SP","addressCountry":"BR"},
     "openingHours":"Tu-Sa 09:00-20:00"}
    </script>
</head>'''
html = html.replace("</head>", head, 1)

# CSS
css = re.sub(r'\.service-footer[^{}]*\{[^{}]*\}', '', css)
css = re.sub(r'font-size:\s*(?:[6-9]|1[01])px', 'font-size: 12px', css)
css += '''
/* correcoes-v1 */
.service-card { display: flex; flex-direction: column; }
.service-content { margin-bottom: 25px; }
.service-icon { flex-shrink: 0; }
.service-footer { display: flex; flex-direction: column; margin-top: auto; }
.service-footer span { color: var(--white-soft); font-size: 12px; }
.service-footer strong { color: var(--yellow); font: 400 34px/1 var(--font-title); }
.logo-sub, .footer-logo small { font-size: 9px; }
.nav-cta { display: none; }
a:focus-visible, button:focus-visible { outline: 3px solid var(--yellow); outline-offset: 3px; }
@media (max-width: 850px) {
    nav .nav-cta { display: block; color: var(--yellow); }
    nav { max-height: calc(100dvh - 72px); overflow-y: auto; }
    .menu-toggle span { transition: transform .2s; }
    .menu-toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    .menu-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
    .menu-toggle[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
}
@media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { transition: none !important; }
}
'''

js = '''const header = document.getElementById("header");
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
'''

for nome, texto in (("index.html", html), ("style.css", css), ("script.js", js)):
    Path(nome).write_text(texto, encoding="utf-8")
print("Pronto. Os originais foram salvos com a extensão .bak")