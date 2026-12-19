import { persona } from './cv.js'

export const profile = {
  name: persona.name,
  birthDate: new Date(2001, 2, 20),
  title: 'Full Stack Developer & Emprendedor Digital',
  headline: 'Construyo software escalable y entiendo el negocio detrás de cada producto',
  degree: persona.degree.es,
  programmingStartYear: persona.programmingStartYear,
}
