"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { FOUNDER_URL } from "@/lib/links"

export function Fundador() {
  const t = useTranslations("home.fundador")

  return (
    <section id="founder" className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-[88px] gap-y-12 px-6 pt-32 md:pt-44">
      <Image src="/founder-1.JPG" alt={t("alt")} width={864} height={1184} sizes="(max-width: 760px) 100vw, 380px" className="aspect-[4/5] w-full rounded object-cover object-[50%_20%] md:w-[380px]" />
      <div className="flex-[1_1_300px]">
        <p className="text-balance font-bodoni text-[clamp(32px,3.7vw,54px)] leading-[1.18] tracking-[-0.01em]">{t("quote")}</p>
        <p className="mt-7 text-humo">
          {t("role")} <a href={FOUNDER_URL} className="text-ascua underline underline-offset-[5px] hover:text-white">aarontolentino.com</a>
        </p>
      </div>
    </section>
  )
}
