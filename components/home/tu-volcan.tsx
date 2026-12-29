"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { Chip, em } from "./ui"
import s from "./home.module.css"

const PLAZOS = [10, 20, 40]

export function TuVolcan() {
  const t = useTranslations("home.volcan")
  const [plazo, setPlazo] = useState(20)
  const [semana, setSemana] = useState(12)

  const q = (semana / plazo) * 118
  const mascara = `linear-gradient(#000 ${(q - 18).toFixed(1)}%, transparent ${q.toFixed(1)}%)`

  return (
    <section id="volcan" className="pt-32 md:pt-40">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-x-[72px] gap-y-6 px-6">
        <h2 className="max-w-[760px] text-balance font-bodoni text-[clamp(40px,5.4vw,80px)] leading-[1.06] tracking-[-0.015em]">{t.rich("title", { em })}</h2>
        <div>
          <p className="mb-3.5 text-ceniza">{t("commitment")}</p>
          <div role="group" aria-label={t("commitment")} className="flex gap-2.5">
            {PLAZOS.map((p) => (
              <Chip key={p} on={p === plazo} onClick={() => { setPlazo(p); setSemana(Math.round(p * 0.6)) }}>{p}</Chip>
            ))}
          </div>
        </div>
      </div>

      <div className={`${s.mini} relative mx-auto mt-6 max-w-[1240px] overflow-hidden`}>
        <Image src="/volcan/dormido.webp" alt="" width={2880} height={1562} quality={90} sizes="(max-width: 760px) 640px, 1240px" />
        <Image src="/volcan/erupcion.webp" alt={t("alt", { semana, plazo })} width={2880} height={1562} quality={90} sizes="(max-width: 760px) 640px, 1240px" style={{ WebkitMaskImage: mascara, maskImage: mascara }} />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[90px] bg-gradient-to-b from-transparent to-obsidiana" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(#0b0a0a, rgba(11,10,10,0) 18%), linear-gradient(90deg, #0b0a0a, rgba(11,10,10,0) 14%, rgba(11,10,10,0) 86%, #0b0a0a)" }} />
      </div>

      <div className="mx-auto max-w-[808px] px-6">
        <label htmlFor="semana" className="flex justify-between gap-4 text-xl">
          <span>{t("week", { semana, plazo })}</span>
          <span className="text-ascua">{semana === 0 ? t("ready") : semana >= plazo ? t("done") : t("left", { n: plazo - semana })}</span>
        </label>
        <input id="semana" type="range" min={0} max={plazo} value={semana} onChange={(e) => setSemana(+e.target.value)} className={s.rango} />
      </div>
    </section>
  )
}
