"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import type { CSSProperties } from "react"
import { CLUB_URL } from "@/lib/links"
import { btnLava, btnLinea } from "./ui"
import s from "./home.module.css"

// [x, tamaño, deriva, retraso]
const BRASAS = [[-60, 4, -50, 0], [-20, 3, 30, 1.1], [15, 5, 70, 2.3], [50, 3, 20, 3.2], [-90, 3, -90, 4], [80, 4, 110, 0.6], [0, 3, -30, 4.8], [35, 4, 60, 5.4]]

export function Hero() {
  const t = useTranslations("home.hero")

  return (
    <header>
      <div className={`${s.stage} relative overflow-hidden bg-obsidiana`}>
        <Image src="/volcan/cielo.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <h1 className={`${s.words} absolute inset-x-0 flex font-bodoni leading-none tracking-[-0.02em]`}>
          <span>{t("title1")}</span> <span className="italic">{t("title2")}</span>
        </h1>
        <Image src="/volcan/frio.webp" alt="" width={2059} height={1117} priority sizes="(max-width: 760px) 920px, 100vw" className={s.vol} />
        <Image src="/volcan/encendido.webp" alt={t("alt")} width={2059} height={1117} priority sizes="(max-width: 760px) 920px, 100vw" className={`${s.vol} ${s.late}`} />
        <div aria-hidden className="absolute left-1/2 top-[34%]">
          {BRASAS.map(([x, size, dx, d]) => (
            <span
              key={x}
              className={s.brasa}
              style={{ left: x, width: size, height: size, "--dx": `${dx}px`, animationDelay: `${d}s` } as CSSProperties}
            />
          ))}
        </div>
        <div aria-hidden className="absolute inset-x-0 -bottom-px h-[38%] bg-gradient-to-b from-transparent to-obsidiana to-95%" />
      </div>

      <div className="relative -mt-14 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 px-[max(3%,20px)]">
        <p className="max-w-[660px] flex-[1_1_480px] text-pretty text-[clamp(22px,2.1vw,30px)] leading-[1.35]">{t("subtitle")}</p>
        <div className="flex flex-wrap gap-3.5">
          <a href={CLUB_URL} className={btnLava}>{t("cta")}</a>
          <a href="#pesa" className={btnLinea}>{t("ctaPesa")}</a>
        </div>
      </div>
    </header>
  )
}
