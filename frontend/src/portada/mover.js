export const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function irA(id) {
  const el = document.getElementById(id)
  if (!el && id !== 'arriba') return
  const barra = document.querySelector('.portada .barra')
  const y = id === 'arriba' ? 0 : el.getBoundingClientRect().top + window.scrollY - (barra ? barra.offsetHeight : 0) + 1
  window.scrollTo({ top: y, behavior: quieto() ? 'auto' : 'smooth' })
}

export function leer(clave) {
  try { return JSON.parse(sessionStorage.getItem(clave)) } catch { return null }
}

export function guardar(clave, valor) {
  try { sessionStorage.setItem(clave, JSON.stringify(valor)) } catch { return }
}
