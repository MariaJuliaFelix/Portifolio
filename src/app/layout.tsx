import type { Metadata } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/data/site";
import { FestiveProvider } from "@/components/festive/FestiveProvider";
import { PixelSnow } from "@/components/festive/PixelSnow";
import { AchievementsProvider } from "@/components/achievements/AchievementsProvider";
import { LanguageProvider, languageBootScript } from "@/i18n/LanguageProvider";

const inter = Inter({ subsets: ["latin"] });
/** Fonte pixel usada só em detalhes de interface (HUD, rótulos, conquistas). */
const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });

const description = "Portfólio de Maria Julia Felix — Desenvolvedora Full-Stack | IA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Maria Julia Felix — Desenvolvedora Full-Stack | IA",
  description,
  openGraph: {
    title: "Maria Julia Felix — Desenvolvedora Full-Stack | IA",
    description,
    url: SITE_URL,
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Início do portfólio de Maria Julia Felix" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
  },
  keywords: ["desenvolvedora", "full-stack", "inteligência artificial", "react", "next.js", "python", "yolo", "opencv", "maria julia felix"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var theme = localStorage.getItem('theme');
            if (theme === 'light') {
              document.documentElement.classList.remove('dark');
            } else {
              document.documentElement.classList.add('dark');
            }
          })();
        `}} />
        <script dangerouslySetInnerHTML={{ __html: languageBootScript }} />
      </head>
      <body className={`${inter.className} ${pixel.variable} antialiased`}>
        <LanguageProvider>
          <FestiveProvider>
            <AchievementsProvider>
              {children}
              <PixelSnow />
            </AchievementsProvider>
          </FestiveProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
