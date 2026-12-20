"""Turns the HTML from scripts/cv-html.mjs into the PDFs in public/cv/.

Usage: python3 scripts/cv-pdf.py <folder with cv-es.html and cv-en.html>
Needs WeasyPrint (Mac: brew install weasyprint). The text stays selectable,
which is what ATS filters read.
"""
import sys
from pathlib import Path

from weasyprint import HTML

ARCHIVOS = {"es": "CV-Enrique-Garcia-es.pdf", "en": "CV-Enrique-Garcia-en.pdf"}


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Uso: python3 scripts/cv-pdf.py <carpeta con cv-es.html y cv-en.html>")
    origen = Path(sys.argv[1])
    destino = Path(__file__).resolve().parent.parent / "public" / "cv"
    destino.mkdir(parents=True, exist_ok=True)
    for lang, nombre in ARCHIVOS.items():
        html = origen / f"cv-{lang}.html"
        doc = HTML(filename=str(html)).render()
        doc.write_pdf(destino / nombre)
        print(f"{nombre}: {len(doc.pages)} página(s)")


if __name__ == "__main__":
    main()
