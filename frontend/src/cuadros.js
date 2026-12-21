let enCurso = false

export function transicionCuadros(color, alCambiar, origen = 'arriba-der') {
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducir || enCurso) {
    alCambiar()
    return
  }
  enCurso = true

  const w = window.innerWidth
  const h = window.innerHeight
  const canvas = document.createElement('canvas')
  canvas.className = 'cuadros-capa'
  canvas.setAttribute('aria-hidden', 'true')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) {
    alCambiar()
    enCurso = false
    return
  }
  ctx.fillStyle = color

  const paso = Math.max(24, Math.min(34, Math.round(Math.min(w, h) / 26)))
  const cols = Math.ceil(w / paso)
  const filas = Math.ceil(h / paso)
  const maxDist = cols + filas - 2 || 1

  const retrasos = new Float32Array(cols * filas)
  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < cols; c++) {
      const dx = origen === 'arriba-izq' ? c : (cols - 1 - c)
      const dist = (dx + f) / maxDist
      const ruido = ((((f * 73 + c * 151) ^ (f * c * 17)) & 7) / 7) * 0.14
      retrasos[f * cols + c] = dist * 0.86 + ruido
    }
  }

  document.body.appendChild(canvas)

  const durEntra = 150
  const durSale = 170
  const inicio = performance.now()
  let cambiado = false

  const cuadro = (ahora) => {
    const t = ahora - inicio
    ctx.clearRect(0, 0, w, h)

    if (t < durEntra) {
      const p = t / durEntra
      for (let f = 0; f < filas; f++) {
        const y = f * paso
        for (let c = 0; c < cols; c++) {
          const local = (p * 1.18) - retrasos[f * cols + c]
          if (local <= 0) continue
          const s = local >= 0.18 ? 1 : local / 0.18
          const lado = paso * s
          const off = (paso - lado) * 0.5
          ctx.fillRect(c * paso + off, y + off, lado + 0.5, lado + 0.5)
        }
      }
      requestAnimationFrame(cuadro)
      return
    }

    if (!cambiado) {
      cambiado = true
      ctx.fillRect(0, 0, w, h)
      const raiz = document.documentElement
      raiz.classList.add('sin-transicion')
      alCambiar()
      requestAnimationFrame(() => {
        raiz.classList.remove('sin-transicion')
      })
      requestAnimationFrame(cuadro)
      return
    }

    const p = (t - durEntra) / durSale
    if (p >= 1) {
      canvas.remove()
      enCurso = false
      return
    }

    for (let f = 0; f < filas; f++) {
      const y = f * paso
      for (let c = 0; c < cols; c++) {
        const local = 1 - ((p * 1.18) - (1 - retrasos[f * cols + c]))
        if (local <= 0) continue
        const s = local >= 0.18 ? 1 : local / 0.18
        const lado = paso * s
        const off = (paso - lado) * 0.5
        ctx.fillRect(c * paso + off, y + off, lado + 0.5, lado + 0.5)
      }
    }
    requestAnimationFrame(cuadro)
  }

  requestAnimationFrame(cuadro)
}
