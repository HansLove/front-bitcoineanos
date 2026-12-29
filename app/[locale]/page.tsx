import { Hero } from "@/components/home/hero"
import { PesaCabal } from "@/components/home/pesa-cabal"
import { LaPesa } from "@/components/home/la-pesa"
import { TuVolcan } from "@/components/home/tu-volcan"
import { Club } from "@/components/home/club"
import { Fundador } from "@/components/home/fundador"
import { Footer } from "@/components/footer"
import { getPrecios } from "@/lib/precios"

export const revalidate = 43200 // los precios de La Pesa se renuevan cada 12 horas

export default async function Home() {
  const serie = await getPrecios()

  return (
    <main className="min-h-screen overflow-hidden bg-obsidiana font-hanken text-lg leading-[1.55] text-hueso">
      <Hero />
      <PesaCabal />
      <LaPesa serie={serie} />
      <TuVolcan />
      <Club />
      <Fundador />
      <Footer />
    </main>
  )
}
