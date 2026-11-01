export const quieto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function irA(id) {
  const el = document.getElementById(id)
  if (!el && id !== 'arriba') return
  const barra = document.querySelector('.portada .barra')
  const y = id === 'arriba' ? 0 : el.getBoundingClientRect().top + window.scrollY - (barra ? barra.offsetHeight : 0) + 1
  window.scrollTo({ top: y, behavior: quieto() ? 'auto' : 'smooth' })
}

const enCarga = new Map()

export function leer(clave) {
  try { return JSON.parse(localStorage.getItem(clave)) } catch { return enCarga.get(clave) ?? null }
}

export function guardar(clave, valor) {
  enCarga.set(clave, valor)
  try { localStorage.setItem(clave, JSON.stringify(valor)) } catch { return }
}
