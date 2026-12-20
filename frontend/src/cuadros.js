let enCurso = false

export function transicionCuadros(color, alCambiar, origen = 'arriba-der') {
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducir || enCurso) {
    alCambiar()
    return
  }
  enCurso = true
  const paso = 36
  const cols = Math.min(48, Math.max(18, Math.ceil(window.innerWidth / paso)))
  const filas = Math.min(30, Math.max(12, Math.ceil(window.innerHeight / paso)))

  const capa = document.createElement('div')
  capa.className = 'cuadros-capa'
  capa.setAttribute('aria-hidden', 'true')
  capa.style.setProperty('--cuadro-color', color)
  capa.style.gridTemplateColumns = `repeat(${cols}, 1fr)`
  capa.style.gridTemplateRows = `repeat(${filas}, 1fr)`

  const frag = document.createDocumentFragment()
  const maxDist = (cols - 1) + (filas - 1)
  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < cols; c++) {
      const celda = document.createElement('i')
      const dx = origen === 'arriba-izq' ? c : (cols - 1 - c)
      const dist = (dx + f) / maxDist
      const ruido = (((f * 73 + c * 151) ^ (f * c * 17)) & 7) * 9
      const dIn = Math.round(dist * 240 + ruido)
      const dOut = Math.round((1 - dist) * 200 + ruido * 0.7)
      celda.style.setProperty('--d-in', `${dIn}ms`)
      celda.style.setProperty('--d-out', `${dOut}ms`)
      frag.appendChild(celda)
    }
  }
  capa.appendChild(frag)
  document.body.appendChild(capa)

  requestAnimationFrame(() => {
    capa.classList.add('entra')
    window.setTimeout(() => {
      alCambiar()
      capa.classList.remove('entra')
      capa.classList.add('sale')
      window.setTimeout(() => {
        capa.remove()
        enCurso = false
      }, 360)
    }, 340)
  })
}
