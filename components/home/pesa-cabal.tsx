"use client"

import { useTranslations } from "next-intl"
import { em } from "./ui"

const PRINCIPIOS = ["ahorro", "equipo", "duro", "cabal"] as const

export function PesaCabal() {
  const t = useTranslations("home.manifiesto")

  return (
    <section id="manifiesto" className="mx-auto max-w-[1240px] px-6 pt-32 md:pt-44">
      <p className="mb-14 max-w-[560px] text-pretty text-ceniza">
        {t("verse")} <span className="whitespace-nowrap">{t("verseRef")}</span>
      </p>
      <h2 className="max-w-[1120px] text-balance font-bodoni text-[clamp(38px,5.6vw,84px)] leading-[1.08] tracking-[-0.015em]">
        {t.rich("title", { em })}
      </h2>
      <div className="mt-20 grid gap-x-[72px] md:grid-cols-2">
        {PRINCIPIOS.map((p) => (
          <div key={p} className="border-t border-veta pb-11 pt-7">
            <h3 className="mb-2 font-bodoni text-[34px] leading-tight">{t(`${p}.title`)}</h3>
            <p className="max-w-[460px] text-humo">{t(`${p}.text`)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
