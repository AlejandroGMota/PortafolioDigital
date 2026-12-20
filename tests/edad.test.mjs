import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calcularEdad } from '../src/hooks/edad.js'

const nacimiento = new Date(2001, 2, 20) // 20 mar 2001

test('un día antes del cumpleaños no suma el año', () => {
  assert.equal(calcularEdad(nacimiento, new Date(2026, 2, 19)), 24)
})

test('el día del cumpleaños ya suma el año', () => {
  assert.equal(calcularEdad(nacimiento, new Date(2026, 2, 20)), 25)
})

test('meses antes y después del cumpleaños', () => {
  assert.equal(calcularEdad(nacimiento, new Date(2026, 0, 31)), 24)
  assert.equal(calcularEdad(nacimiento, new Date(2026, 11, 20)), 25)
})

test('nacido el 29 de febrero cumple el 1 de marzo en años no bisiestos', () => {
  const bisiesto = new Date(2004, 1, 29)
  assert.equal(calcularEdad(bisiesto, new Date(2025, 1, 28)), 20)
  assert.equal(calcularEdad(bisiesto, new Date(2025, 2, 1)), 21)
  assert.equal(calcularEdad(bisiesto, new Date(2028, 1, 29)), 24)
})

test('sin fecha de hoy usa la fecha actual', () => {
  const hace10 = new Date()
  hace10.setFullYear(hace10.getFullYear() - 10)
  assert.equal(calcularEdad(hace10), 10)
})
