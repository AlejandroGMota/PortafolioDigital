// Writes the CV as standalone HTML (es and en) for scripts/cv-pdf.py.
// Usage: node scripts/cv-html.mjs <output folder>
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { renderCv, cvCss } from '../src/cv/render.js'

const salida = process.argv[2]
if (!salida) {
  console.error('Uso: node scripts/cv-html.mjs <carpeta de salida>')
  process.exit(1)
}
mkdirSync(salida, { recursive: true })
for (const lang of ['es', 'en']) {
  const html = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>CV</title><style>${cvCss}</style></head><body>${renderCv(lang)}</body></html>`
  writeFileSync(join(salida, `cv-${lang}.html`), html)
  console.log(`cv-${lang}.html`)
}
