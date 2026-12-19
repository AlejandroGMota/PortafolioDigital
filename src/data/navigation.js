import { rutaPdf } from './cv.js'

export const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Tecnologías', href: '#tecnologias' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
  { label: 'Descargar CV', href: rutaPdf('es'), descarga: true },
]
