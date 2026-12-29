import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { locales, defaultLocale, type Locale } from "../../i18n";
import Providers from "./providers";
import Head from "next/head";
import Script from "next/script";
import ClientLayout from "@/components/ClientLayout"; // Importamos el nuevo componente
import { Toaster } from "react-hot-toast"; // Importamos el sistema de notificaciones

const bodoni = localFont({
  src: [
    { path: "../fonts/BodoniModa.woff2", style: "normal", weight: "400 900" },
    { path: "../fonts/BodoniModa-Italic.woff2", style: "italic", weight: "400 900" },
  ],
  variable: "--font-bodoni",
});

const hanken = localFont({
  src: "../fonts/HankenGrotesk.woff2",
  weight: "100 900",
  variable: "--font-hanken",
});


export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const META = {
  es: {
    title: "Bitcoineanos | Fuego lento",
    description: "Bitcoineanos que ahorran juntos: poco, cada semana, en dinero duro.",
  },
  en: {
    title: "Bitcoineanos | Slow burn",
    description: "Bitcoiners who save together: a little, every week, in hard money.",
  },
};

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return META[params.locale === "en" ? "en" : "es"];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const locale = locales.includes(params.locale as Locale)
    ? (params.locale as Locale)
    : defaultLocale;

  const messages = (await import(`@/locales/${locale}.json`)).default;

  return (
    <html lang={locale} className={`dark ${bodoni.variable} ${hanken.variable}`}>
      <Head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>
      <body className="font-hanken">
        <Providers locale={locale} messages={messages}>
          {/* 📌 Agregamos Toaster para manejar las notificaciones en toda la app */}
          <Toaster position="top-right" reverseOrder={false} />

          {/* Pasamos children a ClientLayout, donde se manejará el modal */}
          <ClientLayout>{children}</ClientLayout>
          
        </Providers>
        <Script
          src="https://www.cryptohopper.com/widgets/js/script"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
