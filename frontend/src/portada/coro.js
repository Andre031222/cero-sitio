import { useSyncExternalStore } from 'react'
import { pararVoz } from './voz.js'
import PALABRAS from './palabras.json'

export const VOCES = ['java', 'rust', 'cpp', 'cs', 'py', 'ts', 'php', 'go']

const QUIETA = { quien: null, desde: 0 }
const oyentes = new Set()
const sonidos = new Map()
const GUARDADOS = 10
let contexto = null
let estado = QUIETA
let pistas = []
let turno = 0

export const palabrasDe = (idioma, quien) => PALABRAS[idioma][quien] ?? []

const poner = (nuevo) => {
  estado = nuevo
  oyentes.forEach((f) => f())
}

function traer(ruta) {
  if (!sonidos.has(ruta)) {
    const pedido = fetch(ruta).then((r) => r.arrayBuffer()).then((b) => contexto.decodeAudioData(b))
    pedido.catch(() => sonidos.delete(ruta))
    sonidos.set(ruta, pedido)
    if (sonidos.size > GUARDADOS) sonidos.delete(sonidos.keys().next().value)
  }
  return sonidos.get(ruta)
}

export function callar() {
  turno++
  pistas.forEach(({ fuente }) => { fuente.onended = null; fuente.stop() })
  pistas = []
  if (estado.quien) poner(QUIETA)
}

function pista(sonido, quien, cuando, lado) {
  const fuente = contexto.createBufferSource()
  const medidor = contexto.createAnalyser()
  const paneo = contexto.createStereoPanner()
  const volumen = contexto.createGain()
  medidor.fftSize = 1024
  paneo.pan.value = lado
  volumen.gain.value = lado ? .55 : 1
  fuente.buffer = sonido
  fuente.connect(medidor).connect(volumen).connect(paneo).connect(contexto.destination)
  fuente.start(cuando)
  return { fuente, medidor, quien }
}

async function sonar(quien, lista) {
  pararVoz()
  callar()
  contexto ??= new AudioContext()
  const mio = turno
  const abierto = contexto.resume()
  const listos = await Promise.all(lista.map(({ ruta }) => traer(ruta)))
  await abierto
  if (mio !== turno) return
  const desde = contexto.currentTime + .04
  pistas = listos.map((s, i) => pista(s, lista[i].quien, desde + lista[i].espera, lista[i].lado))
  let faltan = pistas.length
  pistas.forEach((p) => {
    p.fuente.onended = () => { if (--faltan === 0 && mio === turno) callar() }
  })
  poner({ quien, desde })
}

export const decir = (idioma, quien) =>
  sonar(quien, [{ ruta: `/voz/${idioma}/${quien}.mp3`, quien, espera: 0, lado: 0 }]).catch(callar)

export const saludar = (idioma, quien) =>
  sonar(`${quien}-hola`, [{ ruta: `/voz/${idioma}/${quien}-hola.mp3`, quien, espera: 0, lado: 0 }]).catch(callar)

export const cantar = (idioma) =>
  sonar('coro', VOCES.map((quien, i) => ({
    ruta: `/voz/${idioma}/${quien}-hola.mp3`, quien, espera: i * .11, lado: (i / (VOCES.length - 1)) * 1.6 - .8,
  }))).catch(callar)

export const llevado = () => (contexto && estado.quien ? contexto.currentTime - estado.desde : 0)

const caja = new Uint8Array(1024)
export function onda(quien) {
  const p = pistas.find((x) => x.quien === quien)
  if (!p) return null
  p.medidor.getByteTimeDomainData(caja)
  return caja
}

const suscribir = (f) => { oyentes.add(f); return () => oyentes.delete(f) }
const ver = () => estado
export default function useCoro() { return useSyncExternalStore(suscribir, ver, ver) }
