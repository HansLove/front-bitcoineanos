"use client"

import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { INSTAGRAM_URL, TELEGRAM_URL, WHATSAPP_URL, X_URL } from "@/lib/links"

const REDES = [["WhatsApp", WHATSAPP_URL], ["Telegram", TELEGRAM_URL], ["X", X_URL], ["Instagram", INSTAGRAM_URL]]
const enlace = "inline-flex min-h-[44px] items-center text-hueso underline underline-offset-[5px] hover:text-ascua"

export function Footer() {
  const t = useTranslations("footer")
  const locale = useLocale()

  return (
    <footer className="mx-auto max-w-[1240px] px-6 pb-14 pt-28 font-hanken md:pt-36">
      <div className="flex flex-wrap justify-between gap-x-12 gap-y-6 border-t border-veta pt-8 text-base text-ceniza">
        <div className="max-w-[520px]">
          <p>{t("disclaimer")}</p>
          <p className="mt-3">© {new Date().getFullYear()} Bitcoineanos</p>
        </div>
        <div className="flex flex-wrap content-start gap-x-7">
          <Link href={`/${locale}/manifesto`} className={enlace}>{t("manifesto")}</Link>
          {REDES.map(([nombre, url]) => (
            <a key={nombre} href={url} target="_blank" rel="noopener noreferrer" className={enlace}>{nombre}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
