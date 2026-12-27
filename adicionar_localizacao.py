"""Coloque na pasta do site e rode: python adicionar_localizacao.py"""
import re, shutil, sys
from pathlib import Path

ENDERECO = "Rua Exemplo, 123 - Centro, São Paulo - SP"  # troque para cada cliente

html = Path("index.html").read_text(encoding="utf-8")
css = Path("style.css").read_text(encoding="utf-8")
if 'id="location"' in html:
    sys.exit("A seção já existe.")

from urllib.parse import quote_plus
mapa = "https://www.google.com/maps/search/?api=1&amp;query=" + quote_plus(ENDERECO)

secao = f'''<section id="location" class="section location-section">
            <div class="container">
                <div class="section-heading">
                    <span class="section-tag">ONDE ESTAMOS</span>
                    <h2>NOSSA <strong>LOCALIZAÇÃO</strong></h2>
                    <p>Conheça o espaço e veja como chegar.</p>
                </div>
                <div class="location-photos">
                    <img src="images/local-01.jpg" alt="Fachada da barbearia" loading="lazy">
                    <img src="images/local-02.jpg" alt="Cadeiras de atendimento" loading="lazy">
                    <img src="images/local-03.jpg" alt="Área de espera" loading="lazy">
                </div>
                <div class="location-info">
                    <p>{ENDERECO}</p>
                    <a href="{mapa}" target="_blank" rel="noopener noreferrer" class="button button-primary">ABRIR NO GOOGLE MAPS ↗</a>
                </div>
            </div>
        </section>

        '''

html, n = re.subn(r'<section\s+id="contact"', lambda m: secao + m[0], html, count=1)
if not n:
    sys.exit("Não encontrei a seção de contato; nada foi alterado.")
html = re.sub(r'<a href="#contact">', '<a href="#location">Localização</a>\n                <a href="#contact">', html, count=1)

css += '''
/* localizacao */
.location-photos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.location-photos img { height: 320px; background: var(--black-card); }
.location-info { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 20px; margin-top: 12px; padding: 30px; border: 1px solid var(--border); }
@media (max-width: 600px) {
    .location-photos { grid-template-columns: 1fr; }
    .location-photos img { height: 220px; }
}
'''

for nome, texto in (("index.html", html), ("style.css", css)):
    shutil.copy(nome, nome + ".antes-localizacao")
    Path(nome).write_text(texto, encoding="utf-8")
print("Seção adicionada.")