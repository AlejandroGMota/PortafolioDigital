// Single source for the text of the site and the CV (es/en).
// Plain JS on purpose: scripts/cv-html.mjs imports it from Node, without JSX.
// Text segments: a string is plain text, { b: '...' } is bold.

export const persona = {
  name: 'Enrique Alejandro Garcia Mota',
  degree: { es: 'Ingeniero en Entornos Virtuales y Negocios Digitales', en: 'B.Eng. in Virtual Environments and Digital Business' },
  school: 'UTMR',
  programmingStartYear: 2019,
}

export const contacto = {
  email: 'cmke14y@gmail.com',
  web: 'https://alejandrogmota.com',
  blog: 'https://blog.alejandrogmota.com/',
  github: 'https://github.com/alejandrogmota',
  linkedin: 'https://www.linkedin.com/in/alejandrogmota/',
  x: 'https://x.com/alejandrogmota',
}

export const titulo = {
  es: 'Full Stack Developer · Backend con Go y Node.js',
  en: 'Full Stack Developer · Backend with Go and Node.js',
}

export const resumen = {
  es: [
    'Construyo software escalable y entiendo el negocio detrás de cada producto. Desarrollo backend con ',
    { b: 'Go' }, ' y ', { b: 'Node.js' }, ', arquitecturas de ', { b: 'microservicios' },
    ' y pipelines de ', { b: 'CI/CD' }, '; programo desde 2019. Fundé y opero ', { b: 'Celinki' },
    ', lo que me da el lado comercial: marketing, operaciones y producto.',
  ],
  en: [
    'I build scalable software and understand the business behind each product. I work on backend with ',
    { b: 'Go' }, ' and ', { b: 'Node.js' }, ', ', { b: 'microservices' }, ' architectures and ',
    { b: 'CI/CD' }, ' pipelines; programming since 2019. I founded and run ', { b: 'Celinki' },
    ', which gives me the commercial side: marketing, operations and product.',
  ],
}

// Each sentence is a bullet in the CV and part of the paragraph on the site.
// soloSitio: shown on the site, left out of the CV.
export const experiencia = [
  {
    company: 'Xeleva Group',
    role: { es: 'Full Stack Developer', en: 'Full Stack Developer' },
    detalle: { es: 'Remoto · ~20 h por semana', en: 'Remote · ~20 h per week' },
    tags: ['Go', 'Node.js', 'Docker', 'Kubernetes', 'MongoDB'],
    frases: {
      es: [
        ['Desarrollo de sistemas backend escalables con ', { b: 'Go' }, ' y ', { b: 'Node.js' }, '.'],
        ['Implementación de arquitecturas de ', { b: 'microservicios' }, '.'],
        ['Gestión de infraestructura con ', { b: 'Docker' }, ' y ', { b: 'Kubernetes' }, '.'],
        ['Configuración de pipelines de CI/CD con ', { b: 'GitHub Actions' }, ' y monitoreo con ', { b: 'Prometheus' }, '.'],
      ],
      en: [
        ['Building scalable backend systems with ', { b: 'Go' }, ' and ', { b: 'Node.js' }, '.'],
        ['Implementing ', { b: 'microservices' }, ' architectures.'],
        ['Managing infrastructure with ', { b: 'Docker' }, ' and ', { b: 'Kubernetes' }, '.'],
        ['Setting up CI/CD pipelines with ', { b: 'GitHub Actions' }, ' and monitoring with ', { b: 'Prometheus' }, '.'],
      ],
    },
  },
  {
    company: 'Celinki',
    role: { es: 'Emprendedor — 3 años', en: 'Founder — 3 years' },
    detalle: { es: 'Venta y reparación de accesorios para celulares', en: 'Phone accessories sales and repair' },
    tags: ['E-commerce', 'Marketing Digital', 'Operaciones', 'Análisis Financiero'],
    frases: {
      es: [
        ['Fundé y opero un negocio de venta y reparación de accesorios para celulares.'],
        ['Responsable de ', { b: 'marketing' }, ', operaciones y finanzas.'],
        { soloSitio: true, texto: ['Me dio perspectiva real sobre lo que significa construir algo que funcione — no solo técnicamente, sino ', { b: 'comercialmente' }, '.'] },
      ],
      en: [
        ['Founded and run a business that sells and repairs phone accessories.'],
        ['In charge of ', { b: 'marketing' }, ', operations and finance.'],
        { soloSitio: true, texto: ['It gave me a real sense of what it takes to build something that works — not only technically, but ', { b: 'commercially' }, '.'] },
      ],
    },
  },
]

// The site shows the groups in this order; the CV uses ordenCv.
export const habilidades = [
  { id: 'frontend', titulo: { es: 'Frontend', en: 'Frontend' }, items: { es: ['HTML5, CSS3, JavaScript (ES6+)', 'React', 'Material-UI'], en: ['HTML5, CSS3, JavaScript (ES6+)', 'React', 'Material-UI'] } },
  { id: 'backend', titulo: { es: 'Backend', en: 'Backend' }, items: { es: ['Node.js', 'Go (Golang) + Gorilla Mux', 'Python', 'REST APIs'], en: ['Node.js', 'Go (Golang) + Gorilla Mux', 'Python', 'REST APIs'] } },
  { id: 'datos', titulo: { es: 'Bases de Datos', en: 'Databases' }, items: { es: ['MongoDB', 'MySQL', 'Redis'], en: ['MongoDB', 'MySQL', 'Redis'] } },
  { id: 'devops', titulo: { es: 'DevOps & Herramientas', en: 'DevOps & Tools' }, items: { es: ['Git & GitHub', 'Docker', 'Kubernetes', 'AWS', 'GitHub Actions (CI/CD)', 'Prometheus (monitoreo)'], en: ['Git & GitHub', 'Docker', 'Kubernetes', 'AWS', 'GitHub Actions (CI/CD)', 'Prometheus (monitoring)'] } },
  { id: 'mensajes', titulo: { es: 'Message Brokers & Testing', en: 'Message Brokers & Testing' }, items: { es: ['RabbitMQ', 'Testing unitario'], en: ['RabbitMQ', 'Unit testing'] } },
  {
    id: 'negocio',
    titulo: { es: 'Business & Management', en: 'Business & Management' },
    items: {
      es: ['Gestión de negocios digitales', 'Estrategia comercial y operaciones', 'Comercio internacional', 'Análisis económico y financiero', 'Planeación estratégica'],
      en: ['Digital business management', 'Commercial strategy and operations', 'International trade', 'Economic and financial analysis', 'Strategic planning'],
    },
  },
]

export const ordenCv = ['backend', 'datos', 'devops', 'mensajes', 'frontend', 'negocio']

export const etiquetas = {
  es: { resumen: 'Perfil', experiencia: 'Experiencia', habilidades: 'Habilidades', formacion: 'Formación', enlaces: 'Enlaces', archivo: 'CV-Enrique-Garcia-es.pdf' },
  en: { resumen: 'Profile', experiencia: 'Experience', habilidades: 'Skills', formacion: 'Education', enlaces: 'Links', archivo: 'CV-Enrique-Garcia-en.pdf' },
}

export const frasesCv = (exp, lang) =>
  exp.frases[lang].filter((f) => !f.soloSitio)

export const frasesSitio = (exp, lang) =>
  exp.frases[lang].map((f) => (f.soloSitio ? f.texto : f))

export const rutaPdf = (lang) => `/cv/${etiquetas[lang].archivo}`
