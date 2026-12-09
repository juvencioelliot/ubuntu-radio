import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { LOCALES } from "@/lib/types";
import { getDictionary, getLocale } from "@/lib/i18n";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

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
 * Root layout. OWNER: Claude (header, nav, persistent player go here).
 */
export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
