export function estadoDe(len, t) {
  if (len.estado === 1) return len.req
  if (len.estado === 3) return t.enMarcha
  return t.previsto
}
