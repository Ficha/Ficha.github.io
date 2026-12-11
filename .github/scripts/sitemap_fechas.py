"""Pone en cada <lastmod> de sitemap.xml la fecha del último commit que tocó esa página.

Uso: python .github/scripts/sitemap_fechas.py   (necesita el historial completo: no sirve en un clon --depth 1)
Lo corre a mano quien publica; build_diario.py ya pone así las fechas de los ensayos.
"""
import re, subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
SITIO = "https://ficha.github.io"


def ruta(loc):
    rel = loc[len(SITIO):].lstrip("/")
    if rel == "" or rel.endswith("/"):
        rel += "index.html"
    return RAIZ / rel


def fecha(p):
    r = subprocess.run(["git", "-C", str(RAIZ), "log", "-1", "--format=%cs", "--", str(p)],
                       capture_output=True, text=True).stdout.strip()
    return r


def main():
    if subprocess.run(["git", "-C", str(RAIZ), "rev-parse", "--is-shallow-repository"],
                      capture_output=True, text=True).stdout.strip() == "true":
        raise SystemExit("sitemap_fechas: el clon es superficial; hace falta el historial completo")
    sm = RAIZ / "sitemap.xml"
    s = sm.read_text(encoding="utf-8")
    cambios = 0

    def poner(m):
        nonlocal cambios
        loc, viejo = m.group(1), m.group(2)
        p = ruta(loc)
        nuevo = fecha(p) if p.exists() else ""
        if nuevo and nuevo != viejo:
            cambios += 1
            return m.group(0).replace(f"<lastmod>{viejo}</lastmod>", f"<lastmod>{nuevo}</lastmod>")
        return m.group(0)

    s = re.sub(r"<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>", poner, s)
    sm.write_text(s, encoding="utf-8")
    print(f"sitemap_fechas: {cambios} fechas corregidas")


if __name__ == "__main__":
    main()
