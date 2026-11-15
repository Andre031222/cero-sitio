import { useEffect } from 'react'

const QUIETO = '(prefers-reduced-motion: reduce)'

export default function useRevelar(dependencia) {
  useEffect(() => {
    const nodos = [...document.querySelectorAll('[data-revelar]')]
    if (!nodos.length) return

    const mostrar = (nodo) => nodo.classList.add('dentro')

    if (window.matchMedia(QUIETO).matches || !('IntersectionObserver' in window)) {
      nodos.forEach(mostrar)
      return
    }

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue
        mostrar(entrada.target)
        observador.unobserve(entrada.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 })

    nodos.forEach((nodo, i) => {
      if (nodo.classList.contains('dentro')) return
      if (!nodo.style.getPropertyValue('--retraso')) {
        nodo.style.setProperty('--retraso', `${Math.min(i % 6, 5) * 70}ms`)
      }
      observador.observe(nodo)
    })

    const plazo = setTimeout(() => nodos.forEach(mostrar), 1200)

    return () => { clearTimeout(plazo); observador.disconnect() }
  }, [dependencia])
}
