"use client"

import { useTranslations } from "next-intl"
import { AUREO_URL, CLUB_URL } from "@/lib/links"
import { btnLava } from "./ui"

const btnPaso = "mt-4 inline-flex min-h-[50px] items-center whitespace-nowrap rounded-full border border-brasa px-5 font-semibold transition-colors hover:border-ascua hover:text-ascua"

export function Club() {
  const t = useTranslations("home.club")

  return (
    <section id="club" className="mx-auto grid max-w-[1240px] gap-x-[88px] gap-y-16 px-6 pt-32 md:grid-cols-2 md:pt-44">
      <div>
        <h2 className="font-bodoni text-[clamp(48px,6.6vw,96px)] leading-[1.02] tracking-[-0.02em]">
          {t.rich("title", { em: (c) => <em className="inline-block">{c}</em> })}
        </h2>
        <p className="mt-7 max-w-[460px] text-pretty text-xl text-humo">{t("text")}</p>
        <a href={CLUB_URL} className={`${btnLava} mt-9`}>{t("cta")}</a>
      </div>
      <ol>
        {[1, 2, 3].map((i) => (
          <li key={i} className="flex gap-7 border-veta py-8 first:pt-0 [&:not(:first-child)]:border-t">
            <span aria-hidden className="w-[52px] shrink-0 font-bodoni text-[52px] leading-none text-brasa">{i}</span>
            <div>
              <h3 className="mb-1.5 text-[22px] font-semibold">{t(`step${i}.title`)}</h3>
              <p className="text-humo">{t(`step${i}.text`)}</p>
              {i === 2 && (AUREO_URL ? (
                <>
                  <a href={AUREO_URL} target="_blank" rel="sponsored noopener noreferrer" className={btnPaso}>{t("aureo")}</a>
                  <p className="mt-3 text-[15px] text-ceniza">{t("affiliate")}</p>
                </>
              ) : (
                <a href={CLUB_URL} className={btnPaso}>{t("help")}</a>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
