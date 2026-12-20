import { useState } from 'react'
import { useAge } from '../hooks/useAge'
import { profile } from '../data/profile'
import { rutaPdf } from '../data/cv'

export default function Hero() {
  const [showDescription, setShowDescription] = useState(false)
  const age = useAge(profile.birthDate)

  const handleToggle = () => {
    setShowDescription((prev) => !prev)
  }

  return (
    <section id="inicio" className="hero visible">
      <div className="hero-content">
        <p className="hero-label">{profile.title}</p>
        <h1 className="hero-title">{profile.headline}</h1>
        <div className="hero-info">
          <h2>{profile.name}</h2>
          <p className="hero-age">
            <span>{age}</span> años | {profile.degree}
          </p>
          <div className="hero-acciones">
            <button className="hero-btn" onClick={handleToggle}>
              {showDescription ? 'Ocultar' : '¿Quién soy?'}
            </button>
            <a className="hero-btn hero-btn-sec" href={rutaPdf('es')} download>
              Descargar CV
            </a>
          </div>
          <p className="hero-cv-links">
            <a href="/cv/">Ver CV en línea</a> · <a href={rutaPdf('en')} download lang="en">English version (PDF)</a>
          </p>
          {showDescription && (
            <p
              className="hero-description"
              style={{ animation: 'fadeInUp 0.5s ease-out' }}
            >
              Desarrollo backend con <strong>Go</strong> y <strong>Node.js</strong>, arquitecturas de{' '}
              <strong>microservicios</strong> y pipelines de <strong>CI/CD</strong> — pero también
              sé lo que significa lanzar y operar un negocio real. Con <strong>Celinki</strong>{' '}
              viví el lado comercial: marketing, operaciones y producto. Eso me da una perspectiva
              que va más allá del código.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
