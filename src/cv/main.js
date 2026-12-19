import { renderCv, cvCss } from './render.js'
import { rutaPdf } from '../data/cv.js'

const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es'
const textos = {
  es: { pdf: 'Descargar PDF', otro: 'English', imprimir: 'Imprimir', inicio: '← alejandrogmota.com' },
  en: { pdf: 'Download PDF', otro: 'Español', imprimir: 'Print', inicio: '← alejandrogmota.com' },
}[lang]

document.documentElement.lang = lang
const estilo = document.createElement('style')
estilo.textContent = cvCss + `
body { margin: 0; background: #f2f2f2; }
.cv-barra { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; padding: 12px 16px; font-family: -apple-system, "Segoe UI", Roboto, Arial, sans-serif; font-size: 14px; }
.cv-barra a { color: #111; }
.cv-acciones { display: flex; gap: 8px; flex-wrap: wrap; }
.cv-boton { background: #111; color: #fff !important; border: 1px solid #111; border-radius: 6px; padding: 8px 12px; text-decoration: none; font: inherit; cursor: pointer; }
.cv-boton-sec { background: #fff; color: #111 !important; }
#cv { background: #fff; max-width: 216mm; margin: 0 auto 24px; padding: 14mm 16mm; box-sizing: border-box; box-shadow: 0 1px 4px rgba(0,0,0,.15); }
@media (max-width: 600px) { #cv { padding: 18px 16px; } }
@media print {
  body { background: #fff; }
  .cv-barra { display: none; }
  #cv { box-shadow: none; padding: 0; margin: 0; max-width: none; }
}`
document.head.appendChild(estilo)

document.getElementById('cv').innerHTML = renderCv(lang)
const pdf = document.getElementById('cv-pdf')
pdf.href = rutaPdf(lang)
pdf.textContent = textos.pdf
const otro = document.getElementById('cv-idioma')
otro.href = lang === 'en' ? '/cv/' : '/cv/?lang=en'
otro.textContent = textos.otro
const imprimir = document.getElementById('cv-imprimir')
imprimir.textContent = textos.imprimir
imprimir.addEventListener('click', () => window.print())
document.title = lang === 'en' ? 'Resume · Enrique Alejandro Garcia Mota' : 'CV · Enrique Alejandro Garcia Mota'
