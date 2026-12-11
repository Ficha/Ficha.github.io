#!/usr/bin/env python3
"""Genera la versión en inglés de las páginas que tienen una propia: en/index.html y en/portfolio.html.

Toma cada página en castellano (ya con los bloques comunes puestos por build_comun) y:
  - traduce lo marcado con data-i18n, data-i18n-html y data-i18n-placeholder con el
    diccionario `en` de assets/js/main.js (el mismo que usa el botón de idioma);
  - deja solo el texto en inglés de los pares data-lang-content (los que no anidan spans);
  - fija el idioma (lang="en", data-lang="en", data-lang-page="en") para que no parpadee;
  - corrige rutas relativas (la página vive un nivel más abajo) salvo los links entre
    páginas que también tienen versión en inglés;
  - cambia canonical, og:url, og:locale, título y descripción.

No hace falta editar nada en en/: se regenera entero. build_comun lo llama al terminar.

Uso:
  python build_en.py           # escribe en/
  python build_en.py --check   # no escribe; sale con 1 si en/ está desactualizado
"""
import html
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
SITIO = "https://ficha.github.io"
PAGINAS = ["index.html", "portfolio.html"]  # tienen versión propia en inglés
TRADUCCIONES = {  # textos fijos del <head> y del JSON-LD que no pasan por el diccionario
    '"jobTitle": "Redactor científico"': '"jobTitle": "Science writer"',
    '"inLanguage": "es-AR"': '"inLanguage": "en"',
    'Biólogo (UBA) y redactor científico. Traduce biotecnología, software e ideas complejas en textos claros: redacción técnica, UX writing y ghostwriting en LinkedIn. Especialista en comunicación científica en Stämm.':
        'Biologist (UBA) and science writer. Turns biotech, software and complex ideas into clear writing: technical writing, UX writing and LinkedIn ghostwriting. Science communication specialist at Stämm.',
    'aria-label="Navegación principal"': 'aria-label="Main navigation"',
    'aria-label="Cambiar a modo oscuro"': 'aria-label="Switch to dark mode"',
    '<button type="button" class="icon-btn" id="langToggle" lang="en" aria-label="Switch to English">EN</button>':
        '<button type="button" class="icon-btn" id="langToggle" lang="es" aria-label="Cambiar a español">ES</button>',
    'aria-label="Recomendación anterior"': 'aria-label="Previous recommendation"',
    'aria-label="Recomendación siguiente"': 'aria-label="Next recommendation"',
    'content="Fidel Chaves | Redactor científico"': 'content="Fidel Chaves | Science writer"',
}


# ---------------------------------------------------------------- diccionario
def leer_diccionario():
    js = (RAIZ / "assets/js/main.js").read_text(encoding="utf-8")
    i = js.index("var i18n = {") + len("var i18n = ")
    valor, _ = _objeto(js, i)
    return valor["en"]


def _saltar(s, i):
    while True:
        while i < len(s) and s[i] in " \t\r\n":
            i += 1
        if s.startswith("//", i):
            i = s.index("\n", i)
        elif s.startswith("/*", i):
            i = s.index("*/", i) + 2
        else:
            return i


def _cadena(s, i):
    q = s[i]
    i += 1
    out = []
    while s[i] != q:
        if s[i] == "\\":
            i += 1
            out.append({"n": "\n", "t": "\t"}.get(s[i], s[i]))
        else:
            out.append(s[i])
        i += 1
    return "".join(out), i + 1


def _valor(s, i):
    i = _saltar(s, i)
    if s[i] == "{":
        return _objeto(s, i)
    if s[i] in "\"'":
        v, i = _cadena(s, i)
        # concatenación "a" + "b"
        j = _saltar(s, i)
        while s[j] == "+":
            w, i = _cadena(s, _saltar(s, j + 1))
            v += w
            j = _saltar(s, i)
        return v, i
    m = re.compile(r"[^,}\]]+").match(s, i)
    return m.group(0).strip(), m.end()


def _objeto(s, i):
    assert s[i] == "{"
    i += 1
    out = {}
    while True:
        i = _saltar(s, i)
        if s[i] == "}":
            return out, i + 1
        if s[i] in "\"'":
            k, i = _cadena(s, i)
        else:
            m = re.compile(r"[A-Za-z_$][\w$]*").match(s, i)
            k, i = m.group(0), m.end()
        i = _saltar(s, i)
        assert s[i] == ":", s[i - 40:i + 40]
        v, i = _valor(s, i + 1)
        out[k] = v
        i = _saltar(s, i)
        if s[i] == ",":
            i += 1


def clave(d, ruta):
    for k in ruta.split("."):
        if not isinstance(d, dict) or k not in d:
            return None
        d = d[k]
    return d


