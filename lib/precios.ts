import respaldo from "./data/btc-mxn-semanal.json"

export type SeriePrecios = {
  /** Fecha ISO de la primera semana */
  start: string
  /** Fecha ISO de la última actualización */
  updated: string
  /** Cierre semanal de Bitcoin en pesos mexicanos */
  prices: number[]
}

export const REVALIDAR = 43200 // 12 horas
const SEMANA = 604800
const INICIO = Date.UTC(2017, 0, 1) / 1000

const KRAKEN = "https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=10080"
const DOLAR = "https://api.frankfurter.dev/v1/2017-01-01..?base=USD&symbols=MXN"

async function json(url: string) {
  const r = await fetch(url, { next: { revalidate: REVALIDAR }, signal: AbortSignal.timeout(8000) })
  if (!r.ok) throw new Error(`${url} respondió ${r.status}`)
  return r.json()
}

/** Cierre semanal (Kraken) por el tipo de cambio promedio del mes (BCE). */
export async function getPrecios(): Promise<SeriePrecios> {
  try {
    const [kraken, dolar] = await Promise.all([json(KRAKEN), json(DOLAR)])

    const suma: Record<string, [number, number]> = {}
    for (const [dia, v] of Object.entries(dolar.rates as Record<string, { MXN: number }>)) {
      const mes = dia.slice(0, 7)
      const s = (suma[mes] ??= [0, 0])
      s[0] += v.MXN
      s[1] += 1
    }

    const clave = Object.keys(kraken.result).find((k) => k !== "last")
    const velas = (kraken.result[clave as string] as [number, ...string[]][]).filter((v) => v[0] >= INICIO)
    if (velas.length < respaldo.prices.length) throw new Error("Kraken devolvió menos semanas de las esperadas")

    let cambio = 0
    const prices = velas.map((v, i) => {
      if (i > 0 && v[0] - velas[i - 1][0] !== SEMANA) throw new Error("Hay semanas faltantes")
      const s = suma[new Date(v[0] * 1000).toISOString().slice(0, 7)]
      if (s) cambio = s[0] / s[1]
      const precio = Math.round(Number(v[4]) * cambio)
      if (!(precio > 0)) throw new Error("Precio inválido")
      return precio
    })

    return {
      start: new Date(velas[0][0] * 1000).toISOString().slice(0, 10),
      updated: new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City" }).format(new Date()),
      prices,
    }
  } catch (e) {
    console.warn("La Pesa usa los precios de respaldo:", e)
    return respaldo
  }
}
