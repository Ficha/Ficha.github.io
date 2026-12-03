#!/usr/bin/env python3
"""Arma la tesis de licenciatura a partir de .github/scripts/tesis/tesis.md:
  - tesis/index.html                 (página web; molde = ensayos/_template.html)
  - tesis/chaves-2021-tesis.epub     (ebook, con pandoc)
  - tesis/chaves-2021-tesis.pdf      (PDF, imprimiendo una versión de lectura con Chromium)

Uso, desde la raíz del repo:  python .github/scripts/build_tesis.py [--sin-pdf] [--sin-epub]
Requiere pandoc. El PDF requiere Node con Playwright (Chromium); si no está, usar --sin-pdf.
No editar tesis/index.html a mano: se regenera. El texto vive en .github/scripts/tesis/tesis.md.
"""
import datetime as dt
import html
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
FUENTE = RAIZ / ".github/scripts/tesis/tesis.md"
MOLDE = RAIZ / "ensayos/_template.html"
SALIDA = RAIZ / "tesis"
SLUG = "chaves-2021-tesis"
URL = "https://ficha.github.io/tesis/"

TITULO = "Pluralismos versus monismos en las ciencias históricas de la vida: el caso de la domesticación animal en el Pleistoceno Tardío"
TITULO_CORTO = "Pluralismos versus monismos en las ciencias históricas de la vida"
DESCRIPCION = ("Tesis de Licenciatura en Ciencias Biológicas (UBA, 2021). Cómo antropología, arqueología, "
               "genética y biología evolutiva explican la domesticación animal.")
FECHA_TESIS = "2021-12"
DIRECTORA = "Ana Liza Tropea"
LUGAR = "Grupo de Investigación en Biología Evolutiva (GIBE), FCEN, UBA"


def pandoc(args, entrada=None):
    r = subprocess.run(["pandoc", *args], input=entrada, capture_output=True, text=True, encoding="utf-8")
    if r.returncode != 0:
        sys.exit("pandoc falló:\n" + r.stderr)
    return r.stdout


def separar_abstract(md):
    """Devuelve (md sin el Abstract, texto del Abstract) para usarlo en la versión en inglés."""
    m = re.search(r"^# Abstract\n(.*?)(?=^# )", md, flags=re.M | re.S)
    return (m.group(1).strip() if m else "")


def cuerpo_html(md):
    frag = pandoc(["-f", "markdown+smart", "-t", "html5", "--shift-heading-level-by=1",
                   "--id-prefix=", "--wrap=none"], md)
    # tablas: contenedor desplazable y enfocable (accesible en celular)
    frag = re.sub(r"<table[^>]*>", '<div class="tesis-tabla" tabindex="0" role="region" aria-label="Tabla"><table>', frag)
    frag = frag.replace("</table>", "</table></div>")
    frag = re.sub(r"<colgroup>.*?</colgroup>", "", frag, flags=re.S)
    # notas al pie con la clase del diario
    frag = re.sub(r'<(?:section|aside) id="footnotes"[^>]*>\s*(?:<hr\s*/?>)?',
                  '<section id="notas" class="tesis-notas" role="doc-endnotes"><h2>Notas</h2>', frag)
    frag = re.sub(r'</ol>\s*</aside>', '</ol></section>', frag)

    return frag


def indice(frag):
    items, abierto = [], False
    for nivel, ident, texto in re.findall(r'<h([23]) id="([^"]+)">(.*?)</h\1>', frag):
        texto = re.sub("<[^>]+>", "", texto)
        if nivel == "2":
            if abierto:
                items.append("</ol></li>")
            items.append(f'<li><a href="#{ident}">{texto}</a><ol>')
            abierto = True
        else:
            items.append(f'<li><a href="#{ident}">{texto}</a></li>')
    if abierto:
        items.append("</ol></li>")
    s = "".join(items).replace("<ol></ol>", "")
    return f'<ol class="tesis-indice__lista">{s}</ol>'


