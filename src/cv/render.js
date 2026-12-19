// Builds the CV as an HTML string from src/data/cv.js.
// Used by the /cv page (src/cv/main.js) and by scripts/cv-html.mjs for the PDFs,
// so the page and the PDF always say the same thing.
import {
  persona, contacto, titulo, resumen, experiencia, habilidades, ordenCv, etiquetas, frasesCv,
} from '../data/cv.js'

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const segmentos = (partes) =>
  partes.map((p) => (typeof p === 'string' ? esc(p) : `<strong>${esc(p.b)}</strong>`)).join('')

const sinProtocolo = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

const liga = (url, texto = sinProtocolo(url)) => `<a href="${esc(url)}">${esc(texto)}</a>`

export function renderCv(lang = 'es') {
  if (!etiquetas[lang]) lang = 'es'
  const t = etiquetas[lang]
  const grupos = ordenCv.map((id) => habilidades.find((h) => h.id === id)).filter(Boolean)

  return `
<article class="cv" lang="${lang}">
  <header class="cv-encabezado">
    <h1>${esc(persona.name)}</h1>
    <p class="cv-titulo">${esc(titulo[lang])}</p>
    <p class="cv-contacto">
      ${liga(`mailto:${contacto.email}`, contacto.email)} ·
      ${liga(contacto.web)} ·
      ${liga(contacto.github)} ·
      ${liga(contacto.linkedin)}
    </p>
  </header>

  <section>
    <h2>${esc(t.resumen)}</h2>
    <p>${segmentos(resumen[lang])}</p>
  </section>

  <section>
    <h2>${esc(t.experiencia)}</h2>
    ${experiencia.map((exp) => `
    <div class="cv-puesto">
      <h3>${esc(exp.company)} — ${esc(exp.role[lang])}</h3>
      <p class="cv-detalle">${esc(exp.detalle[lang])}</p>
      <ul>
        ${frasesCv(exp, lang).map((f) => `<li>${segmentos(f)}</li>`).join('\n        ')}
      </ul>
    </div>`).join('')}
  </section>

  <section>
    <h2>${esc(t.habilidades)}</h2>
    <ul class="cv-habilidades">
      ${grupos.map((g) => `<li><strong>${esc(g.titulo[lang])}:</strong> ${esc(g.items[lang].join(', '))}</li>`).join('\n      ')}
    </ul>
  </section>

  <section>
    <h2>${esc(t.formacion)}</h2>
    <p>${esc(persona.degree[lang])} — ${esc(persona.school)}</p>
  </section>

  <section>
    <h2>${esc(t.enlaces)}</h2>
    <p>${liga(contacto.blog)} · ${liga(contacto.x)}</p>
  </section>
</article>`
}

// Letter size, black on white, one column: prints well and stays readable for ATS.
export const cvCss = `
@page { size: letter; margin: 14mm 16mm; }
.cv { font-family: "Inter", -apple-system, "Helvetica Neue", Arial, sans-serif; color: #111; font-size: 10.5pt; line-height: 1.4; max-width: 190mm; margin: 0 auto; }
.cv a { color: #111; text-decoration: none; }
.cv h1 { font-size: 20pt; margin: 0; letter-spacing: -0.01em; }
.cv-titulo { font-size: 12pt; margin: 2pt 0 4pt; }
.cv-contacto { font-size: 9.5pt; margin: 0; }
.cv h2 { font-size: 11pt; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 0.75pt solid #111; padding-bottom: 2pt; margin: 12pt 0 5pt; }
.cv h3 { font-size: 10.5pt; margin: 6pt 0 0; }
.cv p { margin: 0 0 4pt; }
.cv-detalle { font-size: 9.5pt; color: #333; }
.cv ul { margin: 2pt 0 4pt; padding-left: 14pt; }
.cv li { margin: 0 0 2pt; }
.cv-habilidades { list-style: none; padding-left: 0; }
`
