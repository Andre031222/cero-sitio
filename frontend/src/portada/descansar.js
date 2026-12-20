export function descansar(nodo) {
  const vista = new IntersectionObserver(([e]) => nodo.classList.toggle('lejos', !e.isIntersecting))
  vista.observe(nodo)
  return () => vista.disconnect()
}