def pagina(frag, abstract_html, palabras):
    molde = MOLDE.read_text(encoding="utf-8")
    hoy = dt.date.today().isoformat()
    t = html.escape(TITULO_CORTO)
    d = html.escape(DESCRIPCION)
    reemplazos = [
        (r"<title>.*?</title>", "<title>Tesis: pluralismo y domesticación animal | Fidel Chaves</title>"),
        (r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{d}">'),
        (r'<meta name="robots" content="[^"]*">', '<meta name="robots" content="index, follow">'),
        (r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{URL}">'),
        (r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="Tesis: {t} | Fidel Chaves">'),
        (r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{d}">'),
        (r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{URL}">\n<meta property="og:image:alt" content="Fidel Chaves, sitio personal">'),
    ]
    for a, b in reemplazos:
        molde = re.sub(a, lambda _m, b=b: b, molde, count=1, flags=re.S)
    molde = re.sub(r"\s*<!-- TODO[^>]*-->", "", molde)
    ld = f'''<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "Thesis",
  "name": {json_str(TITULO)},
  "inSupportOf": "Licenciatura en Ciencias Biológicas",
  "url": "{URL}",
  "author": {{ "@type": "Person", "name": "Fidel Chaves", "url": "https://ficha.github.io/" }},
  "contributor": {{ "@type": "Person", "name": "{DIRECTORA}", "roleName": "Directora" }},
  "sourceOrganization": {{ "@type": "CollegeOrUniversity", "name": "Universidad de Buenos Aires, Facultad de Ciencias Exactas y Naturales" }},
  "datePublished": "{FECHA_TESIS}",
  "dateModified": "{hoy}",
  "inLanguage": "es",
  "encoding": [
    {{ "@type": "MediaObject", "encodingFormat": "application/pdf", "contentUrl": "{URL}{SLUG}.pdf" }},
    {{ "@type": "MediaObject", "encodingFormat": "application/epub+zip", "contentUrl": "{URL}{SLUG}.epub" }}
  ]
}}
</script>'''
    molde = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda _m: ld, molde, count=1, flags=re.S)
    molde = molde.replace('data-meta-key="TODO_metaKey"', 'data-meta-key="tesis" data-keep-meta')

    minutos = round(palabras / 230)
    articulo = f'''<article class="section wrap--narrow wrap tesis">
    <p class="hero__eyebrow"><span data-lang-content="es">Tesis de licenciatura · UBA · 2021</span><span data-lang-content="en" lang="en">Undergraduate thesis · UBA · 2021</span></p>
    <h1 class="tesis__titulo">{html.escape(TITULO)}</h1>
    <p class="section__lead"><span data-lang-content="es">¿Puede una sola explicación dar cuenta de la domesticación animal? Antropología, arqueología, genética y biología evolutiva responden distinto, y esta tesis analiza por qué.</span><span data-lang-content="en" lang="en">Can a single explanation account for animal domestication? Anthropology, archaeology, genetics and evolutionary biology answer differently; this thesis looks at why.</span></p>
    <dl class="tesis-ficha">
      <div><dt><span data-lang-content="es">Autor</span><span data-lang-content="en" lang="en">Author</span></dt><dd>Fidel Chaves</dd></div>
      <div><dt><span data-lang-content="es">Directora</span><span data-lang-content="en" lang="en">Advisor</span></dt><dd>{DIRECTORA}</dd></div>
      <div><dt><span data-lang-content="es">Lugar</span><span data-lang-content="en" lang="en">Institution</span></dt><dd>{LUGAR}</dd></div>
      <div><dt><span data-lang-content="es">Extensión</span><span data-lang-content="en" lang="en">Length</span></dt><dd>{format(palabras, ",").replace(",", ".")} <span data-lang-content="es">palabras · {minutos // 60} h {minutos % 60} min de lectura</span><span data-lang-content="en" lang="en">words (Spanish)</span></dd></div>
    </dl>
    <p class="tesis-descargas">
      <a class="btn btn--accent" href="{SLUG}.pdf" download>PDF</a>
      <a class="btn btn--ghost" href="{SLUG}.epub" download>EPUB</a>
    </p>
    <p class="tesis-version"><span data-lang-content="es">Versión corregida y editada en 2026 a partir del original presentado en diciembre de 2021. El contenido y las conclusiones no cambiaron.</span><span data-lang-content="en" lang="en">Corrected and edited in 2026 from the original submitted in December 2021. Content and conclusions are unchanged.</span></p>

    <div data-lang-content="en" lang="en">
      <div class="prose prose--diario">
        <h2>Abstract</h2>
        {abstract_html}
        <p><em>The full text is available in Spanish only.</em></p>
      </div>
    </div>

    <div data-lang-content="es">
      <details class="tesis-indice" open>
        <summary>Índice</summary>
        {indice(frag)}
      </details>
      <div class="prose prose--diario tesis-cuerpo">
        {frag}
      </div>
    </div>

    <p class="section__lead" style="margin-top:2rem;">
      <a href="../blog.html" data-i18n="blog.backToBlog">← Volver al blog</a>
    </p>
  </article>'''
    molde = re.sub(r'<article class="section wrap--narrow wrap">.*?</article>', lambda _m: articulo, molde, count=1, flags=re.S)
    return molde


def json_str(s):
    import json
    return json.dumps(s, ensure_ascii=False)


def epub(md):
    meta = SALIDA / "_epub.css"
    meta.write_text(CSS_LECTURA, encoding="utf-8")
    try:
        pandoc(["-f", "markdown+smart", "-t", "epub3", "-o", str(SALIDA / f"{SLUG}.epub"),
                "--toc", "--toc-depth=2", "--split-level=1", f"--css={meta}",
                f"--epub-embed-font={RAIZ / 'assets/fonts/newsreader-normal-latin.woff2'}",
                f"--epub-embed-font={RAIZ / 'assets/fonts/newsreader-italic-latin.woff2'}",
                f"--resource-path={SALIDA}",
                "--metadata", f"title={TITULO}", "--metadata", "author=Fidel Chaves",
                "--metadata", "lang=es-AR", "--metadata", f"date={FECHA_TESIS}",
                "--metadata", "publisher=Facultad de Ciencias Exactas y Naturales, Universidad de Buenos Aires",
                "--metadata", f"description={DESCRIPCION}"], portada_md() + md)
    finally:
        meta.unlink(missing_ok=True)


def portada_md():
    return (f"---\ntitle: \"{TITULO}\"\n---\n\n"
            f"::: portada\n**Universidad de Buenos Aires**  \nFacultad de Ciencias Exactas y Naturales  \n"
            f"Tesis de Licenciatura en Ciencias Biológicas\n\n"
            f"Autor: Fidel Chaves  \nDirectora: {DIRECTORA}  \n{LUGAR}  \nDiciembre de 2021\n\n"
            f"*Versión corregida, 2026.*\n:::\n\n")


def pdf(md):
    cuerpo = pandoc(["-f", "markdown+smart", "-t", "html5", "-s", "--wrap=none", "--toc", "--toc-depth=2",
                     "--variable", f"directora={DIRECTORA}", "--variable", f"lugar={LUGAR}",
                     "--metadata", f"title={TITULO}", "--metadata", "lang=es-AR",
                     "--variable", "css=" + CSS_LECTURA.replace("url(\"fonts/", "url(\"fonts/"),
                     "--template", str(PLANTILLA_PDF)], md)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        (tmp / "t.html").write_text(cuerpo, encoding="utf-8")
        for f in (SALIDA / "figuras").glob("*") if (SALIDA / "figuras").exists() else []:
            (tmp / "figuras").mkdir(exist_ok=True)
            shutil.copy(f, tmp / "figuras" / f.name)
        fuentes = tmp / "fonts"
        fuentes.mkdir()
        for f in (RAIZ / "assets/fonts").glob("newsreader-*.woff2"):
            shutil.copy(f, fuentes / f.name)
        js = f'''
const {{ chromium }} = require('playwright');
(async () => {{
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://{(tmp / "t.html").as_posix()}', {{ waitUntil: 'networkidle' }});
  await p.pdf({{ path: '{(SALIDA / f"{SLUG}.pdf").as_posix()}', format: 'A4', printBackground: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font:9px Georgia,serif;text-align:center;color:#555"><span class="pageNumber"></span></div>',
    margin: {{ top: '22mm', bottom: '22mm', left: '24mm', right: '24mm' }} }});
  await b.close();
}})();'''
        (tmp / "imprimir.js").write_text(js, encoding="utf-8")
        r = subprocess.run(["node", str(tmp / "imprimir.js")], capture_output=True, text=True)
        if r.returncode != 0:
            sys.exit("No se pudo generar el PDF (¿Node con Playwright?). Usá --sin-pdf.\n" + r.stderr)


CSS_LECTURA = """
@font-face { font-family: "Newsreader"; src: url("fonts/newsreader-normal-latin.woff2"), url("../fonts/newsreader-normal-latin.woff2") format("woff2"); font-style: normal; }
@font-face { font-family: "Newsreader"; src: url("fonts/newsreader-italic-latin.woff2"), url("../fonts/newsreader-italic-latin.woff2") format("woff2"); font-style: italic; }
body { font-family: "Newsreader", Georgia, serif; font-size: 11.5pt; line-height: 1.55; color: #111; hyphens: auto; }
h1, h2, h3, h4 { font-weight: 600; line-height: 1.2; hyphens: none; }
h1 { font-size: 1.7em; margin: 0 0 1em; break-before: page; }
h2 { font-size: 1.3em; margin: 1.6em 0 .6em; }
h3 { font-size: 1.1em; margin: 1.4em 0 .5em; }
h4 { font-size: 1em; font-style: italic; margin: 1.2em 0 .4em; }
p { margin: 0 0 .7em; text-align: justify; orphans: 3; widows: 3; }
blockquote { margin: 1em 2em; font-style: italic; }
table { border-collapse: collapse; width: 100%; font-size: 8.5pt; line-height: 1.3; margin: 1em 0; break-inside: auto; }
th, td { border: .5pt solid #888; padding: 3pt 4pt; vertical-align: top; text-align: left; }
th { background: #eee; }
tr { break-inside: avoid; }
img { max-width: 100%; }
.portada { hyphens: none; text-align: center; height: 245mm; display: flex; flex-direction: column; justify-content: space-between; padding: 10mm 0; }
.portada p { text-align: center; margin: 0; }
.portada__inst { font-size: 1.15em; font-weight: 600; }
.portada__tipo { font-style: italic; }
.portada__titulo { font-size: 1.9em; line-height: 1.25; font-weight: 600; }
.portada__datos, .portada__fecha { line-height: 1.7; }
nav#TOC { break-before: page; }
nav#TOC li { margin: .25em 0; }
nav#TOC ol, nav#TOC ul { list-style: none; padding-left: 1.2em; }
nav#TOC > ol, nav#TOC > ul { padding-left: 0; }
nav#TOC a { color: inherit; text-decoration: none; }
a { color: inherit; }
section.footnotes { font-size: .9em; }
"""

PLANTILLA_PDF = RAIZ / ".github/scripts/tesis/pdf.html"


def main():
    sin_pdf = "--sin-pdf" in sys.argv
    sin_epub = "--sin-epub" in sys.argv
    md = FUENTE.read_text(encoding="utf-8")
    SALIDA.mkdir(exist_ok=True)
    fuente_fig = FUENTE.parent / "figuras"
    if fuente_fig.exists():
        shutil.copytree(fuente_fig, SALIDA / "figuras", dirs_exist_ok=True)
    abstract = separar_abstract(md)
    abstract_html = pandoc(["-f", "markdown+smart", "-t", "html5", "--wrap=none"], abstract)
    frag = cuerpo_html(md)
    palabras = len(re.sub(r"[#*\[\]^|`>-]", " ", md).split())
    (SALIDA / "index.html").write_text(pagina(frag, abstract_html, palabras), encoding="utf-8")
    print("tesis/index.html")
    if not sin_epub:
        epub(md)
        print(f"tesis/{SLUG}.epub")
    if not sin_pdf:
        pdf(md)
        print(f"tesis/{SLUG}.pdf")


if __name__ == "__main__":
    main()
