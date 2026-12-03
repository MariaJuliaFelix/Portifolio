import type { Metadata } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/data/site";
import { FestiveProvider } from "@/components/festive/FestiveProvider";
import { PixelSnow } from "@/components/festive/PixelSnow";
import { AchievementsProvider } from "@/components/achievements/AchievementsProvider";
import { accentInitScript, DEFAULT_ACCENT } from "@/lib/accent";

const inter = Inter({ subsets: ["latin"] });
/** Fonte pixel usada só em detalhes de interface (HUD, rótulos, conquistas). */
const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });

const description = "Portfólio de Maria Julia Felix — Desenvolvedora Full-Stack e IA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Maria Julia Felix | Desenvolvedora Full-Stack & IA",
  description,
  openGraph: {
    title: "Maria Julia Felix | Desenvolvedora Full-Stack & IA",
    description,
    url: SITE_URL,
    locale: "pt_BR",
    type: "website",
    images: ["/projects/portifolio.png"],
  },
  keywords: ["desenvolvedora", "full-stack", "inteligência artificial", "react", "next.js", "python", "yolo", "opencv", "maria julia felix"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth dark" data-accent={DEFAULT_ACCENT} suppressHydrationWarning>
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
        <script dangerouslySetInnerHTML={{ __html: accentInitScript }} />
      </head>
      <body className={`${inter.className} ${pixel.variable} antialiased`}>
        <FestiveProvider>
          <AchievementsProvider>
            {children}
            <PixelSnow />
          </AchievementsProvider>
        </FestiveProvider>
      </body>
    </html>
  );
}
