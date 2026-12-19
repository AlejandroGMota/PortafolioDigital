# Portfolio Digital - Enrique Alejandro Garcia Mota

Portafolio web profesional enfocado en tecnologías de desarrollo full stack, arquitectura de microservicios y DevOps.

## Descripción

Este portafolio presenta mi experiencia como Full Stack Developer especializado en tecnologías backend modernas, arquitectura de microservicios y prácticas DevOps. El sitio está construido con HTML5, CSS3 y JavaScript vanilla, priorizando rendimiento, accesibilidad y diseño responsive.

## Características

- **Diseño Responsive**: Optimizado para todos los dispositivos (desktop, tablet, mobile)
- **Rendimiento Optimizado**: Carga rápida sin dependencias de frameworks pesados
- **Animaciones Suaves**: Transiciones y efectos visuales con CSS3
- **SEO Optimizado**: Meta tags y estructura semántica para mejor indexación
- **Accesibilidad**: Cumple con estándares de accesibilidad web

## Stack Tecnológico Presentado

### Backend
- Node.js
- Go (Golang) con Gorilla Mux
- REST APIs

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- React
- Material-UI

### Bases de Datos
- MongoDB
- MySQL
- Redis

### DevOps & Herramientas
- Docker
- Kubernetes
- GitHub Actions (CI/CD)
- Prometheus
- Git & GitHub

### Message Brokers & Testing
- RabbitMQ
- Testing unitario

## Estructura del Proyecto

```
PortafolioDigital/
├── docs/
│   ├── css/
│   │   └── tech-portfolio.css    # Estilos principales
│   ├── js/
│   │   ├── menu.js                # Lógica del menú y animaciones
│   │   ├── profile.js             # Datos del perfil
│   │   └── animations.js          # Animaciones adicionales
│   ├── index.html                 # Página principal
│   └── favicon.PNG                # Icono del sitio
└── README.md
```

## Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional para desarrollo)

## Deployment

El sitio está configurado para deployment en GitHub Pages:

- **URL de producción**: [alejandrogmota.github.io](https://alejandrogmota.github.io/PortafolioDigital/)
- **Branch de deployment**: `main`
- **Directorio**: `/docs`

## CV descargable

El texto del CV y el de las secciones de Experiencia y Stack sale de un solo archivo: `src/data/cv.js` (es y en). Si cambias algo ahí, cambia en el sitio y en el CV.

- **En línea**: `/cv/` (español) y `/cv/?lang=en` (inglés). Se imprime en una hoja carta con el botón Imprimir.
- **PDF**: `public/cv/CV-Enrique-Garcia-es.pdf` y `public/cv/CV-Enrique-Garcia-en.pdf`. Los botones «Descargar CV» del inicio y del menú apuntan a ellos.

Para volver a generar los PDF después de editar `src/data/cv.js`:

```bash
brew install weasyprint   # una sola vez, en Mac (o: pip3 install weasyprint)
npm run cv:pdf
```

El comando escribe el HTML de cada idioma en `.cv-tmp/`, lo convierte a PDF con WeasyPrint y borra la carpeta. Imprime cuántas páginas salió cada PDF; la meta es una.

## Secciones del Portafolio

1. **Hero Section**: Presentación profesional con título, descripción y CTA
2. **Stack Tecnológico**: Showcase de tecnologías y herramientas
3. **Experiencia**: Detalles de experiencia profesional y proyectos
4. **Proyectos**: Enlace directo a repositorios en GitHub
5. **Contacto**: Links a redes profesionales y medios de contacto

## Optimizaciones

- **Performance**: Sin dependencias externas de librerías pesadas
- **CSS Variables**: Sistema de diseño consistente y fácil de mantener
- **Mobile First**: Diseño optimizado primero para dispositivos móviles
- **Lazy Loading**: Carga optimizada de recursos
- **SEO**: Meta tags, Open Graph y estructura semántica

## Contacto

- **LinkedIn**: [alejandrogmota](https://www.linkedin.com/in/alejandrogmota/)
- **GitHub**: [alejandrogmota](https://github.com/alejandrogmota)
- **X (Twitter)**: [@alejandrogmota](https://x.com/alejandrogmota)
- **Email**: cmke14y@gmail.com

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado por Enrique Alejandro Garcia Mota** | Full Stack Developer | Ingeniero en Entornos Virtuales y Negocios Digitales
