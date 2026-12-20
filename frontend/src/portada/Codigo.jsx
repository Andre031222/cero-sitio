import { LEN } from './datos.js'

export function resaltar(src, kw) {
  const out = []
  const re = /("(?:[^"\\]|\\.)*")|(\/\/.*|#(?!include).*$)|([A-Za-z_@][A-Za-z_0-9]*)|([\s\S])/gm
  let m
  while ((m = re.exec(src))) {
    if (m[1]) out.push(['s', m[1]])
    else if (m[2]) out.push(['c', m[2]])
    else if (m[3]) out.push([kw.includes(m[3]) || m[3][0] === '@' ? 'k' : '', m[3]])
    else out.push(['', m[4]])
  }
  return out
}

export function Codigo({ len }) {
  const L = LEN[len]
  return (
    <pre className="pt-codigo" tabIndex={0}><code>
      {resaltar(L.codigo, L.kw).map(([c, x], i) => (c ? <span key={i} className={c}>{x}</span> : x))}
    </code></pre>
  )
}