# ---------------------------------------------------------------- html
def reemplazar_contenido(s, atributo, fn):
    """Reemplaza el contenido de cada elemento con `atributo="clave"` (respeta anidados)."""
    pat = re.compile(r"<([a-zA-Z][\w-]*)\b[^<>]*\s" + atributo + r'="([^"]+)"[^<>]*>')
    pos = 0
    out = []
    for m in pat.finditer(s):
        if m.start() < pos:
            continue
        tag, k = m.group(1), m.group(2)
        nuevo = fn(k)
        if nuevo is None:
            continue
        # buscar el cierre que corresponde
        prof, j = 1, m.end()
        abre = re.compile(r"<(/?)" + tag + r"\b[^<>]*?(/?)>")
        while prof:
            t = abre.search(s, j)
            if not t:
                raise SystemExit(f"sin cierre para <{tag}> {k}")
            if t.group(1):
                prof -= 1
            elif not t.group(2):
                prof += 1
            j = t.end()
            cierre = t.start()
        out.append(s[pos:m.end()])
        out.append(nuevo)
        pos = cierre
    out.append(s[pos:])
    return "".join(out)


def ruta_relativa(u):
    if re.match(r"^(?:[a-z]+:|//|/|#|\{)", u) or not u:
        return u
    base = re.split(r"[#?]", u)[0]
    if base in PAGINAS:
        return u
    return "../" + u


def corregir_rutas(s):
    def attr(m):
        nombre, valor = m.group(1), m.group(2)
        if nombre == "srcset":
            valor = ", ".join(" ".join([ruta_relativa(p.split()[0])] + p.split()[1:]) for p in valor.split(","))
        else:
            valor = ruta_relativa(valor)
        return f'{nombre}="{valor}"'
    return re.sub(r'\b(href|src|srcset|action|poster)="([^"]*)"', attr, s)


def traducir(origen, en):
    s = (RAIZ / origen).read_text(encoding="utf-8")
    url_es = f"{SITIO}/" + ("" if origen == "index.html" else origen)
    url_en = f"{SITIO}/en/" + ("" if origen == "index.html" else origen)
    meta_key = (re.search(r'<body[^>]*data-meta-key="([^"]+)"', s) or [None, "meta"])[1]
    meta = clave(en, meta_key) or en["meta"]
    titulo = meta.get("metaTitle") or meta.get("title")
    desc = meta.get("metaDescription") or meta.get("description")

    s = re.sub(r"<html[^>]*>", '<html lang="en" data-lang="en" data-lang-page="en">', s, count=1)
    s = re.sub(r"<title>.*?</title>", f"<title>{html.escape(titulo)}</title>", s, count=1)
    for patron in (r'(<meta name="description" content=")[^"]*', r'(<meta property="og:description" content=")[^"]*', r'(<meta name="twitter:description" content=")[^"]*'):
        s = re.sub(patron, lambda m: m.group(1) + html.escape(desc), s, count=1)
    for patron in (r'(<meta property="og:title" content=")[^"]*', r'(<meta name="twitter:title" content=")[^"]*'):
        s = re.sub(patron, lambda m: m.group(1) + html.escape(titulo), s, count=1)
    s = s.replace(f'<link rel="canonical" href="{url_es}">', f'<link rel="canonical" href="{url_en}">')
    s = s.replace(f'<meta property="og:url" content="{url_es}">', f'<meta property="og:url" content="{url_en}">')
    s = s.replace(f'"url": "{url_es}",\n  "inLanguage"', f'"url": "{url_en}",\n  "inLanguage"')
    s = s.replace('<meta property="og:locale" content="es_AR">\n<meta property="og:locale:alternate" content="en_US">',
                  '<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="es_AR">')
    s = s.replace('<meta property="og:locale" content="es_AR">', '<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="es_AR">')
    for a, b in TRADUCCIONES.items():
        s = s.replace(a, b)

    s = reemplazar_contenido(s, "data-i18n", lambda k: html.escape(v, quote=False) if isinstance(v := clave(en, k), str) else None)
    s = reemplazar_contenido(s, "data-i18n-html", lambda k: v if isinstance(v := clave(en, k), str) else None)
    s = re.sub(r'(data-i18n-placeholder="([^"]+)"[^<>]*?placeholder=")[^"]*',
               lambda m: m.group(1) + html.escape(clave(en, m.group(2)) or ""), s)
    # pares de idioma: fuera el castellano que no anida spans
    s = re.sub(r'<span data-lang-content="es">((?:(?!</?span\b).)*?)</span>', "", s, flags=re.S)
    s = corregir_rutas(s)
    aviso = f"<!-- Generado por .github/scripts/build_en.py desde /{origen}: no editar a mano -->\n"
    return s.replace("<!DOCTYPE html>\n", "<!DOCTYPE html>\n" + aviso, 1)


def main():
    check = "--check" in sys.argv
    en = leer_diccionario()
    desact = []
    for origen in PAGINAS:
        destino = RAIZ / "en" / origen
        nuevo = traducir(origen, en)
        viejo = destino.read_text(encoding="utf-8") if destino.exists() else None
        if nuevo != viejo:
            desact.append(destino.relative_to(RAIZ).as_posix())
            if not check:
                destino.parent.mkdir(exist_ok=True)
                destino.write_text(nuevo, encoding="utf-8")
    if check:
        if desact:
            print("build_en: desactualizado: " + ", ".join(desact) + " (correr build_en.py)")
            sys.exit(1)
        print("build_en: todo al día")
    else:
        print(f"build_en: {len(desact)} páginas actualizadas")


if __name__ == "__main__":
    main()
