"use client"

import { useLocale, useTranslations } from "next-intl"
import { useMemo, useState } from "react"
import type { SeriePrecios } from "@/lib/precios"
import { Chip } from "./ui"
import s from "./home.module.css"

const MONTOS = [100, 250, 500, 1000]
const DIA = 86400000

/** Ahorro semanal constante desde la semana `desde` hasta hoy. */
function simular(precios: number[], monto: number, desde: number) {
  let btc = 0
  const valor: number[] = []
  const puesto: number[] = []
  for (let i = desde; i < precios.length; i++) {
    btc += monto / precios[i]
    valor.push(btc * precios[i])
    puesto.push(monto * (i - desde + 1))
  }
  return { btc, valor, puesto }
}

export function LaPesa({ serie }: { serie: SeriePrecios }) {
  const t = useTranslations("home.pesa")
  const locale = useLocale()
  const { prices } = serie
  const inicio = Date.parse(serie.start)
  const maxDesde = prices.length - 53 // mínimo un año de ahorro

  const semanaDe = (anio: number) => Math.max(0, Math.ceil((Date.UTC(anio, 0, 1) - inicio) / (7 * DIA)))
  const [monto, setMonto] = useState(250)
  const [desde, setDesde] = useState(() => semanaDe(2020))

  const peor = useMemo(() => {
    const ultimo = prices[prices.length - 1]
    let inversos = 0
    let mejor = { i: 0, r: Infinity }
    for (let i = prices.length - 1; i >= 0; i--) {
      inversos += 1 / prices[i]
      const r = (inversos * ultimo) / (prices.length - i)
      if (i <= maxDesde && r < mejor.r) mejor = { i, r }
    }
    return mejor.i
  }, [prices, maxDesde])

  const { btc, valor, puesto } = useMemo(() => simular(prices, monto, desde), [prices, monto, desde])
  const n = valor.length
  const hoy = valor[n - 1]
  const total = puesto[n - 1]
  const dif = Math.round((hoy / total - 1) * 100)
  const tope = Math.max(...valor, total)

  const punto = (y: number, i: number) => `${((i / (n - 1)) * 1200).toFixed(1)} ${(318 - (y / tope) * 306).toFixed(1)}`
  const linea = "M" + valor.map(punto).join("L")
  const aporte = "M" + puesto.map(punto).join("L")

  const pesos = (x: number) => "$" + Math.round(x).toLocaleString(locale === "en" ? "en-US" : "es-MX")
  const mes = (ms: number) => {
    const f = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-MX", { month: "long", year: "numeric", timeZone: "UTC" }).format(ms)
    return f[0].toUpperCase() + f.slice(1)
  }
  const desdeTxt = mes(inicio + desde * 7 * DIA)
  const actualizado = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-MX", { dateStyle: "long", timeZone: "UTC" }).format(Date.parse(serie.updated))

  const fechas: [string, number][] = [
    [mes(inicio + semanaDe(2017) * 7 * DIA), semanaDe(2017)],
    [mes(inicio + semanaDe(2020) * 7 * DIA), semanaDe(2020)],
    [t("worst"), peor],
  ]

  return (
    <section id="pesa" className="mx-auto max-w-[1240px] px-6 pt-28 md:pt-36">
      <div className="flex flex-wrap items-end justify-between gap-x-[72px] gap-y-6">
        <h2 className="font-bodoni text-[clamp(56px,8vw,120px)] leading-none tracking-[-0.02em]">{t("title")}</h2>
        <p className="max-w-[460px] text-pretty text-humo">{t("intro")}</p>
      </div>

      <div className="mt-14 grid items-start gap-x-20 gap-y-14 md:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div role="group" aria-label={t("amountLabel")}>
            <p className="mb-3.5 text-ceniza">{t("amount")}</p>
            <div className="flex flex-wrap gap-2.5">
              {MONTOS.map((m) => (
                <Chip key={m} on={m === monto} onClick={() => setMonto(m)}>{pesos(m)}</Chip>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="desde" className="flex justify-between gap-4 text-ceniza">
              <span>{t("since")}</span>
              <span className="font-semibold text-hueso">{desdeTxt}</span>
            </label>
            <input id="desde" type="range" min={0} max={maxDesde} value={desde} aria-valuetext={desdeTxt} onChange={(e) => setDesde(+e.target.value)} className={s.rango} />
            <div className="flex flex-wrap gap-x-6">
              {fechas.map(([txt, i]) => (
                <button key={txt} type="button" onClick={() => setDesde(i)} className="min-h-[44px] text-base font-medium text-ascua underline underline-offset-[5px] hover:text-white">
                  {txt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div aria-live="polite">
          <p className="text-ceniza">{t("today")}</p>
          <p className={`font-bodoni leading-[1.1] tracking-[-0.02em] text-brasa ${hoy < 1e6 ? "text-[clamp(52px,7.4vw,108px)]" : "text-[clamp(48px,5.8vw,84px)]"}`}>{pesos(hoy)}</p>
          <p className="mt-3 text-xl">
            {t.rich("saved", { total: pesos(total), n, b: (c) => <strong className="font-semibold">{c}</strong> })}{" "}
            {dif > 0 ? t("up", { dif }) : dif < 0 ? t("down", { dif: -dif }) : t("even")}
          </p>
          <p className="mt-1 text-ceniza">{t("sats", { sats: Math.round(btc * 1e8).toLocaleString(locale === "en" ? "en-US" : "es-MX") })}</p>
        </div>
      </div>

      <div className="mt-14">
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-base text-humo">
          <span className="flex items-center gap-2.5"><i aria-hidden className="block w-7 border-t-4 border-lava" />{t("legendValue")}</span>
          <span className="flex items-center gap-2.5"><i aria-hidden className="block w-7 border-t-2 border-dashed border-hueso" />{t("legendSaved")}</span>
          <span className="text-ceniza sm:ml-auto">{t("peak", { max: pesos(Math.max(...valor)) })}</span>
        </div>
        <svg viewBox="0 0 1200 320" preserveAspectRatio="none" role="img" aria-label={t("chartAlt", { desde: desdeTxt, total: pesos(total), hoy: pesos(hoy) })} className="mt-4 block h-80 w-full">
          <path d={`${linea}L1200 318L0 318Z`} fill="#ff6a1f" fillOpacity={0.16} />
          <path d={linea} fill="none" stroke="#ff6a1f" strokeWidth={3} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <path d={aporte} fill="none" stroke="#f4ece4" strokeWidth={2} strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
          <line x1={0} y1={319} x2={1200} y2={319} stroke="#6b5a4e" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="mt-2.5 flex justify-between text-base text-ceniza">
          <span>{desdeTxt}</span>
          <span>{mes(Date.parse(serie.updated))}</span>
        </div>
        <p className="mt-8 max-w-[820px] text-pretty text-base text-ceniza">{t("note", { fecha: actualizado })}</p>
      </div>
    </section>
  )
}
