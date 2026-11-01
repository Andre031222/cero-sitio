import { useEffect, useState } from 'react'
import { REQS } from './datos.js'
import { quieto } from './mover.js'

const PASO = 1200
const ahora = () => Math.floor(Date.now() / PASO) % REQS.length

export default function useVector() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (quieto()) return
    const latir = () => { if (!document.hidden) setI(ahora()) }
    const reloj = setInterval(latir, PASO)
    return () => clearInterval(reloj)
  }, [])
  return REQS[i][0]
}
