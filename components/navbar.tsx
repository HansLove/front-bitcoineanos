"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import { CLUB_URL } from "@/lib/links"

const enlace = "min-h-[44px] items-center text-hueso transition-colors hover:text-ascua"

export function Navbar() {
  const t = useTranslations("navbar")
  const locale = useLocale()
  const pathname = usePathname()
  const otro = locale === "en" ? "es" : "en"
  const resto = pathname.replace(/^\/(en|es)(?=\/|$)/, "")

  return (
    <nav aria-label={t("label")} className="absolute inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-[max(3%,20px)] py-5 font-hanken text-base">
      <Link href={`/${locale}`} className="flex min-h-[44px] items-center">
        <Image src="/logo.png" width={500} height={114} alt="Bitcoineanos" priority sizes="180px" className="h-auto w-[140px] md:w-[172px]" />
      </Link>
      <div className="flex items-center gap-5 md:gap-8">
        <Link href={`/${locale}#manifiesto`} className={`${enlace} hidden md:flex`}>{t("manifesto")}</Link>
        <Link href={`/${locale}#pesa`} className={`${enlace} hidden md:flex`}>{t("pesa")}</Link>
        <Link href={`/${otro}${resto}`} hrefLang={otro} aria-label={t("language")} className={`${enlace} flex px-1`}>{otro.toUpperCase()}</Link>
        <a href={CLUB_URL} className="flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-hueso px-5 font-semibold text-tinta transition-colors hover:bg-ascua">{t("club")}</a>
      </div>
    </nav>
  )
}
