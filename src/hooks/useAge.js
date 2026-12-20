import { useMemo } from 'react'
import { calcularEdad } from './edad.js'

export function useAge(birthDate) {
  return useMemo(() => calcularEdad(birthDate), [birthDate])
}
