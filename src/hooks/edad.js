// Edad cumplida en `hoy`, contando el cumpleaños en el calendario local.
export function calcularEdad(fechaNacimiento, hoy = new Date()) {
  let edad = hoy.getFullYear() - fechaNacimiento.getFullYear()
  const difMes = hoy.getMonth() - fechaNacimiento.getMonth()

  if (difMes < 0 || (difMes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
    edad--
  }

  return edad
}
