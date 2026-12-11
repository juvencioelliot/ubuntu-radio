import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Player } from "@/components/player/Player";
import { PlayerProvider } from "@/components/player/PlayerProvider";
import { SponsorBanner } from "@/components/sponsors/SponsorBanner";
import { LOCALES } from "@/lib/types";
import { getDictionary, getLocale } from "@/lib/i18n";
import "../globals.css";

// Provisional faces from the "Studio & Antenne" board (docs/design/REDESIGN.md).
const body = Barlow({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const condensed = Barlow_Condensed({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: { default: dict.common.stationName, template: `%s · ${dict.common.stationName}` },
    description: dict.common.slogan,
  };
}

/**
 * Root layout: header, page, footer and the persistent player.
 * OWNER: Claude.
 */
export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <html lang={locale} className={`${body.variable} ${condensed.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <PlayerProvider>
          <Header />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <SponsorBanner />
          <Footer />
          <Player
            locale={locale}
            labels={{ ...dict.player, stationName: dict.common.stationName, slogan: dict.common.slogan }}
          />
        </PlayerProvider>
      </body>
    </html>
  );
}
