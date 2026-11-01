export function estadoDe(len, t) {
  if (len.estado === 1) return '173/173'
  if (len.estado === 2) return '148/173'
  if (len.estado === 3) return t.empezando
  return t.previsto
}
