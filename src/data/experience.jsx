import { experiencia, frasesSitio } from './cv.js'

const Segmentos = ({ partes }) =>
  partes.map((p, i) => (typeof p === 'string' ? p : <strong key={i}>{p.b}</strong>))

export const experienceData = experiencia.map((exp) => ({
  company: exp.company,
  role: exp.role.es,
  description: (
    <>
      {frasesSitio(exp, 'es').map((frase, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <Segmentos partes={frase} />
        </span>
      ))}
    </>
  ),
  tags: exp.tags,
}))
